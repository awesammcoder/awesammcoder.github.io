import { useEffect, useState } from "react";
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
import { PERSONAL_INFO } from "./constants/config";
import "./assets/styles/site.scss";
import { LangProvider, useLang } from "./i18n";

type Mode = "dark" | "light";

const initialMode = (): Mode => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch { /* storage blocked */ }
  return "dark";
};

function Shell() {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>(initialMode);
  const route = useHashRoute();

  useEffect(() => {
    try { localStorage.setItem("theme", mode); } catch { /* storage blocked */ }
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
        ) : (
          <>
            <Hero />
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
