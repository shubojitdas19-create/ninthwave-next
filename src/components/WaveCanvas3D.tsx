"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function WaveCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;

    try {
      const isMobile = window.innerWidth < 768;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x101820, isMobile ? 0.02 : 0.019);

      const aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      const camera = new THREE.PerspectiveCamera(
        aspect < 0.85 ? 60 : 50,
        aspect,
        0.1,
        200
      );

      // Pull camera slightly closer & higher on mobile portrait so the 3D wave fills the viewport
      const baseCamY = aspect < 0.85 ? 6.2 : 7.0;
      const baseCamZ = aspect < 0.85 ? 19.5 : 21.0;
      camera.position.set(0, baseCamY, baseCamZ);
      camera.lookAt(0, 0.4, -4);

      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
      renderer.setClearColor(0x101820, 1);
      container.appendChild(renderer.domElement);

      // 3D Ocean Wave Geometry
      const width = isMobile ? 48 : 68;
      const depth = isMobile ? 38 : 48;
      const segX = isMobile ? 54 : 98;
      const segZ = isMobile ? 38 : 66;

      const planeGeo = new THREE.PlaneGeometry(width, depth, segX, segZ);
      planeGeo.rotateX(-Math.PI / 2);

      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const vertexCount = posAttr.count;
      const basePositions = new Float32Array(vertexCount * 3);
      const colors = new Float32Array(vertexCount * 3);

      for (let i = 0; i < vertexCount; i++) {
        basePositions[i * 3] = posAttr.getX(i);
        basePositions[i * 3 + 1] = posAttr.getY(i);
        basePositions[i * 3 + 2] = posAttr.getZ(i);
      }
      planeGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      // Architectural wireframe mesh
      const wireMat = new THREE.MeshBasicMaterial({
        vertexColors: true,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      const waveMesh = new THREE.Mesh(planeGeo, wireMat);
      waveMesh.position.set(0, -1.2, -4);
      scene.add(waveMesh);

      // Luminous crest particles
      const pointsMat = new THREE.PointsMaterial({
        size: isMobile ? 0.16 : 0.14,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const wavePoints = new THREE.Points(planeGeo, pointsMat);
      wavePoints.position.copy(waveMesh.position);
      scene.add(wavePoints);

      // Horizon atmospheric dust
      const dustCount = isMobile ? 90 : 180;
      const dustGeo = new THREE.BufferGeometry();
      const dustPos = new Float32Array(dustCount * 3);
      const dustCol = new Float32Array(dustCount * 3);

      const cTeal = new THREE.Color(0x72b9c9);
      const cDeepTeal = new THREE.Color(0x2e7f93);
      const cNavy = new THREE.Color(0x13202c);
      const cGold = new THREE.Color(0xe8c98b);

      for (let i = 0; i < dustCount; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 52;
        dustPos[i * 3 + 1] = Math.random() * 14 - 0.5;
        dustPos[i * 3 + 2] = (Math.random() - 0.5) * 36 - 6;

        const isGold = Math.random() > 0.78;
        const c = isGold ? cGold : cTeal;
        dustCol[i * 3] = c.r;
        dustCol[i * 3 + 1] = c.g;
        dustCol[i * 3 + 2] = c.b;
      }

      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCol, 3));

      const dustMat = new THREE.PointsMaterial({
        size: isMobile ? 0.11 : 0.095,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const dustPoints = new THREE.Points(dustGeo, dustMat);
      scene.add(dustPoints);

      // Pointer + touch interaction
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };

      const updatePointer = (clientX: number, clientY: number) => {
        targetPointer.x = (clientX / window.innerWidth - 0.5) * 2;
        targetPointer.y = (clientY / window.innerHeight - 0.5) * 2;
      };

      const handlePointerMove = (e: PointerEvent) => {
        updatePointer(e.clientX, e.clientY);
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (e.touches.length > 0) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("touchmove", handleTouchMove, { passive: true });

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = Math.max(container.clientHeight, 1);
        const newAspect = w / h;
        camera.fov = newAspect < 0.85 ? 60 : 50;
        camera.aspect = newAspect;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();
      const tempColor = new THREE.Color();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = prefersReducedMotion ? 1.5 : clock.getElapsedTime();

        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

        const scrollFactor = Math.min(window.scrollY / 900, 1);

        camera.position.x = currentPointer.x * 2.5;
        camera.position.y = baseCamY - currentPointer.y * 1.2 - scrollFactor * 1.6;
        camera.position.z = baseCamZ - scrollFactor * 3.2;
        camera.lookAt(currentPointer.x * 0.7, 0.35 - scrollFactor * 1.1, -5);

        const colorAttr = planeGeo.attributes.color as THREE.BufferAttribute;

        for (let i = 0; i < vertexCount; i++) {
          const x = basePositions[i * 3];
          const z = basePositions[i * 3 + 2];

          const primarySwell =
            Math.sin(x * 0.15 + t * 0.85) * Math.cos(z * 0.17 + t * 0.65) * 1.5;
          const secondaryRipple =
            Math.sin(x * 0.33 - t * 1.15 + z * 0.21) * 0.45;
          const ninthCrest =
            Math.exp(-Math.pow((z + 2 + Math.sin(t * 0.32) * 3) * 0.13, 2)) *
            Math.sin(x * 0.11 + t * 0.5) *
            1.75;

          const y = primarySwell + secondaryRipple + ninthCrest;
          posAttr.setY(i, y);

          const norm = THREE.MathUtils.clamp((y + 2.0) / 4.6, 0, 1);

          if (norm < 0.42) {
            tempColor.copy(cNavy).lerp(cDeepTeal, norm / 0.42);
          } else if (norm < 0.8) {
            tempColor.copy(cDeepTeal).lerp(cTeal, (norm - 0.42) / 0.38);
          } else {
            tempColor.copy(cTeal).lerp(cGold, (norm - 0.8) / 0.2);
          }

          colorAttr.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
        }

        posAttr.needsUpdate = true;
        colorAttr.needsUpdate = true;

        dustPoints.rotation.y = t * 0.02;
        dustPoints.position.y = Math.sin(t * 0.4) * 0.25;

        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("resize", handleResize);
        planeGeo.dispose();
        wireMat.dispose();
        pointsMat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
