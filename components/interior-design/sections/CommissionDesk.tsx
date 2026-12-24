'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { INT_BRAND, INT_IMAGES, SCOPES, inr } from '@/components/interior-design/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/interior-design/interior.module.css';

export function CommissionDesk() {
  const [sqft, setSqft] = useState(1800);
  const [scopeId, setScopeId] = useState<string>(SCOPES[1].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const scope = SCOPES.find((s) => s.id === scopeId) ?? SCOPES[1];
  const estimate = sqft * scope.ratePerSqft;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Enter your name and a 10-digit mobile number (sample form).');
      return;
    }
    if (!consent) {
      setError('Tick the privacy consent box.');
      return;
    }
    setError('');
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    INT_BRAND.whatsappNumber,
    `Hi Mitti & Line, consultation request: ${sqft} sq.ft., scope: ${scope.label}, approx ${inr(estimate)}. Name: ${name.trim()}.`,
  );

  return (
    <section id="consult" className={styles.section} aria-labelledby="consult-heading">
      <div className={styles.estGrid} style={{ marginTop: 0 }}>
        <div>
          <p className={styles.eyebrow}>Indicative Scope Estimator (Sample INR)</p>
          <h2 id="consult-heading" className={styles.h2}>
            Materials &amp; budget
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.8rem' }}>
            <div style={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden', border: '1px solid var(--i-rule)' }}>
              <Image src={INT_IMAGES.kitchen} alt="Timber joinery detail" fill sizes="(max-width: 900px) 46vw, 280px" style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden', border: '1px solid var(--i-rule)' }}>
              <Image src={INT_IMAGES.suite} alt="Limewash wall and minimal bedroom" fill sizes="(max-width: 900px) 46vw, 280px" style={{ objectFit: 'cover' }} />
            </div>
          </div>
          <p className={styles.lead} style={{ fontSize: '0.88rem' }}>
            Indicative range: <strong style={{ color: 'var(--i-ink)' }}>{inr(estimate)}</strong> ({inr(scope.ratePerSqft)} / sq.ft. × {sqft.toLocaleString('en-IN')} sq.ft.). Final BOQ confirmed on site.
          </p>
        </div>

        <div className={styles.estCard}>
          {done ? (
            <div>
              <p className={styles.eyebrow}>Sample Brief Ready</p>
              <h3 className={styles.h2} style={{ fontSize: '2.1rem' }}>Thank you, {name.trim()}.</h3>
              <p className={styles.lead} style={{ fontSize: '0.92rem' }}>
                {sqft} sq.ft. · {scope.label} (~{inr(estimate)}). Demo only — nothing stored.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.4rem' }}>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                  Send on WhatsApp
                </a>
                <button type="button" onClick={() => setDone(false)} className={styles.swatchBtn}>
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <label className={styles.label}>
                Carpet Area ({sqft.toLocaleString('en-IN')} sq.ft.)
                <input
                  type="range"
                  min={600}
                  max={4500}
                  step={100}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--i-accent)', marginTop: '0.45rem' }}
                />
              </label>

              <label className={styles.label}>
                Scope
                <select value={scopeId} onChange={(e) => setScopeId(e.target.value)} className={styles.input}>
                  {SCOPES.map((sc) => (
                    <option key={sc.id} value={sc.id}>
                      {sc.label} (~{inr(sc.ratePerSqft)} / sq.ft.)
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.label}>
                Your Name
                <input type="text" autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} className={styles.input} />
              </label>

              <label className={styles.label}>
                Mobile
                <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} className={styles.input} />
              </label>

              <label className={styles.consent}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  Sample demo notice (DPDP Act 2023): on a live studio site, contact info is used
                  only to reply to your brief and erased on request via{' '}
                  <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
                    privacy notice
                  </Link>
                  .
                </span>
              </label>

              {error && <p role="alert" style={{ color: '#8f2d1f', fontSize: '0.8rem', margin: '0 0 0.85rem' }}>{error}</p>}

              <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                Request Studio Walk-Through
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
