export type Category = "casino" | "fintech" | "realtime" | "web" | "ai" | "mobile";

export const CATEGORY_LABELS: Record<Category, string> = {
  casino: "Casino & Gaming",
  fintech: "Fintech & Wallets",
  realtime: "Real-time & Streaming",
  web: "Web Apps & Platforms",
  ai: "AI & Developer Tools",
  mobile: "Mobile & PWA",
};

export type Shot = {
  src: string;
  caption: string;
  /** Phone-sized screenshot: rendered in a narrow frame instead of full width. */
  mobile?: boolean;
};

export type RepoRef = {
  name: string;
  url?: string;
  /** Private client code: shown as a label, not a link. */
  private?: boolean;
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** One line under the title on cards. */
  tagline: string;
  client: string;
  industry: string;
  categories: Category[];
  years: string;
  role: string;
  summary: string;
  problem: string;
  built: string[];
  highlights: string[];
  stack: string[];
  shots: Shot[];
  repos?: RepoRef[];
  links?: { label: string; url: string }[];
  featured?: boolean;
  /** Short disclaimer shown under the gallery, e.g. "Screens use demo data". */
  note?: string;
};

export type ArchiveItem = {
  name: string;
  year: string;
  what: string;
  stack: string;
  url?: string;
  slug?: string;
};
