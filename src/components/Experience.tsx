import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "../data";
import { prefersReducedMotion } from "../lib/scroll";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(".tl-line", { scaleY: 1 });
        return;
      }

      gsap.to(".tl-line", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".tl-wrap",
          start: "top 75%",
          end: "bottom 65%",
          scrub: true,
        },
      });

      gsap.from(".tl-item", {
        x: 28,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".tl-wrap",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: root }
  );

  return (
    <section className="section" id="experience" ref={root}>
      <div className="container">
        <span className="eyebrow">Experience &amp; education</span>
        <h2 className="sec-title">
          Where I've <span className="grad">built &amp; learned.</span>
        </h2>
        <p className="sec-sub">
          Commercial cross-platform Flutter work paired with a Software Engineering foundation.
        </p>

        <div className="tl-wrap">
          <div className="tl-track" aria-hidden="true">
            <div className="tl-line" />
          </div>

          <div className="tl-list">
            {EXPERIENCE.map((item) => (
              <article className="tl-item" key={item.org}>
                <div className="tl-head">
                  <h3>{item.org}</h3>
                  <span className="tl-date">{item.date}</span>
                </div>
                <p className="tl-role">{item.role}</p>
                <ul className="tl-points">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
