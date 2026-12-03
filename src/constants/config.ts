import imgAwesammcoder from "../assets/images/personal/awesammcoder-memoji.webp";
import imgTuxxFetch1 from "../assets/images/projects/tuxx-fetch-1.png";
import imgTuxxFetch2 from "../assets/images/projects/tuxx-fetch-2.png";
import imgChatPilot from "../assets/images/projects/chat-pilot-1.png";
import imgVoiceClaude from "../assets/images/projects/voice-claude-1.png";
import imgEasychords1 from "../assets/images/projects/easychords-1.png";
import imgEasychords2 from "../assets/images/projects/easychords-2.png";
import imgSalaryLedger1 from "../assets/images/projects/salary-ledger-1.png";
import imgSalaryLedger2 from "../assets/images/projects/salary-ledger-2.png";
import imgParakeet from "../assets/images/projects/parakeet.png";
import imgAifilter from "../assets/images/projects/aifilter.png";
import imgJabberwocky from "../assets/images/projects/jabberwocky.png";
import imgVamp from "../assets/images/projects/vamp.png";
import imgPg1 from "../assets/images/projects/pg-1.png";
import imgPg2 from "../assets/images/projects/pg-2.png";
import imgCms2 from "../assets/images/projects/cms-2.png";
import imgCms1 from "../assets/images/projects/cms-1.png";
import imgWalletApp from "../assets/images/projects/wallet-app.png";
import imgExpenses from "../assets/images/projects/expenses.png";
import imgFreightCalculator from "../assets/images/projects/freight-calculator.png";

// Start of professional experience — May 2017, the iFormatLogic IT Solutions role
// in WORK_EXPERIENCE below. Month is 0-indexed, so 4 = May.
const CAREER_START = new Date(2017, 4, 1);

// Completed years since CAREER_START, so the site never advertises a year that
// hasn't finished yet and never goes stale.
const completedYearsSince = (start: Date): number => {
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const monthsIntoYear = now.getMonth() - start.getMonth();
  if (monthsIntoYear < 0 || (monthsIntoYear === 0 && now.getDate() < start.getDate())) {
    years -= 1;
  }
  return years;
};

// Personal Information
export const PERSONAL_INFO = {
  name: "Sammuel Apa",
  title: "AI Integration Engineer & Full-Stack Developer",
  subtitle: "AI Integration Specialist | Real-Time Application Expert",
  email: "samm@devstudiolabs.com",
  // Region only — no phone number and no street address is published.
  location: "Pampanga, Philippines",
  profileImage: imgAwesammcoder,
  yearsOfExperience: completedYearsSince(CAREER_START),
};

// Social Media Links
export const SOCIAL_LINKS = {
  github: {
    username: "awesammcoder",
    url: "https://github.com/awesammcoder",
  },
  linkedin: {
    username: "sammuelapa",
    url: "https://www.linkedin.com/in/sammuelapa/",
  },
};

// Website Information
export const WEBSITE_INFO = {
  title: "Sammuel Apa - Full Stack JavaScript Developer | React, Next.js, Node.js Expert",
  description: `Full Stack JavaScript Developer with ${PERSONAL_INFO.yearsOfExperience}+ years experience. Expert in React, Next.js, Vue.js, Node.js, AI integration (Claude API, ChatGPT), and real-time applications. Available for hire.`,
  keywords: "full stack developer, javascript developer, react developer, nextjs developer, nodejs developer, AI integration, WebRTC, remote developer philippines, sammuel apa",
  url: "https://devstudiolabs.com/",
  ogImage: "https://devstudiolabs.com/images/personal/awesammcoder-avatar.jpg",
};

// Resume/CV
export const RESUME = {
  downloadUrl: "/resume.pdf",
  fileName: "Sammuel_Apa_Resume",
};

// Calendly Booking
export const CALENDLY = {
  url: "https://calendly.com/awesammcoder/work-opportunities",
  // Business-owner CTAs. Swap for the 15-min "Project chat — Devstudiolabs" event once it exists.
  businessUrl: "https://calendly.com/awesammcoder/work-opportunities",
};

// AI demo chat (worker/). The site key is public by design; the secret lives in the Worker.
// Override both locally with VITE_DEMO_CHAT_URL / VITE_TURNSTILE_SITE_KEY.
export const DEMO_CHAT = {
  endpoint: import.meta.env.VITE_DEMO_CHAT_URL || "https://demo.devstudiolabs.com/api/chat",
  // Public Turnstile site key (devstudiolabs.com widget). Empty = chat box hidden.
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAGeDuhJUfjmoRGZg",
};

// Fixed-price packages for small businesses (USD). Names and contents are in src/i18n (business.packages).
export const PACKAGES = [
  { id: "quickFix", price: 400 },
  { id: "assistant", price: 1200, popular: true },
  { id: "booking", price: 1800 },
] as const;

// Contact Form
export const CONTACT_FORM = {
  formspreeEndpoint: "https://formspree.io/f/xdkypwzj",
};

// Work Experience
export const WORK_EXPERIENCE = [
  {
    year: "2026",
    date: "January 2026 - Present",
    title: "Full Stack Developer",
    company: "AI life-planning startup",
    location: "Remote",
    description: "AI agents, TypeScript monorepo (Hono, Next.js 16, Expo), PostgreSQL + Prisma, pgvector, Twilio, Stripe",
    highlights: [
      "Extended the platform's two AI agents with tool calling, including Twilio phone calls behind user approval",
      "Shipped the invitation campaign site end to end in 11 languages with bot protection",
      "Hardened security across OAuth, invites and Google sign-in; added a Playwright E2E job to CI",
    ],
  },
  {
    year: "2024",
    date: "April 2024 - December 2025",
    title: "Full Stack JavaScript Developer",
    company: "Studio Corsair",
    location: "San Francisco, CA (Remote)",
    website: "https://studiocorsair.com",
    description: "React, Next.js, Node.js, AI Integration (Claude, ChatGPT), WebSockets, BullMQ, GitHub Actions CI/CD",
    highlights: [
      "Reduced deployment time by 40% through GitHub Actions CI/CD implementation",
      "Integrated Claude and ChatGPT APIs to build AI-powered features",
      "Built real-time communication features using WebSockets and Socket.IO",
      "Managed task queues processing 10,000+ daily tasks using BullMQ and TaskForce",
      "Collaborated with cross-functional teams using ReactJS, ExpressJS, Node.js, and TypeScript",
    ],
  },
  {
    year: "2023",
    date: "October 2023 - April 2024",
    title: "IT Manager/Fullstack Developer",
    company: "1001 Technology Solutions",
    location: "Chiang Mai, Thailand",
    description: "Team Leadership, Full Stack Development, Vue.js, React Native, Laravel, DevOps Implementation",
    highlights: [
      "Aligned technology strategy with business goals to drive operational efficiency",
      "Led end-to-end development of scalable full-stack solutions",
      "Managed development team and project timelines",
      "Built web and mobile applications using ExpressJS, NodeJS, VueJS, React Native, Expo, Laravel, and WordPress",
      "Implemented DevOps practices and deployment strategies",
    ],
  },
  {
    year: "2019",
    date: "May 2019 - October 2023",
    title: "Asst. IT Manager/Full Stack Developer",
    company: "Lihao International Ltd. Co",
    location: "Sihanoukville, Cambodia",
    description: "Infrastructure Management, Full Stack Development, Machine Learning (TensorFlow, PyTorch), Server Administration",
    highlights: [
      "Led development team creating in-house full stack applications for web and mobile",
      "Set up and managed server infrastructure (cloud and on-premise) including LoadBalancer, Apache, Nginx, and Reverse Proxy",
      "Built applications using ExpressJS, NodeJS, VueJS, ReactJS, C#, Laravel, and CodeIgniter",
      "Incorporated Machine Learning features using TensorFlow and PyTorch",
      "Ensured system integrity and smooth data operations",
    ],
  },
  {
    year: "2018",
    date: "November 2018 - May 2019",
    title: "Software Developer",
    company: "Saver6.com Inc.",
    location: "Olongapo City, Philippines",
    description: "Mobile App Development (React Native, Expo, Cordova, Ionic), Laravel, React.js",
    highlights: [
      "Designed and developed new full stack applications from scratch",
      "Upgraded legacy mobile apps using Expo.io, React Native, Cordova, and Ionic",
      "Built web applications using Laravel and ReactJS",
      "Implemented modern technologies to enhance functionality and user experience",
    ],
  },
  {
    year: "2018",
    date: "February 2018 - November 2018",
    title: "Software Engineer II",
    company: "Cloudstaff Inc. & VAMP",
    location: "Pasig City, Philippines",
    description: "Elixir (Phoenix Framework), EmberJS, Instagram API Integration, Influencer Marketing Platform",
    highlights: [
      "Developed an influencer marketing platform connecting brands with social media influencers",
      "Built full stack application using Elixir (Phoenix Framework) and EmberJS",
      "Integrated Instagram API for seamless data synchronization",
      "Created seamless user experience for both brands and influencers",
    ],
  },
  {
    year: "2017",
    date: "May 2017 - February 2018",
    title: "Full Stack PHP Developer",
    company: "iFormatLogic IT Solutions",
    location: "Olongapo City, Philippines",
    description: "WordPress, CodeIgniter, Laravel, Magento, CSZCMS, Client Solutions",
    highlights: [
      "Developed and maintained full stack web applications for diverse clients",
      "Built custom solutions using WordPress, CodeIgniter, Magento, Laravel, and CSZCMS",
      "Collaborated with cross-functional teams to deliver IT solutions",
      "Enhanced system functionality and improved user experience",
    ],
  },
];

// Projects with multiple images
export const PROJECTS = [
  {
    id: "tuxx-fetch",
    title: "Tuxx, Fetch! – Click-to-Source Chrome Extension for React",
    description: "A published Chrome extension that turns any React dev server into a click-to-source surface: hold a key, click a component, and the editor opens on the exact line. It reads React fibers directly (_debugSource on React ≤18, _debugStack on React 19+), decodes source maps in the browser and launches cursor:// or vscode:// links, so nothing is added to the project: no Babel, Vite or SWC plugin and no REACT_EDITOR. A second mode is a framework-agnostic design inspector that shows typography, box model, colors and classes from getComputedStyle() on any page. Verified on React 19, Next.js 16 and Turbopack, with zero runtime dependencies.",
    images: [
      imgTuxxFetch1,
      imgTuxxFetch2,
    ],
    technologies: ["Chrome Extensions (MV3)", "JavaScript", "React Internals", "Source Maps", "Cloudflare Pages"],
    link: "https://tuxx.devstudiolabs.com",
  },
  {
    id: "chat-pilot",
    title: "chat-pilot – AI Agent Desk for GitHub, Slack and WhatsApp",
    description: "A desktop agent workspace that watches GitHub, Slack and WhatsApp for work aimed at me and acts on it behind safety gates enforced in code, not in prompts. An always-on Node daemon stores events, applies rules and keeps an audit log; a small Claude model (Haiku) triages each event's intent, and a background Claude Code session runs playbooks such as reviewing a requested PR and queuing an approval tied to the exact commit. The Electron app runs each tab as a Claude Code CLI session over stream-json, with inline permission prompts, an approvals queue, live event stream, rules editor and dry-run/pause switches. An MCP server exposes the watcher to any Claude session, and a browser extension feeds Slack and WhatsApp events. Zero npm dependencies beyond Electron.",
    images: [
      imgChatPilot,
    ],
    technologies: ["Node.js", "Electron", "Claude Code", "MCP", "Claude API (Haiku)", "Chrome Extensions (MV3)", "GitHub API"],
    link: "",
  },
  {
    id: "voice-claude",
    title: "voice-claude – Always-Listening Voice Assistant",
    description: "A hands-free, \"hey jarvis\" voice assistant for the desktop. Wake-word detection (openWakeWord) and a speaker-verification filter (TitaNet embeddings) make sure it only answers its owner; speech is transcribed locally with Whisper and replies are spoken with Piper TTS, all on CPU. The brain is the Claude Agent SDK with custom tools, including one that shows cards in a transparent, click-through GTK4/WebKit overlay. Reads run freely while writes are confirmed by voice through a PreToolUse hook, and helper agents run in parallel with live status pills. A nightly job keeps a knowledge graph of notes and projects fresh for context.",
    images: [
      imgVoiceClaude,
    ],
    technologies: ["Python", "Claude Agent SDK", "Whisper", "Piper TTS", "openWakeWord", "GTK4 / WebKit", "Speaker Verification"],
    link: "",
  },
  {
    id: "easychords",
    title: "EasyChords – Offline-First Chord Songbook PWA",
    description: "An offline-first chord songbook for musicians playing live. Song sheets live on the device in IndexedDB, so it works with no connectivity on stage. One-tap transposition to any key with a sharp/flat toggle, hands-free autoscroll with speed control, and guitar and piano diagrams for any chord. Songs are stored in a ChordPro-lite format with auto-reformatting of pasted sheets, alongside a searchable library, setlists with a performance mode, a standalone chord dictionary, adjustable sheet text size, optional AI screenshot import, and JSON export/import for backups.",
    images: [
      imgEasychords1,
      imgEasychords2,
    ],
    technologies: ["React", "Vite", "PWA", "Service Worker", "IndexedDB", "Claude API"],
    link: "https://chords.devstudiolabs.com",
  },
  {
    id: "salary-ledger",
    title: "Salary Ledger – Payment Tracking PWA",
    description: "Freelancers and contract workers lose track of which worked days have actually been paid for. This app logs each payment and the period it covers, then colours a calendar by day state — paid, partial, unpaid, received, or excused — and rolls the result into running totals for days covered versus days unpaid. Unpaid stretches are detected automatically and listed as date ranges, partial payments track the balance still owed, and amounts convert between USDT and PHP. Fully offline and installable, with no backend and no accounts — all data stays on the device.",
    images: [
      imgSalaryLedger1,
      imgSalaryLedger2,
    ],
    technologies: ["React", "Vite", "PWA", "Workbox", "IndexedDB"],
    link: "https://ledger.devstudiolabs.com",
  },
  {
    id: "parakeet",
    title: "Parakeet - Communication Platform for the Incarcerated",
    description: "A compassionate communication platform designed to help incarcerated individuals stay connected with their loved ones. It offers real-time messaging and select AI-powered features to support meaningful conversations and emotional connection. The system emphasizes accessibility, privacy, and ease of use—bridging the gap between confinement and the outside world through thoughtful design and scalable architecture.",
    images: [
      imgParakeet,
    ],
    technologies: ["React", "Next.js", "Claude API", "WebSockets"],
    link: "",
  },
  {
    id: "aifilter",
    title: "AIFilter – Semantic Email Filtering with AI",
    description: "A next-generation email filtering system that replaces rigid syntax rules with semantic intelligence. It understands the meaning behind messages to classify and route emails more accurately. Whether it's payment notifications or nuanced alerts, AIFilter adapts to context, sender variation, and phrasing—offering smarter automation for modern inboxes. Built for scalability and clarity, it showcases how AI can transform traditional workflows into intelligent systems.",
    images: [
      imgAifilter,
    ],
    technologies: ["ExpressJS", "React", "TailwindCSS", "TypeScript", "ChatGPT","Webhooks"],
    link: "https://aifilter.email",
  },
  {
    id: "jabberwokcy",
    title: "Jabberwocky – Real-Time Multilingual ChatBot for Twitch",
    description: "A real-time AI-powered chatbot designed to bridge language barriers in live Twitch streams. It listens to chat events, translates messages on the fly, and responds with natural, localized replies—enhancing accessibility and engagement for global audiences. The bot provides contextual understanding for accurate multilingual output, making streams more inclusive for international viewers.",
    images: [
      imgJabberwocky,
    ],
    technologies: ["ExpressJS", "OpenAI - ChatGPT", "Webhooks", "Google TranslateAPI", "Twitch API"],
    link: "",
  },
  {
    id: "vamp",
    title: "VAMP - Influencer Marketing Platform",
    description: "Full stack influencer marketing platform connecting brands with social media influencers. Features seamless data synchronization with social media platforms, campaign management, and analytics for both brands and content creators.",
    images: [
      imgVamp,
    ],
    technologies: ["Elixir", "Phoenix", "EmberJS", "Instagram API"],
    link: "https://vamp.com",
  },
  {
    id: "pickgoals",
    title: "Pickgoals - Goal Tracking Application",
    description: "Comprehensive goal tracking and management application. Features progress tracking, analytics, and social sharing capabilities to help users stay motivated and achieve their personal and professional objectives.",
    images: [
      imgPg1,
      imgPg2
    ],
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    link: "",
  },
  {
    id: "cms",
    title: "Casino Management System",
    description: "Full-featured content management system for casino operations. Includes rich text editing, media management, user roles, and SEO optimization tools. Designed for efficiency and scalability in managing complex casino workflows.",
    images: [
      imgCms2,
      imgCms1,
    ],
    technologies: ["Vue.js", "Node.js", "MongoDB"],
    link: "",
  },
  {
    id: "wallet-app",
    title: "Wallet App - Digital Wallet Solution",
    description: "Modern digital wallet application for secure financial transactions. Integrated with payment gateways for seamless user experience, featuring transaction history, balance management, and secure authentication.",
    images: [
      imgWalletApp
    ],
    technologies: ["React Native", "Expo", "Payment Gateway"],
    link: "",
  },
  {
    id: "expenses",
    title: "Expense Tracker",
    description: "Personal finance management application for tracking expenses and budgets. Features data visualization and export capabilities to help users understand their spending patterns and make informed financial decisions.",
    images: [
      imgExpenses
    ],
    technologies: ["React", "Express.js", "Chart.js"],
    link: "",
  },
  {
    id: "freight-calculator",
    title: "Freight Calculator",
    description: "Logistics calculation tool for freight and shipping costs. Integrates multiple carrier APIs for real-time pricing, enabling users to compare rates and choose the most cost-effective shipping options.",
    images: [
      imgFreightCalculator,
    ],
    technologies: ["Vue.js", "Laravel", "Carrier APIs"],
    link: "",
  },
];

// Technology Stack
export const TECH_STACK = {
  frontend: [
    "React",
    "Next.js",
    "Vue.js",
    "Svelte",
    "TypeScript",
    "JavaScript",
    "TailwindCSS",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "Laravel",
    "Phoenix (Elixir)",
  ],
  mobile: [
    "React Native",
    "Expo",
    "Cordova",
    "Ionic",
  ],
  devops: [
    "Docker",
    "Kubernetes",
    "AWS",
    "DigitalOcean",
    "Vercel",
    "GitHub Actions",
    "CircleCI",
  ],
  databases: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
  ],
  aiAndRealtime: [
    "Claude API",
    "ChatGPT",
    "Gemini AI",
    "n8n",
    "Zapier",
    "Socket.IO",
    "WebRTC",
    "WebSockets",
    "BullMQ",
  ],
};

// Testimonials
export const TESTIMONIALS = [
  {
    id: "studio-corsair",
    name: "Jordan Rejaud",
    company: "Studio Corsair's CEO",
    videoUrl: "/videos/jordan-rejaud.mp4",
    thumbnail: "", // Optional: Path to video thumbnail
    quote: "Sam is among the best programmers I’ve hired—any team would be lucky to have him.",
  },
  // Add more testimonials here as they become available
];
