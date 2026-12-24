'use client';

import { useState } from 'react';
import { FLOOR_ROOMS } from '@/components/real-estate/content';
import styles from '@/components/real-estate/real-estate.module.css';

export function FloorPlanWalker() {
  const [activeId, setActiveId] = useState<string>(FLOOR_ROOMS[0].id);
  const room = FLOOR_ROOMS.find((r) => r.id === activeId) ?? FLOOR_ROOMS[0];

  return (
    <section id="plan" className={styles.concreteSection} aria-labelledby="plan-heading">
      <div className={styles.wrap}>
        <p className={styles.kickerDark}>UNIT 14B · 3 BHK + VERANDAH · 2,140 SQ.FT. (SAMPLE PLAN)</p>
        <h2 id="plan-heading" className={styles.h2Dark}>
          Walk each room before visiting.
        </h2>

        <div className={styles.planGrid}>
          <div className={styles.planFrame}>
            <svg
              viewBox="0 0 540 260"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Interactive floor plan of 3 BHK sample flat"
            >
              <rect x="8" y="8" width="524" height="244" fill="#FAF8F4" stroke="#141923" strokeWidth="2.5" />
              {FLOOR_ROOMS.map((r) => {
                const selected = r.id === activeId;
                return (
                  <g
                    key={r.id}
                    onClick={() => setActiveId(r.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={r.rect.x}
                      y={r.rect.y}
                      width={r.rect.w}
                      height={r.rect.h}
                      fill={selected ? '#F2C15A' : '#ECEAE4'}
                      stroke="#141923"
                      strokeWidth={selected ? '2.5' : '1.2'}
                    />
                    <text
                      x={r.rect.x + r.rect.w / 2}
                      y={r.rect.y + r.rect.h / 2 - 4}
                      textAnchor="middle"
                      fill="#141923"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {r.code}
                    </text>
                    <text
                      x={r.rect.x + r.rect.w / 2}
                      y={r.rect.y + r.rect.h / 2 + 11}
                      textAnchor="middle"
                      fill="#2B3442"
                      fontSize="8.5"
                      fontFamily="sans-serif"
                    >
                      {r.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className={styles.roomBtnRow} role="group" aria-label="Select room on plan">
              {FLOOR_ROOMS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={activeId === r.id}
                  onClick={() => setActiveId(r.id)}
                  className={`${styles.roomChip} ${activeId === r.id ? styles.roomChipActive : ''}`}
                >
                  {r.code} · {r.name}
                </button>
              ))}
            </div>
          </div>

          <aside className={styles.roomInfoBox} aria-live="polite">
            <p className={styles.kicker}>
              {room.code} · {room.facing}
            </p>
            <h3 style={{ fontFamily: 'var(--re-display)', fontSize: '1.65rem', margin: '0.45rem 0 0' }}>
              {room.name}
            </h3>
            <p style={{ fontFamily: 'var(--re-mono)', fontSize: '0.85rem', color: '#f2c15a', margin: '0.6rem 0 1rem' }}>
              {room.size}
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.6, color: '#dce4ee', margin: 0 }}>
              {room.note}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
