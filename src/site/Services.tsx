const SERVICES = [
  {
    ico: "✦",
    title: "AI agents & integration",
    text: "Claude and OpenAI working inside your product and operations: agents that take actions, AI features users rely on, and the guardrails that keep them safe and affordable.",
    items: ["Claude API, Agent SDK & OpenAI", "MCP servers & tool use", "Approvals, evals & cost control"],
  },
  {
    ico: "⚡",
    title: "Real-time systems",
    text: "Live dashboards, scoreboards, chat and notifications that update in milliseconds and recover on their own when the network drops.",
    items: ["WebSockets / Socket.IO", "WebRTC & live video", "Hardware & device integration"],
  },
  {
    ico: "▦",
    title: "Business platforms & back offices",
    text: "Admin consoles, inventory and audit trails, role-based access and reports: the tools your staff use all day.",
    items: ["Casino & hospitality ops", "Wallets, ledgers & payments", "Multi-language (EN / 中文 / ខ្មែរ)"],
  },
  {
    ico: "◱",
    title: "Web & mobile apps",
    text: "Fast, installable apps for customers and staff, including offline-first PWAs that keep working with no signal.",
    items: ["React, Next.js, Vue", "PWA, Ionic, React Native", "Chrome extensions & Electron"],
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">What I do</span>
            <h2>How I can help your business</h2>
          </div>
          <p>
            Hire me for a whole product or to strengthen your team. Either way you get one developer who handles
            the full stack, deployment and the late-night "it's down" calls.
          </p>
        </div>
        <div className="services">
          {SERVICES.map(s => (
            <div className="service" key={s.title}>
              <div className="ico" aria-hidden>{s.ico}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
