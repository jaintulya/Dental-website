'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BOARD_PLANS, inr } from '@/components/gym/content';
import styles from '@/components/gym/gym.module.css';

type BillingCycle = 'monthly' | 'quarterly' | 'annual';

const CYCLES: { id: BillingCycle; label: string }[] = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: 'Quarterly' },
  { id: 'annual', label: 'Annual' },
];

export function ChalkWhiteboard() {
  const [cycle, setCycle] = useState<BillingCycle>('quarterly');
  const [sessionsPerWeek, setSessionsPerWeek] = useState(4);

  const getPrice = (plan: (typeof BOARD_PLANS)[number]) => {
    if (plan.id === 'day') return { billed: plan.monthlyInr, perMonth: plan.monthlyInr, note: 'single visit' };
    if (cycle === 'monthly') return { billed: plan.monthlyInr, perMonth: plan.monthlyInr, note: '/ month' };
    if (cycle === 'quarterly')
      return { billed: plan.quarterlyInr, perMonth: Math.round(plan.quarterlyInr / 3), note: '/ mo · billed 3 mo' };
    return { billed: plan.annualInr, perMonth: Math.round(plan.annualInr / 12), note: '/ mo · billed yearly' };
  };

  const visitsPerMonth = Math.max(4, sessionsPerWeek * 4);

  return (
    <section id="board" className={styles.chalkSection} aria-labelledby="chalk-heading">
      <div className={styles.grainOverlay} aria-hidden="true" />
      <div className={styles.wrap}>
        <div className={styles.chalkHeader}>
          <div>
            <p className={styles.kicker}>WALLBOARD · SAMPLE RATES (INR, GST INCL.)</p>
            <h2 id="chalk-heading" className={styles.sectionTitle}>
              CHALK <span className={styles.accentSlash}>/</span> BOARD RATES
            </h2>
          </div>

          <div className={styles.chalkControls}>
            <div className={styles.cycleSwitch} role="group" aria-label="Billing period">
              {CYCLES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCycle(c.id)}
                  aria-pressed={cycle === c.id}
                  className={`${styles.cycleBtn} ${cycle === c.id ? styles.cycleBtnActive : ''}`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className={styles.sliderWrap}>
              <label htmlFor="sessions-slider" className={styles.sliderLabel}>
                <span>YOUR WEEKLY SESSIONS</span>
                <span>{sessionsPerWeek}× / wk ({visitsPerMonth} visits / mo)</span>
              </label>
              <input
                id="sessions-slider"
                type="range"
                min={2}
                max={6}
                step={1}
                value={sessionsPerWeek}
                onChange={(e) => setSessionsPerWeek(Number(e.target.value))}
                className={styles.sliderInput}
              />
            </div>
          </div>
        </div>

        <ul className={styles.chalkLedger}>
          {BOARD_PLANS.map((plan) => {
            const p = getPrice(plan);
            const perVisit = plan.id === 'day' ? plan.monthlyInr : Math.round(p.perMonth / visitsPerMonth);
            return (
              <li
                key={plan.id}
                className={`${styles.chalkRow} ${plan.highlight ? styles.chalkRowMark : ''}`}
              >
                <span className={styles.rowIdx}>{plan.chalkMark}</span>
                <div>
                  <h3 className={styles.rowName}>{plan.name}</h3>
                  <p className={styles.rowSub}>{plan.cadenceNote}</p>
                </div>
                <div>
                  <p className={styles.rowAccess}>{plan.accessLine}</p>
                  <p className={styles.rowDetail}>{plan.details}</p>
                </div>
                <div className={styles.rowPrice}>
                  <p className={styles.rowAmount}>{inr(p.perMonth)}</p>
                  <p className={styles.rowPerVisit}>
                    {p.note} · ≈ {inr(perVisit)} / visit
                  </p>
                </div>
                <div>
                  <Link href="#trial" className={plan.highlight ? styles.ctaBtn : styles.ghostBtn}>
                    Walk In
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
