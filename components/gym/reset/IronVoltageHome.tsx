'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/gym/reset/iron-voltage.module.css';

const PROGRAMS = [
  {
    num: '01',
    title: 'Barbell Strength',
    desc: 'Squat, bench, deadlift and overhead blocks tracked in progressive cycles on calibrated steel.',
    image: '/assets/gym/program-strength.jpg',
    alt: 'Athlete performing calibrated barbell strength session',
  },
  {
    num: '02',
    title: 'Turf Conditioning',
    desc: 'Heavy sled drives, assault intervals, and carry medleys built for real engine output.',
    image: '/assets/gym/facility.jpg',
    alt: 'Open concrete training floor and rack bays',
  },
  {
    num: '03',
    title: '1-on-1 Coaching',
    desc: 'Dedicated form audit, load planning, and recovery pacing with certified floor coaches.',
    image: '/assets/gym/trainer-lead.jpg',
    alt: 'Head strength coach supervising floor training',
  },
];

const PLANS = [
  { name: 'Monthly Open Floor', detail: 'Full rack, turf & locker access · No lock-in', price: '₹3,200' },
  { name: 'Quarterly Strength', detail: '3 months + 1 form assessment + program sheet', price: '₹8,400' },
  { name: 'Annual Iron Pass', detail: '12 months + 4 body scans + guest trial passes', price: '₹28,500' },
  { name: 'Coached Small Group', detail: 'Capped at 8 lifters · 5 coached sessions/week', price: '₹6,800/mo' },
];

export function IronVoltageHome() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Morning · 06:00–10:00');
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000102',
    `Hi Iron Voltage, free trial pass request. Name: ${name.trim()}, Slot: ${slot}.`,
  );

  return (
    <div className={styles.gymRoot}>
      <header className={styles.gymHeader}>
        <Link href="/gym" className={styles.brand}>
          <span className={styles.brandBolt} aria-hidden="true" />
          <span>Iron Voltage</span>
        </Link>

        <nav className={styles.navLinks} aria-label="Iron Voltage navigation">
          <a href="#programs">Programs</a>
          <a href="#rates">Rates</a>
          <Link href="/gym/schedule">Schedule</Link>
          <Link href="/gym/trainers">Coaches</Link>
        </nav>

        <a href="#trial" className={styles.limeCta}>
          <span>Free Trial</span>
        </a>
      </header>

      <main>

      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <Image
            src="/assets/gym/warehouse-hero.jpg"
            alt="Industrial concrete warehouse gym with black steel power racks and chalked barbell platforms"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroBgWord} aria-hidden="true">VOLT</div>

        <div className={styles.heroInner}>
          <p className={styles.kicker}>Prahlad Nagar, Ahmedabad · Mon–Sat 05:30–22:00</p>
          <h1 className={styles.heroTitle}>
            Heavy Iron. <span className={styles.heroAccent}>Zero Fluff.</span>
          </h1>
          <div className={styles.heroBottom}>
            <p className={styles.heroLead}>
              Calibrated power racks, oak lifting platforms, 40-meter turf sled lanes, and capped
              coached blocks built for lifters who want real progress.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a href="#trial" className={styles.limeCta} style={{ minHeight: 52, paddingInline: '1.8rem' }}>
                <span>Book Free Trial →</span>
              </a>
              <a
                href="#rates"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 52,
                  paddingInline: '1.5rem',
                  border: '1px solid rgba(245,246,242,0.4)',
                  color: '#F5F6F2',
                  textDecoration: 'none',
                  fontFamily: 'var(--g-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                See Rates ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {Array.from({ length: 2 }).flatMap((_, i) => [
            <span key={`a${i}`}>CALIBRATED STEEL</span>,
            <span key={`b${i}`}>●</span>,
            <span key={`c${i}`}>40M TURF LANE</span>,
            <span key={`d${i}`}>●</span>,
            <span key={`e${i}`}>CAPPED 8-LIFTER BLOCKS</span>,
            <span key={`f${i}`}>●</span>,
            <span key={`g${i}`}>ZERO LOCK-IN</span>,
            <span key={`h${i}`}>●</span>,
          ])}
        </div>
      </div>

      <section id="programs" className={styles.section}>
        <p className={styles.kicker}>01 · Training Floor</p>
        <h2 className={styles.h2}>Built For Output.</h2>
        <div className={styles.progGrid}>
          {PROGRAMS.map((p) => (
            <TiltPlate key={p.num} maxTilt={6}>
              <article className={styles.progCard}>
                <div className={styles.progImg}>
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 860px) 94vw, 31vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.progBody}>
                  <span className={styles.progNum}>PROGRAM {p.num}</span>
                  <h3 className={styles.progTitle}>{p.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--g-mute)' }}>
                    {p.desc}
                  </p>
                </div>
              </article>
            </TiltPlate>
          ))}
        </div>
      </section>

      <section id="rates" className={styles.ratesBand}>
        <div className={styles.section}>
          <p className={styles.kicker}>02 · Transparent Fees</p>
          <h2 className={styles.h2}>Printed On The Wall.</h2>
          <div className={styles.ratesRow}>
            {PLANS.map((plan) => (
              <div key={plan.name} className={styles.rateItem}>
                <strong style={{ fontFamily: 'var(--g-display)', fontSize: '1.75rem', textTransform: 'uppercase' }}>
                  {plan.name}
                </strong>
                <span style={{ color: 'var(--g-mute)', fontSize: '0.95rem' }}>{plan.detail}</span>
                <span className={styles.ratePrice}>{plan.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="trial" className={styles.section}>
        <div className={styles.formGrid}>
          <div>
            <p className={styles.kicker}>03 · Walk In &amp; Lift</p>
            <h2 className={styles.h2}>Claim Your Free Session.</h2>
            <p style={{ marginTop: '1.1rem', maxWidth: '42ch', color: 'var(--g-mute)', lineHeight: 1.65 }}>
              Come test the platforms, meet the coaching staff, and train one full session before
              deciding. No sales pressure.
            </p>
            <div style={{ marginTop: '1.8rem', borderRadius: 0, position: 'relative', aspectRatio: '16/10', overflow: 'hidden', border: '1px solid var(--g-rule)' }}>
              <Image
                src="/assets/gym/hero.jpg"
                alt="Strength athlete chalking up beside loaded barbell"
                fill
                sizes="(max-width: 900px) 94vw, 45vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className={styles.formBox}>
            {sent ? (
              <div>
                <p className={styles.kicker}>Trial Pass Ready</p>
                <h3 className={styles.h2} style={{ fontSize: '2.6rem' }}>See you on the floor, {name}.</h3>
                <p style={{ color: 'var(--g-mute)', marginTop: '0.8rem' }}>Slot: {slot}</p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.limeCta} style={{ marginTop: '1.2rem' }}>
                  <span>Send on WhatsApp →</span>
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>
                  Full Name
                  <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
                </label>
                <label className={styles.label}>
                  Mobile / WhatsApp
                  <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                </label>
                <label className={styles.label}>
                  Preferred Window
                  <select className={styles.input} value={slot} onChange={(e) => setSlot(e.target.value)}>
                    <option>Morning · 06:00–10:00</option>
                    <option>Midday · 11:00–16:00</option>
                    <option>Evening · 17:00–21:30</option>
                  </select>
                </label>
                <button type="submit" className={styles.limeCta} style={{ width: '100%', minHeight: 50 }}>
                  <span>Reserve Free Trial →</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>IRON VOLTAGE · Prahlad Nagar, Ahmedabad · +91 98000 00102</span>
          <span>
            Sample demonstration site ·{' '}
            <Link href="/legal" style={{ color: 'var(--g-lime)' }}>Privacy Notice</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
