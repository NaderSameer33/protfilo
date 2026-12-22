import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data";
import { img } from "../lib/img";
import { scrollToId } from "../lib/scroll";

const LINKS = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);

      let current = "";
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <>
      <div className="progress" aria-hidden="true">
        <div style={{ transform: `scaleX(${progress})` }} />
      </div>
      <motion.header
        className={`nav ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="brand" onClick={go("top")} data-cursor="TOP">
          <span className="brand-mark">NS</span>
          <span className="brand-name">Nader Sameer</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className={active === l.id ? "is-active" : ""}>
              {active === l.id && (
                <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span>{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            href={img(PROFILE.cv)}
            download="Nader_Sameer_Flutter_CV.pdf"
            className="btn btn-ghost btn-sm"
            data-cursor="CV"
          >
            CV ↓
          </a>
          <a href="#contact" onClick={go("contact")} className="btn btn-primary btn-sm" data-cursor="HIRE">
            Hire me
          </a>
        </div>
      </motion.header>
    </>
  );
}
