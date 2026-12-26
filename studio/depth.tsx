"use client";
import { useEffect } from "react";

// Only the element under the pointer pays for a transform update.
export function Depth() {
  useEffect(() => {
    const enabled = matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
    );
    const selector =
      ".fan,.works:not(.compact) .frame,.devicePair,.inviteBook,.binding,.proof #Lesson figure,.courses,.mint .anatomyPin,.paper .looks a,.block .spotHome,.grain #Projects a,.roomtour,.surface>div,.prints button";
    let target: HTMLElement | null = null,
      frame = 0,
      x = 0,
      y = 0;
    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!target) return;
      target.removeAttribute("data-tilting");
      for (const prop of ["--rx", "--ry", "--degrees", "--shine"])
        target.style.removeProperty(prop);
      target = null;
    }
    function paint() {
      frame = 0;
      if (!target) return;
      const r = target.getBoundingClientRect();
      const u = Math.max(-0.5, Math.min(0.5, (x - r.left) / r.width - 0.5)),
        v = Math.max(-0.5, Math.min(0.5, (y - r.top) / r.height - 0.5));
      const d = target.matches(".fan,.inviteBook") ? 18 : 8;
      target.dataset.tilting = "";
      target.style.setProperty("--rx", String(-v || 0.0001));
      target.style.setProperty("--ry", String(u));
      target.style.setProperty("--degrees", Math.hypot(u, v) * d + "deg");
      target.style.setProperty("--shine", Math.round((u + 0.5) * 100) + "%");
    }
    function follow(e: PointerEvent) {
      if (!enabled.matches || e.pointerType !== "mouse") return;
      const el =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>(selector)
          : null;
      if (el !== target) {
        clear();
        target = el;
      }
      x = e.clientX;
      y = e.clientY;
      if (target && !frame) frame = requestAnimationFrame(paint);
    }
    document.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    enabled.addEventListener("change", clear);
    return () => {
      clear();
      document.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      enabled.removeEventListener("change", clear);
    };
  }, []);
  return null;
}
