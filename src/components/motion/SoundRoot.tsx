"use client";

import { useEffect } from "react";
import { sound } from "@/lib/sound";
import { motion } from "@/lib/motion";

const INTERACTIVE = "a, button, [data-sound]";

export default function SoundRoot() {
  useEffect(() => {
    let lastTarget: Element | null = null;

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element).closest(INTERACTIVE);
      if (target && target !== lastTarget) sound.tick();
      lastTarget = target;
    };

    const onDown = (e: PointerEvent) => {
      const target = (e.target as Element).closest(INTERACTIVE);
      if (!target || target.hasAttribute("data-sound-toggle")) return;
      sound.click();
      if (e.pointerType === "touch" && sound.enabled && "vibrate" in navigator) navigator.vibrate(8);
    };

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      sound.scrollEnergy(motion.velocity);
    };
    loop();

    const onHide = () => {
      if (document.hidden && sound.enabled) sound.setEnabled(false);
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("visibilitychange", onHide);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  return null;
}
