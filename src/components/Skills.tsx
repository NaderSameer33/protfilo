import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SkillSphere, { SkillIconGlyph } from "./SkillSphere";
import { SKILLS_3D, SKILL_PILLARS } from "../data";

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [spinTarget, setSpinTarget] = useState<number | null>(null);

  const activeSkill = SKILLS_3D[activeIndex] ?? SKILLS_3D[0];

  const handleSelectFromSphere = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const handlePickFromList = (idx: number) => {
    setActiveIndex(idx);
    setSpinTarget(idx);
  };

  const handleSpinComplete = useCallback(() => {
    setSpinTarget(null);
  }, []);

  return (
    <section className="section" id="skills">
      <div className="container">
        <span className="eyebrow">Engineering stack</span>
        <h2 className="sec-title">
          Interactive <span className="grad">3D skill sphere.</span>
        </h2>
        <p className="sec-sub">
          Spin the WebGL globe to explore every technology I ship with — and see which apps use it.
        </p>

        <div className="skills-layout">
          <SkillSphere
            skills={SKILLS_3D}
            activeIndex={activeIndex}
            onSelect={handleSelectFromSphere}
            spinTarget={spinTarget}
            onSpinComplete={handleSpinComplete}
          />

          <div
            className="skill-inspector"
            style={{ "--skill-color": activeSkill.color } as React.CSSProperties}
          >
            <div className="inspector-glow" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                className="inspector-active"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inspector-head">
                  <div className="inspector-badge">
                    <SkillIconGlyph skill={activeSkill} size={30} />
                  </div>
                  <div>
                    <span className="inspector-tag">{activeSkill.tag}</span>
                    <h3>{activeSkill.name}</h3>
                  </div>
                </div>

                <p className="inspector-desc">{activeSkill.summary}</p>

                <div className="inspector-projects">
                  <span className="inspector-label">Used in</span>
                  <div className="inspector-project-pills">
                    {activeSkill.projects.map((p) => (
                      <span key={p} className="inspector-project-pill">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="inspector-divider" />

            <div className="skill-quick-grid" role="tablist" aria-label="Jump to skill on sphere">
              {SKILLS_3D.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`skill-quick-btn ${idx === activeIndex ? "is-active" : ""}`}
                  style={{ "--skill-color": s.color } as React.CSSProperties}
                  onClick={() => handlePickFromList(idx)}
                >
                  <SkillIconGlyph skill={s} size={14} />
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="skills-pillars" aria-label="Additional architecture and tools">
          {SKILL_PILLARS.map((pill) => (
            <span key={pill} className="skills-pillar">
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
