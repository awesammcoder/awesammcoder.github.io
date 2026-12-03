// English UI strings. fr.ts and zh.ts must have exactly the same shape
// (the Dict type enforces it). "{name}"-style placeholders are filled by fmt().
export const en = {
  meta: {
    title: "Sammuel Apa · AI Integration Engineer & Full-Stack Developer",
    caseTitle: "{title} · Case study · Sammuel Apa",
  },
  nav: {
    ai: "AI",
    services: "Services",
    work: "Work",
    experience: "Experience",
    contact: "Contact",
    resume: "Resume",
    hire: "Hire me",
    menu: "Menu",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    language: "Language",
  },
  hero: {
    status: "Available for AI & full-stack projects: remote, worldwide",
    h1Before: "I build ",
    h1Em: "AI agents & integrations",
    h1After: " that do real work, on systems that can't go down.",
    lede:
      "I'm {name}, an AI integration engineer and full-stack developer with {years}+ years of shipping production software. I put Claude and OpenAI to work inside real products (agents with guardrails, MCP servers, AI editors, voice assistants) on top of the real-time, high-stakes systems I've built for casinos, fintech and live sports data.",
    ctaCall: "Book a free call →",
    ctaAi: "See my AI work",
    badgeSub: "Works in your time zone",
    statYears: "years shipping production software",
    statProjects: "projects in this portfolio",
    statAi: "AI-powered projects shipped",
    statCountries: "countries: PH, KH, TH, US and AU teams",
    workedWith: "Worked with",
  },
  ai: {
    eyebrow: "✦ AI engineering",
    title: "AI that does real work, safely, in production",
    intro:
      "Most teams have stopped asking whether to use AI. Now they ask who can ship it without breaking things. Here's where the field is heading, and what I've already built for each trend.",
    toolbox: "AI toolbox",
    trends: [
      {
        tag: "Agents",
        title: "Agentic workflows",
        why: "Models that take actions (triage, review, run playbooks), not just chat.",
        proofs: [
          { text: "LifeOS: ATHENA and TARA agents with tool calling over goals, budgets, calendars and documents", slug: "lifeos" },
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
          { text: "LifeOS: phone calls placed through Twilio only after the user approves", slug: "lifeos" },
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
          { text: "Semantic search over users' uploaded documents with pgvector in LifeOS", slug: "lifeos" },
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
    ] as { tag: string; title: string; why: string; proofs: { text: string; slug?: string }[] }[],
  },
  services: {
    eyebrow: "What I do",
    title: "How I can help your business",
    intro:
      "Hire me for a whole product or to strengthen your team. Either way you get one developer who handles the full stack, deployment and the late-night \"it's down\" calls.",
    items: [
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
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Systems I've designed, built and run",
    intro:
      "Most of this is private client code, so each case study shows the real app running locally with demo data. I'm happy to walk you through any of them on a call.",
    all: "All work",
    readCase: "Read the case study →",
    categories: {
      casino: "Casino & Gaming",
      fintech: "Fintech & Wallets",
      realtime: "Real-time & Streaming",
      web: "Web Apps & Platforms",
      ai: "AI & Developer Tools",
      mobile: "Mobile & PWA",
    },
  },
  caseStudy: {
    allWork: "← All work",
    notFound: "Project not found",
    client: "Client",
    role: "Role",
    stack: "Stack",
    industry: "Industry",
    problem: "The problem",
    built: "What I built",
    highlights: "Engineering highlights",
    codebase: "Codebase",
    private: "private",
    public: "public",
    links: "Links",
    similarTitle: "Need something similar?",
    similarText: "I can walk you through this system and talk about yours.",
    bookCall: "Book a call",
    defaultNote: "Screenshots show the real application running locally with demo data. No customer data is shown.",
    next: "Next: {title} →",
  },
  archive: {
    eyebrow: "Archive",
    title: "Everything else I've built",
    intro: "Smaller tools, libraries, experiments and earlier client work.",
    project: "Project",
    what: "What it is",
    builtWith: "Built with",
    showAll: "Show all {n}",
    showLess: "Show less",
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I've worked",
    intro: "Product companies, agencies and in-house IT teams in the Philippines, Cambodia, Thailand, the US and Australia.",
  },
  testimonial: { eyebrow: "What clients say" },
  contact: {
    eyebrow: "Let's work together",
    title: "Have a system to build or rescue?",
    intro:
      "Tell me what you're working on: a new product, a legacy app nobody wants to touch, or a team that needs a senior full-stack developer. I usually reply within one business day.",
    calendly: "📅 Book a 30-min call on Calendly",
    hours: "remote, overlapping US, EU, Australia & APAC hours",
    name: "Your name",
    email: "Email",
    message: "What are you building?",
    ok: "Thanks, your message is on its way. I'll get back to you soon.",
    bad: "Something went wrong. Please email me directly.",
    sending: "Sending…",
    send: "Send message →",
  },
  footer: {
    built: "Built with React + Vite.",
    note: "Screens in case studies use demo data. Client code stays private.",
  },
};

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<typeof en>;
