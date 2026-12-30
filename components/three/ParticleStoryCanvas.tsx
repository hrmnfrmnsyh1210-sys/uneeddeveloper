import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  generateFinale,
  generateShape,
  SHAPE_IDS,
  ShapeId,
} from "./particleShapes";

gsap.registerPlugin(ScrollTrigger);

/** Static artwork used when WebGL is unavailable (no external assets). */
const STATIC_FALLBACK_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#1E2F8F"/>
        <stop offset="38%" stop-color="#1E9BD1"/>
        <stop offset="72%" stop-color="#1E9E45"/>
        <stop offset="100%" stop-color="#7AE03A"/>
      </linearGradient>
      <radialGradient id="bg" cx="65%" cy="45%" r="60%">
        <stop offset="0%" stop-color="#121f45" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#070B1A" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1440" height="900" fill="#070B1A"/>
    <rect width="1440" height="900" fill="url(#bg)"/>
    <g fill="none" stroke="url(#g)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" opacity="0.75" transform="translate(760 190) scale(2.1)">
      <path d="M52 54 L52 112 Q52 156 100 156 Q148 156 148 112 L148 54"/>
      <path d="M100 128 L100 40" stroke-width="20"/>
      <path d="M100 20 L73 51 L127 51 Z" fill="url(#g)" stroke="none"/>
    </g>
    <g fill="#9AA6C0" opacity="0.35">
      <circle cx="140" cy="120" r="1.5"/><circle cx="320" cy="240" r="1"/>
      <circle cx="1180" cy="160" r="1.5"/><circle cx="1320" cy="640" r="1"/>
      <circle cx="220" cy="720" r="1.2"/><circle cx="980" cy="820" r="1"/>
    </g>
  </svg>`
)}`;

const VERTEX_SHADER = `
  attribute vec3 aTo;
  attribute vec3 aScatter;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTwinkle;

  uniform float uTime;
  uniform float uMorph;
  uniform float uScatter;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uPixelRatio;
  uniform vec2 uCenter;
  uniform float uShapeScale;
  uniform float uReducedMotion;
  uniform float uFinale;

  varying float vMix;
  varying float vAlpha;
  varying float vHover;

  void main() {
    float m = smoothstep(0.0, 1.0, uMorph);
    vec3 pos = mix(position, aTo, m);
    pos += aScatter * uScatter * 2.6;

    float t = uTime * (1.0 - uReducedMotion * 0.92);
    float floatAmp = 1.0 - uReducedMotion;
    pos.x += (sin(t * 0.55 + aPhase) * 0.032 + sin(t * 0.35 + aPhase * 2.1) * 0.05 * uFinale) * floatAmp;
    pos.y += (cos(t * 0.45 + aPhase * 1.23) * 0.032 + sin(t * 0.42 + aPhase * 1.7) * 0.09 * uFinale) * floatAmp;
    pos.z += sin(t * 0.35 + aPhase * 0.8) * (0.04 + 0.05 * uFinale) * floatAmp;

    // Cursor never displaces particles — only a subtle brightness lift.
    vHover = smoothstep(1.1, 0.0, length(pos.xy - uMouse))
      * uMouseActive * (1.0 - uReducedMotion);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vMix = clamp((pos.x - uCenter.x) / uShapeScale + 0.5, 0.0, 1.0);
    float twinkle = 0.78 + 0.22 * sin(t * 1.7 + aPhase * 3.0);
    vAlpha = (0.25 + aTwinkle * 0.75) * twinkle * (1.0 - uScatter * 0.18);
    // Finale fragments sit behind contact info: keep them softer than focal shapes.
    vAlpha *= mix(1.0, 0.62, uFinale);

    // Small, crisp dots instead of wide overlapping glows
    gl_PointSize = aSize * uPixelRatio * (24.0 / max(1.0, -mvPosition.z));
  }
`;

const FRAGMENT_SHADER = `
  uniform float uOpacity;
  varying float vMix;
  varying float vAlpha;
  varying float vHover;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float core = smoothstep(0.43, 0.28, d);
    float halo = pow(smoothstep(0.5, 0.0, d), 2.0) * 0.25;

    vec3 navy = vec3(0.118, 0.184, 0.561);   // #1E2F8F
    vec3 azure = vec3(0.118, 0.608, 0.820);  // #1E9BD1
    vec3 forest = vec3(0.118, 0.620, 0.271); // #1E9E45
    vec3 lime = vec3(0.478, 0.878, 0.227);   // #7AE03A

    vec3 color = mix(mix(navy, azure, 0.5), azure, smoothstep(0.0, 0.22, vMix));
    color = mix(color, forest, smoothstep(0.35, 0.76, vMix));
    color = mix(color, lime, smoothstep(0.76, 1.0, vMix));
    color = mix(color, vec3(0.85, 1.0, 0.78), vHover * 0.12);

    float alpha = min((core + halo) * vAlpha * uOpacity * (1.0 + vHover * 0.2), 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

const makeStarTexture = (): THREE.CanvasTexture => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.35)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

interface Layout {
  mobile: boolean;
  count: number;
  scale: number;
  centers: { x: number; y: number }[];
}

const getLayout = (): Layout => {
  const mobile = window.innerWidth < 768;
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  return {
    mobile,
    count: mobile ? 6000 : 20000,
    scale: aspect < 1 ? 3.8 : 6.2,
    centers: mobile
      ? SHAPE_IDS.map(() => ({ x: 0, y: 2.05 }))
      : [
          { x: 2.75, y: 0.1 },   // Hero: U + arrow, copy on left
          { x: -2.9, y: 0 },     // Tentang: phone, copy on right
          { x: 2.9, y: 0 },      // Layanan: laptop, copy on left
          { x: 0, y: 0.35 },     // Keahlian: globe
          { x: 0, y: 0 },        // Portofolio: circuit network
          { x: 0, y: 0 },        // Kontak: fragmen bentuk sebelumnya di bawah
        ],
  };
};

/**
 * Single fixed full-screen WebGL particle canvas driving the entire story.
 * ~20k particles on desktop / 6k on mobile, custom shader + additive blending,
 * reversible scroll-driven morph through six procedural silhouettes.
 */
export const ParticleStoryCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x070b1a, 1);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    const setCameraDistance = () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.position.z = aspect < 1 ? 11.5 : 9;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    setCameraDistance();

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reducedMotion = reducedMotionQuery.matches;

    let layout = getLayout();
    const { count } = layout;

    // Build all six target point clouds for the current breakpoint.
    const buildShapes = (l: Layout): Float32Array[] =>
      SHAPE_IDS.map((shape: ShapeId, idx) =>
        shape === "finale"
          ? generateFinale({
              count,
              scale: l.scale,
              offsetX: 0,
              offsetY: 0,
              seed: 17 + idx * 31,
              mobile: l.mobile,
            })
          : generateShape(shape, {
              count,
              scale: l.scale,
              offsetX: l.centers[idx].x,
              offsetY: l.centers[idx].y,
              seed: 17 + idx * 31,
            })
      );
    let shapes = buildShapes(layout);

    const fromData = new Float32Array(shapes[0]);
    const toData = new Float32Array(shapes[0]);
    const scatterData = new Float32Array(count * 3);
    const sizeData = new Float32Array(count);
    const phaseData = new Float32Array(count);
    const twinkleData = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const mag = 0.35 + Math.random() * 0.95;
      scatterData[i * 3] = Math.sin(phi) * Math.cos(theta) * mag;
      scatterData[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * mag;
      scatterData[i * 3 + 2] = Math.cos(phi) * mag * 0.7;
      sizeData[i] = 1.0 + Math.random() * 0.95 + (i % 37 === 0 ? 0.7 : 0);
      phaseData[i] = Math.random() * Math.PI * 2;
      twinkleData[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    const fromAttr = new THREE.BufferAttribute(fromData, 3);
    fromAttr.setUsage(THREE.DynamicDrawUsage);
    const toAttr = new THREE.BufferAttribute(toData, 3);
    toAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute("position", fromAttr);
    geometry.setAttribute("aTo", toAttr);
    geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatterData, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizeData, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phaseData, 1));
    geometry.setAttribute("aTwinkle", new THREE.BufferAttribute(twinkleData, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uScatter: { value: 0 },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uMouseActive: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uCenter: { value: new THREE.Vector2(layout.centers[0].x, layout.centers[0].y) },
      uShapeScale: { value: layout.scale },
      uReducedMotion: { value: reducedMotion ? 1 : 0 },
      uFinale: { value: 0 },
      uOpacity: { value: 0.9 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(geometry, material);
    particles.frustumCulled = false;
    scene.add(particles);

    // Small background starfield
    const starCount = layout.mobile ? 280 : 650;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 34;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      starPositions[i * 3 + 2] = -2 - Math.random() * 7;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starTexture = makeStarTexture();
    const starMat = new THREE.PointsMaterial({
      map: starTexture,
      color: 0x9aa6c0,
      size: 0.11,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    stars.frustumCulled = false;
    scene.add(stars);

    // Pointer reaction in world coordinates at z = 0
    let mouseTargetActive = 0;
    let mouseTargetX = 99;
    let mouseTargetY = 99;
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType === "touch") return;
      const vh = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
      const vw = vh * camera.aspect;
      mouseTargetX = (e.clientX / window.innerWidth - 0.5) * vw;
      mouseTargetY = (0.5 - e.clientY / window.innerHeight) * vh;
      mouseTargetActive = 1;
    };
    const onPointerLeave = () => {
      mouseTargetActive = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    // Scroll-driven morph progress (GSAP ScrollTrigger, fully reversible)
    let chapterCenters: number[] = [];
    let targetMorph = 0;
    let currentMorph = 0;
    let activePair = "";

    const measureChapters = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-particle-chapter]")
      );
      chapterCenters = sections.map(
        (el) =>
          el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2
      );
    };
    // Hold the assembled shape around every chapter center before dispersing.
    const HOLD = 0.28;
    const computeMorph = () => {
      if (chapterCenters.length < 2) return 0;
      const probe = window.scrollY + window.innerHeight * 0.5;
      if (probe <= chapterCenters[0]) return 0;
      const last = chapterCenters.length - 1;
      if (probe >= chapterCenters[last]) return last;
      for (let i = 0; i < last; i++) {
        if (probe >= chapterCenters[i] && probe <= chapterCenters[i + 1]) {
          const span = Math.max(1, chapterCenters[i + 1] - chapterCenters[i]);
          const t = (probe - chapterCenters[i]) / span;
          if (t < HOLD) return i;
          if (t > 1 - HOLD) return i + 1;
          return i + (t - HOLD) / (1 - 2 * HOLD);
        }
      }
      return 0;
    };

    measureChapters();
    targetMorph = computeMorph();
    currentMorph = targetMorph;

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: "max",
      onUpdate: () => {
        targetMorph = computeMorph();
      },
      onRefresh: () => {
        measureChapters();
        targetMorph = computeMorph();
      },
    });

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const next = getLayout();
        setCameraDistance();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
        const geometryChanged =
          next.mobile !== layout.mobile || next.scale !== layout.scale;
        layout = next;
        if (geometryChanged) {
          shapes = buildShapes(layout);
          uniforms.uShapeScale.value = layout.scale;
          activePair = "";
        }
        measureChapters();
        targetMorph = computeMorph();
        ScrollTrigger.refresh();
      }, 160);
    };
    window.addEventListener("resize", onResize);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      uniforms.uReducedMotion.value = reducedMotion ? 1 : 0;
      if (reducedMotion) mouseTargetActive = 0;
    };
    reducedMotionQuery.addEventListener("change", onMotionChange);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (document.hidden) return;

      elapsed += dt;
      uniforms.uTime.value = elapsed;

      const target = reducedMotion ? Math.round(targetMorph) : targetMorph;
      const smoothing = reducedMotion ? 1 : 1 - Math.pow(0.92, dt * 60);
      currentMorph += (target - currentMorph) * smoothing;

      const maxIdx = SHAPE_IDS.length - 1;
      const idxA = Math.min(maxIdx, Math.max(0, Math.floor(currentMorph)));
      const idxB = Math.min(maxIdx, idxA + 1);
      const frac = currentMorph - idxA;
      const pair = `${idxA}-${idxB}`;

      if (pair !== activePair) {
        fromData.set(shapes[idxA]);
        toData.set(shapes[idxB]);
        fromAttr.needsUpdate = true;
        toAttr.needsUpdate = true;
        activePair = pair;
      }

      const eased = frac * frac * (3 - 2 * frac);
      uniforms.uMorph.value = reducedMotion ? 0 : eased;
      uniforms.uScatter.value = reducedMotion ? 0 : Math.sin(frac * Math.PI);
      const finaleBlend = Math.max(0, Math.min(1, currentMorph - 4));
      uniforms.uFinale.value =
        finaleBlend * finaleBlend * (3 - 2 * finaleBlend) * (1 - (reducedMotion ? 1 : 0));

      const cA = layout.centers[idxA];
      const cB = layout.centers[idxB];
      uniforms.uCenter.value.set(
        cA.x + (cB.x - cA.x) * eased,
        cA.y + (cB.y - cA.y) * eased
      );

      uniforms.uMouse.value.x +=
        (mouseTargetX - uniforms.uMouse.value.x) * 0.08;
      uniforms.uMouse.value.y +=
        (mouseTargetY - uniforms.uMouse.value.y) * 0.08;
      uniforms.uMouseActive.value +=
        (mouseTargetActive - uniforms.uMouseActive.value) * 0.06;

      stars.rotation.y = elapsed * 0.004 * (1 - (reducedMotion ? 1 : 0));
      particles.rotation.y = Math.sin(elapsed * 0.18) * 0.05 * (1 - (reducedMotion ? 1 : 0));

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      scrollTrigger.kill();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
      geometry.dispose();
      material.dispose();
      starGeo.dispose();
      starMat.dispose();
      starTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={STATIC_FALLBACK_SVG}
          alt=""
          className="h-full w-full object-cover opacity-85"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
