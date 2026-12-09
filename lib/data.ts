// Everything the pages show. GitHub numbers are a snapshot taken 9 Dec 2026.
export const LINKS = {
  email: "mundaygeorge000@gmail.com",
  linkedin: "https://www.linkedin.com/in/george-munday-15991a362/",
  github: "https://github.com/GeorgeMunday",
  githubWork: "https://github.com/George-Mundayd",
  firstPortfolio: "https://george-munday.vercel.app",
};

export type Project = { t: string; u: string; w: string; d: string; s: string[]; ai?: boolean; code?: string };
export const isLive = (p: Project) => !p.u.includes("github.com");

export const PROJECTS: Project[] = [
  { t: "Portfolio Project Prompt Pack", u: "https://github.com/GeorgeMunday/portfolio-project-prompt-pack", w: "Sep 2026", d: "Copy-and-paste prompts for finding original, realistic software project ideas by skill level, technology and goals, with MVPs, stretch goals and milestones.", s: ["Prompt writing", "Markdown"] },
  { t: "trending.md", u: "https://github.com/GeorgeMunday/trending.md", w: "Aug 2026", d: "An auto-updated daily ranking of trending GitHub repositories, rebuilt by GitHub Actions.", s: ["GitHub Actions"] },
  { t: "Documentation Tracker", code: "https://github.com/GeorgeMunday/documentation-tracker", u: "https://documentation-tracker-pi.vercel.app", w: "Aug 2026", d: "Scrapes and tracks documentation changes for Next.js and MongoDB, with search and real-time updates, powered by a scheduled GitHub Actions scraper.", s: ["TypeScript", "Next.js", "MongoDB", "GitHub Actions"] },
  { t: "Random Dashboard", code: "https://github.com/GeorgeMunday/random-dashboard-for-my-portfolio", u: "https://random-dashboard-for-my-portfolio.vercel.app", w: "Jul 2026", d: "A full-stack dashboard with authentication, dynamic data dashboards, and search and CRUD, built to demonstrate full-stack skills.", s: ["TypeScript", "Next.js", "MongoDB", "Tailwind CSS"] },
  { t: "Wordle Clone", u: "https://github.com/GeorgeMunday/wordle-clone", w: "May 2026", d: "A full-stack Wordle clone with a Vite front end, an Express back end and a REST API serving daily words.", s: ["JavaScript", "React", "Vite", "Node.js", "Express"] },
  { t: "Init Application", u: "https://github.com/GeorgeMunday/init-application", w: "May 2026", d: "A Rust CLI that scaffolds new projects from an interactive menu of templates: Next.js, React, Vue, Rust, Python and more.", s: ["Rust", "CLI"] },
  { t: "BargainList", ai: true, u: "https://bargainlist.app", w: "Mar 2026", d: "A Next.js PWA for creating and sharing collaborative shopping lists, with real-time Firebase sync, store price comparisons and live food price tracking.", s: ["TypeScript", "Next.js", "Firebase", "PWA", "Tailwind CSS"] },
  { t: "First portfolio", code: "https://github.com/GeorgeMunday/portfolio", u: "https://george-munday.vercel.app", w: "Mar 2026", d: "My personal portfolio site, built with Vite and Tailwind CSS.", s: ["JavaScript", "React", "Vite", "Tailwind CSS"] },
];

// Skills ranked by how many projects use them; the page shows the top 6.
export const SKILLS: [string, string[]][] = (() => {
  const used: Record<string, string[]> = {};
  for (const p of PROJECTS) for (const s of p.s) (used[s] ||= []).push(p.t);
  return Object.entries(used).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
})();

export type Pin = { name: string; d: string; lang?: string; color?: string; stars: number; forks: number; live?: string };

// As pinned on github.com/GeorgeMunday.
export const PINS: Pin[] = [
  { name: "random-dashboard-for-my-portfolio", d: "A full-stack dashboard app built with Next.js and MongoDB, featuring authentication, dynamic data dashboards, and search and CRUD functionality.", lang: "TypeScript", color: "#3178c6", stars: 0, forks: 0, live: "https://random-dashboard-for-my-portfolio.vercel.app" },
  { name: "documentation-tracker", d: "A Next.js + MongoDB app that automatically scrapes and tracks documentation changes for Next.js and MongoDB, with search and real-time updates, powered by a scheduled GitHub Actions scraper.", lang: "TypeScript", color: "#3178c6", stars: 0, forks: 0, live: "https://documentation-tracker-pi.vercel.app" },
  { name: "init-application", d: "Rust CLI tool for scaffolding new projects: pick a template (Next.js, React, Vue, Rust, Python and more) from an interactive menu and get started in seconds.", lang: "Rust", color: "#dea584", stars: 0, forks: 1 },
  { name: "wordle-clone", d: "A full-stack clone of Wordle, built with Vite on the frontend and Express on the backend, with a REST API serving daily words.", lang: "JavaScript", color: "#f1e05a", stars: 0, forks: 0 },
  { name: "portfolio-project-prompt-pack", d: "A collection of copy-and-paste prompts for finding original, realistic software project ideas.", stars: 0, forks: 0 },
  { name: "trending.md", d: "Auto-updated daily ranking of trending GitHub repos, via GitHub Actions.", stars: 1, forks: 0 },
];

// Daily contribution counts from 7 Dec 2025 (a Sunday) to 9 Dec 2026.
export const CAL_START = "2025-12-07";
const personal = [0,2,0,0,0,0,2,0,0,0,0,5,2,1,1,3,0,0,2,2,3,0,0,0,0,0,0,6,0,0,0,0,3,1,3,0,0,0,0,2,2,0,0,2,0,0,4,0,0,1,0,7,0,0,0,5,6,3,4,4,3,0,0,1,3,2,3,0,0,7,0,10,0,2,2,1,4,4,3,2,0,0,0,7,0,1,0,0,3,6,8,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,7,0,0,4,8,0,8,0,0,0,0,0,0,0,0,0,0,0,3,2,0,2,8,1,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,1,2,4,3,0,1,0,0,1,9,12,6,0,0,0,0,0,0,0,0,2,4,12,4,0,6,0,4,0,0,1,6,14,0,15,6,2,8,0,0,2,0,3,0,0,1,0,4,0,0,1,2,6,9,3,0,4,6,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,4,0,0,28,0,0,0,1,0,16,32,23,9,0,16,11,8,0,0,4,0,0,0,0,1,0,10,3,0,1,6,4,4,53,13,0,2,0,43,33,2,2,6,24,10,6,0,0,0,0,0,4,5,0,2,0,0,2,0,0,0,0,3,3,0];
const work = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,1,0,0,0,0,0,0,6,6,0,0,0,2,2,2,10,0,0,0,3,1,11,1,0,0,0,2,3,2,1,0,0,0,2,2,7,4,0,0,0,0,7,11,10,0,0,0,5,4,17,17,0,0,0,0,4,8,5,0,0,0,0,0,14,6,0,0,0,0,2,4];
export type AccountKey = "c" | "p" | "w";
export const ACCOUNTS: Record<AccountKey, { n: string; days: number[]; note: string }> = {
  c: { n: "Combined", days: personal.map((n, i) => n + work[i]), note: "Both accounts added together, day by day." },
  p: { n: "Personal", days: personal, note: "github.com/GeorgeMunday: side projects and learning." },
  w: { n: "Work", days: work, note: "github.com/George-Mundayd: work account since September 2026. Most of it is in private repositories, so GitHub shows how much, not where." },
};

// Commits per repository on the personal account over the same year.
export const COMMITS: [repo: string, owner: string, n: number][] = [
  ["documentation-tracker", "GeorgeMunday", 79], ["openfront-fork", "SethnGeorge-AI", 76],
  ["random-dashboard-for-my-portfolio", "GeorgeMunday", 35], ["topic-research-folders", "SethnGeorge-AI", 23],
  ["GeorgeMunday", "GeorgeMunday", 22], ["init-application", "GeorgeMunday", 21], ["trending.md", "GeorgeMunday", 17],
  ["portfolio", "GeorgeMunday", 5], ["portfolio-project-prompt-pack", "GeorgeMunday", 4], ["wordle-clone", "GeorgeMunday", 1],
];

// "2024 – 2026 · 2 yrs" the way profile pages show it; "present" counts to this year.
export function span(from: number, to: number | "present") {
  const n = (to === "present" ? new Date().getFullYear() : to) - from;
  return `${from} – ${to === "present" ? "Present" : to} · ${n < 1 ? "less than 1 yr" : `${n} yr${n > 1 ? "s" : ""}`}`;
}

// Groups for the Skills filter tabs.
export const SKILL_GROUPS: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Rust"],
  Frameworks: ["Next.js", "React", "Tailwind CSS", "Vite", "Node.js", "Express"],
  "Data & tools": ["MongoDB", "Firebase", "GitHub Actions", "PWA", "CLI", "Markdown", "Prompt writing"],
};
