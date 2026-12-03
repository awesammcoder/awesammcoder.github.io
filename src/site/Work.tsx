import { useMemo, useState } from "react";
import { CASE_STUDIES } from "../data/work";
import { Category, CaseStudy } from "../data/types";
import { localizeCase, useLang } from "../i18n";

const FILTERS: ("all" | Category)[] = ["all", "ai", "casino", "fintech", "realtime", "web", "mobile"];

function Feature({ c, more }: { c: CaseStudy; more: string }) {
  const shot = c.shots[0];
  return (
    <a className="feature" href={`#/work/${c.slug}`}>
      <div className={`media${shot?.mobile ? " phone" : ""}`}>
        {shot && <img src={shot.src} alt={shot.caption} loading="lazy" />}
      </div>
      <div className="body">
        <div className="meta"><span>{c.client}</span><span>·</span><span>{c.industry}</span></div>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <ul>{c.highlights.slice(0, 3).map(h => <li key={h}>{h}</li>)}</ul>
        <div className="chips">{c.stack.slice(0, 6).map(s => <span className="chip" key={s}>{s}</span>)}</div>
        <span className="more">{more}</span>
      </div>
    </a>
  );
}

function Card({ c }: { c: CaseStudy }) {
  const shot = c.shots[0];
  return (
    <a className="card" href={`#/work/${c.slug}`}>
      <div className={`thumb${shot?.mobile ? " phone" : ""}${shot ? "" : " noimg"}`}>
        {shot ? <img src={shot.src} alt={shot.caption} loading="lazy" /> : <span aria-hidden>{c.stack[0]}</span>}
      </div>
      <div className="body">
        <div className="meta">{c.client}</div>
        <h4>{c.title}</h4>
        <p>{c.tagline}</p>
        <div className="chips">{c.stack.slice(0, 4).map(s => <span className="chip" key={s}>{s}</span>)}</div>
      </div>
    </a>
  );
}

export default function Work() {
  const { t, lang } = useLang();
  const w = t.work;
  const [filter, setFilter] = useState<"all" | Category>("all");
  const list = useMemo(
    () => CASE_STUDIES.filter(c => filter === "all" || c.categories.includes(filter)).map(c => localizeCase(c, lang)),
    [filter, lang],
  );
  const featured = filter === "all" ? list.filter(c => c.featured) : [];
  const rest = filter === "all" ? list.filter(c => !c.featured) : list;

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{w.eyebrow}</span>
            <h2>{w.title}</h2>
          </div>
          <p>{w.intro}</p>
        </div>

        <div className="filters" role="tablist">
          {FILTERS.map(f => (
            <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)} role="tab" aria-selected={filter === f}>
              {f === "all" ? w.all : w.categories[f]}
            </button>
          ))}
        </div>

        {featured.length > 0 && <div className="featured">{featured.map(c => <Feature key={c.slug} c={c} more={w.readCase} />)}</div>}
        {rest.length > 0 && <div className="cards">{rest.map(c => <Card key={c.slug} c={c} />)}</div>}
      </div>
    </section>
  );
}
