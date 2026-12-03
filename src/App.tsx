import { useEffect, useRef, useState } from "react";
import { useHashRoute } from "./hooks/useHashRoute";
import Nav from "./site/Nav";
import Hero from "./site/Hero";
import Services from "./site/Services";
import AiFocus from "./site/AiFocus";
import Work from "./site/Work";
import Archive from "./site/Archive";
import Experience from "./site/Experience";
import Testimonial from "./site/Testimonial";
import Contact from "./site/Contact";
import CaseStudyPage from "./site/CaseStudyPage";
import SmallBusiness from "./site/SmallBusiness";
import IndustryPage from "./site/IndustryPage";
import { PERSONAL_INFO } from "./constants/config";
import "./assets/styles/site.scss";
import { LangProvider, useLang } from "./i18n";

type Mode = "dark" | "light";

const savedMode = (): Mode | null => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch { /* storage blocked */ }
  return null;
};

function Shell() {
  const { t } = useLang();
  // "dark" for the server render and first client render; the saved theme is applied after mount.
  const [mode, setMode] = useState<Mode>("dark");
  const loaded = useRef(false);
  const route = useHashRoute();

  useEffect(() => {
    const saved = savedMode();
    if (saved && saved !== "dark") setMode(saved);
  }, []);

  useEffect(() => {
    if (loaded.current) {
      try { localStorage.setItem("theme", mode); } catch { /* storage blocked */ }
    }
    loaded.current = true;
    document.body.style.background = mode === "dark" ? "#0b0d12" : "#f7f7fa";
  }, [mode]);

  // Section anchors (#work, #contact…) scroll on the home page; when coming
  // back from a case study the section mounts first, so scroll after render.
  useEffect(() => {
    if (route.page === "home" && route.section) {
      requestAnimationFrame(() => document.getElementById(route.section!)?.scrollIntoView());
    }
  }, [route]);

  return (
    <div className={`site ${mode}-mode`}>
      <Nav mode={mode} onToggle={() => setMode(m => (m === "dark" ? "light" : "dark"))} />
      <main>
        {route.page === "work" ? (
          <CaseStudyPage slug={route.slug} />
        ) : route.page === "for" ? (
          <IndustryPage industry={route.industry} />
        ) : (
          <>
            <Hero />
            <SmallBusiness />
            <AiFocus />
            <Services />
            <Work />
            <Testimonial />
            <Archive />
            <Experience />
            <Contact />
          </>
        )}
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. {t.footer.built}</span>
          <span>{t.footer.note}</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return <LangProvider><Shell /></LangProvider>;
}
