'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/hotel-resort/reset/surya-courtyard.module.css';

const SUITES = [
  { name: 'Pool Pavilion Villa', rate: 32000, img: '/assets/hotel-resort/pool-villa.jpg', note: 'Private heated plunge court & stone verandah' },
  { name: 'Jharokha Lake Suite', rate: 24500, img: '/assets/hotel-resort/lake-suite.jpg', note: 'Cantilevered carved balcony over reflection water' },
  { name: 'Lantern Courtyard Room', rate: 18500, img: '/assets/hotel-resort/dining-pavilion.jpg', note: 'Quiet garden wing with brass lantern dining' },
];

export function SuryaCourtyardHome() {
  const [suiteIdx, setSuiteIdx] = useState(0);
  const [nights, setNights] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);

  const selected = SUITES[suiteIdx];
  const total = (selected.rate * nights).toLocaleString('en-IN');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000107',
    `Hi Surya Courtyard, stay enquiry for ${selected.name} (${nights} nights, est ₹${total}). Name: ${name.trim()}.`,
  );

  return (
    <div className={styles.hrRoot}>
      <header className={styles.header}>
        <Link href="/hotel-resort" className={styles.brand}>Surya Courtyard</Link>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <Link href="/hotel-resort/rooms" className={styles.headerNavLink}>Suites</Link>
          <a href="#stay" className={styles.goldBtn}>Check Dates</a>
        </div>
      </header>

      <main>

      <section className={styles.hero}>
        <Image
          src="/assets/hotel-resort/hero-reset.jpg"
          alt="Heritage golden sandstone courtyard with carved arches and glowing reflection pool lined with floating diyas at blue hour"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p className={styles.kicker}>Udaipur Road · 11 Private Sandstone Suites</p>
          <h1 className={styles.heroTitle}>Surya Courtyard</h1>
          <span className={styles.heroRule} aria-hidden="true" />
          <p className={styles.heroLead}>
            Sandstone arches, lantern-lit reflection pools, and slow evenings away from city noise.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
            <a href="#stay" className={styles.goldBtn} style={{ minHeight: 50, paddingInline: '1.9rem' }}>
              Plan Your Stay →
            </a>
            <Link
              href="/hotel-resort/rooms"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 50,
                paddingInline: '1.6rem',
                border: '1px solid rgba(248, 240, 226, 0.5)',
                color: '#F8F0E2',
                textDecoration: 'none',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                background: 'rgba(6, 40, 46, 0.35)',
              }}
            >
              View Suites
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.kicker}>The Suites</p>
        <h2 className={styles.h2}>Carved arches, quiet water.</h2>
        <div className={styles.suiteGrid}>
          {SUITES.map((s, idx) => (
            <TiltPlate key={s.name} maxTilt={5}>
              <article onClick={() => setSuiteIdx(idx)} style={{ cursor: 'pointer' }}>
                <div className={styles.archFrame}>
                  <Image src={s.img} alt={s.name} fill sizes="(max-width: 860px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--hr-display)', fontSize: '1.45rem', margin: '1rem 0 0.25rem' }}>{s.name}</h3>
                <p style={{ margin: 0, color: 'var(--hr-mute)', fontSize: '0.9rem' }}>{s.note}</p>
                <p style={{ margin: '0.45rem 0 0', color: 'var(--hr-gold)', fontWeight: 700 }}>
                  ₹{s.rate.toLocaleString('en-IN')} / night
                </p>
              </article>
            </TiltPlate>
          ))}
        </div>
      </section>

      <section id="stay" className={styles.stayBand}>
        <div className={styles.section} style={{ paddingBlock: 0, display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', alignItems: 'center' }}>
          <div>
            <p className={styles.kicker}>Direct Reservation Desk</p>
            <h2 className={styles.h2}>Reserve without aggregator fees.</h2>
            <p style={{ fontFamily: 'var(--hr-serif)', fontSize: '1.25rem', color: 'var(--hr-sand)', marginTop: '0.9rem' }}>
              Estimated tariff: <strong style={{ color: 'var(--hr-gold)' }}>₹{total}</strong> ({nights} nights · {selected.name})
            </p>
          </div>
          <div style={{ background: 'var(--hr-deep)', border: '1px solid rgba(240,154,26,0.45)', padding: 'clamp(1.5rem, 3vw, 2.4rem)' }}>
            {done ? (
              <div>
                <h3 style={{ fontFamily: 'var(--hr-display)', fontSize: '1.6rem', margin: 0 }}>Enquiry ready for {name}.</h3>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.goldBtn} style={{ marginTop: '1rem' }}>Send on WhatsApp →</a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>
                  Suite
                  <select className={styles.input} value={suiteIdx} onChange={(e) => setSuiteIdx(Number(e.target.value))}>
                    {SUITES.map((s, i) => <option key={s.name} value={i}>{s.name} (₹{s.rate.toLocaleString('en-IN')})</option>)}
                  </select>
                </label>
                <label className={styles.label}>
                  Nights
                  <select className={styles.input} value={nights} onChange={(e) => setNights(Number(e.target.value))}>
                    {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Night' : 'Nights'}</option>)}
                  </select>
                </label>
                <label className={styles.label}>
                  Guest Name
                  <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
                </label>
                <label className={styles.label}>
                  Mobile / WhatsApp
                  <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                </label>
                <button type="submit" className={styles.goldBtn} style={{ width: '100%', justifyContent: 'center', minHeight: 50 }}>
                  Check Availability →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>SURYA COURTYARD · Udaipur Road, Gujarat · +91 98000 00107</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--hr-gold)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
