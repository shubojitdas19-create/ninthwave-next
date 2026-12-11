"use client";

import { useEffect, useRef } from "react";
import { clamp, motion } from "@/lib/motion";

interface MarqueeProps {
  items: string[];
  direction?: 1 | -1;
  outline?: boolean;
}

export default function Marquee({ items, direction = 1, outline = false }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let raf = 0;
    let inView = true;

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(track);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView) return;
      const half = track.scrollWidth / 2;
      const v = clamp(motion.velocity, -60, 60);
      const speed = motion.reduced ? 0 : 0.6 + Math.abs(v) * 0.35;
      x -= speed * direction * (v < 0 ? -1 : 1);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      const skew = motion.reduced ? 0 : clamp(v * -0.25, -10, 10);
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [direction]);

  const row = [...items, ...items];

  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div ref={trackRef} className="marquee-track flex w-max items-center whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`font-display px-5 text-5xl font-semibold tracking-[-0.03em] sm:px-8 sm:text-7xl lg:text-8xl ${
                outline
                  ? "text-transparent [-webkit-text-stroke:1px_rgba(114,185,201,0.55)]"
                  : "text-cloud"
              }`}
            >
              {item}
            </span>
            <span className="h-3 w-3 rotate-45 bg-gold sm:h-4 sm:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}
