'use client';

import Image from 'next/image';
import { useState } from 'react';
import { HOTEL_SUITES, inr } from '@/components/hotel-resort/content';
import styles from '@/components/hotel-resort/hotel.module.css';

interface ArchedDoorsProps {
  onSelectSuite: (id: string) => void;
}

export function ArchedDoors({ onSelectSuite }: ArchedDoorsProps) {
  const [openPct, setOpenPct] = useState<Record<string, number>>({
    courtyard: 0,
    lake: 100,
    pool: 0,
  });

  const setDoor = (id: string, val: number) => {
    setOpenPct((prev) => ({ ...prev, [id]: val }));
  };

  return (
    <section id="suites" className={styles.doorsSection} aria-labelledby="suites-heading">
      <div className={styles.wrap}>
        <p className={styles.kicker}>Three Heritage Keys · Drag or Tap to Open</p>
        <h2 id="suites-heading" className={styles.heroTitle} style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
          Behind carved arches
        </h2>

        <div className={styles.doorsGrid}>
          {HOTEL_SUITES.map((suite) => {
            const pct = openPct[suite.id] ?? 0;
            const slide = (pct / 100) * 102;
            const isOpen = pct > 50;

            return (
              <article key={suite.id}>
                <div className={styles.doorArch}>
                  <Image
                    src={suite.image}
                    alt={`${suite.name} overlooking ${suite.view}`}
                    fill
                    sizes="(max-width: 900px) 92vw, 380px"
                    style={{ objectFit: 'cover' }}
                  />
                  <div
                    className={styles.shutterLeft}
                    style={{ transform: `translateX(-${slide}%)` }}
                    aria-hidden="true"
                  />
                  <div
                    className={styles.shutterRight}
                    style={{ transform: `translateX(${slide}%)` }}
                    aria-hidden="true"
                  />
                  {pct < 35 && (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 4,
                        display: 'grid',
                        placeContent: 'center',
                        textAlign: 'center',
                        pointerEvents: 'none',
                        padding: '1rem',
                      }}
                    >
                      <span className={styles.kicker}>{suite.code}</span>
                      <span style={{ fontFamily: 'var(--h-display)', fontSize: '1.5rem', marginTop: '0.3rem' }}>
                        {suite.name}
                      </span>
                    </div>
                  )}
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  aria-label={`Slide shutters for ${suite.name}`}
                  value={pct}
                  onChange={(e) => setDoor(suite.id, Number(e.target.value))}
                  className={styles.doorSlider}
                />

                <div style={{ marginTop: '0.5rem' }}>
                  <p className={styles.kicker}>
                    {suite.view} · {suite.size} · {inr(suite.nightlyRate)} / night
                  </p>
                  <h3 style={{ fontFamily: 'var(--h-display)', fontSize: '1.45rem', margin: '0.25rem 0 0' }}>
                    {suite.name}
                  </h3>
                  <p style={{ fontFamily: 'var(--h-serif)', fontSize: '1.02rem', color: '#dcd2c0', margin: '0.35rem 0 0' }}>
                    {suite.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDoor(suite.id, isOpen ? 0 : 100);
                    if (!isOpen) onSelectSuite(suite.id);
                  }}
                  className={styles.doorOpenBtn}
                >
                  {isOpen ? 'Close Shutters' : 'Open Door & Pick Suite'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
