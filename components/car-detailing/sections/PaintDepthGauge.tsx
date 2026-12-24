'use client';

import { useState } from 'react';
import { PAINT_LAYERS } from '@/components/car-detailing/content';
import styles from '@/components/car-detailing/car.module.css';

export function PaintDepthGauge() {
  const [layerIdx, setLayerIdx] = useState(1);
  const [coated, setCoated] = useState(true);
  const layer = PAINT_LAYERS[layerIdx];

  return (
    <section id="gauge" className={styles.bandSurface} aria-labelledby="gauge-heading">
      <div className={styles.wrap}>
        <p className={styles.kicker}>Micrometer Reading &amp; Hydrophobic Test</p>
        <h2 id="gauge-heading" className={styles.h2}>Five layers under the gloss</h2>

        <div className={styles.splitGrid}>
          <div>
            {PAINT_LAYERS.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={idx === layerIdx}
                onClick={() => setLayerIdx(idx)}
                className={`${styles.layerBtn} ${idx === layerIdx ? styles.layerBtnActive : ''}`}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ width: 14, height: 14, background: l.color, display: 'inline-block' }} aria-hidden="true" />
                  <strong style={{ fontSize: '0.96rem' }}>{l.name}</strong>
                </span>
                <span style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', color: '#97a3b0' }}>
                  {l.microns}
                </span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className={styles.gaugeDisplay} aria-live="polite">
              <p className={styles.kicker}>{layer.tag}</p>
              <p className={styles.gaugeNum}>
                {layer.depthReading}
                <span style={{ fontSize: '1.4rem', color: '#97a3b0', marginLeft: '0.35rem' }}>µm</span>
              </p>
              <h3 style={{ fontFamily: 'var(--c-display)', fontSize: '1.35rem', margin: '0.35rem 0 0' }}>
                {layer.name}
              </h3>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#b4bfcc', margin: '0.5rem 0 0' }}>
                {layer.note}
              </p>
            </div>

            <div className={styles.gaugeDisplay} style={{ borderColor: 'rgba(238,242,246,0.18)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span className={styles.kicker}>Water Contact Angle</span>
                <div className={styles.chipRow} style={{ marginTop: 0 }}>
                  <button
                    type="button"
                    aria-pressed={!coated}
                    onClick={() => setCoated(false)}
                    className={`${styles.chip} ${!coated ? styles.chipActive : ''}`}
                    style={{ minHeight: 36 }}
                  >
                    Bare 42°
                  </button>
                  <button
                    type="button"
                    aria-pressed={coated}
                    onClick={() => setCoated(true)}
                    className={`${styles.chip} ${coated ? styles.chipActive : ''}`}
                    style={{ minHeight: 36 }}
                  >
                    Coated 112°
                  </button>
                </div>
              </div>

              <svg
                viewBox="0 0 360 110"
                style={{ width: '100%', height: 'auto', marginTop: '1rem', display: 'block' }}
                role="img"
                aria-label={coated ? 'Tight water beads on ceramic-coated paint' : 'Flat water pooling on bare paint'}
              >
                <line x1="0" y1="88" x2="360" y2="88" stroke="#4FE0F5" strokeWidth="2" opacity={coated ? 0.9 : 0.25} />
                <rect x="0" y="88" width="360" height="22" fill="#1C222B" />
                {coated ? (
                  <>
                    <path d="M58 88 C58 58, 92 58, 92 88 Z" fill="rgba(79,224,245,0.65)" />
                    <path d="M138 88 C138 42, 192 42, 192 88 Z" fill="rgba(79,224,245,0.78)" />
                    <path d="M242 88 C242 54, 286 54, 286 88 Z" fill="rgba(79,224,245,0.65)" />
                  </>
                ) : (
                  <path d="M38 88 Q180 56 322 88 Z" fill="rgba(151,163,176,0.45)" />
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
