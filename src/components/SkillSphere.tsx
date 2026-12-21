import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import BrandIcon from "./BrandIcon";
import type { Skill3DItem } from "../data";
import { prefersReducedMotion } from "../lib/scroll";

export function CustomSkillIcon({
  type,
  color,
  size = 26,
}: {
  type: NonNullable<Skill3DItem["customIcon"]>;
  color: string;
  size?: number;
}) {
  if (type === "bloc") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2 3 7l9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </svg>
    );
  }
  if (type === "arch") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.8" />
        <rect x="14" y="3" width="7" height="7" rx="1.8" />
        <rect x="8.5" y="14" width="7" height="7" rx="1.8" />
        <path d="M6.5 10v1.5A2.5 2.5 0 0 0 9 14h6a2.5 2.5 0 0 0 2.5-2.5V10" />
      </svg>
    );
  }
  if (type === "api") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="m13.5 6-3 12" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v6.5c0 1.66 3.58 3 8 3s8-1.34 8-3V5.5" />
      <path d="M4 12v6.5c0 1.66 3.58 3 8 3s8-1.34 8-3V12" />
    </svg>
  );
}

export function SkillIconGlyph({ skill, size = 26 }: { skill: Skill3DItem; size?: number }) {
  if (skill.icon) {
    return <BrandIcon icon={skill.icon} size={size} color={skill.color} />;
  }
  if (skill.customIcon) {
    return <CustomSkillIcon type={skill.customIcon} color={skill.color} size={size} />;
  }
  return null;
}

function isWebGLAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

function shortestAngleDiff(current: number, target: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

type Props = {
  skills: Skill3DItem[];
  activeIndex: number;
  onSelect: (idx: number) => void;
  spinTarget: number | null;
  onSpinComplete: () => void;
};

export default function SkillSphere({
  skills,
  activeIndex,
  onSelect,
  spinTarget,
  onSpinComplete,
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const spinTargetRef = useRef<number | null>(spinTarget);
  spinTargetRef.current = spinTarget;
  const onSpinCompleteRef = useRef(onSpinComplete);
  onSpinCompleteRef.current = onSpinComplete;

  // Evenly distribute skills across a unit sphere (Fibonacci lattice)
  const points = useMemo(() => {
    const n = skills.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return skills.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });
  }, [skills]);

  const pointsRef = useRef(points);
  pointsRef.current = points;

  useEffect(() => {
    const stage = stageRef.current;
    const canvasHost = canvasHostRef.current;
    if (!stage || !canvasHost) return;

    const reduced = prefersReducedMotion();
    let size = stage.clientWidth || 440;

    // Optional Three.js WebGL wireframe globe inside the sphere
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let globeGroup: THREE.Group | null = null;
    let disposables: (() => void)[] = [];

    if (isWebGLAvailable()) {
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(size, size);
        renderer.setClearColor(0x000000, 0);
        canvasHost.appendChild(renderer.domElement);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        camera.position.z = 5.4;

        globeGroup = new THREE.Group();
        globeGroup.rotation.order = "XYZ";
        scene.add(globeGroup);

        // Geodesic wireframe globe
        const icoGeo = new THREE.IcosahedronGeometry(1.56, 2);
        const wireGeo = new THREE.WireframeGeometry(icoGeo);
        const wireMat = new THREE.LineBasicMaterial({
          color: 0x47c5fb,
          transparent: true,
          opacity: 0.16,
        });
        const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
        globeGroup.add(wireMesh);

        // Subtle glowing vertex dots
        const ptsMat = new THREE.PointsMaterial({
          color: 0x7dd3fc,
          size: 0.045,
          transparent: true,
          opacity: 0.52,
        });
        const ptsMesh = new THREE.Points(icoGeo, ptsMat);
        globeGroup.add(ptsMesh);

        // Soft inner core
        const coreGeo = new THREE.SphereGeometry(0.95, 24, 24);
        const coreMat = new THREE.MeshBasicMaterial({
          color: 0x0b1730,
          transparent: true,
          opacity: 0.55,
        });
        globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

        // 2 thin orbital rings
        const ringGeo = new THREE.TorusGeometry(1.78, 0.01, 12, 96);
        const ringMat1 = new THREE.MeshBasicMaterial({
          color: 0x47c5fb,
          transparent: true,
          opacity: 0.28,
        });
        const ring1 = new THREE.Mesh(ringGeo, ringMat1);
        ring1.rotation.set(Math.PI / 2.6, 0.35, 0);
        globeGroup.add(ring1);

        const ringMat2 = new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          transparent: true,
          opacity: 0.24,
        });
        const ring2 = new THREE.Mesh(ringGeo, ringMat2);
        ring2.rotation.set(-Math.PI / 3.1, -0.5, 0.2);
        globeGroup.add(ring2);

        disposables.push(() => {
          icoGeo.dispose();
          wireGeo.dispose();
          wireMat.dispose();
          ptsMat.dispose();
          coreGeo.dispose();
          coreMat.dispose();
          ringGeo.dispose();
          ringMat1.dispose();
          ringMat2.dispose();
        });
      } catch {
        renderer = null;
      }
    }

    const ro = new ResizeObserver(() => {
      size = stage.clientWidth || 440;
      if (renderer && camera) {
        renderer.setSize(size, size);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
      }
    });
    ro.observe(stage);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    // Rotation & inertia state
    let rotX = 0.2;
    let rotY = -0.35;
    let velX = 0;
    let velY = reduced ? 0 : 0.0045;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let hovered = false;

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest(".sphere-chip")) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.setPointerCapture?.(e.pointerId);
      stage.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.0075;
      velX = -dy * 0.0065;
      rotY += velY;
      rotX = Math.max(-1.15, Math.min(1.15, rotX + velX));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      stage.releasePointerCapture?.(e.pointerId);
      stage.style.cursor = "grab";
    };

    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };

    stage.style.cursor = "grab";
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);

    let rafId = 0;
    let disposed = false;

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const targetIdx = spinTargetRef.current;
      if (targetIdx !== null && pointsRef.current[targetIdx]) {
        const pt = pointsRef.current[targetIdx];
        const targetY = -Math.atan2(pt.x, pt.z);
        const targetX = Math.atan2(pt.y, Math.hypot(pt.x, pt.z));
        const dy = shortestAngleDiff(rotY, targetY);
        const dx = targetX - rotX;
        rotY += dy * 0.1;
        rotX += dx * 0.1;
        velX = 0;
        velY = 0;
        if (Math.abs(dy) < 0.012 && Math.abs(dx) < 0.012) {
          onSpinCompleteRef.current();
        }
      } else if (!isDragging) {
        if (!reduced && !hovered) {
          // Gentle auto-orbit
          velY += (0.0042 - velY) * 0.03;
          velX *= 0.92;
        } else {
          // Silky inertia decay on drag release / hover
          velX *= 0.94;
          velY *= 0.94;
        }
        rotY += velY;
        rotX = Math.max(-1.15, Math.min(1.15, rotX + velX));
      }

      // Sync WebGL globe rotation 1:1 with the logo points
      if (globeGroup && renderer && scene && camera) {
        globeGroup.rotation.x = rotX;
        globeGroup.rotation.y = rotY;
        renderer.render(scene, camera);
      }

      // Project Fibonacci sphere points onto DOM logo nodes
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const radius = size * 0.39;

      const pts = pointsRef.current;
      for (let i = 0; i < pts.length; i++) {
        const node = nodeRefs.current[i];
        if (!node) continue;
        const p = pts[i];

        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const depth01 = (z2 + 1) / 2; // 0 = far back, 1 = front center
        const scale = 0.56 + 0.58 * depth01;
        const opacity = 0.28 + 0.72 * depth01;
        const blur = z2 < -0.15 ? ((-z2 - 0.15) * 2.2).toFixed(2) : "0";
        const zIndex = z2 > 0 ? Math.round(20 + z2 * 20) : Math.round(4 + depth01 * 6);

        node.style.transform = `translate3d(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(2);
        node.style.filter = blur === "0" ? "none" : `blur(${blur}px)`;
        node.style.zIndex = String(zIndex);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
      disposables.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === canvasHost) {
          canvasHost.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className="sphere-col">
      <div className="sphere-stage" ref={stageRef} data-cursor="SPIN 3D">
        <div className="sphere-glow" aria-hidden="true" />
        <div className="sphere-webgl" ref={canvasHostRef} aria-hidden="true" />

        {skills.map((skill, idx) => (
          <button
            key={skill.name}
            type="button"
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            className={`sphere-node sphere-chip ${idx === activeIndex ? "is-active" : ""}`}
            style={{ "--skill-color": skill.color } as React.CSSProperties}
            onClick={() => onSelect(idx)}
            onPointerEnter={() => onSelect(idx)}
            aria-label={`Inspect ${skill.name}`}
            data-cursor={skill.name.toUpperCase()}
          >
            <SkillIconGlyph skill={skill} size={24} />
          </button>
        ))}
      </div>

      <p className="sphere-hint">Drag to spin the 3D sphere · Hover or click any logo</p>
    </div>
  );
}
