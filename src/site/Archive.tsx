import { useState } from "react";
import { ARCHIVE } from "../data/work";
import { fmt, localizeArchive, useLang } from "../i18n";

const INITIAL = 12;

export default function Archive() {
  const { t, lang } = useLang();
  const a = t.archive;
  const [all, setAll] = useState(false);
  const rows = (all ? ARCHIVE : ARCHIVE.slice(0, INITIAL)).map(x => localizeArchive(x, lang));
  return (
    <section className="section" id="archive">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{a.eyebrow}</span>
            <h2>{a.title}</h2>
          </div>
          <p>{a.intro}</p>
        </div>
        <table className="archive">
          <thead>
            <tr><th>{a.project}</th><th>{a.what}</th><th className="stack">{a.builtWith}</th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.name}>
                <td className="name">
                  {r.slug ? <a href={`#/work/${r.slug}`}>{r.name}</a>
                    : r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.name} ↗</a>
                    : r.name}
                </td>
                <td>{r.what}</td>
                <td className="stack">{r.stack}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {ARCHIVE.length > INITIAL && (
          <button className="btn archive-toggle" onClick={() => setAll(v => !v)}>
            {all ? a.showLess : fmt(a.showAll, { n: ARCHIVE.length })}
          </button>
        )}
      </div>
    </section>
  );
}
