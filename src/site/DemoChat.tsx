import { FormEvent, useEffect, useRef, useState } from "react";
import { CALENDLY, DEMO_CHAT } from "../constants/config";
import { fmt, useLang } from "../i18n";

type Mode = "demo" | "about";
type Business = "real-estate" | "clinics" | "trades";
type ChatEvent =
  | { type: "slots"; slots: string[] }
  | { type: "booked"; slot: string; name: string; contact: string; ref: string }
  | { type: "lead"; name: string; contact: string; need: string };
type Item =
  | { kind: "msg"; role: "user" | "assistant"; text: string }
  | { kind: "event"; event: ChatEvent }
  | { kind: "error"; text: string; cta?: boolean };

const BUSINESSES: Business[] = ["real-estate", "clinics", "trades"];
const MAX_VISITOR_MESSAGES = 10;

// ---- Cloudflare Turnstile (loaded only when someone actually sends a message) ----------
type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  execute: (id: string) => void;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global { interface Window { turnstile?: Turnstile } }

let turnstileScript: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => { turnstileScript = null; reject(new Error("turnstile")); };
    document.head.appendChild(s);
  });
  return turnstileScript;
}

export default function DemoChat({ business: fixedBusiness }: { business?: Business }) {
  const { t, lang } = useLang();
  const c = t.chat;
  const [mode, setMode] = useState<Mode>("demo");
  const [business, setBusiness] = useState<Business>(fixedBusiness ?? "real-estate");
  const [items, setItems] = useState<Item[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const session = useRef<string | null>(null);
  const tsBox = useRef<HTMLDivElement>(null);
  const tsWidget = useRef<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }); }, [items, busy]);

  if (!DEMO_CHAT.turnstileSiteKey) return null; // not configured yet

  const history = items.filter((i): i is Extract<Item, { kind: "msg" }> => i.kind === "msg");
  const visitorCount = history.filter(m => m.role === "user").length;
  const reset = (m: Mode = mode, b: Business = business) => { setMode(m); setBusiness(b); setItems([]); setInput(""); };

  const getTurnstileToken = async (): Promise<string> => {
    await loadTurnstile();
    const token = new Promise<string>((resolve, reject) => {
      const ts = window.turnstile!;
      // Give up after 2 minutes so the chat never hangs on an unanswered check.
      const timer = window.setTimeout(() => reject(new Error("turnstile-timeout")), 120_000);
      const done = (fn: () => void) => { window.clearTimeout(timer); setVerifying(false); fn(); };
      if (tsWidget.current) ts.remove(tsWidget.current);
      tsWidget.current = ts.render(tsBox.current!, {
        sitekey: DEMO_CHAT.turnstileSiteKey,
        execution: "execute",
        appearance: "interaction-only",
        language: lang === "zh" ? "zh-cn" : lang,
        callback: (tok: string) => done(() => resolve(tok)),
        "error-callback": () => done(() => reject(new Error("turnstile"))),
        "timeout-callback": () => done(() => reject(new Error("turnstile-timeout"))),
        // Cloudflare wants a click: say so instead of showing "Typing…".
        "before-interactive-callback": () => setVerifying(true),
      });
      ts.execute(tsWidget.current!);
    });
    return token;
  };

  const send = async (text: string) => {
    const msg = text.trim().slice(0, 500);
    if (!msg || busy) return;
    if (visitorCount >= MAX_VISITOR_MESSAGES) {
      setItems(prev => [...prev, { kind: "error", text: c.errorLimit, cta: true }]);
      return;
    }
    const nextHistory = [...history, { kind: "msg" as const, role: "user" as const, text: msg }];
    setItems(prev => [...prev, { kind: "msg", role: "user", text: msg }]);
    setInput("");
    setBusy(true);
    try {
      const payload: Record<string, unknown> = {
        mode, business, lang,
        messages: nextHistory.map(m => ({ role: m.role, content: m.text })),
      };
      if (session.current) payload.session = session.current;
      else payload.turnstile = await getTurnstileToken();

      const res = await fetch(DEMO_CHAT.endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({})) as { reply?: string; events?: ChatEvent[]; session?: string; error?: string };
      if (data.session) session.current = data.session;
      if (!res.ok) {
        if (data.error === "turnstile_required") session.current = null;
        const text = data.error === "rate_limited" ? c.errorRate
          : data.error === "budget_reached" ? c.errorBudget
          : data.error === "turnstile_required" ? c.errorBot
          : c.errorGeneric;
        // Drop the unanswered message so the history stays user/assistant alternating.
        setItems(prev => [...prev.slice(0, -1), { kind: "error", text, cta: data.error === "budget_reached" || data.error === "rate_limited" }]);
        setInput(msg);
        return;
      }
      setItems(prev => [
        ...prev,
        ...(data.events ?? []).map(event => ({ kind: "event" as const, event })),
        { kind: "msg", role: "assistant", text: data.reply?.trim() || c.refused },
      ]);
    } catch (err) {
      const botCheck = err instanceof Error && err.message.startsWith("turnstile");
      setItems(prev => [...prev.slice(0, -1), { kind: "error", text: botCheck ? c.errorBot : c.errorGeneric }]);
      setInput(msg);
    } finally {
      setBusy(false);
      setVerifying(false);
    }
  };

  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input); };
  const suggestions = c.suggestions[mode === "about" ? "about" : business] ?? [];

  return (
    <div className="demo-chat">
      <div className="demo-head">
        <span className="eyebrow">{c.eyebrow}</span>
        <h3>{c.title}</h3>
        <div className="demo-tabs" role="tablist">
          <button role="tab" aria-selected={mode === "demo"} className={mode === "demo" ? "on" : ""} onClick={() => mode !== "demo" && reset("demo")}>{c.tabDemo}</button>
          <button role="tab" aria-selected={mode === "about"} className={mode === "about" ? "on" : ""} onClick={() => mode !== "about" && reset("about")}>{c.tabAbout}</button>
        </div>
        {mode === "demo" && !fixedBusiness && (
          <div className="demo-biz">
            {BUSINESSES.map(b => (
              <button key={b} className={`chip${business === b ? " on" : ""}`} onClick={() => business !== b && reset("demo", b)}>{c.businesses[b]}</button>
            ))}
          </div>
        )}
      </div>

      <div className="demo-log" ref={listRef} aria-live="polite">
        <p className="demo-intro">{mode === "demo" ? fmt(c.introDemo, { business: c.businesses[business].toLowerCase() }) : c.introAbout}</p>
        {items.map((it, i) => {
          if (it.kind === "msg") return <div key={i} className={`bubble ${it.role}`}>{it.text}</div>;
          if (it.kind === "error") return (
            <div key={i} className="bubble error">
              {it.text}{it.cta && <> <a href={CALENDLY.businessUrl} target="_blank" rel="noreferrer">{t.business.ctaCall} →</a></>}
            </div>
          );
          const ev = it.event;
          if (ev.type === "slots") return (
            <div key={i} className="demo-card"><b>{c.slots}</b>
              <div className="slot-row">{ev.slots.map(s => <button key={s} className="chip" onClick={() => send(s)} disabled={busy}>{s}</button>)}</div>
            </div>
          );
          if (ev.type === "booked") return <div key={i} className="demo-card ok"><b>✓ {c.booked}</b><span>{ev.slot} · {ev.name} · {ev.contact} · {c.ref} {ev.ref}</span></div>;
          return <div key={i} className="demo-card ok"><b>✉ {c.lead}</b><span>{ev.name} · {ev.contact} · {ev.need}</span></div>;
        })}
        {busy && <div className="bubble assistant typing">{verifying ? c.verify : c.thinking}</div>}
        {items.length === 0 && (
          <div className="demo-suggest">
            {suggestions.map(s => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}
          </div>
        )}
      </div>

      <form className="demo-input" onSubmit={onSubmit}>
        <input value={input} onChange={e => setInput(e.target.value)} maxLength={500} placeholder={c.placeholder} aria-label={c.placeholder} disabled={busy} />
        <button className="btn primary" type="submit" disabled={busy || !input.trim()}>{c.send}</button>
        {items.length > 0 && <button type="button" className="btn" onClick={() => reset()}>{c.restart}</button>}
      </form>
      <div ref={tsBox} className="demo-turnstile" />
      <p className="demo-note">{c.note}</p>
    </div>
  );
}
