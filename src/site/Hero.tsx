import { PERSONAL_INFO, SOCIAL_LINKS, CALENDLY } from "../constants/config";
import { CASE_STUDIES, ARCHIVE, CLIENTS } from "../data/work";

export default function Hero() {
  const shipped = CASE_STUDIES.length + ARCHIVE.filter(a => !a.slug).length;
  const aiProjects = CASE_STUDIES.filter(c => c.categories.includes("ai")).length;

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="grid">
          <div>
            <span className="status"><i aria-hidden /> Available for AI & full-stack projects: remote, worldwide</span>
            <h1>
              I build <em>AI agents &amp; integrations</em> that do real work, on systems that can't go down.
            </h1>
            <p className="lede">
              I'm {PERSONAL_INFO.name}, an AI integration engineer and full-stack developer with{" "}
              {PERSONAL_INFO.yearsOfExperience}+ years of shipping production software. I put Claude and OpenAI to work
              inside real products (agents with guardrails, MCP servers, AI editors, voice assistants) on top of the
              real-time, high-stakes systems I've built for casinos, fintech and live sports data.
            </p>
            <div className="ctas">
              <a className="btn primary" href={CALENDLY.url} target="_blank" rel="noreferrer">Book a free call →</a>
              <a className="btn" href="#ai">See my AI work</a>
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
          <div><b>{aiProjects}</b><span>AI-powered projects shipped</span></div>
        </div>

        <div className="clients">
          <span>Worked with</span>
          {CLIENTS.map(c => <b key={c}>{c}</b>)}
        </div>
      </div>
    </section>
  );
}
