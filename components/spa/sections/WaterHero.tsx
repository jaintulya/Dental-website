'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';
import { SPA_BRAND, SPA_IMAGES } from '@/components/spa/content';
import styles from '@/components/spa/spa.module.css';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function WaterHero() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleTap = (e: PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 2300);
  };

  return (
    <section
      id="top"
      className={styles.hero}
      onPointerDown={handleTap}
      aria-label="Neer & Clay quiet water surface"
    >
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="neer-ripple">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7">
            <animate
              attributeName="baseFrequency"
              dur="18s"
              values="0.012 0.02;0.02 0.012;0.012 0.02"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="14" />
        </filter>
      </svg>

      {ripples.map((r) => (
        <span
          key={r.id}
          className={styles.rippleRing}
          style={{ left: r.x, top: r.y }}
          aria-hidden="true"
        />
      ))}

      <div style={{ position: 'relative', zIndex: 2 }}>
        <div className={styles.basinWrap}>
          <Image
            src={SPA_IMAGES.hero}
            alt="Quiet stone water basin and warm linen inside Neer & Clay"
            fill
            priority
            sizes="(max-width: 640px) 78vw, 440px"
            className={styles.basinImg}
            style={{ filter: 'url(#neer-ripple) saturate(0.78)' }}
          />
        </div>
        <h1 className={styles.heroTitle}>{SPA_BRAND.name}</h1>
        <p className={styles.heroQuietNote}>Tap the water · Scroll slowly</p>
      </div>
    </section>
  );
}
