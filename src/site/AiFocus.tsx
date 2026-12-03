import { useLang } from "../i18n";

// "Where AI is heading → what I've already shipped". Every proof point links to
// a case study or names a real project; nothing here is aspirational.
const TOOLBOX = [
  "Claude API", "Claude Agent SDK", "Claude Code", "MCP", "OpenAI API", "Prompt engineering",
  "Whisper", "Piper TTS", "openWakeWord", "TensorFlow", "PyTorch",
];

export default function AiFocus() {
  const { t } = useLang();
  const a = t.ai;
  return (
    <section className="section ai" id="ai">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{a.eyebrow}</span>
            <h2>{a.title}</h2>
          </div>
          <p>{a.intro}</p>
        </div>
        <div className="trends">
          {a.trends.map(tr => (
            <div className="trend" key={tr.title}>
              <span className="tag">{tr.tag}</span>
              <h3>{tr.title}</h3>
              <p className="why">{tr.why}</p>
              <ul>
                {tr.proofs.map(p => (
                  <li key={p.text}>{p.slug ? <a href={`#/work/${p.slug}`}>{p.text} →</a> : p.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="toolbox">
          <span>{a.toolbox}</span>
          {TOOLBOX.map(x => <span className="chip" key={x}>{x}</span>)}
        </div>
      </div>
    </section>
  );
}
