import { useMemo, useState } from "react";
import { CASE_STUDIES } from "../data/work";
import { CATEGORY_LABELS, Category, CaseStudy } from "../data/types";

const FILTERS: ("all" | Category)[] = ["all", "ai", "casino", "fintech", "realtime", "web", "mobile"];

function Feature({ c }: { c: CaseStudy }) {
  const shot = c.shots[0];
  return (
    <a className="feature" href={`#/work/${c.slug}`}>
      <div className={`media${shot?.mobile ? " phone" : ""}`}>
        {shot && <img src={shot.src} alt={shot.caption} loading="lazy" />}
      </div>
      <div className="body">
        <div className="meta"><span>{c.client}</span><span>·</span><span>{c.years}</span></div>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <ul>{c.highlights.slice(0, 3).map(h => <li key={h}>{h}</li>)}</ul>
        <div className="chips">{c.stack.slice(0, 6).map(s => <span className="chip" key={s}>{s}</span>)}</div>
        <span className="more">Read the case study →</span>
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
        <div className="meta">{c.client} · {c.years}</div>
        <h4>{c.title}</h4>
        <p>{c.tagline}</p>
        <div className="chips">{c.stack.slice(0, 4).map(s => <span className="chip" key={s}>{s}</span>)}</div>
      </div>
    </a>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const list = useMemo(
    () => CASE_STUDIES.filter(c => filter === "all" || c.categories.includes(filter)),
    [filter],
  );
  const featured = filter === "all" ? list.filter(c => c.featured) : [];
  const rest = filter === "all" ? list.filter(c => !c.featured) : list;

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>Systems I've designed, built and run</h2>
          </div>
          <p>
            Most of this is private client code, so each case study shows the real app running locally with demo
            data. I'm happy to walk you through any of them on a call.
          </p>
        </div>

        <div className="filters" role="tablist">
          {FILTERS.map(f => (
            <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)} role="tab" aria-selected={filter === f}>
              {f === "all" ? "All work" : CATEGORY_LABELS[f]}
            </button>
          ))}
        </div>

        {featured.length > 0 && <div className="featured">{featured.map(c => <Feature key={c.slug} c={c} />)}</div>}
        {rest.length > 0 && <div className="cards">{rest.map(c => <Card key={c.slug} c={c} />)}</div>}
      </div>
    </section>
  );
}
