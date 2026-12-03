import { CALENDLY, PACKAGES, PERSONAL_INFO } from "../constants/config";
import { fmt, useLang } from "../i18n";
import DemoChat from "./DemoChat";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Packages + call-to-action; also reused at the bottom of each industry page. */
export function Packages({ highlight }: { highlight?: string }) {
  const { t } = useLang();
  const b = t.business;
  return (
    <div className="packages" id="pricing">
      <span className="eyebrow">{b.packagesEyebrow}</span>
      <h3 className="packages-title">{b.packagesTitle}</h3>
      <div className="package-grid">
        {PACKAGES.map(p => {
          const pk = b.packages[p.id];
          const hot = highlight ? highlight === p.id : "popular" in p && p.popular;
          return (
            <div className={`package${hot ? " hot" : ""}`} key={p.id}>
              {hot && <span className="badge">{highlight ? t.industries.recommended : b.popular}</span>}
              <h4>{pk.name}</h4>
              <div className="price">{fmt(b.from, { price: usd(p.price) })}</div>
              <div className="terms">{b.terms}</div>
              <ul>{pk.includes.map(i => <li key={i}>{i}</li>)}</ul>
              <a className={`btn${hot ? " primary" : ""}`} href={CALENDLY.businessUrl} target="_blank" rel="noreferrer">{b.ctaCall} →</a>
            </div>
          );
        })}
      </div>
      <p className="price-note">{b.priceNote}</p>
    </div>
  );
}

export function BusinessCta() {
  const { t } = useLang();
  const b = t.business;
  return (
    <div className="biz-cta">
      <h3>{b.ctaTitle}</h3>
      <div className="ctas">
        <a className="btn primary" href={CALENDLY.businessUrl} target="_blank" rel="noreferrer">{b.ctaCall} →</a>
        <a className="btn" href={`mailto:${PERSONAL_INFO.email}`}>{fmt(b.ctaEmail, { email: PERSONAL_INFO.email })}</a>
      </div>
      <p className="trust">{b.trust}</p>
    </div>
  );
}

export default function SmallBusiness() {
  const { t } = useLang();
  const b = t.business;
  const inds = Object.entries(t.industries.items);
  return (
    <section className="section business" id="business">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{b.eyebrow}</span>
            <h2>{b.title}</h2>
          </div>
          <p>{b.intro}</p>
        </div>

        <div className="offers">
          {b.offers.map(o => (
            <div className="service" key={o.title}>
              <div className="ico" aria-hidden>{o.ico}</div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>

        <div className="how">
          <span className="how-title">{b.howTitle}</span>
          <ol>{b.steps.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol>
        </div>

        <DemoChat />

        <div className="industry-links">
          {inds.map(([id, ind]) => <a key={id} className="chip" href={`#/for/${id}`}>{ind.name} →</a>)}
        </div>

        <Packages />
        <BusinessCta />
      </div>
    </section>
  );
}
