"use client";

import { useEffect, useState } from "react";
import { sound } from "@/lib/sound";

export default function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => sound.subscribe(setOn), []);

  return (
    <button
      type="button"
      data-sound-toggle
      aria-pressed={on}
      aria-label={on ? "Mute sound" : "Enable sound"}
      onClick={() => sound.setEnabled(!on)}
      className={`press group flex h-11 items-center gap-2.5 rounded-full border px-3.5 transition-colors duration-500 ${
        on ? "border-gold/40 bg-gold/10" : "border-teal/20 bg-harbour/70 hover:border-teal/50"
      }`}
    >
      <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`eq-bar w-[2px] rounded-full ${on ? "bg-gold" : "bg-cloud/50"}`}
            data-on={on}
            style={{ animationDelay: `${i * -0.23}s` }}
          />
        ))}
      </span>
      <span className="font-mono-tech hidden text-[10px] tracking-[0.18em] text-cloud/80 uppercase sm:inline">
        {on ? "Sound on" : "Sound"}
      </span>
    </button>
  );
}
