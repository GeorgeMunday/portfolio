"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LINKS } from "@/lib/data";

const NAV = [
  { href: "/", label: "Home", d: "M23 9v2h-2v7a3 3 0 0 1-3 3h-4v-6h-4v6H6a3 3 0 0 1-3-3v-7H1V9l11-7z" },
  { href: "/projects", label: "Projects", d: "M12 16v6H3v-6a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3Zm5.5-3A3.5 3.5 0 1 0 14 9.5a3.5 3.5 0 0 0 3.5 3.5Zm1 2h-2a2.5 2.5 0 0 0-2.5 2.5V22h7v-4.5a2.5 2.5 0 0 0-2.5-2.5ZM7.5 2A4.5 4.5 0 1 0 12 6.5 4.49 4.49 0 0 0 7.5 2Z" },
  { href: "/experience", label: "Experience", d: "M17 6V5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v1H2v4a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6ZM9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1H9Zm10 9a4 4 0 0 0 3-1.38V17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-4.38A4 4 0 0 0 5 14Z" },
  { href: "/contact", label: "Contact", d: "M16 4H8a7 7 0 0 0 0 14h4v4l8.16-5.39A6.78 6.78 0 0 0 23 11a7 7 0 0 0-7-7Zm-8 8.25A1.25 1.25 0 1 1 9.25 11 1.25 1.25 0 0 1 8 12.25Zm4 0A1.25 1.25 0 1 1 13.25 11 1.25 1.25 0 0 1 12 12.25Zm4 0A1.25 1.25 0 1 1 17.25 11 1.25 1.25 0 0 1 16 12.25Z" },
  { href: "/activity", label: "Activity", d: "M22 19h-8.28a2 2 0 1 1-3.44 0H2v-1a4.52 4.52 0 0 1 1.17-2.83l1-1.17h15.7l1 1.17A4.42 4.42 0 0 1 22 18ZM18.21 7.44A6.27 6.27 0 0 0 12 2a6.27 6.27 0 0 0-6.21 5.44L5 13h14Z" },
];

export default function Header() {
  const path = usePathname();
  const [me, setMe] = useState(false);

  useEffect(() => {
    const shut = () => setMe(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && shut();
    document.addEventListener("click", shut);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", shut); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <header className="top"><div className="in">
      <nav className="nav" aria-label="Pages">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={n.d} /></svg>{n.label}
          </Link>
        ))}
        <span className="sep" aria-hidden="true" />
        <button type="button" className="me" aria-expanded={me} aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setMe(!me); }}>
          <img src="/photo.jpg" alt="" />Me ▾
        </button>
      </nav>
      {me && (
        <div className="mem" onClick={(e) => e.stopPropagation()}>
          <div className="mh"><img src="/photo.jpg" alt="" /><div><b>George Munday</b><span>Software Engineering Apprentice at Dedalus</span></div></div>
          <h3>Profiles</h3>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub, personal ↗</a>
          <a href={LINKS.githubWork} target="_blank" rel="noreferrer">GitHub, work ↗</a>
          <h3>Sites</h3>
          <a href={LINKS.firstPortfolio} target="_blank" rel="noreferrer">First portfolio ↗</a>
          <a href="https://documentation-tracker-pi.vercel.app" target="_blank" rel="noreferrer">Documentation Tracker ↗</a>
        </div>
      )}
    </div></header>
  );
}
