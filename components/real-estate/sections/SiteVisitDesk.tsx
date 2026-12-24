'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { RE_BRAND, RE_IMAGES } from '@/components/real-estate/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/real-estate/real-estate.module.css';

export function SiteVisitDesk() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [unitPref, setUnitPref] = useState('3 BHK + Verandah');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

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
    RE_BRAND.whatsappNumber,
    `Hi Plinth 08, I would like to schedule a site lounge visit for ${unitPref}. Name: ${name.trim()}.`,
  );

  return (
    <section id="visit" className={styles.visitSection} aria-labelledby="visit-heading">
      <div className={styles.wrap}>
        <div className={styles.emiGrid} style={{ marginTop: 0 }}>
          <div>
            <p className={styles.kicker}>PRIVATE SITE LOUNGE</p>
            <h2 id="visit-heading" className={styles.heroTitle} style={{ fontSize: 'clamp(2rem, 4.4vw, 3.4rem)', maxWidth: 'none' }}>
              Walk the sample flat.
            </h2>
            <p className={styles.heroLead}>{RE_BRAND.hours} · {RE_BRAND.address}.</p>
            <div style={{ position: 'relative', aspectRatio: '16 / 10', marginTop: '1.75rem', overflow: 'hidden', border: '1px solid rgba(236, 234, 228, 0.2)' }}>
              <Image
                src={RE_IMAGES.exterior}
                alt="Evening architectural facade of residential complex"
                fill
                sizes="(max-width: 960px) 92vw, 560px"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <p style={{ fontFamily: 'var(--re-mono)', fontSize: '0.72rem', color: '#a4b5c9', marginTop: '0.75rem' }}>
              {RE_BRAND.reraNotice}
            </p>
          </div>

          <div className={styles.emiCard}>
            {done ? (
              <div>
                <p className={styles.kicker}>SAMPLE VISIT REQUEST READY</p>
                <h3 style={{ fontFamily: 'var(--re-display)', fontSize: '1.6rem', margin: '0.5rem 0 0' }}>
                  Confirmed draft for {name.trim()}.
                </h3>
                <p style={{ color: '#dce4ee', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  Unit interest: <strong>{unitPref}</strong>. This is a sample demo — no data was stored or transmitted.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                    Open WhatsApp Draft
                  </a>
                  <button type="button" onClick={() => setDone(false)} className={styles.zoomBtn}>
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className={styles.kicker} style={{ marginBottom: '1.2rem' }}>
                  BOOK A WALK-THROUGH (SAMPLE)
                </p>

                <label className={styles.fieldLabel}>
                  Unit Preference
                  <select
                    value={unitPref}
                    onChange={(e) => setUnitPref(e.target.value)}
                    className={styles.input}
                  >
                    <option>2 BHK Corner</option>
                    <option>3 BHK + Verandah</option>
                    <option>3 BHK + Study</option>
                    <option>4 BHK Sky Floor</option>
                  </select>
                </label>

                <label className={styles.fieldLabel}>
                  Full Name
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                  />
                </label>

                <label className={styles.fieldLabel}>
                  Mobile Number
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
                    Sample demo notice (DPDP Act 2023): on a live developer site, your contact is
                    used only for site-visit coordination and erased on request via{' '}
                    <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
                      privacy notice
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p role="alert" style={{ fontFamily: 'var(--re-mono)', fontSize: '0.74rem', color: '#ff9b87', margin: '0 0 0.9rem' }}>
                    {error}
                  </p>
                )}

                <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                  Schedule Sample Visit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
