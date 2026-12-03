/** Translated text for data in src/data/work.ts and WORK_EXPERIENCE. Anything missing falls back to English. */
export type CaseText = {
  title?: string;
  tagline?: string;
  client?: string;
  industry?: string;
  role?: string;
  summary?: string;
  problem?: string;
  built?: string[];
  highlights?: string[];
  /** Same order as the case study's `shots`. */
  captions?: string[];
  note?: string;
};

export type ContentOverlay = {
  /** Keyed by case-study slug. */
  cases: Record<string, CaseText>;
  /** Keyed by ArchiveItem.name → translated `what`. */
  archive: Record<string, string>;
  /** Keyed by WORK_EXPERIENCE company. */
  experience: Record<string, { title?: string; description?: string; highlights?: string[]; location?: string }>;
};
