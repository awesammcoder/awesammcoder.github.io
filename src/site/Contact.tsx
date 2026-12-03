import { FormEvent, useState } from "react";
import { PERSONAL_INFO, CONTACT_FORM, CALENDLY, SOCIAL_LINKS } from "../constants/config";

export default function Contact() {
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
            <span className="eyebrow">Let's work together</span>
            <h2 style={{ marginTop: 10 }}>Have a system to build or rescue?</h2>
            <p>
              Tell me what you're working on: a new product, a legacy app nobody wants to touch, or a team that needs
              a senior full-stack developer. I usually reply within one business day.
            </p>
            <div className="direct">
              <a href={CALENDLY.url} target="_blank" rel="noreferrer">📅 Book a 30-min call on Calendly</a>
              <a href={`mailto:${PERSONAL_INFO.email}`}>✉ {PERSONAL_INFO.email}</a>
              <a href={SOCIAL_LINKS.linkedin.url} target="_blank" rel="noreferrer">in linkedin.com/in/{SOCIAL_LINKS.linkedin.username}</a>
              <span>📍 {PERSONAL_INFO.location}: remote, overlapping US, EU, Australia & APAC hours</span>
            </div>
          </div>
          <form className="form" onSubmit={submit} noValidate>
            <input className={err("name")} placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} aria-label="Your name" />
            <input className={err("email")} type="email" placeholder="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} aria-label="Email" />
            <textarea className={err("message")} placeholder="What are you building?" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} aria-label="Message" />
            {state === "ok" && <div className="msg ok">Thanks, your message is on its way. I'll get back to you soon.</div>}
            {state === "bad" && <div className="msg bad">Something went wrong. Please email me directly.</div>}
            <button className="btn primary" type="submit" disabled={state === "sending"} style={{ justifyContent: "center" }}>
              {state === "sending" ? "Sending…" : "Send message →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
