'use client';

import { useState } from 'react';
import {
  INT_BRAND,
  ROOM_PIECES,
  SWATCHES,
  type MaterialSwatch,
} from '@/components/interior-design/content';
import styles from '@/components/interior-design/interior.module.css';

interface RoomArrangeHeroProps {
  swatch: MaterialSwatch;
  onSwatchChange: (s: MaterialSwatch) => void;
}

export function RoomArrangeHero({ swatch, onSwatchChange }: RoomArrangeHeroProps) {
  const [placedCount, setPlacedCount] = useState(5);

  return (
    <section id="plan" className={styles.heroSection} aria-label="Interactive top-down room plan">
      <div className={styles.heroGrid}>
        <div>
          <p className={styles.eyebrow}>
            {INT_BRAND.cityNote} · Material &amp; Space Planning
          </p>
          <h1 className={styles.h1}>
            Rooms <i>arranged</i><br />for quiet living.
          </h1>
          <p className={styles.lead}>
            Toggle furniture onto the top-down floor plan and shift the room palette between
            terracotta clay, pressed olive, and raw sand.
          </p>

          <div className={styles.swatchRow} role="group" aria-label="Material swatch palette">
            {SWATCHES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={swatch.id === s.id}
                onClick={() => onSwatchChange(s)}
                className={`${styles.swatchBtn} ${swatch.id === s.id ? styles.swatchBtnActive : ''}`}
              >
                <span className={styles.swatchDot} style={{ background: s.accent }} aria-hidden="true" />
                <span>{s.label}</span>
              </button>
            ))}
          </div>

          <p className={styles.lead} style={{ fontSize: '0.88rem', marginTop: '0.75rem' }}>
            {swatch.note}
          </p>

          <div className={styles.pieceToggles} role="group" aria-label="Number of furniture pieces shown">
            {ROOM_PIECES.map((piece, idx) => {
              const on = idx < placedCount;
              return (
                <button
                  key={piece.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPlacedCount(idx + 1)}
                  className={`${styles.pieceBtn} ${on ? styles.pieceBtnOn : ''}`}
                >
                  {piece.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.planCard}>
          <svg
            viewBox="0 0 520 380"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={`Top-down living room layout using ${swatch.label} palette`}
          >
            {/* Room outer wall shell */}
            <rect x="20" y="20" width="480" height="340" fill={swatch.wall} stroke="#2B3327" strokeWidth="3" />
            {/* Subtle drafting grid */}
            {[100, 180, 260, 340, 420].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="360" stroke="rgba(43,51,39,0.06)" />
            ))}
            {[100, 180, 260].map((y) => (
              <line key={y} x1="20" y1={y} x2="500" y2={y} stroke="rgba(43,51,39,0.06)" />
            ))}
            {/* North window opening */}
            <rect x="130" y="16" width="240" height="8" fill="#FAF6EE" stroke="#2B3327" strokeWidth="1.5" />

            {/* 01 Woven Rug */}
            <g
              className={styles.furnitureDrop}
              style={{
                opacity: placedCount >= 1 ? 1 : 0,
                transform: placedCount >= 1 ? 'translateY(0)' : 'translateY(-18px)',
              }}
            >
              <rect x="92" y="96" width="320" height="205" fill={swatch.rug} stroke="#2B3327" strokeWidth="1" strokeDasharray="5 3" />
            </g>

            {/* 02 Low Linen Sofa */}
            <g
              className={styles.furnitureDrop}
              style={{
                opacity: placedCount >= 2 ? 1 : 0,
                transform: placedCount >= 2 ? 'translateY(0)' : 'translateY(-22px)',
              }}
            >
              <rect x="128" y="218" width="218" height="68" rx="6" fill={swatch.sofa} stroke="#2B3327" strokeWidth="1.5" />
              <rect x="128" y="264" width="218" height="22" rx="4" fill={swatch.accent} stroke="#2B3327" strokeWidth="1.2" />
            </g>

            {/* 03 Teak Coffee Table */}
            <g
              className={styles.furnitureDrop}
              style={{
                opacity: placedCount >= 3 ? 1 : 0,
                transform: placedCount >= 3 ? 'translateY(0)' : 'translateY(-24px)',
              }}
            >
              <rect x="168" y="138" width="136" height="54" rx="14" fill="#6E4E37" stroke="#2B3327" strokeWidth="1.5" />
            </g>

            {/* 04 Cane Lounge Chair */}
            <g
              className={styles.furnitureDrop}
              style={{
                opacity: placedCount >= 4 ? 1 : 0,
                transform: placedCount >= 4 ? 'translateY(0)' : 'translateY(-22px)',
              }}
            >
              <rect x="358" y="142" width="66" height="66" rx="8" fill={swatch.accentSoft} stroke="#2B3327" strokeWidth="1.5" transform="rotate(-14 391 175)" />
            </g>

            {/* 05 Clay Floor Lamp */}
            <g
              className={styles.furnitureDrop}
              style={{
                opacity: placedCount >= 5 ? 1 : 0,
                transform: placedCount >= 5 ? 'translateY(0)' : 'translateY(-20px)',
              }}
            >
              <circle cx="94" cy="252" r="24" fill={swatch.accent} opacity="0.22" />
              <circle cx="94" cy="252" r="14" fill="#FAF6EE" stroke="#2B3327" strokeWidth="1.5" />
              <circle cx="94" cy="252" r="4" fill={swatch.accent} />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
