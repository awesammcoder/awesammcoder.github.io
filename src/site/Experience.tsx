import { WORK_EXPERIENCE } from "../constants/config";
import { localizeJob, useLang } from "../i18n";

export default function Experience() {
  const { t, lang } = useLang();
  const e = t.experience;
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{e.eyebrow}</span>
            <h2>{e.title}</h2>
          </div>
          <p>{e.intro}</p>
        </div>
        <div className="timeline">
          {WORK_EXPERIENCE.map(raw => {
            const j = localizeJob(raw, lang);
            return (
              <div className="job" key={j.company + j.date}>
                <div className="when">{j.location}</div>
                <div>
                  <h3>{j.title} <span className="co">· {j.company}</span></h3>
                  <p>{j.description}</p>
                  <ul>{j.highlights.slice(0, 3).map(h => <li key={h}>{h}</li>)}</ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
