import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CERTIFICATES, type CertificateItem } from "../data";
import { img } from "../lib/img";
import { lockScroll, prefersReducedMotion } from "../lib/scroll";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function CertSlideCard({
  cert,
  index,
  duplicate = false,
  onOpen,
}: {
  cert: CertificateItem;
  index: number;
  duplicate?: boolean;
  onOpen: (idx: number) => void;
}) {
  return (
    <article
      className="cert-slide-card"
      style={{ "--cert-accent": cert.accent } as React.CSSProperties}
      onClick={() => onOpen(index)}
      role={duplicate ? undefined : "button"}
      tabIndex={duplicate ? -1 : 0}
      aria-label={duplicate ? undefined : `Preview certificate: ${cert.title}`}
      onKeyDown={
        duplicate
          ? undefined
          : (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen(index);
              }
            }
      }
      data-cursor="ZOOM CERT"
    >
      <div className="cert-slide-accent" aria-hidden="true" />

      <div className="cert-img-frame">
        <img
          src={img(cert.image)}
          alt={cert.title}
          width={960}
          height={714}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span className="cert-zoom-badge" aria-hidden="true">
          Zoom ↗
        </span>
      </div>

      <div className="cert-caption">
        <h3 className="cert-caption-title">{cert.title}</h3>
        <div className="cert-caption-meta">
          <span>
            {cert.issuer} · {cert.hours} · {cert.date}
          </span>
          {cert.verifyUrl ? (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-verify-link"
              tabIndex={duplicate ? -1 : 0}
              onClick={(e) => e.stopPropagation()}
            >
              Verify ↗
            </a>
          ) : (
            <span className="cert-verify-badge">Verified ✓</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Certificates() {
  const root = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".cert-marquee", {
        y: 28,
        autoAlpha: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".cert-marquee",
          start: "top 86%",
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
  const isTrackPaused = paused || selectedIdx !== null;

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
              Official credentials from Growfet and Udemy covering Flutter, Dart,
              Bloc/MVVM architecture, Responsive UI, Google Maps and payment gateways.
              Hover to pause or click any certificate to inspect.
            </p>
          </div>

          <div className="cert-controls">
            <div className="cert-summary">
              <span className="dot" />
              <span>{CERTIFICATES.length} Certificates · 102.5+ Hours · Growfet &amp; Udemy</span>
            </div>
            <button
              type="button"
              className="cert-toggle-btn"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              aria-label={paused ? "Resume certificate reel" : "Pause certificate reel"}
            >
              {paused ? "▶ Play" : "❚❚ Pause"}
            </button>
          </div>
        </div>

        <div className="cert-marquee">
          <div className={`cert-track${isTrackPaused ? " is-paused" : ""}`}>
            <div className="cert-group">
              {CERTIFICATES.map((cert, idx) => (
                <CertSlideCard
                  key={`a-${cert.id}`}
                  cert={cert}
                  index={idx}
                  onOpen={(i) => setSelectedIdx(i)}
                />
              ))}
            </div>
            <div className="cert-group" aria-hidden="true" data-duplicate="true">
              {CERTIFICATES.map((cert, idx) => (
                <CertSlideCard
                  key={`b-${cert.id}`}
                  cert={cert}
                  index={idx}
                  duplicate
                  onOpen={(i) => setSelectedIdx(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* High-Resolution Certificate Preview Modal */}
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
                  {activeCert.pdf ? (
                    <a
                      href={img(activeCert.pdf)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-btn cert-btn-ghost"
                    >
                      Download PDF
                    </a>
                  ) : (
                    <a
                      href={img(activeCert.image)}
                      download
                      className="cert-btn cert-btn-ghost"
                    >
                      Download Image
                    </a>
                  )}
                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-btn cert-btn-primary"
                    >
                      Verify ↗
                    </a>
                  )}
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

              <div className="cert-modal-img-wrap">
                <img
                  key={activeCert.id}
                  src={img(activeCert.image)}
                  alt={activeCert.title}
                  width={960}
                  height={714}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
