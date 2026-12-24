'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/coaching/reset/rankhaus.module.css';

const TRACKS = {
  'JEE Main + Adv': { duration: '2-Year / Dropper', cap: '32 Students / Hall', fee: '₹1,18,000 / yr', schedule: 'Mon–Sat · 07:30–11:30' },
  'NEET UG': { duration: '2-Year Integrated', cap: '36 Students / Hall', fee: '₹1,12,000 / yr', schedule: 'Mon–Sat · 15:30–19:30' },
  'Class 9–10 Foundation': { duration: 'Annual Program', cap: '28 Students / Hall', fee: '₹48,000 / yr', schedule: 'Tue, Thu, Sat · 16:30–19:00' },
} as const;

type TrackKey = keyof typeof TRACKS;

export function RankhausHome() {
  const [track, setTrack] = useState<TrackKey>('JEE Main + Adv');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const info = TRACKS[track];
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000108',
    `Hi Rankhaus, demo class enquiry for ${track}. Student: ${name.trim()}.`,
  );

  return (
    <div className={styles.cRoot}>
      <header className={styles.header}>
        <Link href="/coaching" className={styles.brand}>Rankhaus</Link>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <Link href="/coaching/courses" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.78rem', fontWeight: 600 }}>Courses</Link>
          <a href="#demo" className={styles.redBtn}>Book Demo</a>
        </div>
      </header>

      <main>

      <div className={styles.heroWrap}>
        <span className={styles.heroWatermark} aria-hidden="true">01</span>
        <section className={styles.hero}>
        <div>
          <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--c-red)', margin: 0 }}>
            SG Highway, Ahmedabad · Small-Batch Rigor
          </p>
          <h1 className={styles.heroTitle}>Real mentorship. Capped classrooms.</h1>
          <p style={{ marginTop: '1.2rem', color: 'var(--c-mute)', fontSize: '1.05rem', lineHeight: 1.65, maxWidth: '46ch' }}>
            Every hall is strictly capped for direct faculty access, weekly error-sheet reviews,
            same-day doubt desks, and transparent annual fee schedules.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.8rem' }}>
            <a href="#demo" className={styles.redBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>Book Free Demo →</a>
            <a href="#tracks" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.4rem', border: '2px solid var(--c-indigo)', color: 'var(--c-indigo)', textDecoration: 'none', fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>
              Explore Batches
            </a>
          </div>
        </div>

        <TiltPlate maxTilt={5}>
          <div style={{ position: 'relative' }}>
            <div className={styles.heroPhoto}>
              <Image src="/assets/coaching/classroom.jpg" alt="Focused small-batch classroom lecture" fill priority sizes="(max-width: 960px) 94vw, 46vw" style={{ objectFit: 'cover', filter: 'contrast(1.08) saturate(1.08)' }} />
            </div>
            <span className={styles.photoBadge}>MAX 36 / HALL · DOUBT DESK</span>
          </div>
        </TiltPlate>
      </section>
      </div>

      <section id="tracks" className={styles.bandIndigo}>
        <div className={styles.section} style={{ paddingBlock: 0 }}>
          <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#ffd2c8', margin: 0 }}>
            Academic Tracks
          </p>
          <h2 style={{ fontFamily: 'var(--c-display)', fontSize: 'clamp(2.2rem, 4.8vw, 4rem)', textTransform: 'uppercase', margin: '0.4rem 0 0' }}>
            Pick your target exam.
          </h2>

          <div className={styles.tabRow} role="tablist">
            {(Object.keys(TRACKS) as TrackKey[]).map((k) => (
              <button key={k} type="button" role="tab" aria-selected={track === k} onClick={() => setTrack(k)} className={`${styles.tabBtn} ${track === k ? styles.tabActive : ''}`}>
                {k}
              </button>
            ))}
          </div>

          <div className={styles.trackBox}>
            <div>
              <span style={{ fontFamily: 'var(--c-mono)', fontSize: '0.7rem', color: 'var(--c-red)', fontWeight: 700 }}>FORMAT &amp; CAP</span>
              <h3 style={{ fontFamily: 'var(--c-display)', fontSize: '1.6rem', margin: '0.3rem 0' }}>{info.cap}</h3>
              <p style={{ margin: 0, color: 'var(--c-mute)' }}>{info.duration}</p>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--c-mono)', fontSize: '0.7rem', color: 'var(--c-red)', fontWeight: 700 }}>TIMINGS</span>
              <h3 style={{ fontFamily: 'var(--c-display)', fontSize: '1.45rem', margin: '0.3rem 0' }}>{info.schedule}</h3>
              <p style={{ margin: 0, color: 'var(--c-mute)' }}>Daily doubt desk after lecture</p>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--c-mono)', fontSize: '0.7rem', color: 'var(--c-red)', fontWeight: 700 }}>ANNUAL TUITION (SAMPLE)</span>
              <h3 style={{ fontFamily: 'var(--c-display)', fontSize: '1.9rem', margin: '0.3rem 0', color: 'var(--c-indigo)' }}>{info.fee}</h3>
              <p style={{ margin: 0, color: 'var(--c-mute)' }}>Scholarship waivers available via test</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.photoRow}>
          {[
            { src: '/assets/coaching/mentorship.jpg', alt: 'One-on-one faculty mentorship desk' },
            { src: '/assets/coaching/library-study.jpg', alt: 'Quiet reading hall and study library' },
            { src: '/assets/coaching/hero.jpg', alt: 'Focused student studying at desk lamp' },
          ].map((im) => (
            <TiltPlate key={im.src} maxTilt={5}>
              <div className={styles.photoCard}>
                <Image src={im.src} alt={im.alt} fill sizes="(max-width: 820px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
              </div>
            </TiltPlate>
          ))}
        </div>
      </section>

      <section id="demo" className={styles.section} style={{ paddingTop: 0 }}>
        <div style={{ background: '#ffffff', border: '3px solid var(--c-indigo)', padding: 'clamp(1.5rem, 3.5vw, 2.8rem)', maxWidth: 680 }}>
          <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--c-red)', textTransform: 'uppercase', margin: 0 }}>
            Counselling &amp; Demo Desk
          </p>
          <h2 style={{ fontFamily: 'var(--c-display)', fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', color: 'var(--c-indigo)', margin: '0.35rem 0 1.2rem' }}>
            Attend a live class first.
          </h2>
          {sent ? (
            <div>
              <p>Demo request ready for <strong>{name}</strong> ({track}).</p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.redBtn}>Send on WhatsApp →</a>
            </div>
          ) : (
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Student / Parent name" required style={{ minHeight: 46, padding: '0 0.9rem', border: '1.5px solid var(--c-indigo)', background: 'var(--c-paper)' }} />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="10-digit WhatsApp number" required style={{ minHeight: 46, padding: '0 0.9rem', border: '1.5px solid var(--c-indigo)', background: 'var(--c-paper)' }} />
              <button type="submit" className={styles.redBtn} style={{ minHeight: 50 }}>Request Free Demo →</button>
            </form>
          )}
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>RANKHAUS · SG Highway, Ahmedabad · +91 98000 00108</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#ffd2c8', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
