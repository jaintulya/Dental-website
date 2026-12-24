'use client';

import Image from 'next/image';
import { useState } from 'react';
import { BRIDAL_SPREAD } from '@/components/salon/content';
import styles from '@/components/salon/salon.module.css';

export function BridalSpread() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="bridal" className={styles.bridalSection} aria-labelledby="bridal-heading">
      <div className={styles.section}>
        <div className={styles.bridalGrid}>
          <div className={styles.bridalVisual}>
            {BRIDAL_SPREAD.map((look, idx) => (
              <div
                key={look.id}
                className={styles.bridalLayer}
                style={{
                  clipPath: idx <= activeIdx ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                  zIndex: idx,
                }}
              >
                <Image
                  src={look.image}
                  alt={look.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 480px"
                  style={{ objectFit: 'cover', objectPosition: '50% 22%' }}
                />
              </div>
            ))}
          </div>

          <div>
            <p className={styles.eyebrow}>Bridal Folio</p>
            <h2 id="bridal-heading" className={styles.h2}>
              Three days, <i>three cuts.</i>
            </h2>
            <p className={styles.editorialLead} style={{ marginTop: '1rem', maxWidth: '46ch' }}>
              Select each day below to slice the lookbook sheet and inspect lighting notes.
            </p>

            <ul className={styles.bridalStepList}>
              {BRIDAL_SPREAD.map((look, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li key={look.id} className={styles.bridalStep}>
                    <button
                      type="button"
                      className={styles.bridalStepBtn}
                      aria-pressed={isActive}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <p className={styles.eyebrow}>
                        <span
                          className={styles.swatchDot}
                          style={{ background: look.swatch }}
                          aria-hidden="true"
                        />
                        {look.index} · {look.day}
                      </p>
                      <h3
                        className={styles.stylistName}
                        style={{
                          fontSize: isActive ? '2.1rem' : '1.65rem',
                          color: isActive ? 'var(--s-ink)' : 'var(--s-taupe)',
                          transition: 'color 220ms ease',
                        }}
                      >
                        {look.title}
                      </h3>
                      <p className={styles.stylistNote}>{look.copy}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
