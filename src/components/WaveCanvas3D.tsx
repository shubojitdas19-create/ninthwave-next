"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { clamp, motion } from "@/lib/motion";

const RIPPLE_COUNT = 5;

const waveChunk = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uPointerAmp;
  uniform vec4 uRipples[${RIPPLE_COUNT}];

  float waveHeight(vec2 p, float t) {
    float amp = 1.0 + uEnergy * 0.55 + uScroll * 0.35;
    float primary = sin(p.x * 0.15 + t * 0.85) * cos(p.y * 0.17 + t * 0.65) * 1.5;
    float secondary = sin(p.x * 0.33 - t * 1.15 + p.y * 0.21) * 0.45;
    float chop = sin(p.x * 0.8 + p.y * 0.6 - t * 2.1) * 0.12 * (1.0 + uEnergy * 2.0);
    float crest = exp(-pow((p.y + 2.0 + sin(t * 0.32) * 3.0) * 0.13, 2.0)) * sin(p.x * 0.11 + t * 0.5) * 1.75;
    float h = (primary + secondary + crest) * amp + chop;

    float d = distance(p, uPointer);
    h += exp(-d * d * 0.018) * uPointerAmp * 1.4;

    for (int i = 0; i < ${RIPPLE_COUNT}; i++) {
      vec4 r = uRipples[i];
      float age = t - r.z;
      if (age > 0.0 && age < 4.0) {
        float rd = distance(p, r.xy);
        float front = age * 7.5;
        float ring = exp(-pow(rd - front, 2.0) * 0.18);
        h += ring * sin(rd * 1.1 - age * 7.0) * r.w * (1.0 - age / 4.0) * 1.3;
      }
    }
    return h;
  }
`;

const rampChunk = /* glsl */ `
  uniform vec3 cNavy;
  uniform vec3 cDeep;
  uniform vec3 cTeal;
  uniform vec3 cGold;
  vec3 ramp(float h) {
    float n = clamp((h + 2.0) / 4.6, 0.0, 1.0);
    vec3 c = mix(cNavy, cDeep, smoothstep(0.0, 0.42, n));
    c = mix(c, cTeal, smoothstep(0.42, 0.8, n));
    c = mix(c, cGold, smoothstep(0.82, 1.0, n));
    return c;
  }
`;

const surfaceVertex = /* glsl */ `
  ${waveChunk}
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vHeight;
  varying float vFade;
  void main() {
    vec3 pos = position;
    float h = waveHeight(pos.xz, uTime);
    pos.y += h;
    vHeight = h;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (18.0 / -mv.z) * (1.0 + smoothstep(1.4, 2.6, h) * 0.9);
    vFade = smoothstep(62.0, 10.0, -mv.z);
  }
`;

const pointsFragment = /* glsl */ `
  ${rampChunk}
  uniform float uOpacity;
  varying float vHeight;
  varying float vFade;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(ramp(vHeight), a * uOpacity * vFade);
  }
`;

const linesFragment = /* glsl */ `
  ${rampChunk}
  uniform float uOpacity;
  varying float vHeight;
  varying float vFade;
  void main() {
    gl_FragColor = vec4(ramp(vHeight), uOpacity * vFade);
  }
`;

const dustVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vGold;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.4 + aSeed * 6.283) * 0.5;
    p.x += sin(uTime * 0.12 + aSeed * 10.0) * 0.8;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aSeed * 3.5) * uPixelRatio * (14.0 / -mv.z);
    vAlpha = 0.25 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.3 + aSeed * 40.0));
    vGold = step(0.78, aSeed);
  }
`;

const dustFragment = /* glsl */ `
  uniform vec3 cTeal;
  uniform vec3 cGold;
  varying float vAlpha;
  varying float vGold;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(mix(cTeal, cGold, vGold), a * vAlpha);
  }
`;

export default function WaveCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isSmall = window.innerWidth < 768;
    const pixelRatio = Math.min(window.devicePixelRatio, isSmall ? 1.5 : 2);

    let width = container.clientWidth;
    let height = Math.max(container.clientHeight, 1);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x101820, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const portrait = () => width / height < 0.85;
    const camera = new THREE.PerspectiveCamera(portrait() ? 62 : 50, width / height, 0.1, 200);
    const baseCam = () =>
      portrait() ? { y: 6.4, z: 19 } : { y: 7.0, z: 21 };

    const colors = {
      cNavy: { value: new THREE.Color(0x13202c) },
      cDeep: { value: new THREE.Color(0x2e7f93) },
      cTeal: { value: new THREE.Color(0x72b9c9) },
      cGold: { value: new THREE.Color(0xe8c98b) },
    };

    const shared = {
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(999, 999) },
      uPointerAmp: { value: 0 },
      uRipples: {
        value: Array.from({ length: RIPPLE_COUNT }, () => new THREE.Vector4(0, 0, -100, 0)),
      },
      uPixelRatio: { value: pixelRatio },
      ...colors,
    };

    const planeW = isSmall ? 54 : 72;
    const planeD = isSmall ? 44 : 52;
    const geo = new THREE.PlaneGeometry(planeW, planeD, isSmall ? 90 : 150, isSmall ? 70 : 100);
    geo.rotateX(-Math.PI / 2);
    const wireGeo = new THREE.WireframeGeometry(
      new THREE.PlaneGeometry(planeW, planeD, isSmall ? 45 : 75, isSmall ? 35 : 50).rotateX(-Math.PI / 2)
    );

    const pointsMat = new THREE.ShaderMaterial({
      vertexShader: surfaceVertex,
      fragmentShader: pointsFragment,
      uniforms: { ...shared, uSize: { value: isSmall ? 1.5 : 1.25 }, uOpacity: { value: 0.95 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const linesMat = new THREE.ShaderMaterial({
      vertexShader: surfaceVertex,
      fragmentShader: linesFragment,
      uniforms: { ...shared, uSize: { value: 1 }, uOpacity: { value: 0.16 } },
      transparent: true,
      depthWrite: false,
    });

    const group = new THREE.Group();
    group.position.set(0, -1.2, -4);
    const points = new THREE.Points(geo, pointsMat);
    const lines = new THREE.LineSegments(wireGeo, linesMat);
    group.add(lines, points);
    scene.add(group);

    const dustCount = isSmall ? 140 : 260;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    const dustSeed = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 56;
      dustPos[i * 3 + 1] = Math.random() * 15 - 0.5;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 6;
      dustSeed[i] = Math.random();
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("aSeed", new THREE.BufferAttribute(dustSeed, 1));
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: dustVertex,
      fragmentShader: dustFragment,
      uniforms: { uTime: shared.uTime, uPixelRatio: shared.uPixelRatio, cTeal: colors.cTeal, cGold: colors.cGold },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.2);
    const hit = new THREE.Vector3();
    const pointerTarget = new THREE.Vector2(999, 999);
    const screenPointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let pointerAmpTarget = 0;
    let lastMove = 0;
    let rippleIndex = 0;
    let elapsed = 0;

    const projectToWater = (clientX: number, clientY: number) => {
      ndc.set((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      if (!raycaster.ray.intersectPlane(waterPlane, hit)) return null;
      group.worldToLocal(hit);
      return { x: hit.x, z: hit.z };
    };

    const onMove = (clientX: number, clientY: number) => {
      screenPointer.tx = (clientX / window.innerWidth - 0.5) * 2;
      screenPointer.ty = (clientY / window.innerHeight - 0.5) * 2;
      const p = projectToWater(clientX, clientY);
      if (p) {
        pointerTarget.set(p.x, p.z);
        pointerAmpTarget = 1;
        lastMove = elapsed;
      }
    };

    const addRipple = (clientX: number, clientY: number, strength: number) => {
      const p = projectToWater(clientX, clientY);
      if (!p) return;
      shared.uRipples.value[rippleIndex].set(p.x, p.z, elapsed, strength);
      rippleIndex = (rippleIndex + 1) % RIPPLE_COUNT;
    };

    const handlePointerMove = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    const handlePointerDown = (e: PointerEvent) => addRipple(e.clientX, e.clientY, 1);
    const handleTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) onMove(t.clientX, t.clientY);
    };
    const handleTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) {
        onMove(t.clientX, t.clientY);
        addRipple(t.clientX, t.clientY, 0.8);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    if (isCoarse) {
      window.addEventListener("touchstart", handleTouchStart, { passive: true });
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
    }

    const handleResize = () => {
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      if (isCoarse && w === width && Math.abs(h - height) < 160) return;
      width = w;
      height = h;
      camera.aspect = w / h;
      camera.fov = portrait() ? 62 : 50;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let running = !document.hidden;
    const handleVisibility = () => {
      running = !document.hidden;
      if (running) clock.getDelta();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const clock = new THREE.Clock();
    let raf = 0;
    let energy = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!running) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += motion.reduced ? dt * 0.15 : dt;
      shared.uTime.value = elapsed;

      energy += (clamp(Math.abs(motion.velocity) / 35, 0, 1) - energy) * 0.06;
      shared.uEnergy.value = energy;
      const p = motion.progress;
      shared.uScroll.value = p;

      if (elapsed - lastMove > 1.6) pointerAmpTarget = 0;
      shared.uPointerAmp.value += (pointerAmpTarget - shared.uPointerAmp.value) * 0.05;
      shared.uPointer.value.lerp(pointerTarget, 0.08);

      screenPointer.x += (screenPointer.tx - screenPointer.x) * 0.04;
      screenPointer.y += (screenPointer.ty - screenPointer.y) * 0.04;

      const base = baseCam();
      const dive = Math.sin(p * Math.PI);
      camera.position.x = screenPointer.x * (isCoarse ? 1 : 2.4) + Math.sin(p * Math.PI * 2) * 1.5;
      camera.position.y = base.y - screenPointer.y * 1.1 - dive * 3.2 + p * 1.2;
      camera.position.z = base.z - p * 7;
      camera.lookAt(screenPointer.x * 0.7, 0.35 - dive * 1.4, -6 - p * 4);
      camera.rotateZ(clamp(motion.velocity, -60, 60) * -0.0012);

      group.rotation.y = p * 0.35;
      dust.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      geo.dispose();
      wireGeo.dispose();
      pointsMat.dispose();
      linesMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="ocean-fallback pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh overflow-hidden"
    />
  );
}
