'use client';

import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';
import { CAR_BRAND, CAR_IMAGES } from '@/components/car-detailing/content';
import styles from '@/components/car-detailing/car.module.css';

export function PolishLampHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [polishPct, setPolishPct] = useState(54);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    heroRef.current.style.setProperty('--lx', `${x.toFixed(1)}%`);
    heroRef.current.style.setProperty('--ly', `${y.toFixed(1)}%`);
  };

  const glossGu = Math.round(62 + (polishPct / 100) * 33);
  const swirls = Math.round(1240 * (1 - polishPct / 100));

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Paint correction inspection panel">
      <p className={styles.kicker}>
        {CAR_BRAND.bayLine} · {CAR_BRAND.cityNote}
      </p>
      <h1 className={styles.h1}>See what the sun sees.</h1>

      <div className={styles.polishStage} onPointerMove={handleMove}>
        {/* Unpolished haze + micro-swirl layer (matching exact panel geometry!) */}
        <Image
          src={CAR_IMAGES.tunnel}
          alt="Black paint panel inside studio LED tunnel showing haze and wash swirls"
          fill
          priority
          sizes="(max-width: 960px) 94vw, 1280px"
          style={{ objectFit: 'cover', filter: 'contrast(0.76) brightness(0.92) saturate(0.65) blur(0.6px)' }}
        />
        <svg
          viewBox="0 0 1000 500"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.52 }}
          aria-hidden="true"
        >
          {Array.from({ length: 42 }, (_, i) => {
            const cx = ((i * 193) % 940) + 30;
            const cy = ((i * 127) % 440) + 30;
            const r = 22 + (i % 5) * 14;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="#e8edf3"
                strokeWidth="0.9"
                strokeDasharray={`${r * 1.4} ${r * 2.1}`}
                transform={`rotate(${i * 37} ${cx} ${cy})`}
              />
            );
          })}
        </svg>

        {/* Corrected mirror-finish layer */}
        <div
          className={styles.polishedLayer}
          style={{ clipPath: `inset(0 ${100 - polishPct}% 0 0)` }}
        >
          <Image
            src={CAR_IMAGES.tunnel}
            alt="Corrected black panel polished to a crisp mirror reflection"
            fill
            priority
            sizes="(max-width: 960px) 94vw, 1280px"
            style={{ objectFit: 'cover', filter: 'contrast(1.16) brightness(1.04) saturate(1.08)' }}
          />
        </div>

        <div className={styles.reflectionSheen} aria-hidden="true" />
        <div className={styles.polishBar} style={{ left: `${polishPct}%` }} aria-hidden="true" />
        <div className={styles.padPuck} style={{ left: `${polishPct}%` }} aria-hidden="true" />
        <span className={styles.stageBadge} style={{ left: '0.85rem' }}>Corrected</span>
        <span className={styles.stageBadge} style={{ right: '0.85rem' }}>Swirl Marks</span>
      </div>

      <div className={styles.meterRow}>
        <div>
          <label htmlFor="polish-slider" className={styles.kicker} style={{ display: 'block', marginBottom: '0.2rem' }}>
            Sweep Polishing Pad ({polishPct}% panel done) · Move pointer for inspection lamp
          </label>
          <input
            id="polish-slider"
            type="range"
            min={10}
            max={92}
            value={polishPct}
            onChange={(e) => setPolishPct(Number(e.target.value))}
            className={styles.polishSlider}
          />
        </div>

        <div className={styles.meterStat}>
          <b>{glossGu}</b>
          <span style={{ fontSize: '0.72rem', color: '#97a3b0' }}>GU GLOSS</span>
        </div>

        <div className={styles.meterStat}>
          <b style={{ color: swirls < 150 ? '#4fe0f5' : '#f5a623' }}>
            {swirls.toLocaleString('en-IN')}
          </b>
          <span style={{ fontSize: '0.72rem', color: '#97a3b0' }}>SWIRLS (SAMPLE)</span>
        </div>
      </div>
    </section>
  );
}
