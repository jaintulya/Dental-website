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
    [tour, follow] = useState(false),
    [fallback, fail] = useState(false),
    [angle, rotate] = useState(0),
    [loaded, ready] = useState(false);
  const ref = useRef<HTMLDivElement>(null),
    paint = useRef<(n: number) => void>(() => {});
  const manual = useRef(false);
  useEffect(() => {
    const host = ref.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !host ||
      motion.matches ||
      !window.IntersectionObserver ||
      navigator.hardwareConcurrency < 4 ||
      ("connection" in navigator &&
        (navigator.connection as { saveData?: boolean })?.saveData)
    )
      return;
    let close = false;
    function start() {
      if (!close || manual.current || motion.matches || scrollY < 45) return;
      follow(true);
      cleanup();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        close = entry.isIntersecting;
        start();
      },
      { rootMargin: "200px 0px" },
    );
    function cleanup() {
      observer.disconnect();
      removeEventListener("scroll", start);
    }
    observer.observe(host);
    addEventListener("scroll", start, { passive: true });
    return cleanup;
  }, []);
  const mounted = active || tour;
  useEffect(() => {
    if (!mounted) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let gone = false,
      dispose: (() => void) | undefined;
    const stop = () => {
      if (!gone) {
        fail(true);
        follow(false);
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
          if (manual.current) scene.draw(0);
          ready(true);
        })
        .catch(stop);
    return () => {
      gone = true;
      motion.removeEventListener("change", stop);
      dispose?.();
      paint.current = () => {};
    };
  }, [mounted, subject]);
  useEffect(() => {
    const host = ref.current;
    if (!tour || !host || !loaded) return;
    let frame = 0;
    function draw() {
      frame = 0;
      if (!host || manual.current) return;
      const r = host.getBoundingClientRect();
      const p = Math.min(
        1,
        Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)),
      );
      const ease = p * p * (3 - 2 * p);
      const arc = subject === "paint" ? 106 : subject === "tooth" ? 68 : 54;
      paint.current((ease - 0.5) * arc);
      host.style.setProperty("--turn", String(p));
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [tour, loaded, subject]);
  const move = (n: number) => {
    const a = Math.min(70, Math.max(-70, n));
    rotate(a);
    paint.current(a);
  };
  return (
    <div className="model" data-subject={subject}>
      <div style={{ position: "relative" }}>
        {children}
        <div
          className="modelStage"
          data-touring={tour && loaded}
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
        <button
          className="outline"
          disabled={active}
          onClick={() => {
            manual.current = true;
            follow(false);
            set(true);
            move(0);
          }}
        >
          {active ? "Loading model…" : "Explore in 3D"}
        </button>
      )}
      {tour && loaded && (
        <button
          className="bare original"
          onClick={() => {
            manual.current = true;
            follow(false);
            ready(false);
          }}
        >
          Show original
        </button>
      )}
    </div>
  );
}
