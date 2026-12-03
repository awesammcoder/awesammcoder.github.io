import { FormEvent, useState } from "react";
import { PERSONAL_INFO, CONTACT_FORM, CALENDLY, SOCIAL_LINKS } from "../constants/config";
import { useLang } from "../i18n";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "bad">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!f.name || !f.email || !f.message) return;
    setState("sending");
    try {
      const res = await fetch(CONTACT_FORM.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(f),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("ok");
      setF({ name: "", email: "", message: "" });
      setTried(false);
    } catch {
      setState("bad");
    }
  };

  const err = (k: keyof typeof f) => (tried && !f[k] ? "err" : "");

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="cta-band">
          <div>
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 style={{ marginTop: 10 }}>{c.title}</h2>
            <p>{c.intro}</p>
            <div className="direct">
              <a href={CALENDLY.url} target="_blank" rel="noreferrer">{c.calendly}</a>
              <a href={`mailto:${PERSONAL_INFO.email}`}>✉ {PERSONAL_INFO.email}</a>
              <a href={SOCIAL_LINKS.linkedin.url} target="_blank" rel="noreferrer">in linkedin.com/in/{SOCIAL_LINKS.linkedin.username}</a>
              <span>📍 {PERSONAL_INFO.location}: {c.hours}</span>
            </div>
          </div>
          <form className="form" onSubmit={submit} noValidate>
            <input className={err("name")} placeholder={c.name} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} aria-label={c.name} />
            <input className={err("email")} type="email" placeholder={c.email} value={f.email} onChange={e => setF({ ...f, email: e.target.value })} aria-label={c.email} />
            <textarea className={err("message")} placeholder={c.message} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} aria-label={c.message} />
            {state === "ok" && <div className="msg ok">{c.ok}</div>}
            {state === "bad" && <div className="msg bad">{c.bad}</div>}
            <button className="btn primary" type="submit" disabled={state === "sending"} style={{ justifyContent: "center" }}>
              {state === "sending" ? c.sending : c.send}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
