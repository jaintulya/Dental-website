'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Refreshes GSAP ScrollTrigger positions once web fonts and images inside
 * `scopeRef` have finished loading, so pinned/scrubbed start & end marks stay accurate.
 */
export function useScrollRefresh(scopeRef?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const scheduleRefresh = () => {
      if (!active) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (active) ScrollTrigger.refresh();
      }, 120);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRefresh).catch(() => {});
    }

    const root = scopeRef?.current ?? document;
    const imgs = Array.from(root.querySelectorAll('img')).filter((img) => !img.complete);
    for (const img of imgs) {
      img.addEventListener('load', scheduleRefresh, { once: true });
      img.addEventListener('error', scheduleRefresh, { once: true });
    }

    return () => {
      active = false;
      clearTimeout(timer);
      for (const img of imgs) {
        img.removeEventListener('load', scheduleRefresh);
        img.removeEventListener('error', scheduleRefresh);
      }
    };
  }, [scopeRef]);
}
