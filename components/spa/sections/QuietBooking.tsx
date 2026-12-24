'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { SPA_BRAND, SPA_TREATMENTS } from '@/components/spa/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/spa/spa.module.css';

interface QuietBookingProps {
  selectedRitual: string;
}

export function QuietBooking({ selectedRitual }: QuietBookingProps) {
  const [ritual, setRitual] = useState(selectedRitual);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  // Keep local pick aligned when user clicks "Reserve This Ritual"
  const activeRitual = ritual || selectedRitual;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Enter your name and a 10-digit mobile number (sample form).');
      return;
    }
    if (!consent) {
      setError('Please tick the privacy consent box.');
      return;
    }
    setError('');
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    SPA_BRAND.whatsappNumber,
    `Hi Neer & Clay, I would like to request ${activeRitual}. Name: ${name.trim()}.`,
  );

  return (
    <section id="book" className={styles.sectionSage} aria-labelledby="spa-book-heading">
      <div className={styles.wrap}>
        <div className={styles.quizGrid} style={{ marginTop: 0 }}>
          <div>
            <p className={styles.eyebrow} style={{ color: 'var(--sp-clay-ink)' }}>
              Reserve · Private Suite
            </p>
            <h2 id="spa-book-heading" className={styles.h2}>
              Hold a quiet room
            </h2>
            <p className={styles.bodyCopy} style={{ color: 'var(--sp-moss)' }}>
              {SPA_BRAND.hours}. {SPA_BRAND.disclaimer}
            </p>
          </div>

          <div style={{ background: 'var(--sp-sand)', padding: 'clamp(1.4rem, 3vw, 2.2rem)', border: '1px solid var(--sp-rule)' }}>
            {done ? (
              <div>
                <p className={styles.eyebrow} style={{ color: 'var(--sp-clay-ink)' }}>
                  Sample Request Ready
                </p>
                <h3 style={{ fontFamily: 'var(--sp-display)', fontSize: '2rem', margin: '0.4rem 0 0' }}>
                  Waiting quietly for {name.trim()}.
                </h3>
                <p className={styles.bodyCopy} style={{ fontSize: '0.92rem' }}>
                  Selected: <strong>{activeRitual}</strong>. Demo only — nothing was sent or stored.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.4rem' }}>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                    Open WhatsApp Draft
                  </a>
                  <button type="button" onClick={() => setDone(false)} className={styles.optionBtn}>
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label className={styles.label}>
                  Ritual
                  <select
                    value={activeRitual}
                    onChange={(e) => setRitual(e.target.value)}
                    className={styles.input}
                  >
                    {SPA_TREATMENTS.flatMap((t) => [
                      <option key={`${t.id}-60`} value={`${t.name} (60 min)`}>
                        {t.name} (60 min)
                      </option>,
                      <option key={`${t.id}-90`} value={`${t.name} (90 min)`}>
                        {t.name} (90 min)
                      </option>,
                    ])}
                  </select>
                </label>

                <label className={styles.label}>
                  Name
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                  />
                </label>

                <label className={styles.label}>
                  Mobile
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={styles.input}
                  />
                </label>

                <label className={styles.consent}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    Sample demo notice (DPDP Act 2023): on a live spa site, your contact is used
                    solely to confirm your room and removed on request via{' '}
                    <Link href="/legal" style={{ color: 'var(--sp-forest)', textDecoration: 'underline' }}>
                      privacy notice
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p role="alert" style={{ color: '#7d2f24', fontSize: '0.8rem', margin: '0 0 0.9rem' }}>
                    {error}
                  </p>
                )}

                <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                  Request Room
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
