'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollOptions {
  /** Smoothing factor (0–1). Lower feels silkier. Default 0.085. */
  lerp?: number;
  wheelMultiplier?: number;
  orientation?: 'vertical' | 'horizontal';
  gestureOrientation?: 'vertical' | 'horizontal' | 'both';
  /** Allow smooth scroll on touch devices? Keep false so phones get native scroll. */
  allowTouch?: boolean;
}

/**
 * Desktop-only Lenis smooth scroll wired to GSAP ScrollTrigger via a single ticker.
 * - Native scroll preserved on touch devices (`pointer: coarse`).
 * - Skipped automatically under `prefers-reduced-motion: reduce`.
 * - Cleaned up on unmount and reset on `popstate` so Next.js navigation never fights inertia.
 */
export function useSmoothScroll(options: SmoothScrollOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);
  const {
    lerp = 0.085,
    wheelMultiplier = 0.95,
    orientation = 'vertical',
    gestureOrientation = 'vertical',
    allowTouch = false,
  } = options;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || (!allowTouch && isCoarse)) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp,
      wheelMultiplier,
      orientation,
      gestureOrientation,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      allowNestedScroll: true,
    });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tick = (timeSeconds: number) => {
      lenis.raf(timeSeconds * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onPopState = () => lenis.reset();
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [lerp, wheelMultiplier, orientation, gestureOrientation, allowTouch]);

  return lenisRef;
}

export { gsap, ScrollTrigger };
