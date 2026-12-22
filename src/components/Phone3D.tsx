import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { prefersReducedMotion } from "../lib/scroll";

type ScreenItem = { src: string; label: string };

type Props = {
  screens: ScreenItem[];
  accent: string;
  title: string;
  activeIdx?: number;
  isActive?: boolean;
  direction?: 1 | -1;
  onInspect?: (idx: number) => void;
};

function createRoundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createScreenAlphaMask() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 552;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 36);
    ctx.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

function isWebGLAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function Phone3D({
  screens,
  accent,
  title,
  activeIdx = 1,
  isActive = true,
  direction = 1,
  onInspect,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglOk, setWebglOk] = useState(true);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const activeIdxRef = useRef(activeIdx);
  activeIdxRef.current = activeIdx;
  const onInspectRef = useRef(onInspect);
  onInspectRef.current = onInspect;
  const prevActiveRef = useRef(isActive);
  const entryProgressRef = useRef(isActive ? 1 : 0);
  const entryDirRef = useRef<1 | -1>(direction);
  const kickEntryRef = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return;
    }

    const reduced = prefersReducedMotion();
    let width = host.clientWidth || 560;
    let height = host.clientHeight || 400;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglOk(false);
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const computeCamZ = (aspect: number) =>
      aspect < 1.15 ? 7.4 / Math.max(aspect, 0.72) : 6.7;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.05, computeCamZ(width / height));

    // Studio lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4, 5.5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(new THREE.Color(accent), 1.9);
    rimLight.position.set(-5, 1.8, -3.5);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const fillLight = new THREE.AmbientLight(0xffffff, 0.62);
    scene.add(fillLight);

    // Shared geometries & materials for all 3 phones (lighter segments on mobile)
    const curveSegs = isMobile ? 14 : 22;
    const bevelSegs = isMobile ? 3 : 5;
    const bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.36, 2.82, 0.23), {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.028,
      bevelSegments: bevelSegs,
      curveSegments: curveSegs,
    });
    bodyGeo.center();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c2433,
      metalness: 0.84,
      roughness: 0.22,
      clearcoat: 0.95,
      clearcoatRoughness: 0.1,
    });

    const bezelGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.28, 2.74, 0.19), {
      depth: 0.012,
      bevelEnabled: false,
      curveSegments: curveSegs,
    });
    bezelGeo.center();
    const bezelMat = new THREE.MeshBasicMaterial({ color: 0x05070c });

    const sideBtnMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b475c,
      metalness: 0.85,
      roughness: 0.25,
    });
    const volGeo = new THREE.BoxGeometry(0.028, 0.22, 0.038);
    const pwrGeo = new THREE.BoxGeometry(0.028, 0.34, 0.038);

    const camGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.42, 0.44, 0.09), {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 3,
      curveSegments: 14,
    });
    camGeo.center();
    const camMat = new THREE.MeshPhysicalMaterial({
      color: 0x111724,
      metalness: 0.72,
      roughness: 0.24,
    });
    const lensGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.022, 18);
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0x090d16,
      metalness: 0.95,
      roughness: 0.08,
    });

    const alphaTex = createScreenAlphaMask();
    const screenGeo = new THREE.PlaneGeometry(1.21, 2.63);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.045,
      roughness: 0.05,
      metalness: 0.1,
      clearcoat: 1,
      alphaMap: alphaTex,
      depthWrite: false,
    });
    const islandGeo = new THREE.CapsuleGeometry(0.032, 0.2, 5, 10);
    const islandMat = new THREE.MeshBasicMaterial({ color: 0x000000 });

    const trioGroup = new THREE.Group();
    scene.add(trioGroup);

    const slots: {
      pos: [number, number, number];
      rot: [number, number, number];
      baseY: number;
    }[] = [
      { pos: [-1.58, -0.08, -0.46], rot: [0.05, 0.34, 0.06], baseY: -0.08 },
      { pos: [0, 0.08, 0.3], rot: [0, 0, 0], baseY: 0.08 },
      { pos: [1.58, -0.08, -0.46], rot: [0.05, -0.34, -0.06], baseY: -0.08 },
    ];

    const loader = new THREE.TextureLoader();
    const screenMats: THREE.MeshBasicMaterial[] = [];
    const loadedTexes: THREE.Texture[] = [];
    const phoneGroups: THREE.Group[] = [];
    let cancelled = false;

    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);

    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      const slot = slots[i];
      g.position.set(slot.pos[0], slot.pos[1], slot.pos[2]);
      g.rotation.set(slot.rot[0], slot.rot[1], slot.rot[2]);

      g.add(new THREE.Mesh(bodyGeo, bodyMat));

      // Back camera module
      const bump = new THREE.Mesh(camGeo, camMat);
      bump.position.set(-0.32, 1.0, -0.088);
      g.add(bump);
      [
        [-0.42, 1.1],
        [-0.42, 0.9],
        [-0.22, 1.0],
      ].forEach(([lx, ly]) => {
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.rotation.x = Math.PI / 2;
        lens.position.set(lx, ly, -0.105);
        g.add(lens);
      });

      // Side buttons
      const v1 = new THREE.Mesh(volGeo, sideBtnMat);
      v1.position.set(-0.71, 0.54, 0);
      const v2 = new THREE.Mesh(volGeo, sideBtnMat);
      v2.position.set(-0.71, 0.24, 0);
      const pwr = new THREE.Mesh(pwrGeo, sideBtnMat);
      pwr.position.set(0.71, 0.4, 0);
      g.add(v1, v2, pwr);

      const bezel = new THREE.Mesh(bezelGeo, bezelMat);
      bezel.position.z = 0.084;
      g.add(bezel);

      const scrMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        alphaMap: alphaTex,
        transparent: true,
        toneMapped: false,
      });
      screenMats.push(scrMat);

      const scr = new THREE.Mesh(screenGeo, scrMat);
      scr.position.z = 0.092;
      g.add(scr);

      const glass = new THREE.Mesh(screenGeo, glassMat);
      glass.position.z = 0.094;
      g.add(glass);

      const island = new THREE.Mesh(islandGeo, islandMat);
      island.rotation.z = Math.PI / 2;
      island.position.set(0, 1.16, 0.098);
      g.add(island);

      const scrItem = screens[i % screens.length];
      loader.load(scrItem.src, (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        loadedTexes.push(tex);
        scrMat.map = tex;
        scrMat.needsUpdate = true;
      });

      trioGroup.add(g);
      phoneGroups.push(g);
    }

    // Drag to rotate trio + subtle hover tilt
    let isDragging = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let rotY = 0;
    let rotX = 0.04;
    let targetRotY = 0;
    let targetRotX = 0.04;
    let hoverX = 0;
    let hoverY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      host.setPointerCapture?.(e.pointerId);
      host.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        movedDist += Math.hypot(dx, dy);
        lastX = e.clientX;
        lastY = e.clientY;
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.005));
      } else if (e.pointerType === "mouse") {
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.24;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.12;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      host.releasePointerCapture?.(e.pointerId);
      host.style.cursor = "grab";
      if (movedDist < 6 && onInspectRef.current) {
        onInspectRef.current(activeIdxRef.current);
      }
    };

    const onPointerLeave = () => {
      hoverX = 0;
      hoverY = 0;
    };

    host.style.cursor = "grab";
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerUp);
    host.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(() => {
      const nw = host.clientWidth;
      const nh = host.clientHeight;
      if (!nw || !nh) return;
      width = nw;
      height = nh;
      const asp = width / height;
      camera.aspect = asp;
      camera.position.z = computeCamZ(asp);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    ro.observe(host);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;
    let disposed = false;

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const t = clock.getElapsedTime();

      if (kickEntryRef.current) {
        kickEntryRef.current = false;
        if (!reduced) {
          entryProgressRef.current = 0;
          rotY = entryDirRef.current * 0.52;
          targetRotY = 0;
          rotX = 0.08;
          targetRotX = 0.04;
        } else {
          entryProgressRef.current = 1;
        }
      }

      if (entryProgressRef.current < 1) {
        entryProgressRef.current = Math.min(1, entryProgressRef.current + 0.022);
      }
      const ep = entryProgressRef.current;
      const easedEntry = 1 - Math.pow(1 - ep, 3);
      const trioScale = reduced ? 1 : 0.9 + 0.1 * easedEntry;

      if (!isDragging && !reduced) {
        const idleY = Math.sin(t * 0.65) * 0.14;
        const idleX = Math.cos(t * 0.5) * 0.03;
        targetRotY += (hoverX + idleY - targetRotY) * 0.03;
        targetRotX += (hoverY + 0.04 + idleX - targetRotX) * 0.035;
      }

      rotY += (targetRotY - rotY) * 0.085;
      rotX += (targetRotX - rotX) * 0.095;
      trioGroup.rotation.y = rotY;
      trioGroup.rotation.x = rotX;
      trioGroup.scale.setScalar(trioScale);

      const fanX = reduced ? 1.58 : 1.15 + (1.58 - 1.15) * easedEntry;
      phoneGroups[0].position.x = -fanX;
      phoneGroups[2].position.x = fanX;

      if (!reduced) {
        phoneGroups.forEach((pg, i) => {
          pg.position.y = slots[i].baseY + Math.sin(t * 1.35 + i * 1.15) * 0.065;
        });
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelled = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
      host.removeEventListener("pointerleave", onPointerLeave);

      bodyGeo.dispose();
      bodyMat.dispose();
      bezelGeo.dispose();
      bezelMat.dispose();
      volGeo.dispose();
      pwrGeo.dispose();
      sideBtnMat.dispose();
      camGeo.dispose();
      camMat.dispose();
      lensGeo.dispose();
      lensMat.dispose();
      screenGeo.dispose();
      glassMat.dispose();
      islandGeo.dispose();
      islandMat.dispose();
      alphaTex.dispose();
      screenMats.forEach((m) => m.dispose());
      loadedTexes.forEach((tex) => tex.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      rimLightRef.current = null;
    };
  }, [screens]);

  useEffect(() => {
    if (rimLightRef.current) {
      rimLightRef.current.color.set(accent);
    }
  }, [accent]);

  useEffect(() => {
    if (isActive && !prevActiveRef.current) {
      entryDirRef.current = direction;
      kickEntryRef.current = true;
    }
    prevActiveRef.current = isActive;
  }, [isActive, direction]);

  if (!webglOk) {
    return (
      <div className="phone3d-trio-fallback">
        {screens.slice(0, 3).map((scr, idx) => (
          <button
            key={scr.src}
            type="button"
            className={`phone3d-fb-item slot-${idx}`}
            onClick={() => onInspect?.(idx)}
            aria-label={`${title} ${scr.label}`}
          >
            <div className="phone3d-fallback-inner">
              <div className="phone3d-fallback-island" />
              <img src={scr.src} alt={`${title} ${scr.label}`} />
            </div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="phone3d-host"
      aria-label={`Interactive 3D phone trio for ${title}`}
      data-cursor="DRAG 3D"
    />
  );
}
