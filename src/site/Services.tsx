import { useLang } from "../i18n";

export default function Services() {
  const { t } = useLang();
  const s = t.services;
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{s.eyebrow}</span>
            <h2>{s.title}</h2>
          </div>
          <p>{s.intro}</p>
        </div>
        <div className="services">
          {s.items.map(x => (
            <div className="service" key={x.title}>
              <div className="ico" aria-hidden>{x.ico}</div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <ul>{x.items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
