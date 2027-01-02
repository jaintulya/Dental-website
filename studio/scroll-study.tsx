"use client";
import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import "./scene.css";

// Native scroll is never captured. Only the visible scene updates its local timeline.
export function Scene({
  name,
  travel = 70,
  children,
  onHalf,
}: {
  name: string;
  travel?: number;
  onHalf?: (open: boolean) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!,
      pin = host.firstElementChild as HTMLElement;
    let frame = 0,
      prev = -1,
      visible = true;
    function draw() {
      frame = 0;
      const rect = host.getBoundingClientRect(),
        range = rect.height - pin.offsetHeight;
      const t = range < 2 ? 0 : Math.max(0, Math.min(1, -rect.top / range));
      if (t === prev) return;
      if (prev < 0 || prev > 0.5 !== t > 0.5) onHalf?.(t > 0.5);
      prev = t;
      pin.style.setProperty("--travel", String(t));
      pin.style.setProperty("--first", String(Math.min(1, t * 2)));
      pin.style.setProperty("--last", String(Math.max(0, t * 2 - 1)));
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(pin);
    resize.observe(host);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      },
      { rootMargin: "50%" },
    );
    observer.observe(host);
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
    };
  }, [onHalf]);
  return (
    <div
      ref={ref}
      className={"scrollStudy " + name}
      style={{ "--length": travel + "svh" } as CSSProperties}
    >
      <div className="studyPin">{children}</div>
    </div>
  );
}
