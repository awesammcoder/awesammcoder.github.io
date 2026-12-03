import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { CASE_STUDIES } from "../data/work";
import { CALENDLY } from "../constants/config";

export default function CaseStudyPage({ slug }: { slug: string }) {
  const idx = CASE_STUDIES.findIndex(c => c.slug === slug);
  const c = CASE_STUDIES[idx];
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (c) document.title = `${c.title} · Case study · Sammuel Apa`;
    return () => { document.title = "Sammuel Apa · AI Integration Engineer & Full-Stack Developer"; };
  }, [c]);

  if (!c) {
    return (
      <div className="wrap case">
        <a className="back" href="#work">← All work</a>
        <h1>Project not found</h1>
      </div>
    );
  }

  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
  const [hero, ...rest] = c.shots;

  return (
    <article className="wrap case">
      <a className="back" href="#work">← All work</a>
      <span className="eyebrow" style={{ display: "flex" }}>{c.industry}</span>
      <h1>{c.title}</h1>
      <p className="lede">{c.summary}</p>

      <div className="case-meta">
        <div><small>Client</small>{c.client}</div>
        <div><small>Role</small>{c.role}</div>
        <div><small>Stack</small>{c.stack.slice(0, 3).join(", ")}</div>
        <div><small>Industry</small>{c.industry}</div>
      </div>

      {hero && (
        <div className={`case-hero${hero.mobile ? " phone" : ""}`} onClick={() => setOpen(0)}>
          <img src={hero.src} alt={hero.caption} />
        </div>
      )}

      <div className="case-body">
        <div>
          <section>
            <h2>The problem</h2>
            <p>{c.problem}</p>
          </section>
          <section>
            <h2>What I built</h2>
            <ul>{c.built.map(b => <li key={b}>{b}</li>)}</ul>
          </section>
          <section>
            <h2>Engineering highlights</h2>
            <ul>{c.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          </section>
        </div>
        <aside>
          <div className="box">
            <h4>Stack</h4>
            <div className="chips">{c.stack.map(s => <span className="chip" key={s}>{s}</span>)}</div>
          </div>
          {c.repos && c.repos.length > 0 && (
            <div className="box">
              <h4>Codebase</h4>
              {c.repos.map(r => (
                <div className="repo" key={r.name}>
                  {r.url && !r.private ? <a href={r.url} target="_blank" rel="noreferrer">{r.name}</a> : <b>{r.name}</b>}
                  <span>{r.private ? "private" : "public"}</span>
                </div>
              ))}
            </div>
          )}
          {c.links && c.links.length > 0 && (
            <div className="box">
              <h4>Links</h4>
              {c.links.map(l => (
                <div className="repo" key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a></div>
              ))}
            </div>
          )}
          <div className="box">
            <h4>Need something similar?</h4>
            <p style={{ fontSize: "0.92rem", marginBottom: 14 }}>I can walk you through this system and talk about yours.</p>
            <a className="btn primary" href={CALENDLY.url} target="_blank" rel="noreferrer">Book a call</a>
          </div>
        </aside>
      </div>

      {rest.length > 0 && (
        <div className="gallery">
          {rest.map((s, i) => (
            <figure key={s.src}>
              <div className={`frame${s.mobile ? " phone" : ""}`} onClick={() => setOpen(i + 1)}>
                <img src={s.src} alt={s.caption} loading="lazy" />
              </div>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <p className="case-note">{c.note ?? "Screenshots show the real application running locally with demo data. No customer data is shown."}</p>

      <div className="next-case">
        <a href="#work" className="btn">← All work</a>
        {next && next.slug !== c.slug && <a href={`#/work/${next.slug}`} className="btn">Next: {next.title} →</a>}
      </div>

      <Lightbox
        open={open >= 0}
        index={Math.max(open, 0)}
        close={() => setOpen(-1)}
        slides={c.shots.map(s => ({ src: s.src, alt: s.caption, description: s.caption }))}
      />
    </article>
  );
}
