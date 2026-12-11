import type { CSSProperties } from "react";

export type Segment = { text: string; className?: string };

interface SplitTextProps {
  segments: Segment[];
  hero?: boolean;
  baseDelay?: number;
  stagger?: number;
}

export default function SplitText({
  segments,
  hero = false,
  baseDelay = 0,
  stagger = 0.06,
}: SplitTextProps) {
  const label = segments.map((s) => s.text).join(" ");
  let index = 0;

  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">
        {segments.map((segment, si) =>
          segment.text.split(" ").map((word, wi) => {
            const delay = baseDelay + index * stagger;
            index += 1;
            return (
              <span key={`${si}-${wi}`}>
                <span className="split-mask">
                  <span
                    className={`split-word ${hero ? "hero-word" : ""} ${segment.className ?? ""}`}
                    style={{ "--d": `${delay.toFixed(2)}s` } as CSSProperties}
                  >
                    {word}
                  </span>
                </span>{" "}
              </span>
            );
          })
        )}
      </span>
    </>
  );
}
