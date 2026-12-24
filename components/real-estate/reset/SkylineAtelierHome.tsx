'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/real-estate/reset/skyline-atelier.module.css';

const LISTINGS = [
  { name: 'Banyan Court 4BHK Villa', area: 'Ambli-Bopal Rd · 4,400 sq.ft.', price: '₹5.8 Cr', img: '/assets/real-estate/villa-exterior.jpg' },
  { name: 'Glass Horizon Penthouse', area: 'Sindhu Bhavan · 3,650 sq.ft.', price: '₹4.2 Cr', img: '/assets/real-estate/interior-living.jpg' },
  { name: 'Verandah Garden Bungalow', area: 'Thaltej · 5,100 sq.ft.', price: '₹6.9 Cr', img: '/assets/real-estate/jabalpur-bungalow.jpg' },
];

export function SkylineAtelierHome() {
  const [priceCr, setPriceCr] = useState(4.2);
  const [years, setYears] = useState(20);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const emi = useMemo(() => {
    const principal = priceCr * 1e7 * 0.8;
    const r = 0.086 / 12;
    const n = years * 12;
    const val = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(val).toLocaleString('en-IN');
  }, [priceCr, years]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000105',
    `Hi Skyline Atelier, private viewing enquiry. Budget ~₹${priceCr} Cr. Name: ${name.trim()}.`,
  );

  return (
    <div className={styles.reRoot}>
      <header className={styles.header}>
        <Link href="/real-estate" className={styles.brand}>Skyline Atelier</Link>
        <nav className={styles.navLinks} aria-label="Real estate navigation">
          <a href="#mandates">Mandates</a>
          <a href="#emi">EMI Tool</a>
          <Link href="/real-estate/properties">Portfolio</Link>
          <Link href="/real-estate/neighborhoods">Areas</Link>
        </nav>
        <a href="#visit" className={styles.terraBtn}>Private Visit</a>
      </header>

      <main>

      <section className={styles.hero}>
        <Image
          src="/assets/real-estate/villa-exterior.jpg"
          alt="Contemporary architectural luxury villa with warm evening facade lighting"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p className={styles.kicker}>West Ahmedabad Mandates · Private Viewings Tue–Sun</p>
          <h1 className={styles.heroTitle}>Architectural homes above the skyline.</h1>
          <p className={styles.heroLead}>
            Curated 3/4/5 BHK residences, sky penthouses, and courtyard villas with verified floor
            dimensions and private chauffeur-assisted site visits.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a href="#visit" className={styles.terraBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
              Schedule Site Visit →
            </a>
            <a
              href="#emi"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 50,
                paddingInline: '1.4rem',
                border: '1px solid rgba(239,236,230,0.4)',
                color: '#EFECE6',
                textDecoration: 'none',
                fontFamily: 'var(--re-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              Calculate EMI ↓
            </a>
          </div>
          <div className={styles.specRail}>
            <span>3 / 4 / 5 BHK Mandates</span>
            <span>West Ahmedabad Belt</span>
            <span>Verified Floor Plans</span>
          </div>
        </div>
      </section>

      <section id="mandates" className={styles.section}>
        <p className={styles.kicker}>01 · Active Inventory</p>
        <h2 className={styles.h2}>Signature Residences.</h2>
        <div className={styles.propGrid}>
          {LISTINGS.map((p) => (
            <TiltPlate key={p.name} maxTilt={5}>
              <article className={styles.propCard}>
                <div className={styles.propImg}>
                  <Image src={p.img} alt={p.name} fill sizes="(max-width: 860px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.35rem' }}>
                  <p className={styles.kicker}>{p.area}</p>
                  <h3 style={{ fontFamily: 'var(--re-display)', fontSize: '1.2rem', margin: '0.4rem 0 0.6rem' }}>{p.name}</h3>
                  <strong style={{ color: 'var(--re-blue)', fontFamily: 'var(--re-mono)', fontSize: '1rem' }}>{p.price}</strong>
                </div>
              </article>
            </TiltPlate>
          ))}
        </div>
      </section>

      <section id="emi" className={styles.emiBand}>
        <div className={styles.emiGrid}>
          <div>
            <p className={styles.kicker}>02 · Live Planner</p>
            <h2 className={styles.h2} style={{ color: '#0B1220' }}>Monthly EMI Estimate.</h2>
            <p style={{ color: '#42516B', marginTop: '0.85rem', maxWidth: '42ch', lineHeight: 1.6 }}>
              Assumes 20% down payment at 8.6% indicative annual interest. Adjust value and tenure
              to plan your shortlist.
            </p>
            <div style={{ marginTop: '1.6rem' }}>
              <label style={{ display: 'block', fontFamily: 'var(--re-mono)', fontSize: '0.75rem', fontWeight: 700 }}>
                Property Value: ₹{priceCr.toFixed(1)} Cr
                <input type="range" min={1.5} max={10} step={0.1} value={priceCr} onChange={(e) => setPriceCr(Number(e.target.value))} style={{ width: '100%', accentColor: '#D95F38', marginTop: '0.4rem' }} />
              </label>
              <label style={{ display: 'block', fontFamily: 'var(--re-mono)', fontSize: '0.75rem', fontWeight: 700, marginTop: '1.1rem' }}>
                Tenure: {years} Years
                <input type="range" min={5} max={30} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ width: '100%', accentColor: '#4C82F7', marginTop: '0.4rem' }} />
              </label>
            </div>
          </div>

          <div style={{ background: '#0B1220', color: '#EFECE6', padding: 'clamp(1.8rem, 4vw, 3rem)', borderTop: '4px solid #D95F38' }}>
            <p className={styles.kicker} style={{ color: '#4C82F7' }}>Indicative Monthly Payment</p>
            <div className={styles.emiNumber}>₹{emi}</div>
            <p style={{ color: '#9FB0C9', fontSize: '0.85rem', marginTop: '0.6rem' }}>
              Loan amount (80%): ₹{(priceCr * 0.8).toFixed(2)} Cr over {years} years.
            </p>
          </div>
        </div>
      </section>

      <section id="visit" className={styles.section}>
        <div style={{ display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', alignItems: 'center' }}>
          <div>
            <p className={styles.kicker}>03 · Advisory Desk</p>
            <h2 className={styles.h2}>Book a private viewing.</h2>
            <p style={{ color: 'var(--re-mute)', marginTop: '0.9rem', lineHeight: 1.65 }}>
              RERA: SAMPLE-DEMO-ONLY. Sample pricing and residences shown for website demonstration.
            </p>
          </div>
          <div style={{ background: 'var(--re-surface)', border: '1px solid var(--re-rule)', padding: 'clamp(1.5rem, 3vw, 2.4rem)' }}>
            {sent ? (
              <div>
                <h3 style={{ fontFamily: 'var(--re-display)', fontSize: '1.5rem', margin: 0 }}>Visit dossier ready for {name}.</h3>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.terraBtn} style={{ marginTop: '1rem' }}>Send on WhatsApp →</a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>
                  Name
                  <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
                </label>
                <label className={styles.label}>
                  Mobile / WhatsApp
                  <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                </label>
                <button type="submit" className={styles.terraBtn} style={{ width: '100%', minHeight: 50 }}>Request Site Visit →</button>
              </form>
            )}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>SKYLINE ATELIER · Ambli-Bopal, Ahmedabad · +91 98000 00105</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--re-terra)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
