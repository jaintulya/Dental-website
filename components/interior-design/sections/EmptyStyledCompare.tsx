'use client';

import Image from 'next/image';
import { useState } from 'react';
import { INT_IMAGES } from '@/components/interior-design/content';
import styles from '@/components/interior-design/interior.module.css';

export function EmptyStyledCompare() {
  const [pct, setPct] = useState(56);

  return (
    <section id="compare" className={styles.compareSection} aria-labelledby="compare-heading">
      <div className={styles.section}>
        <p className={styles.eyebrow}>Empty Shell → Lived-In Room</p>
        <h2 id="compare-heading" className={styles.h2}>
          Swipe between raw &amp; styled
        </h2>

        <div className={styles.compareBox}>
          {/* Empty / raw monochrome plaster view */}
          <Image
            src={INT_IMAGES.styled}
            alt="Raw unstyled plaster and stone room before furniture placement"
            fill
            sizes="(max-width: 960px) 94vw, 1200px"
            style={{
              objectFit: 'cover',
              filter: 'grayscale(0.9) brightness(1.08) contrast(0.84)',
            }}
          />

          {/* Styled warm color interior */}
          <div
            className={styles.compareStyled}
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          >
            <Image
              src={INT_IMAGES.styled}
              alt="Finished interior styled with warm clay, teak, and stone textures"
              fill
              sizes="(max-width: 960px) 94vw, 1200px"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div className={styles.compareDivider} style={{ left: `${pct}%` }} aria-hidden="true" />
          <span className={styles.compareTag} style={{ left: '0.9rem' }}>Styled</span>
          <span className={styles.compareTag} style={{ right: '0.9rem' }}>Raw Shell</span>
        </div>

        <label htmlFor="empty-styled-range" className={styles.eyebrow} style={{ display: 'block', marginTop: '0.9rem' }}>
          Drag divider ({pct}% styled)
        </label>
        <input
          id="empty-styled-range"
          type="range"
          min={10}
          max={90}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          className={styles.compareRange}
        />
      </div>
    </section>
  );
}
