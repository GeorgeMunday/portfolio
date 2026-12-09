"use client";
import { useState } from "react";
import { PROJECTS, isLive, type Project } from "@/lib/data";

// Filters: a few by kind, then the stacks used by more than one project.
const STACKS = ["Next.js", "TypeScript", "MongoDB", "React", "Rust"];
const FILTERS: [string, (p: Project) => boolean][] = [
  ["All", () => true],
  ["Live sites", isLive],
  ["Made with AI", (p) => !!p.ai],
  ...STACKS.map((s): [string, (p: Project) => boolean] => [s, (p) => p.s.includes(s)]),
];

const codeOf = (p: Project) => p.code ?? (isLive(p) ? undefined : p.u);

export default function ProjectCatalog() {
  const [f, setF] = useState("All");
  const list = PROJECTS.filter(FILTERS.find(([n]) => n === f)![1]);
  const stats: [number | string, string][] = [
    [PROJECTS.length, "projects shipped"],
    [PROJECTS.filter(isLive).length, "live sites"],
    [PROJECTS[PROJECTS.length - 1].w, "first launch"],
    [PROJECTS[0].w, "latest launch"],
  ];

  return (
    <>
      <section className="card"><div className="sec" style={{ paddingBottom: 20 }}>
        <div className="hs" style={{ marginTop: 0 }}>{stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
      </div></section>

      <section className="card"><div className="sec" style={{ paddingBottom: 20 }}>
        <h2>All projects</h2>
        <div className="ht" role="group" aria-label="Filter projects">
          {FILTERS.map(([n]) => <button key={n} type="button" aria-pressed={f === n} onClick={() => setF(n)}>{n}</button>)}
        </div>
        <p className="hn" aria-live="polite">{list.length} project{list.length === 1 ? "" : "s"}</p>
        <div className="pc">
          {list.map((p) => {
            const code = codeOf(p);
            return (
              <article className="pcc" key={p.t}>
                <div className="pch"><h3>{p.t}</h3><span>{p.w}</span></div>
                {p.ai && <span className="tag">Made with AI</span>}
                <p>{p.d}</p>
                <div className="cst">{p.s.map((s) => <span key={s}>{s}</span>)}</div>
                <div className="pcl">
                  {isLive(p) && <a className="btn p" href={p.u} target="_blank" rel="noreferrer">Live site ↗</a>}
                  {code && <a className="btn" href={code} target="_blank" rel="noreferrer">Code ↗</a>}
                  {!code && <span className="pcn">Private repo</span>}
                </div>
              </article>
            );
          })}
        </div>
      </div></section>
    </>
  );
}
