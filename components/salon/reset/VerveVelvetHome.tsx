'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/salon/reset/verve-velvet.module.css';

const SERVICES = [
  { name: 'Architectural Dry Cut & Blowout', note: 'Consultation, tailored shaping & silk finish', price: '₹1,800' },
  { name: 'Ammonia-Free Dimensional Gloss', note: 'Custom toner blended under natural daylight', price: '₹3,900' },
  { name: 'Balayage & Bond Care Ritual', note: 'Hand-painted warmth + intensive bond mask', price: '₹7,200' },
  { name: 'Bridal Hair & Drape Trial', note: 'Full lighting test & accessory pinning session', price: '₹8,500' },
  { name: 'Botanical Scalp Reset', note: 'Steam mist, pressure therapy & silk serum', price: '₹2,600' },
];

const LOOKS = [
  { title: 'Bridal Atelier', img: '/assets/salon/bridal.jpg', alt: 'Bridal hair and veil styling portrait' },
  { title: 'Daylight Mirrors', img: '/assets/salon/atelier-mirrors.jpg', alt: 'Sunlit salon mirror stations' },
  { title: 'Editorial Finish', img: '/assets/salon/triptych-detail.jpg', alt: 'Close-up editorial hair styling detail' },
];

export function VerveVelvetHome() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0].name);
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000103',
    `Hi Verve & Velvet, chair request for ${service}. Name: ${name.trim()}.`,
  );

  return (
    <div className={styles.salonRoot}>
      <header className={styles.header}>
        <Link href="/salon" className={styles.wordmark}>Verve &amp; Velvet</Link>
        <nav className={styles.navLinks} aria-label="Salon navigation">
          <a href="#lookbook">Lookbook</a>
          <a href="#menu">Services</a>
          <Link href="/salon/stylists">Stylists</Link>
          <Link href="/salon/gallery">Gallery</Link>
        </nav>
        <a href="#book" className={styles.bookBtn}>Book Chair</a>
      </header>

      <main>

      <section className={styles.hero}>
        <h1 className={styles.masthead}>
          VERVE <em>&amp; Velvet</em>
        </h1>
        <div className={styles.heroStage}>
          <TiltPlate maxTilt={4}>
            <div className={styles.heroPhoto}>
              <Image
                src="/assets/salon/hero.jpg"
                alt="Editorial portrait of luminous brunette waves inside a sunlit hair studio"
                fill
                priority
                sizes="(max-width: 900px) 94vw, 60vw"
                style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
              />
            </div>
          </TiltPlate>

          <div className={styles.heroAside}>
            <p className={styles.heroKicker}>Sindhu Bhavan · Tue–Sun 10:00–20:30</p>
            <p className={styles.heroLead}>
              Private daylight chairs, precision dry cutting, ammonia-free gloss, and bridal hair
              tested under warm evening light before your date.
            </p>
            <a href="#book" className={styles.bookBtn}>Reserve Your Chair →</a>
          </div>
        </div>
      </section>

      <section id="lookbook" className={styles.lookbookBand}>
        <div className={styles.lookbookInner}>
          <p className={styles.heroKicker} style={{ color: 'var(--s-gold)' }}>Edition 04 · Visual Journal</p>
          <h2 className={styles.h2} style={{ color: 'var(--s-silk)' }}>
            Cut, <em style={{ color: 'var(--s-gold)' }}>Colour</em> &amp; Finish.
          </h2>
          <div className={styles.lookGrid}>
            {LOOKS.map((l) => (
              <TiltPlate key={l.title} maxTilt={6}>
                <div className={styles.lookCard}>
                  <Image src={l.img} alt={l.alt} fill sizes="(max-width: 780px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
                  <div className={styles.lookCap}>{l.title}</div>
                </div>
              </TiltPlate>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className={styles.section}>
        <p className={styles.heroKicker}>Transparent Chair Menu</p>
        <h2 className={styles.h2}>Signature <em>Rituals.</em></h2>
        <div className={styles.menuList}>
          {SERVICES.map((s) => (
            <div key={s.name} className={styles.menuItem}>
              <div>
                <div className={styles.menuName}>{s.name}</div>
                <div style={{ color: 'var(--s-mute)', fontSize: '0.9rem', marginTop: '0.2rem' }}>{s.note}</div>
              </div>
              <span className={styles.menuPrice}>{s.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className={styles.section} style={{ paddingTop: 0 }}>
        <div className={styles.bookingSplit}>
          <div>
            <div style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden', border: '2px solid var(--s-plum)' }}>
              <Image src="/assets/salon/stylist-lead.jpg" alt="Senior creative director at the salon chair" fill sizes="(max-width: 900px) 94vw, 38vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>

          <div className={styles.formBox}>
            <p className={styles.heroKicker}>Appointment Desk</p>
            <h2 className={styles.h2} style={{ fontSize: '2.6rem', marginBottom: '1.2rem' }}>
              Hold a <em>Chair.</em>
            </h2>
            {done ? (
              <div>
                <p style={{ fontSize: '1.05rem' }}>Request prepared for <strong>{name}</strong> — {service}.</p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.bookBtn} style={{ marginTop: '1rem' }}>
                  Confirm on WhatsApp →
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>
                  Your Name
                  <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
                </label>
                <label className={styles.label}>
                  Mobile / WhatsApp
                  <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                </label>
                <label className={styles.label}>
                  Service
                  <select className={styles.input} value={service} onChange={(e) => setService(e.target.value)}>
                    {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
                  </select>
                </label>
                <button type="submit" className={styles.bookBtn} style={{ width: '100%', justifyContent: 'center', minHeight: 50 }}>
                  Request Appointment →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>VERVE &amp; VELVET · Sindhu Bhavan, Ahmedabad · +91 98000 00103</span>
          <span>
            Sample demonstration site ·{' '}
            <Link href="/legal" style={{ color: '#fff2ee', textDecoration: 'underline' }}>Privacy Notice</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
