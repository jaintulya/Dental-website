'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/spa/reset/lotus-mist.module.css';

const RITUALS = [
  { name: 'Warm Sesame Abhyanga', time: '90 mins', price: '₹4,200', mood: 'Restorative', img: '/assets/spa/abhyanga-suite.jpg' },
  { name: 'Botanical Oil Shirodhara', time: '75 mins', price: '₹4,800', mood: 'Deep Calm', img: '/assets/spa/botanical-oils.jpg' },
  { name: 'Couples Lotus Sanctuary', time: '120 mins', price: '₹9,500', mood: 'Unwind Together', img: '/assets/spa/couples-sanctuary.jpg' },
];

export function LotusMistHome() {
  const [mood, setMood] = useState('All');
  const shown = mood === 'All' ? RITUALS : RITUALS.filter((r) => r.mood === mood);

  return (
    <div className={styles.spaRoot}>
      <header className={styles.header}>
        <Link href="/spa" className={styles.brand}>LOTUS MIST</Link>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <Link href="/spa/treatments" className={styles.headerNavLink}>Menu</Link>
          <a href="#rituals" className={styles.copperBtn}>Book Session</a>
        </div>
      </header>

      <main>

      <section className={styles.hero}>
        <Image
          src="/assets/spa/hero-reset.jpg"
          alt="Luxury Indian Ayurvedic spa courtyard at dawn with carved dark-stone lotus basin, floating blush lotus petals, and golden morning sunbeams"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p style={{ fontSize: '0.74rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#f4dde0', margin: 0 }}>
            Ambli Garden Lane, Ahmedabad · Daily 09:00–20:30
          </p>
          <h1 className={styles.heroTitle}>Quiet Water.<br />Warm Oil.</h1>
          <p style={{ maxWidth: '44ch', fontSize: '1.05rem', lineHeight: 1.65, margin: '1rem 0 1.8rem', color: 'rgba(249,243,235,0.9)' }}>
            Whisper-quiet stone chambers, small-batch botanical infusions, and unhurried Ayurvedic
            bodywork rituals.
          </p>
          <a href="#rituals" className={styles.copperBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
            Explore Rituals →
          </a>
        </div>
      </section>

      <section id="rituals" className={styles.lotusBand}>
        <div className={styles.section} style={{ paddingBlock: 0 }}>
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--sp-copper)', margin: 0 }}>
            Curated Therapies
          </p>
          <h2 style={{ fontFamily: 'var(--sp-display)', fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', margin: '0.4rem 0 1.2rem' }}>
            Choose how you wish to rest.
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {['All', 'Restorative', 'Deep Calm', 'Unwind Together'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                style={{
                  minHeight: 40,
                  paddingInline: '1.1rem',
                  borderRadius: 999,
                  border: '1px solid var(--sp-jade)',
                  background: mood === m ? 'var(--sp-jade)' : 'transparent',
                  color: mood === m ? '#f9f3eb' : 'var(--sp-jade)',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                }}
              >
                {m}
              </button>
            ))}
          </div>

          <div className={styles.ritualGrid}>
            {shown.map((r) => (
              <TiltPlate key={r.name} maxTilt={5}>
                <article>
                  <div className={styles.archImg}>
                    <Image src={r.img} alt={r.name} fill sizes="(max-width: 820px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--sp-display)', fontSize: '1.85rem', margin: '1rem 0 0.25rem' }}>{r.name}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--sp-mute)', fontSize: '0.88rem' }}>{r.time} · {r.mood}</span>
                    <strong style={{ color: 'var(--sp-copper)' }}>{r.price}</strong>
                  </div>
                  <a
                    href={buildWhatsAppLink('919800000110', `Hi Lotus Mist, session request for ${r.name} (${r.time}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.copperBtn}
                    style={{ marginTop: '0.9rem' }}
                  >
                    Reserve →
                  </a>
                </article>
              </TiltPlate>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p style={{ fontSize: '0.78rem', color: 'var(--sp-mute)', maxWidth: '58ch', lineHeight: 1.6 }}>
          Non-medical wellness note: All therapies at Lotus Mist are relaxation and bodywork rituals,
          not medical diagnosis or guaranteed health treatments.
        </p>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>LOTUS MIST · Ambli Garden Lane, Ahmedabad · +91 98000 00110</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#f4dde0', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
