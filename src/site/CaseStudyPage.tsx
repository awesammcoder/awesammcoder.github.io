import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { CASE_STUDIES } from "../data/work";
import { CALENDLY } from "../constants/config";
import { fmt, localizeCase, useLang } from "../i18n";

export default function CaseStudyPage({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const cs = t.caseStudy;
  const idx = CASE_STUDIES.findIndex(c => c.slug === slug);
  const c = idx >= 0 ? localizeCase(CASE_STUDIES[idx], lang) : undefined;
  const [open, setOpen] = useState(-1);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  useEffect(() => {
    if (c) document.title = fmt(t.meta.caseTitle, { title: c.title });
    return () => { document.title = t.meta.title; };
  }, [c, t]);

  if (!c) {
    return (
      <div className="wrap case">
        <a className="back" href="#work">{cs.allWork}</a>
        <h1>{cs.notFound}</h1>
      </div>
    );
  }

  const next = localizeCase(CASE_STUDIES[(idx + 1) % CASE_STUDIES.length], lang);
  const [hero, ...rest] = c.shots;

  return (
    <article className="wrap case">
      <a className="back" href="#work">{cs.allWork}</a>
      <span className="eyebrow" style={{ display: "flex" }}>{c.industry}</span>
      <h1>{c.title}</h1>
      <p className="lede">{c.summary}</p>

      <div className="case-meta">
        <div><small>{cs.client}</small>{c.client}</div>
        <div><small>{cs.role}</small>{c.role}</div>
        <div><small>{cs.stack}</small>{c.stack.slice(0, 3).join(", ")}</div>
        <div><small>{cs.industry}</small>{c.industry}</div>
      </div>

      {hero && (
        <div className={`case-hero${hero.mobile ? " phone" : ""}`} onClick={() => setOpen(0)}>
          <img src={hero.src} alt={hero.caption} />
        </div>
      )}

      <div className="case-body">
        <div>
          <section>
            <h2>{cs.problem}</h2>
            <p>{c.problem}</p>
          </section>
          <section>
            <h2>{cs.built}</h2>
            <ul>{c.built.map(b => <li key={b}>{b}</li>)}</ul>
          </section>
          <section>
            <h2>{cs.highlights}</h2>
            <ul>{c.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          </section>
        </div>
        <aside>
          <div className="box">
            <h4>{cs.stack}</h4>
            <div className="chips">{c.stack.map(s => <span className="chip" key={s}>{s}</span>)}</div>
          </div>
          {c.repos && c.repos.length > 0 && (
            <div className="box">
              <h4>{cs.codebase}</h4>
              {c.repos.map(r => (
                <div className="repo" key={r.name}>
                  {r.url && !r.private ? <a href={r.url} target="_blank" rel="noreferrer">{r.name}</a> : <b>{r.name}</b>}
                  <span>{r.private ? cs.private : cs.public}</span>
                </div>
              ))}
            </div>
          )}
          {c.links && c.links.length > 0 && (
            <div className="box">
              <h4>{cs.links}</h4>
              {c.links.map(l => (
                <div className="repo" key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a></div>
              ))}
            </div>
          )}
          <div className="box">
            <h4>{cs.similarTitle}</h4>
            <p style={{ fontSize: "0.92rem", marginBottom: 14 }}>{cs.similarText}</p>
            <a className="btn primary" href={CALENDLY.url} target="_blank" rel="noreferrer">{cs.bookCall}</a>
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
      <p className="case-note">{c.note ?? cs.defaultNote}</p>

      <div className="next-case">
        <a href="#work" className="btn">{cs.allWork}</a>
        {next && next.slug !== c.slug && <a href={`#/work/${next.slug}`} className="btn">{fmt(cs.next, { title: next.title })}</a>}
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
