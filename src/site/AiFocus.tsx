// "Where AI is heading → what I've already shipped". Every proof point links to
// a case study or names a real project; nothing here is aspirational.
type Proof = { text: string; slug?: string };
type Trend = { tag: string; title: string; why: string; proofs: Proof[] };

const TRENDS: Trend[] = [
  {
    tag: "Agents",
    title: "Agentic workflows",
    why: "Models that take actions (triage, review, run playbooks), not just chat.",
    proofs: [
      { text: "chat-pilot: an agent desk that triages GitHub, Slack and WhatsApp and runs Claude Code playbooks", slug: "chat-pilot" },
      { text: "voice-claude: Claude Agent SDK assistant with custom tools and parallel helper agents", slug: "voice-claude" },
      { text: "How It Works Studio: multi-agent pipeline that plans, builds and renders 3D explainer videos", slug: "how-it-works-studio" },
    ],
  },
  {
    tag: "MCP",
    title: "Model Context Protocol & tool use",
    why: "The emerging standard for plugging AI assistants into your own systems and data.",
    proofs: [
      { text: "mcp-hub: self-hosted MCP servers with OAuth that work as claude.ai connectors on web and mobile", slug: "mcp-hub" },
      { text: "chat-pilot's MCP server exposes its event watcher to any Claude session", slug: "chat-pilot" },
    ],
  },
  {
    tag: "Guardrails",
    title: "Human-in-the-loop & safety in code",
    why: "Businesses need AI that can't act without approval, with an audit trail.",
    proofs: [
      { text: "Approvals queue tied to the exact commit SHA, dry-run and pause switches", slug: "chat-pilot" },
      { text: "Prepare → confirm tokens that expire, so nothing is sent without an explicit yes", slug: "mcp-hub" },
      { text: "Voice-confirmed writes through a PreToolUse hook", slug: "voice-claude" },
    ],
  },
  {
    tag: "Product AI",
    title: "AI features inside real products",
    why: "Users expect AI built into the workflow, not bolted on.",
    proofs: [
      { text: "AI editor that interviews the user and designs an invitation website", slug: "devstudiolabs-invitations" },
      { text: "Screenshot-to-song import using Claude vision", slug: "easychords" },
      { text: "Semantic email routing that replaces brittle filter rules", slug: "aifilter" },
      { text: "Live multilingual Twitch chat translation and replies", slug: "jabberwocky" },
    ],
  },
  {
    tag: "LLMOps",
    title: "Cost, reliability & evaluation",
    why: "Moving from demo to production means model routing, budgets and tests.",
    proofs: [
      { text: "Haiku / Sonnet / Opus tiering with per-call cost logging and a hard daily budget cap", slug: "devstudiolabs-invitations" },
      { text: "LLM-as-judge PR reviewer that scores scope drift against the ticket" },
      { text: "Playwright and integration test suites gating every AI-assisted change", slug: "card-custody" },
    ],
  },
  {
    tag: "Multimodal",
    title: "Voice, vision & local models",
    why: "Speech, images and on-device models are now part of everyday apps.",
    proofs: [
      { text: "On-CPU Whisper speech-to-text, Piper voices, wake word and speaker verification", slug: "voice-claude" },
      { text: "Local neural TTS narration and Blender rendering driven by an AI pipeline", slug: "how-it-works-studio" },
      { text: "Machine-learning features with TensorFlow and PyTorch in production at Lihao International" },
    ],
  },
];

const TOOLBOX = [
  "Claude API", "Claude Agent SDK", "Claude Code", "MCP", "OpenAI API", "Prompt engineering",
  "LLM-as-judge", "Whisper", "Piper TTS", "openWakeWord", "TensorFlow", "PyTorch",
];

export default function AiFocus() {
  return (
    <section className="section ai" id="ai">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">✦ AI engineering</span>
            <h2>AI that does real work, safely, in production</h2>
          </div>
          <p>
            Most teams have stopped asking whether to use AI. Now they ask who can ship it without breaking things.
            Here's where the field is heading, and what I've already built for each trend.
          </p>
        </div>
        <div className="trends">
          {TRENDS.map(t => (
            <div className="trend" key={t.title}>
              <span className="tag">{t.tag}</span>
              <h3>{t.title}</h3>
              <p className="why">{t.why}</p>
              <ul>
                {t.proofs.map(p => (
                  <li key={p.text}>
                    {p.slug ? <a href={`#/work/${p.slug}`}>{p.text} →</a> : p.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="toolbox">
          <span>AI toolbox</span>
          {TOOLBOX.map(t => <span className="chip" key={t}>{t}</span>)}
        </div>
      </div>
    </section>
  );
}
