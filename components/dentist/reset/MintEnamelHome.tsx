'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/dentist/reset/mint-enamel.module.css';

const FEES = [
  { title: 'Consultation & Digital Scan', desc: 'Full oral exam, X-ray review & written treatment plan', price: '₹600' },
  { title: 'Microscope Root Canal', desc: '16× magnification, rubber-dam isolation & rotary shaping', price: '₹5,500' },
  { title: 'Minimal-Prep Ceramic Veneers', desc: 'Shade-matched hand-layered porcelain per tooth', price: '₹14,000' },
];

const DOCTORS = [
  { name: 'Dr. Kavya Nair', role: 'MDS · Endodontics & Microscope Care', img: '/images/doctor-1.jpg' },
  { name: 'Dr. Arjun Mehta', role: 'MDS · Implants & Oral Surgery', img: '/images/doctor-2.jpg' },
  { name: 'Dr. Ritu Deshmukh', role: 'MDS · Esthetic Smile Design', img: '/images/doctor-3.jpg' },
];

export function MintEnamelHome() {
  const [split, setSplit] = useState(52);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Morning · 09:30–13:00');
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000101',
    `Hi Mint & Enamel, appointment request for ${slot}. Name: ${name.trim()}.`,
  );

  return (
    <div className={styles.dentistRoot}>
      <header className={styles.header}>
        <Link href="/dentist" className={styles.brand}>
          <span className={styles.brandDot} aria-hidden="true" />
          <span>Mint &amp; Enamel</span>
        </Link>

        <nav className={styles.navLinks} aria-label="Dental studio navigation">
          <a href="#cases">Smile Cases</a>
          <a href="#fees">Fees</a>
          <a href="#doctors">Doctors</a>
          <Link href="/dentist/treatments">Treatments</Link>
        </nav>

        <a href="#book" className={styles.coralBtn}>Book Visit</a>
      </header>

      <main>

      <section className={styles.hero}>
        <div>
          <p className={styles.kicker}>Navrangpura, Ahmedabad · Mon–Sat 09:30–20:00</p>
          <h1 className={styles.heroTitle}>
            Calm dentistry, <em>brighter</em> mornings.
          </h1>
          <p className={styles.heroLead}>
            Daylight-filled operatories, Class-B sterilisation, microscope precision, and printed ₹
            fee estimates before a single procedure begins.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a href="#book" className={styles.coralBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
              Reserve Consultation →
            </a>
            <a
              href="#fees"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 50,
                paddingInline: '1.5rem',
                borderRadius: 999,
                border: '1.5px solid var(--d-emerald)',
                color: 'var(--d-emerald)',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.82rem',
              }}
            >
              View Fee List
            </a>
          </div>
        </div>

        <TiltPlate maxTilt={5}>
          <div className={styles.heroPhoto}>
            <Image
              src="/assets/dentist/hero-operatory.jpg"
              alt="Daylight minimalist dental operatory with warm oak cabinetry and serene chair"
              fill
              priority
              sizes="(max-width: 960px) 94vw, 52vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </TiltPlate>
      </section>

      <section id="cases" className={styles.bandWhite}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Clinical Case Preview</p>
          <h2 className={styles.h2}>Drag to inspect the ceramic finish.</h2>

          <div className={styles.compareWrap}>
            <div>
              <div className={styles.compareStage}>
                <Image
                  src="/images/cases/veneers-after.jpg"
                  alt="Completed porcelain veneers clinical finish"
                  fill
                  sizes="(max-width: 920px) 94vw, 58vw"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    clipPath: `inset(0 ${100 - split}% 0 0)`,
                  }}
                >
                  <Image
                    src="/images/cases/veneers-before.jpg"
                    alt="Initial tooth shade before veneers"
                    fill
                    sizes="(max-width: 920px) 94vw, 58vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.compareLine} style={{ left: `${split}%` }} aria-hidden="true" />
              </div>
              <input
                type="range"
                min={5}
                max={95}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Compare before and after smile case"
                className={styles.compareSlider}
              />
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--d-display)', fontSize: '2rem', margin: 0 }}>
                Minimal-prep porcelain craft.
              </h3>
              <p style={{ color: 'var(--d-mute)', lineHeight: 1.65, marginTop: '0.8rem' }}>
                Every shade is matched against natural daylight before fabrication so restorations
                blend naturally with surrounding enamel.
              </p>
              <Link href="/dentist/treatments" className={styles.coralBtn} style={{ marginTop: '1rem' }}>
                Explore All Treatments →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="fees" className={styles.bandWhite} style={{ paddingTop: 0 }}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Transparent Pricing</p>
          <h2 className={styles.h2}>Printed ₹ estimates upfront.</h2>
          <div className={styles.feeGrid}>
            {FEES.map((f) => (
              <TiltPlate key={f.title} maxTilt={5}>
                <div className={styles.feeCard}>
                  <h3 style={{ fontFamily: 'var(--d-display)', fontSize: '1.5rem', margin: 0 }}>{f.title}</h3>
                  <p style={{ color: 'var(--d-mute)', fontSize: '0.92rem', marginTop: '0.5rem' }}>{f.desc}</p>
                  <div className={styles.feePrice}>{f.price}</div>
                </div>
              </TiltPlate>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className={styles.bandWhite} style={{ paddingTop: 0 }}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Specialists</p>
          <h2 className={styles.h2}>Meet the clinical team.</h2>
          <div className={styles.docGrid}>
            {DOCTORS.map((d) => (
              <TiltPlate key={d.name} maxTilt={5}>
                <article>
                  <div className={styles.docPhoto}>
                    <Image src={d.img} alt={d.name} fill sizes="(max-width: 780px) 94vw, 31vw" style={{ objectFit: 'cover', objectPosition: 'center top' }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--d-display)', fontSize: '1.5rem', margin: '0.85rem 0 0.2rem' }}>{d.name}</h3>
                  <p style={{ margin: 0, color: 'var(--d-mute)', fontSize: '0.88rem' }}>{d.role}</p>
                </article>
              </TiltPlate>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className={styles.bookBand}>
        <div className={styles.wrap} style={{ display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', alignItems: 'center' }}>
          <div>
            <p className={styles.kicker} style={{ color: 'var(--d-mint)' }}>Direct Chair Desk</p>
            <h2 className={styles.h2} style={{ color: '#fff' }}>Book your consultation slot.</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '0.9rem', maxWidth: '40ch', lineHeight: 1.65 }}>
              Quiet morning and evening appointments with minimal wait times. No guaranteed medical
              outcome claims — individualized care after exam.
            </p>
          </div>

          <div className={styles.formBox}>
            {done ? (
              <div>
                <h3 style={{ fontFamily: 'var(--d-display)', fontSize: '2rem', margin: 0 }}>Slot note ready for {name}.</h3>
                <p style={{ color: 'var(--d-mute)' }}>{slot}</p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.coralBtn}>Send on WhatsApp →</a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>
                  Patient Name
                  <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
                </label>
                <label className={styles.label}>
                  Phone / WhatsApp
                  <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                </label>
                <label className={styles.label}>
                  Preferred Session
                  <select className={styles.input} value={slot} onChange={(e) => setSlot(e.target.value)}>
                    <option>Morning · 09:30–13:00</option>
                    <option>Evening · 16:30–20:00</option>
                  </select>
                </label>
                <button type="submit" className={styles.coralBtn} style={{ width: '100%', minHeight: 50 }}>
                  Request Appointment →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div className={styles.wrap} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>MINT &amp; ENAMEL · Navrangpura, Ahmedabad · +91 98000 00101</span>
          <span>
            Sample demonstration site ·{' '}
            <Link href="/legal" style={{ color: 'var(--d-mint)', textDecoration: 'underline' }}>Privacy Notice</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
