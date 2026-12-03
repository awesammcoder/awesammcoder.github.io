import { useEffect, useState } from "react";
import { PERSONAL_INFO, RESUME } from "../constants/config";

const LINKS: [string, string][] = [
  ["AI", "#ai"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

type Props = { mode: "dark" | "light"; onToggle: () => void };

export default function Nav({ mode, onToggle }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
          {PERSONAL_INFO.name}
        </a>
        <nav className={`links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
          {LINKS.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href={RESUME.downloadUrl} target="_blank" rel="noreferrer">Resume</a>
          <a className="btn primary" href="#contact" style={{ marginLeft: 8, padding: "8px 16px", color: "var(--accent-ink)" }}>
            Hire me
          </a>
        </nav>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="icon-btn" onClick={onToggle} aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
            {mode === "dark" ? "☀" : "☾"}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
