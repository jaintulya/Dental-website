'use client';

import { useState } from 'react';
import { SHIFT_BOARD, type ShiftFocus } from '@/components/gym/content';
import styles from '@/components/gym/gym.module.css';

const FILTERS: ShiftFocus[] = ['All', 'Strength', 'Conditioning', 'Skill', 'Mobility'];

export function ShiftBoard() {
  const [focus, setFocus] = useState<ShiftFocus>('All');

  const visible =
    focus === 'All' ? SHIFT_BOARD : SHIFT_BOARD.filter((row) => row.focus === focus);

  return (
    <section id="schedule" className={styles.shiftSection} aria-labelledby="schedule-heading">
      <div className={styles.wrap}>
        <p className={styles.kicker}>03 · WEEKLY SHIFT BOARD</p>
        <h2 id="schedule-heading" className={styles.sectionTitle}>
          COACHED <span className={styles.accentSlash}>BAYS</span>
        </h2>

        <div className={styles.filterBar} role="group" aria-label="Filter sessions by focus">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFocus(f)}
              aria-pressed={focus === f}
              className={`${styles.filterBtn} ${focus === f ? styles.filterBtnActive : ''}`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className={styles.shiftList} aria-live="polite">
          {visible.map((row) => (
            <li key={row.id} className={styles.shiftRow}>
              <span className={styles.shiftDay}>{row.day}</span>
              <span className={styles.shiftTime}>{row.time}</span>
              <div>
                <span className={styles.shiftName}>{row.name}</span>
                <span className={styles.shiftCoach}>
                  {row.focus} · Coach {row.coach}
                </span>
              </div>
              <span className={styles.shiftSpots}>{row.spots}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
