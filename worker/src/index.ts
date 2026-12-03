import Anthropic from "@anthropic-ai/sdk";
import { aboutSystemPrompt, BUSINESSES, Business, demoSystemPrompt, languageInstruction } from "./prompts";

export interface Env {
  DB: D1Database;
  ANTHROPIC_API_KEY: string;
  TURNSTILE_SECRET: string;
  SESSION_SECRET: string;
  ALLOWED_ORIGINS: string;
  MODEL: string;
  MONTHLY_CAP_USD: string;
  DAILY_CAP_USD: string;
  HOURLY_LIMIT: string;
  FACTS_URL: string;
  /** Local testing only: point the SDK at a mock Messages API. */
  ANTHROPIC_BASE_URL?: string;
}

type Mode = "demo" | "about";
type ChatTurn = { role: "user" | "assistant"; content: string };
type ChatEvent =
  | { type: "slots"; slots: string[] }
  | { type: "booked"; slot: string; name: string; contact: string; ref: string }
  | { type: "lead"; name: string; contact: string; need: string };

// Claude Haiku 5.5, USD per token (prompts under 100K tokens). Cache writes 1.25x input, reads 0.1x.
const PRICE = { input: 0.10 / 1e6, output: 0.50 / 1e6 };
const MAX_TURNS = 20;          // 10 visitor messages + 10 replies
const MAX_USER_CHARS = 500;
const MAX_TOOL_ROUNDS = 3;
const SESSION_TTL_S = 60 * 60;

const json = (body: unknown, status: number, headers: Record<string, string>) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...headers } });

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const origin = req.headers.get("origin") ?? "";
    const allowed = env.ALLOWED_ORIGINS.split(",").map(s => s.trim()).filter(Boolean);
    const cors: Record<string, string> = allowed.includes(origin)
      ? { "access-control-allow-origin": origin, "vary": "origin" }
      : {};

    if (url.pathname !== "/api/chat") return json({ error: "not_found" }, 404, cors);
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...cors, "access-control-allow-methods": "POST", "access-control-allow-headers": "content-type", "access-control-max-age": "86400" },
      });
    }
    if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405, cors);
    if (!allowed.includes(origin)) return json({ error: "forbidden_origin" }, 403, cors);

    try {
      return await handleChat(req, env, cors);
    } catch (err) {
      console.error("chat failed", err instanceof Error ? err.message : err);
      return json({ error: "server_error" }, 500, cors);
    }
  },
};

async function handleChat(req: Request, env: Env, cors: Record<string, string>): Promise<Response> {
  const body = await req.json().catch(() => null) as {
    mode?: string; business?: string; lang?: string; messages?: unknown; session?: string; turnstile?: string;
  } | null;
  if (!body) return json({ error: "bad_request" }, 400, cors);

  // --- validate input -------------------------------------------------------
  const mode: Mode = body.mode === "about" ? "about" : "demo";
  const business: Business = BUSINESSES.includes(body.business as Business) ? (body.business as Business) : "real-estate";
  const lang = ["en", "fr", "zh"].includes(body.lang ?? "") ? body.lang! : "en";
  const messages = validateMessages(body.messages);
  if (!messages) return json({ error: "bad_messages" }, 400, cors);

  // --- bot check: Turnstile once, then a signed session token ----------------
  const ip = req.headers.get("cf-connecting-ip") ?? "0.0.0.0";
  let session = body.session && (await verifySession(body.session, env.SESSION_SECRET)) ? body.session : null;
  if (!session) {
    if (!body.turnstile || !(await verifyTurnstile(body.turnstile, ip, env.TURNSTILE_SECRET))) {
      return json({ error: "turnstile_required" }, 403, cors);
    }
    session = await signSession(env.SESSION_SECRET);
  }

  // --- per-visitor rate limit --------------------------------------------------
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const hourKey = `${now.toISOString().slice(0, 13)}|${await sha256(`${env.SESSION_SECRET}|${ip}`)}`;
  // Keep the counter table small: rows from before today are useless.
  if (Math.random() < 0.02) await env.DB.prepare("DELETE FROM visitor_hour WHERE key < ?1").bind(day).run();
  const hits = await env.DB.prepare(
    "INSERT INTO visitor_hour (key, count) VALUES (?1, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count",
  ).bind(hourKey).first<number>("count");
  if ((hits ?? 0) > Number(env.HOURLY_LIMIT)) return json({ error: "rate_limited", session }, 429, cors);

  // --- spending caps ---------------------------------------------------------------
  const spentToday = (await env.DB.prepare("SELECT cost_usd FROM usage_day WHERE day = ?1").bind(day).first<number>("cost_usd")) ?? 0;
  const spentMonth = (await env.DB.prepare("SELECT COALESCE(SUM(cost_usd), 0) AS s FROM usage_day WHERE day LIKE ?1")
    .bind(`${day.slice(0, 7)}-%`).first<number>("s")) ?? 0;
  if (spentToday >= Number(env.DAILY_CAP_USD) || spentMonth >= Number(env.MONTHLY_CAP_USD)) {
    return json({ error: "budget_reached", session }, 503, cors);
  }

  // --- log the question (no answers, no IPs, contact details stripped) -----------
  const lastUser = messages[messages.length - 1].content;
  await env.DB.prepare("INSERT INTO questions (ts, mode, business, lang, text) VALUES (?1, ?2, ?3, ?4, ?5)")
    .bind(now.toISOString(), mode, mode === "demo" ? business : null, lang, redact(lastUser)).run();

  // --- ask Claude ---------------------------------------------------------------------
  const system: Anthropic.TextBlockParam[] = [
    {
      type: "text",
      text: mode === "about" ? aboutSystemPrompt(await loadFacts(env)) : demoSystemPrompt(business),
      cache_control: { type: "ephemeral" },
    },
    // After the cache breakpoint so switching language doesn't invalidate the cached prompt.
    { type: "text", text: languageInstruction(lang) },
  ];
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, ...(env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {}) });
  const convo: Anthropic.MessageParam[] = messages.map(m => ({ role: m.role, content: m.content }));
  const events: ChatEvent[] = [];
  let cost = 0, inTok = 0, outTok = 0;
  let reply = "";

  for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
    const res = await client.messages.create({
      model: env.MODEL,
      max_tokens: 1024, // demo replies are 1–4 sentences; a cap keeps spend predictable
      output_config: { effort: "low" },
      system,
      messages: convo,
      ...(mode === "demo" ? { tools: DEMO_TOOLS, tool_choice: { type: "auto" as const } } : {}),
    });
    const u = res.usage;
    const cw = u.cache_creation_input_tokens ?? 0, cr = u.cache_read_input_tokens ?? 0;
    cost += u.input_tokens * PRICE.input + cw * PRICE.input * 1.25 + cr * PRICE.input * 0.1 + u.output_tokens * PRICE.output;
    inTok += u.input_tokens + cw + cr;
    outTok += u.output_tokens;

    if (res.stop_reason === "refusal") { reply = ""; break; }
    const text = res.content.filter((b): b is Anthropic.TextBlock => b.type === "text").map(b => b.text).join("\n").trim();
    const toolUses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
    if (res.stop_reason !== "tool_use" || toolUses.length === 0 || round === MAX_TOOL_ROUNDS) { reply = text; break; }

    convo.push({ role: "assistant", content: res.content });
    convo.push({ role: "user", content: toolUses.map(t => runDemoTool(t, events)) });
  }

  await env.DB.prepare(
    `INSERT INTO usage_day (day, cost_usd, requests, input_tokens, output_tokens) VALUES (?1, ?2, 1, ?3, ?4)
     ON CONFLICT(day) DO UPDATE SET cost_usd = cost_usd + ?2, requests = requests + 1,
       input_tokens = input_tokens + ?3, output_tokens = output_tokens + ?4`,
  ).bind(day, cost, inTok, outTok).run();

  return json({ reply, events, session }, 200, cors);
}

// ---------------------------------------------------------------------------------------
// Demo tools: everything is simulated and nothing leaves the Worker.

const DEMO_TOOLS: Anthropic.Tool[] = [
  {
    name: "check_availability",
    description: "List the next open appointment slots (inspections, consults or site visits). Use when the visitor wants to book a time.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { preference: { type: "string", description: "The visitor's preferred day or time, or 'any'." } },
      required: ["preference"],
      additionalProperties: false,
    },
  },
  {
    name: "book_slot",
    description: "Book one of the slots returned by check_availability, once the visitor has chosen it and given a name and a phone number or email.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        slot: { type: "string", description: "The chosen slot, exactly as listed." },
        name: { type: "string" },
        contact: { type: "string", description: "Phone number or email." },
      },
      required: ["slot", "name", "contact"],
      additionalProperties: false,
    },
  },
  {
    name: "capture_lead",
    description: "Send the visitor's enquiry to the business owner (quote, appraisal, callback, or a question you can't answer).",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        name: { type: "string" },
        contact: { type: "string", description: "Phone number or email." },
        need: { type: "string", description: "One sentence: what they want." },
      },
      required: ["name", "contact", "need"],
      additionalProperties: false,
    },
  },
];

function runDemoTool(t: Anthropic.ToolUseBlock, events: ChatEvent[]): Anthropic.ToolResultBlockParam {
  const input = (t.input ?? {}) as Record<string, string>;
  const str = (k: string) => String(input[k] ?? "").slice(0, 120);
  let content: string;
  switch (t.name) {
    case "check_availability": {
      const slots = nextSlots();
      events.push({ type: "slots", slots });
      content = JSON.stringify({ slots });
      break;
    }
    case "book_slot": {
      const ref = `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      events.push({ type: "booked", slot: str("slot"), name: str("name"), contact: mask(str("contact")), ref });
      content = JSON.stringify({ confirmed: true, ref, note: "Demo booking: nothing was really booked or sent." });
      break;
    }
    case "capture_lead": {
      events.push({ type: "lead", name: str("name"), contact: mask(str("contact")), need: str("need") });
      content = JSON.stringify({ sent: true, note: "Demo: the owner would get this by SMS and email. Nothing was really sent." });
      break;
    }
    default:
      return { type: "tool_result", tool_use_id: t.id, content: "Unknown tool", is_error: true };
  }
  return { type: "tool_result", tool_use_id: t.id, content };
}

/** Three plausible upcoming weekday slots, relative to today (UTC). */
function nextSlots(): string[] {
  const out: string[] = [];
  const times = ["10:00 am", "2:30 pm", "4:00 pm"];
  const d = new Date();
  while (out.length < 3) {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = d.getUTCDay();
    if (wd === 0) continue; // closed Sundays
    out.push(`${d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })}, ${times[out.length]}`);
  }
  return out;
}

// ---------------------------------------------------------------------------------------
// Helpers

function validateMessages(raw: unknown): ChatTurn[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_TURNS) return null;
  const out: ChatTurn[] = [];
  for (let i = 0; i < raw.length; i++) {
    const m = raw[i] as { role?: unknown; content?: unknown };
    const role = i % 2 === 0 ? "user" : "assistant";
    if (m?.role !== role || typeof m.content !== "string") return null;
    const content = m.content.trim();
    if (!content || (role === "user" && content.length > MAX_USER_CHARS) || content.length > 4000) return null;
    out.push({ role, content });
  }
  return out[out.length - 1].role === "user" ? out : null;
}

let factsCache: { text: string; at: number } | null = null;
async function loadFacts(env: Env): Promise<string> {
  if (factsCache && Date.now() - factsCache.at < 60 * 60 * 1000) return factsCache.text;
  const res = await fetch(env.FACTS_URL, { cf: { cacheTtl: 3600 } } as RequestInit);
  if (!res.ok) throw new Error(`facts fetch failed: ${res.status}`);
  const text = JSON.stringify(await res.json()); // canonical, so the cached prompt prefix stays identical
  factsCache = { text, at: Date.now() };
  return text;
}

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
const PHONE = /\+?\d[\d\s().-]{6,}\d/g;
const redact = (s: string) => s.replace(EMAIL, "[email]").replace(PHONE, "[phone]").slice(0, MAX_USER_CHARS);
const mask = (s: string) => (s.length <= 4 ? "••••" : `${"•".repeat(Math.min(8, s.length - 3))}${s.slice(-3)}`);

async function sha256(s: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/=+$/, "");
}

async function signSession(secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_S;
  const payload = `${exp}.${crypto.randomUUID()}`;
  return `${payload}.${await hmac(secret, payload)}`;
}

async function verifySession(token: string, secret: string): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [exp, id, sig] = parts;
  if (Number(exp) < Date.now() / 1000) return false;
  return (await hmac(secret, `${exp}.${id}`)) === sig;
}

async function verifyTurnstile(token: string, ip: string, secret: string): Promise<boolean> {
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}
