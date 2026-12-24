'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { CLUB_RULES, GYM_BRAND } from '@/components/gym/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/gym/gym.module.css';

const SLOTS = [
  'Early morning (05:30–08:30)',
  'Women-only hour (10:00–12:00)',
  'Midday (12:00–16:00)',
  'Evening (17:30–21:30)',
];

export function TrialDesk() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Enter your name so the floor coach knows who to expect.');
      return;
    }
    if (digits.length < 10) {
      setError('Enter a 10-digit mobile number (sample form — nothing is stored).');
      return;
    }
    if (!consent) {
      setError('Tick the privacy consent box before continuing.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const waUrl = buildWhatsAppLink(
    GYM_BRAND.whatsappNumber,
    `Hi Loha 14, I would like a free floor walk-through (${slot}). Name: ${name.trim()}.`,
  );

  return (
    <section id="trial" className={styles.trialSection} aria-labelledby="trial-heading">
      <div className={styles.wrap}>
        <div className={styles.trialGrid}>
          <div>
            <p className={styles.kicker}>05 · WALK-IN &amp; FLOOR RULES</p>
            <h2 id="trial-heading" className={styles.sectionTitle}>
              ONE <span className={styles.accentSlash}>FREE</span><br />
              SESSION.
            </h2>
            <p className={styles.stageCopy} style={{ marginTop: '1rem' }}>
              Test the bars, check the morning crowd, and leave without a sales pitch.
              {` `}{GYM_BRAND.hoursShort}.
            </p>

            <ul className={styles.ruleList}>
              {CLUB_RULES.map(([title, body]) => (
                <li key={title} className={styles.ruleItem}>
                  <p className={styles.ruleTitle}>{title}</p>
                  <p className={styles.ruleBody}>{body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.formSuccess}>
                <p className={styles.kicker}>DEMO PASS PREPARED</p>
                <h3 className={styles.coachName} style={{ marginTop: '0.4rem' }}>
                  See you in the bay, {name.trim().split(/\s+/)[0]}.
                </h3>
                <p className={styles.rowDetail} style={{ marginTop: '0.75rem' }}>
                  Preferred window: <strong style={{ color: '#f4f3ee' }}>{slot}</strong>.
                  This is a sample demo website — no personal details were sent or stored on a server.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaBtn}
                  >
                    Open WhatsApp Draft
                  </a>
                  <button
                    type="button"
                    className={styles.ghostBtn}
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className={styles.kicker} style={{ marginBottom: '1.2rem' }}>
                  BOOK A WALK-THROUGH (SAMPLE FORM)
                </p>

                <div className={styles.field}>
                  <label htmlFor="gym-name" className={styles.fieldLabel}>Full name</label>
                  <input
                    id="gym-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className={styles.fieldInput}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="gym-phone" className={styles.fieldLabel}>Mobile number</label>
                  <input
                    id="gym-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className={styles.fieldInput}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="gym-slot" className={styles.fieldLabel}>Preferred window</label>
                  <select
                    id="gym-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className={styles.fieldSelect}
                  >
                    {SLOTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <label className={styles.consentRow}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className={styles.consentCheck}
                  />
                  <span>
                    I understand this is a sample demo (DPDP Act 2023 notice: on a live club site,
                    your number is used only to confirm your trial slot and deleted on request via{' '}
                    <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
                      privacy notice
                    </Link>
                    ).
                  </span>
                </label>

                {error && <p className={styles.formError} role="alert">{error}</p>}

                <button type="submit" className={styles.ctaBtn} style={{ width: '100%' }}>
                  Prepare Trial Pass
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
