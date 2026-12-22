import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Phone3D from "./Phone3D";
import Magnetic from "./Magnetic";
import { CATEGORIES, PROJECTS, type Project } from "../data";
import { img } from "../lib/img";
import { lockScroll, prefersReducedMotion } from "../lib/scroll";

const AUTO_SWITCH_MS = 8500;

function ProjectHorizontalCard({
  project,
  index,
  total,
  isActive,
  mountWebGL,
  direction,
  timerKey,
  timerPaused,
  onInspect,
}: {
  project: Project;
  index: number;
  total: number;
  isActive: boolean;
  mountWebGL: boolean;
  direction: 1 | -1;
  timerKey: string;
  timerPaused: boolean;
  onInspect: (project: Project, screenIdx: number) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);

  const encodedScreens = useMemo(
    () => project.screens.map((s) => ({ src: img(s.src), label: s.label })),
    [project.screens]
  );

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      className="proj-hcard"
      onPointerMove={handleMove}
      style={
        {
          "--proj-accent": project.accent,
          "--proj-glow": project.glow,
        } as React.CSSProperties
      }
    >
      {isActive && total > 1 && (
        <div
          key={timerKey}
          className={`proj-card-timer ${timerPaused ? "is-timer-paused" : ""}`}
          style={{ animationDuration: `${AUTO_SWITCH_MS}ms` }}
          aria-hidden="true"
        />
      )}
      <div className="proj-card-sheen" aria-hidden="true" />

      {/* Left 3D Trio Stage */}
      <div className="proj-hstage">
        <span className="proj-watermark" aria-hidden="true">
          {project.watermark}
        </span>

        {mountWebGL ? (
          <Phone3D
            screens={encodedScreens}
            accent={project.accent}
            title={project.title}
            activeIdx={1}
            isActive={isActive}
            direction={direction}
            onInspect={(idx) => onInspect(project, idx)}
          />
        ) : (
          <div className="phone3d-trio-fallback" aria-hidden="true">
            {encodedScreens.slice(0, 3).map((scr, idx) => (
              <button
                key={scr.src}
                type="button"
                className={`phone3d-fb-item slot-${idx}`}
                onClick={() => onInspect(project, idx)}
                tabIndex={-1}
              >
                <div className="phone3d-fallback-inner">
                  <div className="phone3d-fallback-island" />
                  <img src={scr.src} alt={`${project.title} ${scr.label}`} loading="lazy" decoding="async" />
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="proj-screen-pills" role="group" aria-label={`${project.title} screens`}>
          {project.screens.map((scr, idx) => (
            <button
              key={scr.src}
              type="button"
              className="proj-screen-pill"
              onClick={() => onInspect(project, idx)}
              data-cursor="ZOOM"
            >
              <span>0{idx + 1}</span>
              {scr.label}
            </button>
          ))}
        </div>

        <p className="proj-hint">Drag to rotate all 3 phones · Tap a screen to zoom</p>
      </div>

      {/* Right Project Details */}
      <div className="proj-hbody">
        <div className="proj-meta">
          <span className="proj-badge">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {project.category}
          </span>
          <span className="proj-period">{project.period}</span>
        </div>

        <h3 className="proj-title">{project.title}</h3>
        <p className="proj-sub">{project.subtitle}</p>
        <p className="proj-desc">{project.description}</p>

        <ul className="proj-points">
          {project.highlights.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>

        <div className="proj-tags">
          {project.tech.map((t) => (
            <span className="proj-tag" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="proj-actions">
          <Magnetic className="btn btn-ghost btn-sm" href={project.github} external cursor="CODE">
            GitHub ↗
          </Magnetic>
          {project.store && (
            <Magnetic
              className="btn btn-accent btn-sm"
              href={project.store}
              external
              cursor="STORE"
            >
              Google Play ↗
            </Magnetic>
          )}
          <Magnetic
            className="btn btn-ghost btn-sm"
            onClick={() => onInspect(project, 1)}
            cursor="ZOOM"
          >
            Inspect Screens
          </Magnetic>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [nearView, setNearView] = useState(false);
  const [lightbox, setLightbox] = useState<{ project: Project; idx: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  // Only mount the single active WebGL Phone3D context when #projects is near viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setNearView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "320px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Preload active & next project screenshots into browser memory for instant switching
  useEffect(() => {
    if (!visible.length) return;
    const indices = [activeIdx, (activeIdx + 1) % visible.length];
    indices.forEach((idx) => {
      visible[idx]?.screens.forEach((scr) => {
        const pre = new Image();
        pre.decoding = "async";
        pre.src = img(scr.src);
      });
    });
  }, [activeIdx, visible]);

  // Reset to first card when filter changes
  useEffect(() => {
    setActiveIdx(0);
    setDirection(1);
  }, [filter]);

  // Automatic horizontal card switching
  useEffect(() => {
    if (paused || hovered || lightbox || visible.length <= 1 || prefersReducedMotion()) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % visible.length);
    }, AUTO_SWITCH_MS);
    return () => window.clearInterval(timer);
  }, [paused, hovered, lightbox, visible.length]);

  const jumpTo = (idx: number) => {
    const len = visible.length;
    if (len <= 0) return;
    const next = ((idx % len) + len) % len;
    if (next === activeIdx) return;
    if (idx < activeIdx) setDirection(-1);
    else setDirection(1);
    setActiveIdx(next);
  };

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || visible.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) {
      jumpTo(activeIdx + (dx < 0 ? 1 : -1));
    }
  };

  // Lightbox scroll lock & keyboard nav
  useEffect(() => {
    if (!lightbox) {
      lockScroll(false);
      return;
    }
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, idx: (prev.idx + 1) % prev.project.screens.length } : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                idx: (prev.idx - 1 + prev.project.screens.length) % prev.project.screens.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [lightbox]);

  const progressScale = visible.length > 0 ? (activeIdx + 1) / visible.length : 1;

  return (
    <section className="section proj-section" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="proj-header-wrap">
          <div className="proj-head">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 className="sec-title">
                Horizontal <span className="grad">3D app gallery.</span>
              </h2>
            </div>

            <div className="proj-filters" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`proj-filter ${filter === cat ? "is-active" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {filter === cat && (
                    <motion.span
                      layoutId="proj-filter"
                      className="proj-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          {visible.length > 1 && (
            <div className="proj-controls">
              <div className="proj-counter">
                <b>{String(activeIdx + 1).padStart(2, "0")}</b>
                <span>/ {String(visible.length).padStart(2, "0")}</span>
              </div>

              <div className="proj-progress-bar" aria-hidden="true">
                <div
                  className="proj-progress-fill"
                  style={{ transform: `scaleX(${progressScale})` }}
                />
              </div>

              <div className="proj-dots" role="tablist" aria-label="Jump to project">
                {visible.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Jump to ${p.title}`}
                    className={`proj-dot ${i === activeIdx ? "is-active" : ""}`}
                    style={{ "--dot-color": p.accent } as React.CSSProperties}
                    onClick={() => jumpTo(i)}
                  />
                ))}
              </div>

              <div className="proj-arrows">
                <button
                  type="button"
                  className={`proj-play-btn ${paused ? "is-paused" : ""}`}
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume auto-switch" : "Pause auto-switch"}
                >
                  {paused ? "▶ Auto" : "❚❚ Pause"}
                </button>
                <button
                  type="button"
                  className="proj-arrow"
                  aria-label="Previous project"
                  onClick={() => jumpTo(activeIdx - 1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="proj-arrow"
                  aria-label="Next project"
                  onClick={() => jumpTo(activeIdx + 1)}
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>

        <div
          className="proj-viewport"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="proj-track"
            style={{
              transform: `translate3d(calc(-${activeIdx} * (100% + 28px)), 0, 0)`,
            }}
          >
            {visible.map((project, i) => {
              const posClass =
                i === activeIdx ? "is-active" : i < activeIdx ? "is-prev" : "is-next";
              return (
                <div key={project.id} className={`proj-slide ${posClass}`}>
                  <ProjectHorizontalCard
                    project={project}
                    index={i}
                    total={visible.length}
                    isActive={i === activeIdx}
                    mountWebGL={nearView && i === activeIdx}
                    direction={direction}
                    timerKey={`${filter}-${project.id}-${activeIdx}`}
                    timerPaused={paused || hovered || Boolean(lightbox)}
                    onInspect={(p, idx) => setLightbox({ project: p, idx })}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.project.title} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="lightbox-backdrop" onClick={() => setLightbox(null)} />
            <motion.div
              className="lightbox-dialog"
              initial={{ scale: 0.9, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 18, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
            >
              <div className="lightbox-top">
                <div>
                  <h3>{lightbox.project.title}</h3>
                  <span>
                    {lightbox.project.screens[lightbox.idx].label} · {lightbox.idx + 1} /{" "}
                    {lightbox.project.screens.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setLightbox(null)}
                  aria-label="Close preview"
                >
                  ✕
                </button>
              </div>

              <div className="lightbox-stage">
                <button
                  type="button"
                  className="lightbox-nav prev"
                  aria-label="Previous screen"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            idx:
                              (prev.idx - 1 + prev.project.screens.length) %
                              prev.project.screens.length,
                          }
                        : null
                    )
                  }
                >
                  ‹
                </button>

                <div className="lightbox-phone">
                  <div className="lightbox-phone-inner">
                    <div className="phone3d-fallback-island" />
                    <img
                      src={img(lightbox.project.screens[lightbox.idx].src)}
                      alt={`${lightbox.project.title} ${lightbox.project.screens[lightbox.idx].label}`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="lightbox-nav next"
                  aria-label="Next screen"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev ? { ...prev, idx: (prev.idx + 1) % prev.project.screens.length } : null
                    )
                  }
                >
                  ›
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
