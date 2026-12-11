"use client";

import { useEffect } from "react";
import { clamp, motion } from "@/lib/motion";

export default function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.reduced = reducedQuery.matches;
    motion.y = window.scrollY;
    motion.smoothY = window.scrollY;
    root.classList.add("motion-ready");

    let raf = 0;
    let lastY = -1;
    let lastV = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const y = window.scrollY;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const ease = motion.reduced ? 1 : 0.11;

      motion.smoothY += (y - motion.smoothY) * ease;
      if (Math.abs(y - motion.smoothY) < 0.05) motion.smoothY = y;

      const rawV = y - motion.y;
      motion.y = y;
      motion.velocity += (rawV - motion.velocity) * 0.12;
      if (Math.abs(motion.velocity) < 0.01) motion.velocity = 0;
      motion.progress = clamp(motion.smoothY / max, 0, 1);

      const v = clamp(motion.velocity, -60, 60);
      if (Math.abs(motion.smoothY - lastY) > 0.01 || Math.abs(v - lastV) > 0.01) {
        root.style.setProperty("--sy", motion.smoothY.toFixed(2));
        root.style.setProperty("--progress", motion.progress.toFixed(4));
        root.style.setProperty("--vel", v.toFixed(2));
        lastY = motion.smoothY;
        lastV = v;
      }
    };
    tick();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    const onReducedChange = () => {
      motion.reduced = reducedQuery.matches;
    };
    reducedQuery.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gold"
    />
  );
}
