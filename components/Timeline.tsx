import { span } from "@/lib/data";

type Step = { year: string; kind: "Work" | "Education" | "Next"; logo?: string; mc?: boolean; title: string; org: string; when: string; d?: string; skills?: string };

// Newest first, with the 2029 goal on top.
const STEPS: Step[] = [
  { year: "2029", kind: "Next", title: "Junior developer", org: "Open to roles once the apprenticeship ends", when: "From 2029", d: "Finishing the BSc (Hons) Software Engineering degree apprenticeship and looking for a junior developer role." },
  { year: "2026", kind: "Work", logo: "/dedalus.svg", title: "Software Engineering Apprentice", org: "Dedalus · Apprenticeship", when: span(2026, "present"), d: "Working as a software engineering apprentice while studying for a BSc (Hons) Software Engineering degree apprenticeship at Leeds Beckett University.", skills: "Healthcare software · Degree apprenticeship" },
  { year: "2026", kind: "Education", logo: "/leeds-beckett.png", title: "BSc (Hons) Software Engineering", org: "Leeds Beckett University · Degree apprenticeship", when: "2026 – 2029" },
  { year: "2026", kind: "Education", logo: "/york-college.png", title: "T Level, Computing and the Digital Environment", org: "York College", when: "Until 2026" },
  { year: "2024", kind: "Work", logo: "/dedalus.svg", title: "Software Developer Intern", org: "Dedalus · Internship", when: span(2024, 2026), d: "Gained hands-on experience at one of Europe's leading healthcare software companies. Contributed to internal development projects, worked within enterprise codebases, and collaborated with professional engineering teams on real production software.", skills: "Enterprise codebase · Team collaboration" },
  { year: "2023", kind: "Work", logo: "/mcdonalds.svg", mc: true, title: "Crew Member", org: "McDonald's · Part-time", when: span(2023, 2024), d: "Worked part-time alongside full-time studies. Developed strong customer service skills, adapted to a high-pressure environment, and showed consistent reliability and teamwork.", skills: "Customer service · Teamwork · Time management" },
];

export default function Timeline() {
  const counts = { Work: STEPS.filter((s) => s.kind === "Work").length, Education: STEPS.filter((s) => s.kind === "Education").length };
  return (
    <section className="card" id="timeline"><div className="sec" style={{ paddingBottom: 20 }}>
      <h2>Career timeline</h2>
      <div className="sub">{counts.Work} roles and {counts.Education} qualifications since 2023, newest first</div>
      <ol className="tl">
        {STEPS.map((s, i) => (
          <li key={i} className={`tli ${s.kind === "Next" ? "next" : ""}`}>
            <span className="tly">{STEPS[i - 1]?.year === s.year ? "" : s.year}</span>
            <span className="tld" aria-hidden="true" />
            <div className="tlc">
              {s.logo ? <span className={`logo im${s.mc ? " mc" : ""}`}><img src={s.logo} alt="" /></span> : <span className="logo tln">→</span>}
              <div>
                <span className={`tlk ${s.kind}`}>{s.kind === "Next" ? "Goal" : s.kind}</span>
                <h3>{s.title}</h3>
                <div className="s">{s.org}</div>
                <div className="d">{s.when}</div>
                {s.d && <p>{s.d}</p>}
                {s.skills && <div className="k"><b>Skills:</b> {s.skills}</div>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div></section>
  );
}
