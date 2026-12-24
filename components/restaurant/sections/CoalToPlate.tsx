'use client';

import Image from 'next/image';
import { useState } from 'react';
import { CRAFT_CHAPTERS } from '@/components/restaurant/content';
import styles from '@/components/restaurant/restaurant.module.css';

/**
 * Asymmetric editorial Fire & Craft spread.
 * Replaces cartoon layer diagrams with full-frame culinary photography
 * synchronized to three hairline craft chapters.
 */
export function CoalToPlate() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CRAFT_CHAPTERS[activeIdx];

  return (
    <section id="craft" className={styles.craftSection} aria-labelledby="rest-craft-heading">
      <div className={styles.container}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowRule} aria-hidden="true" />
          The Craft · Wood, Stone &amp; Brass
        </p>
        <h2 id="rest-craft-heading" className={styles.sectionTitle}>
          Heat, <em>held patiently.</em>
        </h2>

        <div className={styles.craftGrid}>
          <div className={styles.craftMediaWrap}>
            <div className={styles.craftPhoto}>
              {CRAFT_CHAPTERS.map((chapter, idx) => (
                <Image
                  key={chapter.id}
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 960px) 92vw, 44vw"
                  className={styles.craftPhotoImg}
                  style={{
                    opacity: idx === activeIdx ? 1 : 0,
                    transform: idx === activeIdx ? 'scale(1)' : 'scale(1.04)',
                    pointerEvents: 'none',
                  }}
                />
              ))}
            </div>
            <p className={styles.craftCaption}>
              <span>{current.num} — {current.label}</span>
              <span>{current.caption}</span>
            </p>
          </div>

          <div className={styles.chapterList} role="tablist" aria-label="Kitchen craft chapters">
            {CRAFT_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`${styles.chapterBtn} ${isActive ? '' : styles.chapterBtnIdle}`}
                >
                  <span className={styles.chapterNum}>{chapter.num}</span>
                  <div>
                    <h3 className={styles.chapterTitle}>{chapter.title}</h3>
                    <p className={styles.chapterBody}>{chapter.copy}</p>
                    <p className={styles.chapterMetric}>{chapter.metric}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
