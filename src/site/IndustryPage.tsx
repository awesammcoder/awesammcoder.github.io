import { useEffect } from "react";
import { useLang } from "../i18n";
import { BusinessCta, Packages } from "./SmallBusiness";
import DemoChat from "./DemoChat";

export default function IndustryPage({ industry }: { industry: string }) {
  const { t } = useLang();
  const ind = t.industries.items[industry];

  useEffect(() => {
    if (!ind) { window.location.replace("#business"); return; }
    window.scrollTo(0, 0);
    document.title = `${ind.name} · ${t.meta.title}`;
    return () => { document.title = t.meta.title; };
  }, [ind, t]);

  if (!ind) return null;

  return (
    <article className="wrap case industry">
      <a className="back" href="#business">{t.industries.back}</a>
      <span className="eyebrow" style={{ display: "flex" }}>{ind.name}</span>
      <h1>{ind.title}</h1>
      <p className="lede">{ind.intro}</p>

      <h2 className="examples-title">{t.industries.examplesTitle}</h2>
      <div className="offers">
        {ind.examples.map((e, i) => (
          <div className="service" key={e.title}>
            <div className="ico" aria-hidden>{i + 1}</div>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </div>
        ))}
      </div>

      <DemoChat business={industry as "real-estate" | "clinics" | "trades"} />

      <div className="how">
        <span className="how-title">{t.business.howTitle}</span>
        <ol>{t.business.steps.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol>
      </div>

      <Packages highlight={ind.package} />
      <BusinessCta />
    </article>
  );
}
