import { useState } from "react";
import Magnetic from "./Magnetic";
import { PROFILE } from "../data";
import { img } from "../lib/img";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi ${PROFILE.name},\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    const url = `${PROFILE.whatsapp}?text=${text}`;
    setSending(true);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => setSending(false), 2400);
  };

  return (
    <footer className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy">
            <span className="status-pill">
              <span className="dot" />
              Open to Flutter roles &amp; freelance
            </span>

            <h2 className="sec-title">
              Let's build your next <span className="grad">mobile app.</span>
            </h2>

            <p className="sec-sub">
              Need a Flutter developer who cares about Clean Architecture, Bloc/Cubit and fluid 60fps
              UI? Let's talk.
            </p>

            <div className="mail-card">
              <a href={`mailto:${PROFILE.email}`} className="mail-addr">
                {PROFILE.email}
              </a>
              <Magnetic className="btn btn-primary btn-sm" onClick={copyEmail} cursor="COPY">
                {copied ? "Copied ✓" : "Copy email"}
              </Magnetic>
            </div>

            <div className="contact-links">
              <Magnetic
                className="btn btn-ghost btn-sm"
                href={img(PROFILE.cv)}
                download="Nader_Sameer_Flutter_CV.pdf"
                cursor="CV"
              >
                Download CV ↓
              </Magnetic>
              <Magnetic className="btn btn-ghost btn-sm" href={PROFILE.whatsapp} external cursor="CHAT">
                WhatsApp · {PROFILE.phone}
              </Magnetic>
              <Magnetic className="btn btn-ghost btn-sm" href={PROFILE.github} external cursor="GITHUB">
                GitHub ↗
              </Magnetic>
              <Magnetic className="btn btn-ghost btn-sm" href={PROFILE.linkedin} external cursor="LINKEDIN">
                LinkedIn ↗
              </Magnetic>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="c-name">Your name</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="c-email">Your email</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="c-msg">Project brief</label>
              <textarea
                id="c-msg"
                required
                placeholder="Tell me about your mobile app, timeline or role…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary" data-cursor="SEND">
              {sending ? "Opening WhatsApp…" : "Send via WhatsApp →"}
            </button>
          </form>
        </div>

        <div className="foot">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <span className="foot-mono">
            {PROFILE.location} · Built with React, Three.js, GSAP, Framer Motion &amp; Lenis
          </span>
        </div>
      </div>
    </footer>
  );
}
