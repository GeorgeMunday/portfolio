"use client";
import { useState } from "react";
import { SKILLS, SKILL_GROUPS } from "@/lib/data";
import ShowAll from "./ShowAll";

const TOP = SKILLS.slice(0, 6);
// Tabs only for groups that have a skill in the list, like the profile filter pills.
const TABS = ["All", ...Object.keys(SKILL_GROUPS).filter((g) => TOP.some(([s]) => SKILL_GROUPS[g].includes(s)))];

// "Documentation Tracker, Random Dashboard and 1 more project", the way profile skills read.
const usedIn = (ps: string[]) =>
  ps.length <= 2 ? ps.join(" and ") : `${ps[0]}, ${ps[1]} and ${ps.length - 2} more project${ps.length > 3 ? "s" : ""}`;

const REPO = "M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.06 1.06A2.49 2.49 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.49 2.49 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z";

export default function Skills({ expanded = false }: { expanded?: boolean }) {
  const [tab, setTab] = useState("All");
  const list = tab === "All" ? TOP : TOP.filter(([s]) => SKILL_GROUPS[tab].includes(s));
  return (
    <section className="card" id="skills"><div className="sec"><h2>Skills</h2>
      <div className="ht skt" role="group" aria-label="Filter skills">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <div>
        <ShowAll key={tab} n={3} expanded={expanded} label={`Show all ${list.length} skills →`} items={list.map(([s, ps]) => (
          <div className="skr" key={s}>
            <h3>{s}</h3>
            <div className="su">
              <span className="si" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d={REPO} /></svg></span>
              <span>{usedIn(ps)}</span>
            </div>
            <div className="su sc">{ps.length} project{ps.length > 1 ? "s" : ""} on GitHub</div>
          </div>
        ))} />
      </div>
    </div></section>
  );
}
