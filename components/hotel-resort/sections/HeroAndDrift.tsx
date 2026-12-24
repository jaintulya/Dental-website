'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { DAY_DRIFT, HOTEL_BRAND, HOTEL_IMAGES } from '@/components/hotel-resort/content';
import styles from '@/components/hotel-resort/hotel.module.css';

export function HeroAndDrift() {
  const [activeIdx, setActiveIdx] = useState(3);
  const current = DAY_DRIFT[activeIdx];

  return (
    <>
      <section className={styles.hero} aria-label="Kothi 11 courtyard">
        <Image
          src={HOTEL_IMAGES.hero}
          alt="Heritage sandstone courtyard glowing with lanterns at dusk"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p className={styles.kicker}>
            {HOTEL_BRAND.checkInOut} · {HOTEL_BRAND.cityNote}
          </p>
          <h1 className={styles.heroTitle}>{HOTEL_BRAND.name}</h1>
          <p className={styles.heroLead}>
            Eleven quiet rooms arranged around sandstone arches, still water, and hand-lit
            lanterns. Drift from first light to night calm below.
          </p>
          <div style={{ marginTop: '1.8rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link href="#stay" className={styles.primaryBtn}>
              Check Stay Dates
            </Link>
            <Link href="#suites" className={styles.navCta}>
              Open Suite Doors
            </Link>
          </div>
        </div>
      </section>

      <section
        id="day"
        className={styles.driftSection}
        style={{ backgroundColor: current.bg, color: current.ink }}
        aria-labelledby="drift-heading"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker} style={{ color: activeIdx === 0 ? '#6e4914' : '#e0a347' }}>
            Horizontal Timeline · Tap or Swipe
          </p>
          <h2 id="drift-heading" className={styles.heroTitle} style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', color: 'inherit' }}>
            Dawn to lantern night
          </h2>

          <div className={styles.driftTrack} role="group" aria-label="Time of day timeline">
            {DAY_DRIFT.map((stop, idx) => (
              <button
                key={stop.id}
                type="button"
                aria-pressed={idx === activeIdx}
                onClick={() => setActiveIdx(idx)}
                className={`${styles.driftCard} ${idx === activeIdx ? styles.driftCardActive : ''}`}
              >
                <p className={styles.kicker} style={{ color: 'inherit', opacity: 0.78 }}>
                  {stop.label}
                </p>
                <p className={styles.driftTime}>{stop.time}</p>
                <h3 className={styles.driftTitle}>{stop.title}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.88, margin: '0.65rem 0 0' }}>
                  {stop.copy}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
