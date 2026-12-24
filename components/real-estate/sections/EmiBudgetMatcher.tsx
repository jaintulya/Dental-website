'use client';

import { useState } from 'react';
import { RE_UNITS, formatCr, inr } from '@/components/real-estate/content';
import styles from '@/components/real-estate/real-estate.module.css';

export function EmiBudgetMatcher() {
  const [unitId, setUnitId] = useState<string>('u3');
  const [maxBudgetL, setMaxBudgetL] = useState<number>(200);
  const [downPct, setDownPct] = useState<number>(20);
  const [ratePct, setRatePct] = useState<number>(8.6);
  const [years, setYears] = useState<number>(20);

  const unit = RE_UNITS.find((u) => u.id === unitId) ?? RE_UNITS[1];
  const priceRupees = unit.priceLakhs * 100_000;
  const downRupees = Math.round(priceRupees * (downPct / 100));
  const principal = priceRupees - downRupees;
  const r = ratePct / 12 / 100;
  const n = years * 12;
  const emi = r > 0 ? Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)) : Math.round(principal / n);
  const totalPayable = emi * n;
  const totalInterest = Math.max(0, totalPayable - principal);

  return (
    <section id="emi" className={styles.emiSection} aria-labelledby="emi-heading">
      <div className={styles.wrap}>
        <p className={styles.kicker}>INDICATIVE BUDGET &amp; EMI MATCHER (SAMPLE INR)</p>
        <h2 id="emi-heading" className={styles.heroTitle} style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)', maxWidth: 'none' }}>
          Match your home to the monthly cheque.
        </h2>

        <div className={styles.emiGrid}>
          <div>
            <div className={styles.sliderLabel}>
              <span>MAX BUDGET FILTER</span>
              <span>{formatCr(maxBudgetL)}</span>
            </div>
            <input
              type="range"
              aria-label="Maximum budget in lakhs"
              min={80}
              max={260}
              step={10}
              value={maxBudgetL}
              onChange={(e) => setMaxBudgetL(Number(e.target.value))}
              className={styles.slider}
            />

            <ul className={styles.unitList}>
              {RE_UNITS.map((u) => {
                const fits = u.priceLakhs <= maxBudgetL;
                const active = u.id === unit.id;
                return (
                  <li
                    key={u.id}
                    className={`${styles.unitRow} ${active ? styles.unitRowActive : ''}`}
                    style={{ opacity: fits ? 1 : 0.45 }}
                    onClick={() => setUnitId(u.id)}
                  >
                    <button
                      type="button"
                      onClick={() => setUnitId(u.id)}
                      aria-pressed={active}
                      style={{
                        background: 'transparent',
                        border: 0,
                        padding: 0,
                        textAlign: 'left',
                        color: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      <strong style={{ display: 'block', fontSize: '1.05rem' }}>{u.label}</strong>
                      <span style={{ fontFamily: 'var(--re-mono)', fontSize: '0.72rem', color: '#a4b5c9' }}>
                        {u.area} · {u.floor} · {fits ? u.status : 'Over slider budget'}
                      </span>
                    </button>
                    <span style={{ fontFamily: 'var(--re-mono)', fontWeight: 700, color: '#f2c15a', whiteSpace: 'nowrap' }}>
                      {formatCr(u.priceLakhs)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.emiCard}>
            <p className={styles.kicker}>ESTIMATED MONTHLY EMI · {unit.label}</p>
            <p className={styles.emiBig}>{inr(emi)}</p>
            <p style={{ fontFamily: 'var(--re-mono)', fontSize: '0.72rem', color: '#a4b5c9', margin: '0.3rem 0 1.4rem' }}>
              Loan {inr(principal)} · Down payment {inr(downRupees)} ({downPct}%)
            </p>

            <div className={styles.sliderLabel}>
              <span>Down Payment</span>
              <span>{downPct}%</span>
            </div>
            <input
              type="range"
              aria-label="Down payment percentage"
              min={15}
              max={50}
              step={5}
              value={downPct}
              onChange={(e) => setDownPct(Number(e.target.value))}
              className={styles.slider}
            />

            <div className={styles.sliderLabel} style={{ marginTop: '0.85rem' }}>
              <span>Interest Rate (p.a.)</span>
              <span>{ratePct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              aria-label="Annual interest rate"
              min={7.5}
              max={11}
              step={0.1}
              value={ratePct}
              onChange={(e) => setRatePct(Number(e.target.value))}
              className={styles.slider}
            />

            <div className={styles.sliderLabel} style={{ marginTop: '0.85rem' }}>
              <span>Loan Tenure</span>
              <span>{years} years</span>
            </div>
            <input
              type="range"
              aria-label="Loan tenure in years"
              min={10}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className={styles.slider}
            />

            <p style={{ fontFamily: 'var(--re-mono)', fontSize: '0.7rem', color: '#a4b5c9', margin: '1rem 0 0', lineHeight: 1.5 }}>
              Indicative interest {inr(totalInterest)} · Illustration only, excludes stamp duty &amp; GST.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
