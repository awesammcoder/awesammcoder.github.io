// English UI strings. fr.ts and zh.ts must have exactly the same shape
// (the Dict type enforces it). "{name}"-style placeholders are filled by fmt().
export const en = {
  meta: {
    title: "Sammuel Apa · AI Integration Engineer & Full-Stack Developer",
    caseTitle: "{title} · Case study · Sammuel Apa",
  },
  nav: {
    business: "For business",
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
  business: {
    eyebrow: "For small businesses",
    title: "Stop losing enquiries after hours.",
    intro:
      "I set up AI assistants, online booking and quote tools for small businesses in the US and Australia, so every enquiry gets an instant answer and lands in your calendar or inbox. Built and live in about a week.",
    offers: [
      {
        ico: "✦",
        title: "AI enquiry assistant",
        text: "Answers questions about your services, prices and availability 24/7 from your own information, collects contact details, and hands hot leads to you by email or SMS.",
      },
      {
        ico: "▦",
        title: "Online booking & intake",
        text: "Clients pick a time, fill in intake or quote details (photos included) and get an instant confirmation. Connects to Google or Outlook calendars, Calendly, and HealthEngine/Boulevard-style tools where possible.",
      },
      {
        ico: "⚡",
        title: "Workflow automation",
        text: "Enquiries into your CRM (HubSpot etc.), auto-replies, invoice and QuickBooks syncing, reminders: the repetitive admin, done by software.",
      },
    ],
    howTitle: "How it works",
    steps: ["15-min call", "Fixed quote", "Live in ~7 days", "14 days of free tweaks"],
    packagesEyebrow: "Fixed-price packages",
    packagesTitle: "Pick a starting point",
    packages: {
      quickFix: {
        name: "Quick Fix",
        includes: ["Fix broken contact forms and buttons", "Add a booking link or quote form", "Auto-reply email so every enquiry gets an answer"],
      },
      assistant: {
        name: "AI Enquiry Assistant",
        includes: ["Assistant trained on your website and FAQs", "Lead capture: name, contact details and what they need", "Hand-off to you by email or SMS", "14 days of free tweaks"],
      },
      booking: {
        name: "Booking + Automation",
        includes: ["Online booking or intake flow", "Calendar or CRM integration", "Automatic confirmations and reminders", "14 days of free tweaks"],
      },
    },
    popular: "Most popular",
    from: "From {price}",
    terms: "fixed price · ~7 days",
    priceNote: "Prices in USD. Your price is fixed before any work starts.",
    ctaTitle: "Want to see what this looks like for your business?",
    ctaCall: "Book a free call",
    ctaEmail: "Email {email}",
    trust: "Working hours overlap with Australia; evening calls for US clients.",
  },
  industries: {
    back: "← For small businesses",
    examplesTitle: "What I'd build for you",
    recommended: "Recommended package",
    items: {
      "real-estate": {
        name: "Real estate agencies",
        title: "Answer every property enquiry, even at 10pm.",
        intro:
          "Buyers, sellers and tenants enquire after hours and on weekends, and the first agent to reply usually gets the appointment. An AI assistant replies instantly, books inspections and passes you qualified leads.",
        examples: [
          { title: "24/7 listing enquiries", text: "Answers questions about listings, price guides and inspection times from your own data, then collects name, phone and budget." },
          { title: "Inspection & showing booking", text: "Buyers pick an open-home or private inspection slot that syncs to your calendar, with automatic reminders." },
          { title: "Appraisal requests", text: "Sellers request an appraisal with their property details, and you get a ready-to-call lead by email or SMS." },
        ],
        package: "assistant",
      },
      clinics: {
        name: "Clinics & med spas",
        title: "Fill your appointment book while the front desk is closed.",
        intro:
          "Patients look for answers and appointments in the evening. Give them instant replies and online intake, so your team starts the day with booked consults instead of voicemails.",
        examples: [
          { title: "New-patient intake", text: "Intake forms are completed online before the first visit and sent straight to your team." },
          { title: "Consult booking", text: "Patients pick a time that fits your schedule, connected to your calendar or booking tool where possible." },
          { title: "After-hours FAQs", text: "Fees, rebates, preparation instructions and directions are answered from your own information; anything clinical goes to your staff." },
        ],
        package: "booking",
      },
      trades: {
        name: "Trades & home services",
        title: "Turn missed calls into booked jobs.",
        intro:
          "When you're on the tools you can't answer the phone, and customers who can't reach you call the next business. Capture every enquiry and quote request automatically.",
        examples: [
          { title: "Quote requests with photos", text: "Customers describe the job and upload photos, so you can price it before the site visit." },
          { title: "Site-visit booking", text: "Customers choose a time window that fits your schedule, with SMS or email reminders." },
          { title: "Emergency triage", text: "Urgent jobs are flagged and sent to your phone straight away; routine ones wait in your inbox." },
        ],
        package: "booking",
      },
    } as Record<string, { name: string; title: string; intro: string; examples: { title: string; text: string }[]; package: string }>,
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
          { text: "AI life-planning platform: personal and business agents with tool calling over goals, budgets, calendars and documents", slug: "ai-operating-system" },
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
          { text: "AI life-planning platform: phone calls placed through Twilio only after the user approves", slug: "ai-operating-system" },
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
          { text: "Semantic search over users' uploaded documents with pgvector", slug: "ai-operating-system" },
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
