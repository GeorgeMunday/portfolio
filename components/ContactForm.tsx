"use client";
import { useState } from "react";
import { LINKS } from "@/lib/data";

// No server: the form writes the email and hands it to the visitor's mail app.
export default function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [msg, setMsg] = useState("");

  function send(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Hello from ${name}${company ? ` at ${company}` : ""}`;
    location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  }

  return (
    <section className="card"><div className="sec" style={{ paddingBottom: 20 }}>
      <h2>Send a message</h2>
      <div className="sub">Opens your email app with this filled in</div>
      <form className="cf" onSubmit={send}>
        <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
        <label>Company <span>(optional)</span><input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" /></label>
        <label className="full">Message<textarea required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
        <div className="full"><button className="btn p" type="submit">Write email</button></div>
      </form>
    </div></section>
  );
}
