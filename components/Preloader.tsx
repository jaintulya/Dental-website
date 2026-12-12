'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/data/site';

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    const dismiss = () => setDone(true);
    const loadTimer = window.setTimeout(dismiss, 700);
    const fallbackTimer = window.setTimeout(dismiss, 1600);

    const onLoad = () => {
      window.setTimeout(dismiss, 350);
    };

    if (document.readyState === 'complete') {
      window.setTimeout(dismiss, 450);
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }

    return () => {
      window.clearTimeout(loadTimer);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <div
      className={`pre${done ? ' pre-done' : ''}`}
      aria-hidden="true"
    >
      <div>
        <b>{siteConfig.clinic.shortMark}</b>
        <span>{siteConfig.clinic.name}</span>
        <i />
      </div>
    </div>
  );
}
