import { useEffect, useState } from "react";
import { RESUME } from "../constants/config";
import { LANGS, useLang } from "../i18n";

type Props = { mode: "dark" | "light"; onToggle: () => void };

export default function Nav({ mode, onToggle }: Props) {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links: [string, string][] = [
    [t.nav.business, "#business"],
    [t.nav.ai, "#ai"],
    [t.nav.services, "#services"],
    [t.nav.work, "#work"],
    [t.nav.experience, "#experience"],
    [t.nav.contact, "#contact"],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="dot" aria-hidden />
          devstudiolabs.com
        </a>
        <nav className={`links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href={RESUME.downloadUrl} target="_blank" rel="noreferrer">{t.nav.resume}</a>
          <a className="btn primary" href="#contact" style={{ marginLeft: 8, padding: "8px 16px", color: "var(--accent-ink)" }}>
            {t.nav.hire}
          </a>
        </nav>
        <div style={{ display: "flex", gap: 8 }}>
          <div className="lang-switch" role="group" aria-label={t.nav.language}>
            {LANGS.map(l => (
              <button key={l.code} className={lang === l.code ? "on" : ""} onClick={() => setLang(l.code)} lang={l.html} aria-pressed={lang === l.code}>
                {l.label}
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={onToggle} aria-label={mode === "dark" ? t.nav.toLight : t.nav.toDark}>
            {mode === "dark" ? "☀" : "☾"}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(o => !o)} aria-label={t.nav.menu} aria-expanded={open}>
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
