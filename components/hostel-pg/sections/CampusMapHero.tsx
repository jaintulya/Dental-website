'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MAP_PINS, PG_BRAND } from '@/components/hostel-pg/content';
import styles from '@/components/hostel-pg/hostel.module.css';

export function CampusMapHero() {
  const [activeId, setActiveId] = useState<string>('kamra');
  const pin = MAP_PINS.find((p) => p.id === activeId) ?? MAP_PINS[0];

  return (
    <section className={styles.heroSection} aria-label="Kamra 22 campus map">
      <div className={styles.heroGrid}>
        <div>
          <span className={styles.stickerTag} style={{ background: '#65D9A8', transform: 'rotate(-1.5deg)' }}>
            {PG_BRAND.cityNote} · No brokerage
          </span>
          <h1 className={styles.h1}>
            6 minutes to class. Sorted beds.
          </h1>
          <p className={styles.lead}>
            Hot breakfast, fast Wi-Fi, and a warden desk downstairs. Tap any pin on our
            neighbourhood map to check real walking distance.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.6rem' }}>
            <Link href="#rent" className={styles.primaryBtn}>
              Build Rent Receipt
            </Link>
            <Link href="#deck" className={styles.pinBtn} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, textDecoration: 'none' }}>
              Flick Room Cards
            </Link>
          </div>
        </div>

        <div className={styles.mapCard}>
          <svg
            viewBox="0 0 520 340"
            style={{ width: '100%', height: 'auto', display: 'block', background: '#FBF6EC', border: '2px solid #141414' }}
            role="img"
            aria-label="Illustrated neighbourhood map around Kamra 22"
          >
            {/* Stylized roads */}
            <path d="M0 185 L520 185 M245 0 L245 340 M96 0 L112 340 M422 0 L408 340" stroke="#E4DAC7" strokeWidth="20" />
            <path d="M0 185 L520 185 M245 0 L245 340" stroke="#141414" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.35" />

            {/* Walking route lines from Kamra 22 */}
            {MAP_PINS.filter((p) => p.id !== 'kamra').map((p) => (
              <line
                key={`line-${p.id}`}
                x1="245"
                y1="185"
                x2={p.x}
                y2={p.y}
                stroke={activeId === p.id ? '#141414' : '#B8AD99'}
                strokeWidth={activeId === p.id ? '3' : '1.5'}
                strokeDasharray="5 4"
              />
            ))}

            {/* Tappable pins */}
            {MAP_PINS.map((p) => {
              const selected = p.id === activeId;
              return (
                <g key={p.id} onClick={() => setActiveId(p.id)} style={{ cursor: 'pointer' }}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={selected ? 20 : 14}
                    fill={p.color}
                    stroke="#141414"
                    strokeWidth="2.5"
                  />
                  <text
                    x={p.x}
                    y={p.y + (p.y < 140 ? -26 : 32)}
                    textAnchor="middle"
                    fill="#141414"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className={styles.pinBtnRow} role="group" aria-label="Select neighbourhood pin">
            {MAP_PINS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={activeId === p.id}
                onClick={() => setActiveId(p.id)}
                className={`${styles.pinBtn} ${activeId === p.id ? styles.pinBtnActive : ''}`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '2px dashed rgba(20,20,20,0.22)' }}>
            <strong style={{ fontFamily: 'var(--p-mono)', fontSize: '0.78rem' }}>
              {pin.label} · {pin.time}
            </strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#514c44' }}>{pin.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
