"use client";
import { useState } from "react";
import { ACCOUNTS, CAL_START, COMMITS, LINKS, type AccountKey } from "@/lib/data";
import ShowAll from "./ShowAll";

const MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const lvl = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 7 ? 2 : n < 15 ? 3 : 4);
const day = (i: number) => { const d = new Date(CAL_START + "T12:00:00"); d.setDate(d.getDate() + i); return d; };

const weeks = Math.ceil(ACCOUNTS.p.days.length / 7);
const months = Array.from({ length: weeks }, (_, w) => {
  const m = day(w * 7).getMonth();
  return w < weeks - 2 && (w === 0 || day((w - 1) * 7).getMonth() !== m) ? MN[m] : "";
});

export default function Activity({ expanded = false }: { expanded?: boolean }) {
  const [cur, setCur] = useState<AccountKey>("c");
  const A = ACCOUNTS[cur], D = A.days;
  let run = 0, best = 0;
  for (const n of D) { run = n ? run + 1 : 0; best = Math.max(best, run); }
  const stats: [string | number, string][] = [
    [D.filter(Boolean).length, "active days"],
    [`${best} day${best === 1 ? "" : "s"}`, "longest streak"],
    [Math.max(...D), "busiest day"],
  ];

  return (
    <section className="card" id="activity"><div className="sec"><h2>Activity</h2>
      <div className="sub"><b style={{ color: "var(--ink)" }}>{D.reduce((a, b) => a + b, 0).toLocaleString("en-GB")}</b> GitHub contributions in the last year</div>
      <div className="ht" role="group" aria-label="Which GitHub account">
        {(["c", "p", "w"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={cur === k} onClick={() => setCur(k)}>{ACCOUNTS[k].n}</button>
        ))}
      </div>
      <div className="hmw">
        <div className="hm-m" aria-hidden="true">{months.map((m, i) => <span key={i}>{m}</span>)}</div>
        <div className="hm" role="img" aria-label="Contribution calendar for the last year">
          {D.map((n, i) => <i key={i} className={`l${lvl(n)}`} title={`${n} contribution${n === 1 ? "" : "s"} on ${day(i).toDateString()}`} />)}
        </div>
      </div>
      <div className="hm-k" aria-hidden="true">Less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> More</div>
      <div className="hs">{stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
      <p className="hn">{A.note}</p>
      {cur !== "w" && (
        <div>
          <h3 className="rh">Commits by repository <small style={{ fontWeight: 400, color: "var(--mute)" }}>personal account</small></h3>
          <ShowAll n={5} expanded={expanded} label={`Show all ${COMMITS.length} repositories →`} items={COMMITS.map(([r, o, n]) => (
            <div className="cr" key={r}><a href={`https://github.com/${o}/${r}`} target="_blank" rel="noreferrer" title={`${o}/${r}`}>{r}</a><div className="b"><i style={{ width: `${(n / COMMITS[0][2]) * 100}%` }} /></div><span>{n}</span></div>
          ))} />
        </div>
      )}
      <div className="gl"><a href={LINKS.github} target="_blank" rel="noreferrer">Personal GitHub ↗</a><a href={LINKS.githubWork} target="_blank" rel="noreferrer">Work GitHub ↗</a></div>
    </div></section>
  );
}
