"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { clamp } from "@/lib/motion";
import type { Segment } from "./SplitText";

export default function ScrollWords({ segments }: { segments: Segment[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = segments.flatMap((s) =>
    s.text.split(" ").map((w) => ({ word: w, className: s.className }))
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let inView = false;
    let last = -1;

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(el);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.35), 0, 1);
      if (Math.abs(p - last) > 0.001) {
        el.style.setProperty("--p", p.toFixed(4));
        last = p;
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <p
      ref={ref}
      style={{ "--n": words.length } as CSSProperties}
      className="font-display text-pretty text-[clamp(1.85rem,5.2vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-cloud"
    >
      <span className="sr-only">{segments.map((s) => s.text).join(" ")}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span
              className={`scrub-word ${w.className ?? ""}`}
              style={{ "--i": i } as CSSProperties}
            >
              {w.word}
            </span>{" "}
          </span>
        ))}
      </span>
    </p>
  );
}
