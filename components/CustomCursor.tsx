'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!isFinePointer || prefersReduced) {
      return;
    }

    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      cursorEl.classList.add('on');
    };

    const onMouseLeave = () => {
      cursorEl.classList.remove('on');
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, .chip, input, select, summary, [role="button"]',
      );
      cursorEl.classList.toggle('hov', Boolean(interactive));
    };

    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursorEl.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', onMouseOver);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={cursorRef} className="cur" aria-hidden="true" />;
}
