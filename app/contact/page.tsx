import ContactForm from "@/components/ContactForm";
import { Contact } from "@/components/Sections";

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <section className="card"><div className="sec" style={{ paddingBottom: 20 }}>
        <h2>What I&apos;m looking for</h2>
        <dl className="lf">
          <div><dt>Role</dt><dd>Junior developer, full-stack</dd></div>
          <div><dt>Available</dt><dd>From 2029, when my degree apprenticeship ends</dd></div>
          <div><dt>Stack</dt><dd>TypeScript, Next.js, React, MongoDB</dd></div>
          <div><dt>Based in</dt><dd>North Yorkshire, UK</dd></div>
        </dl>
        <div className="pcl"><a className="btn p" href="/cv.pdf" download="George-Munday-CV.pdf">Download CV</a></div>
      </div></section>
      <ContactForm />
      <Contact />
    </>
  );
}
