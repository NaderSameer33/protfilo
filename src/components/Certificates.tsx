import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CERTIFICATES, type CertificateItem } from "../data";
import { img } from "../lib/img";
import { lockScroll, prefersReducedMotion } from "../lib/scroll";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function UdemyMark() {
  return (
    <span className="cert-issuer">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path
          d="M12 3 6.5 6.2v2.4L12 5.4l5.5 3.2V6.2L12 3Z"
          fill="#a435f0"
        />
        <path
          d="M7 9.8v4.6a5 5 0 0 0 10 0V9.8h-2.5v4.4a2.5 2.5 0 0 1-5 0V9.8H7Z"
          fill="#f8fafc"
        />
      </svg>
      <span>Udemy</span>
    </span>
  );
}

function CertCard({
  cert,
  index,
  onOpen,
}: {
  cert: CertificateItem;
  index: number;
  onOpen: (idx: number) => void;
}) {
  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.transform = `perspective(950px) rotateX(${((0.5 - py) * 10).toFixed(2)}deg) rotateY(${((px - 0.5) * 11).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <article
      className="cert-card"
      style={{ "--cert-accent": cert.accent } as React.CSSProperties}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={() => onOpen(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(index);
        }
      }}
      data-cursor="VIEW CERT"
    >
      <div className="cert-foil" aria-hidden="true" />
      <div className="cert-ribbon" aria-hidden="true" />

      <div className="cert-top">
        <UdemyMark />
        <span className="cert-topic">{cert.topic}</span>
      </div>

      <h3 className="cert-title">{cert.title}</h3>

      <p className="cert-instructor">
        Instructor · <strong>{cert.instructor}</strong>
      </p>

      <div className="cert-meta">
        <span className="cert-pill">{cert.hours}</span>
        <span className="cert-pill">{cert.date}</span>
        <span className="cert-verified">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path
              d="m3.5 8.2 3 3 6-6.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Verified
        </span>
      </div>

      <div className="cert-id">{cert.id}</div>

      <div className="cert-actions" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cert-btn cert-btn-primary"
          onClick={() => onOpen(index)}
        >
          View PDF
        </button>
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cert-btn cert-btn-ghost"
        >
          Verify ↗
        </a>
      </div>
    </article>
  );
}

export default function Certificates() {
  const root = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".cert-card", {
        y: 36,
        rotateX: 8,
        autoAlpha: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".cert-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: root }
  );

  useEffect(() => {
    if (selectedIdx === null) {
      lockScroll(false);
      return;
    }
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      else if (e.key === "ArrowRight") {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % CERTIFICATES.length));
      } else if (e.key === "ArrowLeft") {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [selectedIdx]);

  const activeCert = selectedIdx !== null ? CERTIFICATES[selectedIdx] : null;

  return (
    <section className="section" id="certificates" ref={root}>
      <div className="container">
        <div className="cert-head">
          <div>
            <span className="eyebrow">Verified credentials</span>
            <h2 className="sec-title">
              Certifications &amp; <span className="grad">continuous learning.</span>
            </h2>
            <p className="sec-sub">
              Official Udemy credentials covering Flutter, Dart, Bloc/MVVM architecture,
              Responsive UI, Google Maps and payment gateways.
            </p>
          </div>

          <div className="cert-summary">
            <span className="dot" />
            <span>5 Certificates · 102.5+ Hours · Udemy</span>
          </div>
        </div>

        <div className="cert-grid">
          {CERTIFICATES.map((cert, idx) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={idx}
              onOpen={(i) => setSelectedIdx(i)}
            />
          ))}
        </div>
      </div>

      {/* Certificate PDF Preview Modal */}
      <AnimatePresence>
        {activeCert && selectedIdx !== null && (
          <motion.div
            className="cert-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="lightbox-backdrop" onClick={() => setSelectedIdx(null)} />

            <motion.div
              className="cert-modal-dialog"
              style={{ "--cert-accent": activeCert.accent } as React.CSSProperties}
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 18, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
            >
              <div className="cert-modal-bar">
                <div>
                  <h3>{activeCert.title}</h3>
                  <span>
                    {selectedIdx + 1} / {CERTIFICATES.length} · {activeCert.hours} ·{" "}
                    {activeCert.date}
                  </span>
                </div>
                <div className="cert-modal-actions">
                  <button
                    type="button"
                    className="cert-nav-btn"
                    aria-label="Previous certificate"
                    onClick={() =>
                      setSelectedIdx((selectedIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length)
                    }
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="cert-nav-btn"
                    aria-label="Next certificate"
                    onClick={() => setSelectedIdx((selectedIdx + 1) % CERTIFICATES.length)}
                  >
                    ›
                  </button>
                  <a
                    href={img(activeCert.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-btn cert-btn-ghost"
                  >
                    Download PDF
                  </a>
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-btn cert-btn-primary"
                  >
                    Verify ↗
                  </a>
                  <button
                    type="button"
                    className="lightbox-close"
                    onClick={() => setSelectedIdx(null)}
                    aria-label="Close certificate preview"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="cert-modal-frame">
                <iframe
                  key={activeCert.id}
                  src={`${img(activeCert.pdf)}#toolbar=0&view=FitH`}
                  title={activeCert.title}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
