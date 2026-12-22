import { useEffect, useRef } from "react";
import gsap from "gsap";
import BrandIcon from "./BrandIcon";
import { ORBIT_INNER, ORBIT_OUTER, PROFILE } from "../data";
import { img } from "../lib/img";
import { prefersReducedMotion } from "../lib/scroll";
import { siFlutter } from "simple-icons";

type Ring = { rx: number; ry: number; tilt: number; offY: number; dir: 1 | -1; speed: number };

const RINGS: Ring[] = [
  { rx: 0.43, ry: 0.12, tilt: -14, offY: -0.02, dir: 1, speed: 0.34 },
  { rx: 0.5, ry: 0.15, tilt: 11, offY: 0.14, dir: -1, speed: 0.22 },
];

/** Portrait with two tilted rings of skill logos orbiting around it.
 *  Each logo is depth-sorted every frame, so it passes behind the photo
 *  (smaller, dimmer, slightly blurred) and then in front of it. */
export default function SkillOrbit() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const innerNodes = useRef<(HTMLDivElement | null)[]>([]);
  const outerNodes = useRef<(HTMLDivElement | null)[]>([]);
  const slow = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el || !stage.current || !portrait.current) return;

    let size = el.clientWidth;
    const ro = new ResizeObserver(() => (size = el.clientWidth));
    ro.observe(el);

    const reduced = prefersReducedMotion();
    let t = 0;
    let speed = 1;
    const groups = [innerNodes.current, outerNodes.current];

    const tick = (_time: number, deltaMs: number) => {
      speed += ((slow.current ? 0.12 : 1) - speed) * 0.06;
      if (!reduced) t += (deltaMs / 1000) * speed;

      RINGS.forEach((ring, r) => {
        const nodes = groups[r];
        const n = nodes.length;
        const phi = (ring.tilt * Math.PI) / 180;
        nodes.forEach((node, i) => {
          if (!node) return;
          const th = t * ring.speed * ring.dir + (i * Math.PI * 2) / n + r * 0.4;
          const ex = Math.cos(th) * ring.rx * size;
          const ey = Math.sin(th) * ring.ry * size;
          const x = ex * Math.cos(phi) - ey * Math.sin(phi);
          const y = ex * Math.sin(phi) + ey * Math.cos(phi) + ring.offY * size;
          const depth = Math.sin(th); // -1 = far behind, 1 = closest
          const k = (depth + 1) / 2;
          const front = depth > 0;
          node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(0.66 + 0.4 * k).toFixed(3)})`;
          node.style.zIndex = front ? "30" : "4";
          node.style.opacity = (front ? 1 : 0.32 + 0.56 * k).toFixed(2);
        });
      });
    };
    gsap.ticker.add(tick);

    const sx = gsap.quickTo(stage.current, "x", { duration: 0.9, ease: "power3" });
    const sy = gsap.quickTo(stage.current, "y", { duration: 0.9, ease: "power3" });
    const px = gsap.quickTo(portrait.current, "x", { duration: 0.9, ease: "power3" });
    const py = gsap.quickTo(portrait.current, "y", { duration: 0.9, ease: "power3" });
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const ny = (e.clientY - (r.top + r.height / 2)) / r.height;
      sx(nx * 26);
      sy(ny * 18);
      px(-nx * 12);
      py(-ny * 8);
    };
    window.addEventListener("pointermove", move);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const chip = (s: (typeof ORBIT_INNER)[number], i: number, big: boolean, store: React.MutableRefObject<(HTMLDivElement | null)[]>) => (
    <div
      key={s.name}
      className={`orbit-item ${big ? "is-big" : ""}`}
      ref={(n) => {
        store.current[i] = n;
      }}
    >
      <div
        className="orbit-chip"
        onPointerEnter={() => (slow.current = true)}
        onPointerLeave={() => (slow.current = false)}
        data-cursor={s.name.toUpperCase()}
      >
        <BrandIcon icon={s.icon} size={big ? 30 : 22} />
        <span className="orbit-tip">{s.name}</span>
      </div>
    </div>
  );

  return (
    <div className="orbit" ref={root}>
      <div className="orbit-stage" ref={stage}>
        <div className="orbit-glow" />

        {/* Big Flutter mark pushed behind the portrait */}
        <div className="orbit-mark" aria-hidden="true">
          <BrandIcon icon={siFlutter} size={420} />
        </div>

        <svg className="orbit-rings" viewBox="-50 -50 100 100" aria-hidden="true">
          {RINGS.map((r, i) => (
            <ellipse
              key={i}
              cx={0}
              cy={0}
              rx={r.rx * 100}
              ry={r.ry * 100}
              transform={`translate(0 ${r.offY * 100}) rotate(${r.tilt})`}
            />
          ))}
        </svg>

        {ORBIT_INNER.map((s, i) => chip(s, i, true, innerNodes))}
        {ORBIT_OUTER.map((s, i) => chip(s, i, false, outerNodes))}

        <div className="portrait-cutout" ref={portrait}>
          <img
            src={img(PROFILE.photo)}
            alt={`${PROFILE.name}, ${PROFILE.role}`}
            width={382}
            height={900}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
}
