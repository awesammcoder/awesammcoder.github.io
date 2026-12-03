import { useState } from "react";
import { ARCHIVE } from "../data/work";

const INITIAL = 12;

export default function Archive() {
  const [all, setAll] = useState(false);
  const rows = all ? ARCHIVE : ARCHIVE.slice(0, INITIAL);
  return (
    <section className="section" id="archive">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Archive</span>
            <h2>Everything else I've built</h2>
          </div>
          <p>Smaller tools, libraries, experiments and earlier client work, newest first.</p>
        </div>
        <table className="archive">
          <thead>
            <tr><th>Year</th><th>Project</th><th>What it is</th><th className="stack">Built with</th></tr>
          </thead>
          <tbody>
            {rows.map(a => (
              <tr key={a.name}>
                <td>{a.year}</td>
                <td className="name">
                  {a.slug ? <a href={`#/work/${a.slug}`}>{a.name}</a>
                    : a.url ? <a href={a.url} target="_blank" rel="noreferrer">{a.name} ↗</a>
                    : a.name}
                </td>
                <td>{a.what}</td>
                <td className="stack">{a.stack}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {ARCHIVE.length > INITIAL && (
          <button className="btn archive-toggle" onClick={() => setAll(v => !v)}>
            {all ? "Show less" : `Show all ${ARCHIVE.length}`}
          </button>
        )}
      </div>
    </section>
  );
}
