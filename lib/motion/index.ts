export { useSmoothScroll, gsap, ScrollTrigger } from './useSmoothScroll';
export type { SmoothScrollOptions } from './useSmoothScroll';
export { useScrollRefresh } from './useScrollRefresh';

/** Deliberate custom easing curves shared across sites (never default linear). */
export const EASE = {
  /** Heavy weighted arrival — good for steel, stone, editorial plates. */
  heavy: 'power4.out',
  /** Mechanical precision snap — good for shutters, cuts, plates locking in. */
  snap: 'expo.out',
  /** Slow liquid settle — good for water, pours, daylight transitions. */
  liquid: 'sine.inOut',
  /** Architectural deceleration — good for camera zooms and floor plans. */
  camera: 'power3.inOut',
  /** Tactile sticker/card rebound — restrained, never cartoon bounce. */
  tack: 'back.out(1.4)',
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
