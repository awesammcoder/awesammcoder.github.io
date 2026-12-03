import { WORK_EXPERIENCE } from "../constants/config";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Experience</span>
            <h2>Where I've worked</h2>
          </div>
          <p>Product companies, agencies and in-house IT teams in the Philippines, Cambodia, Thailand, the US and Australia.</p>
        </div>
        <div className="timeline">
          {WORK_EXPERIENCE.map(j => (
            <div className="job" key={j.company + j.date}>
              <div className="when">{j.date}<br />{j.location}</div>
              <div>
                <h3>{j.title} <span className="co">· {j.company}</span></h3>
                <p>{j.description}</p>
                <ul>{j.highlights.slice(0, 3).map(h => <li key={h}>{h}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
