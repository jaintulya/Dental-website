'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  DINING_PLANS,
  HOTEL_BRAND,
  HOTEL_SUITES,
  inr,
} from '@/components/hotel-resort/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/hotel-resort/hotel.module.css';

interface StayPickerProps {
  selectedSuiteId: string;
}

export function StayPicker({ selectedSuiteId }: StayPickerProps) {
  const [suiteId, setSuiteId] = useState(selectedSuiteId);
  const [planId, setPlanId] = useState<string>(DINING_PLANS[1].id);
  const [nights, setNights] = useState(2);
  const [checkIn, setCheckIn] = useState('2026-12-28');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const suite = HOTEL_SUITES.find((s) => s.id === suiteId) ?? HOTEL_SUITES[1];
  const plan = DINING_PLANS.find((p) => p.id === planId) ?? DINING_PLANS[0];
  const total = (suite.nightlyRate + plan.addPerNight) * nights;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Enter your name and a 10-digit mobile number (sample form).');
      return;
    }
    if (!consent) {
      setError('Tick the privacy consent box before continuing.');
      return;
    }
    setError('');
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    HOTEL_BRAND.whatsappNumber,
    `Hi Kothi 11, stay inquiry: ${suite.name}, ${nights} night(s) from ${checkIn}, plan: ${plan.label}. Estimate: ${inr(total)}. Name: ${name.trim()}.`,
  );

  return (
    <section id="stay" className={styles.staySection} aria-labelledby="stay-heading">
      <div className={styles.wrap}>
        <div className={styles.stayGrid}>
          <div>
            <p className={styles.kicker}>Stay &amp; Dining Picker · Sample INR</p>
            <h2 id="stay-heading" className={styles.heroTitle} style={{ fontSize: 'clamp(2.2rem, 4.8vw, 3.8rem)' }}>
              Plan your stay
            </h2>
            <p className={styles.heroLead}>
              Indicative tariff excluding applicable taxes. Confirm actual dates directly on a live
              property.
            </p>
            <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(243,231,211,0.2)', paddingTop: '1.4rem' }}>
              <p className={styles.kicker}>Selected Estimate ({nights} night{nights === 1 ? '' : 's'})</p>
              <p style={{ fontFamily: 'var(--h-display)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', color: '#e0a347', margin: '0.35rem 0', fontVariantNumeric: 'tabular-nums' }}>
                {inr(total)}
              </p>
              <p style={{ fontSize: '0.88rem', color: '#b8c7c4', margin: 0 }}>
                {suite.name} ({inr(suite.nightlyRate)}/nt) + {plan.label}
              </p>
            </div>
          </div>

          <div className={styles.stayCard}>
            {done ? (
              <div>
                <p className={styles.kicker}>Sample Inquiry Ready</p>
                <h3 style={{ fontFamily: 'var(--h-display)', fontSize: '1.7rem', margin: '0.4rem 0 0' }}>
                  {nights} night(s) at {suite.name}.
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#dcd2c0', lineHeight: 1.6 }}>
                  Check-in {checkIn} · {plan.label}. Demo only — no personal details were stored.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.4rem' }}>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                    Open WhatsApp Draft
                  </a>
                  <button type="button" onClick={() => setDone(false)} className={styles.navCta}>
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label className={styles.label}>
                  Suite
                  <select value={suiteId} onChange={(e) => setSuiteId(e.target.value)} className={styles.input}>
                    {HOTEL_SUITES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {inr(s.nightlyRate)} / night
                      </option>
                    ))}
                  </select>
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '0.85rem' }}>
                  <label className={styles.label}>
                    Check-in Date
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={styles.input} />
                  </label>
                  <label className={styles.label}>
                    Nights
                    <select value={nights} onChange={(e) => setNights(Number(e.target.value))} className={styles.input}>
                      {[1, 2, 3, 4, 5, 7].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className={styles.label}>
                  Dining &amp; Experience
                  <select value={planId} onChange={(e) => setPlanId(e.target.value)} className={styles.input}>
                    {DINING_PLANS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label} {p.addPerNight > 0 ? `(+${inr(p.addPerNight)}/nt)` : ''}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.label}>
                  Guest Name
                  <input type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className={styles.input} />
                </label>

                <label className={styles.label}>
                  Mobile Number
                  <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} className={styles.input} />
                </label>

                <label className={styles.consent}>
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                  <span>
                    Sample demo notice (DPDP Act 2023): on a live property site, your contact is
                    used only for reservation follow-up and deleted on request via{' '}
                    <Link href="/legal" style={{ color: '#f3e7d3', textDecoration: 'underline' }}>
                      privacy notice
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p role="alert" style={{ color: '#ffae94', fontSize: '0.8rem', margin: '0 0 0.85rem' }}>
                    {error}
                  </p>
                )}

                <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                  Prepare Stay Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
