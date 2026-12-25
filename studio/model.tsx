"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
export type Subject = "tooth" | "retreat" | "apartment" | "paint" | "facade";
export function Model({
  subject,
  children,
}: {
  subject: Subject;
  children: ReactNode;
}) {
  const [active, set] = useState(false),
    [fallback, fail] = useState(false),
    [angle, rotate] = useState(0),
    [loaded, ready] = useState(false);
  const ref = useRef<HTMLDivElement>(null),
    paint = useRef<(n: number) => void>(() => {});
  useEffect(() => {
    if (!active) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let gone = false,
      dispose: (() => void) | undefined;
    const stop = () => {
      if (!gone) {
        fail(true);
        set(false);
      }
    };
    motion.addEventListener("change", stop);
    if (motion.matches || (navigator.hardwareConcurrency || 8) < 4)
      queueMicrotask(stop);
    else
      import("./scene")
        .then(({ mount }) => {
          if (gone || !ref.current) return;
          const scene = mount(ref.current, subject, stop);
          dispose = scene.release;
          paint.current = scene.draw;
          ready(true);
        })
        .catch(stop);
    return () => {
      gone = true;
      motion.removeEventListener("change", stop);
      dispose?.();
      paint.current = () => {};
    };
  }, [active, subject]);
  const move = (n: number) => {
    const a = Math.min(70, Math.max(-70, n));
    rotate(a);
    paint.current(a);
  };
  return (
    <div className="model">
      <div style={{ position: "relative" }}>
        {children}
        <div
          ref={ref}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        />
      </div>
      {active && loaded ? (
        <>
          <label>
            Rotate view · {angle}°
            <input
              type="range"
              min="-70"
              max="70"
              value={angle}
              onChange={(e) => move(+e.target.value)}
            />
          </label>
          <div className="row">
            <button className="outline" onClick={() => move(angle - 20)}>
              Left
            </button>
            <button className="outline" onClick={() => move(angle + 20)}>
              Right
            </button>
            <button
              className="bare"
              onClick={() => {
                set(false);
                ready(false);
                rotate(0);
              }}
            >
              Show original
            </button>
          </div>
        </>
      ) : fallback ? (
        <p role="status">
          Static view · 3D unavailable on this device or motion setting.
        </p>
      ) : (
        <button className="outline" disabled={active} onClick={() => set(true)}>
          {active ? "Loading model…" : "Explore in 3D"}
        </button>
      )}
    </div>
  );
}
