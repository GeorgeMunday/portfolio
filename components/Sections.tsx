import Link from "next/link";
import { LINKS, PINS, PROJECTS, span } from "@/lib/data";
import ShowAll from "./ShowAll";

export function About() {
  return (
    <section className="card about" id="about"><div className="sec"><h2>About</h2>
      <p>I build full-stack web apps with TypeScript, Next.js and MongoDB, and I like making them run on their own: scrapers on a schedule, daily automated rankings, a CLI that sets up new projects.</p>
      <p>I&apos;m a software engineering apprentice at Dedalus, a European healthcare software company, after a two-year internship there, and I&apos;m studying for a BSc (Hons) Software Engineering degree at Leeds Beckett University alongside it.</p>
      <div className="sk">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1l2.6 5.6 6 .7-4.5 4.1 1.2 6L10 14.5 4.7 17.4l1.2-6L1.4 7.3l6-.7z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        <div><strong>Top skills</strong><br /><span>TypeScript · Next.js · React · MongoDB · GitHub Actions</span></div>
      </div>
    </div></section>
  );
}

const ICON = {
  repo: "M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.06 1.06A2.49 2.49 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.49 2.49 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z",
  star: "M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z",
  fork: "M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z",
};
const Icon = ({ k }: { k: keyof typeof ICON }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={ICON[k]} /></svg>
);

export function Pinned() {
  return (
    <section className="card" id="pinned"><div className="sec"><h2>Pinned</h2><div className="sub">Pinned repositories on GitHub</div>
      <div className="pins">
        {PINS.map((p) => (
          <div className="pin" key={p.name}>
            <div className="pt"><Icon k="repo" /><a href={`${LINKS.github}/${p.name}`} target="_blank" rel="noreferrer">{p.name}</a><span className="pb">Public</span></div>
            <p>{p.d}</p>
            <div className="pm">
              {p.lang && <span><i style={{ background: p.color }} />{p.lang}</span>}
              {p.stars > 0 && <span><Icon k="star" />{p.stars}</span>}
              {p.forks > 0 && <span><Icon k="fork" />{p.forks}</span>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
            </div>
          </div>
        ))}
      </div>
      <a className="all" href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>See all repositories on GitHub →</a>
    </div></section>
  );
}

export function Experience() {
  return (
    <section className="card" id="experience"><div className="sec"><h2>Experience</h2>
      <div className="ents">
        <div className="ent"><span className="logo im"><img src="/dedalus.svg" alt="" /></span><div>
          <h3><a href="https://dedalus.eu" target="_blank" rel="noreferrer">Dedalus</a></h3><div className="d">2 roles · {span(2024, "present").split(" · ")[1]}</div>
          <div className="role"><h3>Software Engineering Apprentice</h3><div className="s">Apprenticeship</div><div className="d">{span(2026, "present")}</div>
            <p>Working as a software engineering apprentice while studying for a BSc (Hons) Software Engineering degree apprenticeship at Leeds Beckett University.</p>
            <div className="k"><b>Skills:</b> Healthcare software · Degree apprenticeship</div></div>
          <div className="role"><h3>Software Developer Intern</h3><div className="s">Internship</div><div className="d">{span(2024, 2026)}</div>
            <p>Gained hands-on experience at one of Europe&apos;s leading healthcare software companies. Contributed to internal development projects, worked within enterprise codebases, and collaborated with professional engineering teams on real production software.</p>
            <div className="k"><b>Skills:</b> Enterprise codebase · Team collaboration</div></div>
        </div></div>
        <div className="ent"><span className="logo im mc"><img src="/mcdonalds.svg" alt="" /></span><div>
          <h3>Crew Member</h3><div className="s"><a href="https://www.mcdonalds.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>McDonald&apos;s</a> · Part-time</div><div className="d">{span(2023, 2024)}</div>
          <p>Worked part-time alongside full-time studies. Developed strong customer service skills, adapted to a high-pressure environment, and showed consistent reliability and teamwork.</p>
          <div className="k"><b>Skills:</b> Customer service · Teamwork · Time management</div></div></div>
      </div>
      <div style={{ height: 12 }} />
    </div></section>
  );
}

export function Education() {
  return (
    <section className="card" id="education"><div className="sec"><h2>Education</h2>
      <div className="ents">
        <div className="ent"><span className="logo im"><img src="/leeds-beckett.png" alt="" /></span><div>
          <h3><a href="https://www.leedsbeckett.ac.uk" target="_blank" rel="noreferrer">Leeds Beckett University</a></h3>
          <div className="s">Bachelor of Science - BSc (Hons), Software Engineering (degree apprenticeship)</div><div className="d">2026 – present</div></div></div>
        <div className="ent"><span className="logo im"><img src="/york-college.png" alt="" /></span><div>
          <h3><a href="https://www.yorkcollege.ac.uk" target="_blank" rel="noreferrer">York College</a></h3>
          <div className="s">T Level, Computing and the Digital Environment</div><div className="d">Until 2026</div></div></div>
      </div>
      <div style={{ height: 12 }} />
    </div></section>
  );
}

export function Projects({ expanded = false }: { expanded?: boolean }) {
  return (
    <section className="card" id="projects"><div className="sec"><h2>Projects</h2>
      <div className="ents">
        <ShowAll n={3} expanded={expanded} label={`Show all ${PROJECTS.length} projects →`} items={PROJECTS.map((p) => (
          <div className="ent np" key={p.t}><div>
            <h3><a href={p.u} target="_blank" rel="noreferrer">{p.t}</a> {p.ai && <span className="tag">Made with AI</span>}</h3>
            <div className="d">{p.w}</div><p>{p.d}</p>
            <div className="k"><b>Skills:</b> {p.s.join(" · ")}</div>
            <a className="sp" href={p.u} target="_blank" rel="noreferrer">Show project ↗</a>
          </div></div>
        ))} />
      </div>
    </div></section>
  );
}

export function Contact() {
  const rows = [
    { href: `mailto:${LINKS.email}`, logo: <span className="logo" style={{ background: "#0b62c4" }}>@</span>, t: "Email", s: LINKS.email, e: "→" },
    { href: LINKS.linkedin, logo: <span className="logo" style={{ background: "#0b62c4" }}>in</span>, t: "LinkedIn", s: "linkedin.com/in/george-munday-15991a362", e: "↗" },
    { href: LINKS.github, logo: <span className="logo" style={{ background: "#24292f" }}>GH</span>, t: "GitHub, personal", s: "github.com/GeorgeMunday", e: "↗" },
    { href: LINKS.githubWork, logo: <span className="logo" style={{ background: "#24292f" }}>GH</span>, t: "GitHub, work", s: "github.com/George-Mundayd", e: "↗" },
    { href: LINKS.firstPortfolio, logo: <span className="logo im"><img src="/photo.jpg" alt="" /></span>, t: "First portfolio", s: "george-munday.vercel.app", e: "↗" },
  ];
  return (
    <section className="card" id="contact"><div className="sec"><h2>Get in touch</h2><div className="sub">Open to junior developer roles from 2029</div>
      <div className="ct">
        {rows.map((r) => <a key={r.t} href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{r.logo}<div><b>{r.t}</b><span>{r.s}</span></div><em>{r.e}</em></a>)}
      </div>
      <div style={{ height: 12 }} />
    </div></section>
  );
}

export function Side() {
  const links: [string, string, string][] = [
    ["GitHub, personal", LINKS.github, "↗"], ["GitHub, work", LINKS.githubWork, "↗"],
    ["Documentation Tracker", "https://documentation-tracker-pi.vercel.app", "live ↗"],
    ["Random Dashboard", "https://random-dashboard-for-my-portfolio.vercel.app", "live ↗"],
    ["BargainList", "https://bargainlist.app", "live ↗"], ["First portfolio", LINKS.firstPortfolio, "live ↗"],
  ];
  return (
    <aside className="side">
      <section className="card"><div className="sec"><h2>Profile language</h2><p>English</p></div></section>
      <section className="card"><div className="sec"><h2>Public profile &amp; URL</h2><p><a className="u" href={LINKS.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/george-munday-15991a362</a></p></div></section>
      <section className="card"><div className="sec"><h2>Find me online</h2>
        {links.map(([t, u, e]) => <a key={t} className="ln" href={u} target="_blank" rel="noreferrer">{t} <span>{e}</span></a>)}
      </div></section>
    </aside>
  );
}
