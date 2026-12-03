import { createContext, ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react";
import { en, Dict } from "./en";
import { fr } from "./fr";
import { zh } from "./zh";
import { CONTENT_FR } from "./content.fr";
import { CONTENT_ZH } from "./content.zh";
import type { ArchiveItem, CaseStudy } from "../data/types";
import type { ContentOverlay } from "./content.types";

export type Lang = "en" | "fr" | "zh";
export const LANGS: { code: Lang; label: string; html: string }[] = [
  { code: "en", label: "EN", html: "en" },
  { code: "fr", label: "FR", html: "fr" },
  { code: "zh", label: "中文", html: "zh-Hans" },
];

const DICTS: Record<Lang, Dict> = { en, fr, zh };
const CONTENT: Partial<Record<Lang, ContentOverlay>> = { fr: CONTENT_FR, zh: CONTENT_ZH };

const initialLang = (): Lang => {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "en" || q === "fr" || q === "zh") return q;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "fr" || saved === "zh") return saved;
  } catch { /* storage blocked */ }
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("fr")) return "fr";
  if (nav.startsWith("zh")) return "zh";
  return "en";
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: en });

export function LangProvider({ children }: { children: ReactNode }) {
  // English for the server render and the first client render (matches the
  // prerendered HTML); the visitor's language is applied right after mount.
  const [lang, setLang] = useState<Lang>("en");
  const loaded = useRef(false);
  useEffect(() => {
    const l = initialLang();
    if (l !== "en") setLang(l);
  }, []);
  useEffect(() => {
    if (loaded.current) {
      try { localStorage.setItem("lang", lang); } catch { /* storage blocked */ }
    }
    loaded.current = true;
    document.documentElement.lang = LANGS.find(l => l.code === lang)!.html;
    document.title = DICTS[lang].meta.title;
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang, t: DICTS[lang] }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Fill "{key}" placeholders. */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));

/** Case study with text fields replaced by the current language's overlay, when present. */
export function localizeCase(c: CaseStudy, lang: Lang): CaseStudy {
  const o = CONTENT[lang]?.cases[c.slug];
  if (!o) return c;
  return {
    ...c,
    ...o,
    built: o.built ?? c.built,
    highlights: o.highlights ?? c.highlights,
    shots: c.shots.map((s, i) => ({ ...s, caption: o.captions?.[i] ?? s.caption })),
  };
}

export function localizeArchive(a: ArchiveItem, lang: Lang): ArchiveItem {
  const what = CONTENT[lang]?.archive[a.name];
  return what ? { ...a, what } : a;
}

export function localizeJob<T extends { company: string; title: string; description: string; highlights: string[]; location: string }>(j: T, lang: Lang): T {
  const o = CONTENT[lang]?.experience[j.company];
  return o ? { ...j, ...o } : j;
}
