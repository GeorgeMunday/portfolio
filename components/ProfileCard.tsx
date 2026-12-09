"use client";
import { useEffect, useRef, useState } from "react";
import { LINKS } from "@/lib/data";

export default function ProfileCard() {
  const [more, setMore] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const shut = () => setMore(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && shut();
    document.addEventListener("click", shut);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", shut); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <section className="card" aria-label="Profile">
      <div className="banner"><img src="/banner.jpg" alt="" width={800} height={200} /></div>
      <div className="hb">
        <img className="av" src="/photo.jpg" alt="George Munday" width={200} height={200} />
        <div className="who">
          <h1>George Munday <small>He/Him</small></h1>
          <div className="hl">Software Engineering Apprentice at Dedalus · Full-stack TypeScript, Next.js and MongoDB</div>
          <div className="loc">North Yorkshire, England, United Kingdom · <button type="button" onClick={() => dlg.current?.showModal()}>Contact info</button></div>
          <div className="links"><a href={LINKS.github} target="_blank" rel="noreferrer">github.com/GeorgeMunday</a></div>
        </div>
        <div className="orgs">
          <a href="#experience"><span className="logo im s"><img src="/dedalus.svg" alt="" /></span>Dedalus</a>
          <a href="#education"><span className="logo im s"><img src="/leeds-beckett.png" alt="" /></span>Leeds Beckett University</a>
        </div>
        <div className="btns">
          <a className="btn p" href={LINKS.linkedin} target="_blank" rel="noreferrer">Connect</a>
          <a className="btn" href={`mailto:${LINKS.email}`}>Message</a>
          <a className="btn" href="/cv.pdf" download="George-Munday-CV.pdf">Download CV</a>
          <button className="btn m" type="button" aria-expanded={more} aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setMore(!more); }}>More</button>
          {more && (
            <div className="menu">
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">View on LinkedIn ↗</a>
              <a href={LINKS.github} target="_blank" rel="noreferrer">View GitHub ↗</a>
              <a href={LINKS.firstPortfolio} target="_blank" rel="noreferrer">First portfolio ↗</a>
            </div>
          )}
        </div>
        <div className="otw">
          <div className="g"><strong>Open to work</strong>Junior developer roles from 2029<br /><a href="#about">Show details</a></div>
          <div className="b"><strong>Currently</strong>Software Engineering Apprentice at Dedalus, studying at Leeds Beckett<br /><a href="#experience">See experience</a></div>
        </div>
      </div>

      <dialog ref={dlg} aria-labelledby="dlgT" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        <div className="dh"><h2 id="dlgT">George Munday</h2><button className="x" type="button" aria-label="Close" onClick={() => dlg.current?.close()}>✕</button></div>
        <div className="db"><h2 style={{ fontSize: 18, fontWeight: 600 }}>Contact info</h2>
          <div><strong>Email</strong><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></div>
          <div><strong>Profile</strong><a href={LINKS.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/george-munday-15991a362</a></div>
          <div><strong>Website</strong><a href={LINKS.github} target="_blank" rel="noreferrer">github.com/GeorgeMunday</a> (GitHub)</div>
          <div><strong>Portfolio</strong><a href={LINKS.firstPortfolio} target="_blank" rel="noreferrer">george-munday.vercel.app</a></div>
        </div>
      </dialog>
    </section>
  );
}
