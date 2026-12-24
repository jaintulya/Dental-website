'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  CAR_BRAND,
  CAR_EXTRAS,
  CAR_PACKAGES,
  VEHICLE_SIZES,
  inr,
} from '@/components/car-detailing/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/car-detailing/car.module.css';

export function JobCardBuilder() {
  const [sizeId, setSizeId] = useState<string>('sedan');
  const [packId, setPackId] = useState<string>('cer3');
  const [extras, setExtras] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const size = VEHICLE_SIZES.find((s) => s.id === sizeId) ?? VEHICLE_SIZES[1];
  const pack = CAR_PACKAGES.find((p) => p.id === packId) ?? CAR_PACKAGES[2];
  const baseEst = Math.round((pack.base * size.mult) / 100) * 100;
  const extrasTotal = CAR_EXTRAS.filter((e) => extras.includes(e.id)).reduce((s, e) => s + e.price, 0);
  const total = baseEst + extrasTotal;

  const toggleExtra = (id: string) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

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
    CAR_BRAND.whatsappNumber,
    `Hi Micron Lab, job card draft: ${pack.name} (${size.label}${carModel ? ` - ${carModel}` : ''}). Estimate: ${inr(total)}. Name: ${name.trim()}.`,
  );

  return (
    <section id="build" className={styles.section} aria-labelledby="build-heading">
      <p className={styles.kicker}>Instant Estimate &amp; Job Card (Sample INR)</p>
      <h2 id="build-heading" className={styles.h2}>Build your bay package</h2>

      <div className={styles.splitGrid}>
        <div>
          <p className={styles.label} style={{ marginBottom: 0 }}>01 · Vehicle Class</p>
          <div className={styles.chipRow}>
            {VEHICLE_SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={sizeId === s.id}
                onClick={() => setSizeId(s.id)}
                className={`${styles.chip} ${sizeId === s.id ? styles.chipActive : ''}`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <p className={styles.label} style={{ marginTop: '1.8rem', marginBottom: 0 }}>02 · Package</p>
          <div style={{ marginTop: '0.55rem' }}>
            {CAR_PACKAGES.map((p) => {
              const pEst = Math.round((p.base * size.mult) / 100) * 100;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={packId === p.id}
                  onClick={() => setPackId(p.id)}
                  className={`${styles.layerBtn} ${packId === p.id ? styles.layerBtnActive : ''}`}
                  style={{ background: '#12161d' }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.96rem' }}>{p.name}</strong>
                    <span style={{ fontSize: '0.78rem', color: '#97a3b0' }}>{p.days} · {p.note}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--c-mono)', fontWeight: 700, color: '#4fe0f5', whiteSpace: 'nowrap' }}>
                    {inr(pEst)}
                  </span>
                </button>
              );
            })}
          </div>

          <p className={styles.label} style={{ marginTop: '1.8rem', marginBottom: 0 }}>03 · Add-Ons</p>
          <div className={styles.chipRow}>
            {CAR_EXTRAS.map((ex) => (
              <button
                key={ex.id}
                type="button"
                aria-pressed={extras.includes(ex.id)}
                onClick={() => toggleExtra(ex.id)}
                className={`${styles.chip} ${extras.includes(ex.id) ? styles.chipActive : ''}`}
              >
                + {ex.label} ({inr(ex.price)})
              </button>
            ))}
          </div>
        </div>

        <div className={styles.gaugeDisplay}>
          {done ? (
            <div>
              <p className={styles.kicker}>Sample Job Card Ready</p>
              <p className={styles.gaugeNum}>{inr(total)}</p>
              <p style={{ fontSize: '0.92rem', color: '#b4bfcc', lineHeight: 1.6 }}>
                {pack.name} · {size.label} ({pack.days}). Demo only — no details stored.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.4rem' }}>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                  Send on WhatsApp
                </a>
                <button type="button" onClick={() => setDone(false)} className={styles.chip}>
                  Edit Card
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <p className={styles.kicker}>Bay Estimate · {size.label}</p>
              <p className={styles.gaugeNum}>{inr(total)}</p>
              <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', color: '#97a3b0', margin: '0 0 1.4rem' }}>
                Est. turnaround: {pack.days} · Final quote after lamp check
              </p>

              <label className={styles.label}>
                Owner Name
                <input type="text" autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} className={styles.input} />
              </label>

              <label className={styles.label}>
                Mobile
                <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} className={styles.input} />
              </label>

              <label className={styles.label}>
                Car Model (Optional)
                <input type="text" placeholder="e.g. Dark grey sedan" value={carModel} onChange={(e) => setCarModel(e.target.value)} className={styles.input} />
              </label>

              <label className={styles.consent}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  Sample demo notice (DPDP Act 2023): on a live studio site, contact info is used
                  only to confirm the bay slot and erased on request via{' '}
                  <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
                    privacy notice
                  </Link>
                  .
                </span>
              </label>

              {error && <p role="alert" style={{ color: '#ff9d8a', fontSize: '0.78rem', margin: '0 0 0.9rem' }}>{error}</p>}

              <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                Create Job Card
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
