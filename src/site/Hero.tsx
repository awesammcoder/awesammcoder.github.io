import { PERSONAL_INFO, SOCIAL_LINKS, CALENDLY } from "../constants/config";
import { CASE_STUDIES, ARCHIVE, CLIENTS } from "../data/work";

export default function Hero() {
  const shipped = CASE_STUDIES.length + ARCHIVE.filter(a => !a.slug).length;

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="grid">
          <div>
            <span className="status"><i aria-hidden /> Available for new projects: remote, worldwide</span>
            <h1>
              I build the software that <em>keeps operations running</em>, in real time.
            </h1>
            <p className="lede">
              I'm {PERSONAL_INFO.name}, a full-stack developer with {PERSONAL_INFO.yearsOfExperience}+ years of
              shipping systems that can't go down: casino floor and dealer apps, digital wallets, live video and
              scoreboards, back offices, and AI-powered tools. I take a project from first sketch to production
              and support it once it's live.
            </p>
            <div className="ctas">
              <a className="btn primary" href={CALENDLY.url} target="_blank" rel="noreferrer">Book a free call →</a>
              <a className="btn" href="#work">See my work</a>
            </div>
            <div className="socials">
              <a href={SOCIAL_LINKS.github.url} target="_blank" rel="noreferrer">GitHub</a>
              <a href={SOCIAL_LINKS.linkedin.url} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
            </div>
          </div>
          <div className="portrait">
            <img src={PERSONAL_INFO.profileImage} alt={PERSONAL_INFO.name} />
            <div className="badge"><b>{PERSONAL_INFO.location}</b>Works in your time zone</div>
          </div>
        </div>

        <div className="stats">
          <div><b>{PERSONAL_INFO.yearsOfExperience}+</b><span>years shipping production software</span></div>
          <div><b>{shipped}+</b><span>projects in this portfolio</span></div>
          <div><b>5</b><span>countries: PH, KH, TH, US and AU teams</span></div>
          <div><b>24/7</b><span>systems built for live operations</span></div>
        </div>

        <div className="clients">
          <span>Worked with</span>
          {CLIENTS.map(c => <b key={c}>{c}</b>)}
        </div>
      </div>
    </section>
  );
}
