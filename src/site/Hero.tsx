import { PERSONAL_INFO, SOCIAL_LINKS, CALENDLY } from "../constants/config";
import { CASE_STUDIES, ARCHIVE, CLIENTS } from "../data/work";
import { fmt, useLang } from "../i18n";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  const shipped = CASE_STUDIES.length + ARCHIVE.filter(a => !a.slug).length;
  const aiProjects = CASE_STUDIES.filter(c => c.categories.includes("ai")).length;

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="grid">
          <div>
            <span className="status"><i aria-hidden /> {h.status}</span>
            <h1>{h.h1Before}<em>{h.h1Em}</em>{h.h1After}</h1>
            <p className="lede">{fmt(h.lede, { name: PERSONAL_INFO.name, years: PERSONAL_INFO.yearsOfExperience })}</p>
            <div className="ctas">
              <a className="btn primary" href={CALENDLY.url} target="_blank" rel="noreferrer">{h.ctaCall}</a>
              <a className="btn" href="#ai">{h.ctaAi}</a>
            </div>
            <div className="socials">
              <a href={SOCIAL_LINKS.github.url} target="_blank" rel="noreferrer">GitHub</a>
              <a href={SOCIAL_LINKS.linkedin.url} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
            </div>
          </div>
          <div className="portrait">
            <img src={PERSONAL_INFO.profileImage} alt={PERSONAL_INFO.name} />
            <div className="badge"><b>{PERSONAL_INFO.location}</b>{h.badgeSub}</div>
          </div>
        </div>

        <div className="stats">
          <div><b>{PERSONAL_INFO.yearsOfExperience}+</b><span>{h.statYears}</span></div>
          <div><b>{shipped}+</b><span>{h.statProjects}</span></div>
          <div><b>{aiProjects}</b><span>{h.statAi}</span></div>
          <div><b>5</b><span>{h.statCountries}</span></div>
        </div>

        <div className="clients">
          <span>{h.workedWith}</span>
          {CLIENTS.map(c => <b key={c}>{c}</b>)}
        </div>
      </div>
    </section>
  );
}
