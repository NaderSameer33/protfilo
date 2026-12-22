import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SkillOrbit from "./SkillOrbit";
import Magnetic from "./Magnetic";
import { PROFILE, STATS } from "../data";
import { img } from "../lib/img";
import { prefersReducedMotion, scrollToId } from "../lib/scroll";

gsap.registerPlugin(useGSAP);

const TYPEWRITER_PHRASES = ["Nader Sameer", "Flutter Developer"];

function useTypewriter(phrases: string[]) {
  const reduced = prefersReducedMotion();
  const [text, setText] = useState(reduced ? phrases.join(" · ") : "");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const current = phrases[phraseIdx];
    let delay = deleting ? 45 : 90;

    if (!deleting && text === current) {
      delay = 1600;
    } else if (deleting && text === "") {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setDeleting(true);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % phrases.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, phraseIdx, phrases, reduced]);

  return { text, reduced };
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { text: typedText, reduced } = useTypewriter(TYPEWRITER_PHRASES);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = el.dataset.count ?? "0";
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-enter", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        clearProps: "transform",
      }).from(
        ".orbit",
        {
          scale: 0.9,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.1
      );

      root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const counter = { v: 0 };
        tl.to(
          counter,
          {
            v: Number(el.dataset.count),
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(counter.v));
            },
          },
          0.35
        );
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-enter status-pill">
            <span className="dot" />
            Available for Flutter roles · {PROFILE.location}
          </div>

          <div className="hero-enter hero-typewriter" aria-live="polite">
            <span className="tw-prefix">Hi, I&apos;m</span>{" "}
            <span className="tw-word grad">{typedText}</span>
            {!reduced && <span className="tw-caret" aria-hidden="true" />}
          </div>

          <h1 className="hero-enter hero-title">
            Building cross-platform <span className="grad">Flutter apps</span> that feel native.
          </h1>

          <p className="hero-enter hero-sub">
            I craft high-performance iOS &amp; Android experiences with Clean Architecture,
            Bloc/Cubit, Firebase, REST APIs and Gemini AI — from the first commit to Google Play.
          </p>

          <div className="hero-enter hero-cta">
            <Magnetic className="btn btn-primary" onClick={() => scrollToId("projects")} cursor="VIEW">
              Explore Projects
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Magnetic>
            <Magnetic
              className="btn btn-ghost"
              href={img(PROFILE.cv)}
              download="Nader_Sameer_Flutter_CV.pdf"
              cursor="CV"
            >
              Download CV ↓
            </Magnetic>
            <Magnetic className="btn btn-ghost" href={PROFILE.github} external cursor="GITHUB">
              GitHub ↗
            </Magnetic>
            <Magnetic className="btn btn-ghost" href={PROFILE.linkedin} external cursor="LINKEDIN">
              LinkedIn ↗
            </Magnetic>
          </div>

          <dl className="hero-enter stats">
            {STATS.map((s) => (
              <div key={s.label} className="stat">
                <dt>
                  <span data-count={s.value}>0</span>
                  <em>{s.suffix}</em>
                </dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="orbit-wrap">
          <SkillOrbit />
        </div>
      </div>
    </section>
  );
}
