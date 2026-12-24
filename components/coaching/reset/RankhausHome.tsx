'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { gsap, ScrollTrigger, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/coaching/reset/rankhaus.module.css';

const SYSTEM = [
  { num: '01', title: 'Capped Concept Lectures', note: 'Max 32–36 students per hall so every question interrupts immediately.', img: '/assets/coaching/classroom.jpg' },
  { num: '02', title: 'Same-Day Doubt Desks', note: 'Faculty stay right outside class until every error-sheet item is resolved.', img: '/assets/coaching/mentorship.jpg' },
  { num: '03', title: 'Quiet Library Halls', note: 'Silent reading desks open daily for supervised self-study blocks.', img: '/assets/coaching/library-study.jpg' },
  { num: '04', title: 'Weekly Error-Sheet Review', note: 'Printed rank & accuracy diagnostics sent to students & parents.', img: '/assets/coaching/hero.jpg' },
];

const TRACKS = {
  'JEE Main + Adv': { baseFee: 118000, cap: '32 Students / Hall', schedule: 'Mon–Sat · 07:30–11:30' },
  'NEET UG': { baseFee: 112000, cap: '36 Students / Hall', schedule: 'Mon–Sat · 15:30–19:30' },
  'Foundation 9–10': { baseFee: 48000, cap: '28 Students / Hall', schedule: 'Tue/Thu/Sat · 16:30–19:00' },
} as const;
type TrackKey = keyof typeof TRACKS;

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function RankhausHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const sysPinRef = useRef<HTMLElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [sysIdx, setSysIdx] = useState(0);
  const [track, setTrack] = useState<TrackKey>('JEE Main + Adv');
  const [score, setScore] = useState(82);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (markRef.current) {
        gsap.to(markRef.current, { yPercent: -24, xPercent: -8, ease: 'none', scrollTrigger: { trigger: '#rh-hero', start: 'top top', end: 'bottom top', scrub: true } });
      }
      if (sysPinRef.current) {
        ScrollTrigger.create({
          trigger: sysPinRef.current, start: 'top top', end: '+=170%', pin: true, scrub: 0.4,
          onUpdate: (self) => setSysIdx(Math.min(SYSTEM.length - 1, Math.floor(self.progress * SYSTEM.length))),
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const info = TRACKS[track];
  const waiverPct = useMemo(() => (score >= 95 ? 45 : score >= 88 ? 30 : score >= 78 ? 15 : 0), [score]);
  const netFee = Math.round(info.baseFee * (1 - waiverPct / 100));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink('919800000108', `Hi Rankhaus, demo class enquiry for ${track}. Student: ${name.trim()} (Est. Scholarship ${waiverPct}%).`);

  return (
    <div ref={rootRef} className={styles.cRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/coaching" className={styles.brand}>Rankhaus</Link>
        <nav className={styles.navLinks} aria-label="Coaching navigation">
          <a href="#system">System</a>
          <a href="#scholarship">Scholarship</a>
          <Link href="/coaching/courses">Courses</Link>
        </nav>
        <a href="#demo" className={styles.redBtn}>Book Demo</a>
      </header>

      <main>
        <div id="rh-hero" className={styles.heroWrap}>
          <span ref={markRef} className={styles.heroWatermark} aria-hidden="true">01</span>
          <section className={styles.hero}>
            <div>
              <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--c-red)', margin: 0 }}>
                SG Highway, Ahmedabad · Small-Batch Rigor
              </p>
              <h1 className={styles.heroTitle}>Real mentorship. Capped classrooms.</h1>
              <p style={{ marginTop: '1.1rem', color: 'var(--c-mute)', lineHeight: 1.65, maxWidth: '46ch' }}>
                Direct faculty access, daily doubt desks, printed rank diagnostics, and transparent
                annual fee schedules with merit waivers.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.8rem' }}>
                <a href="#scholarship" className={styles.redBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>Check Scholarship ↓</a>
                <a href="#demo" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.4rem', border: '2px solid var(--c-indigo)', color: 'var(--c-indigo)', textDecoration: 'none', fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>Free Demo</a>
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <div className={styles.heroPhoto}>
                <Image src="/assets/coaching/classroom.jpg" alt="Focused small-batch classroom lecture" fill priority sizes="(max-width: 960px) 94vw, 46vw" style={{ objectFit: 'cover' }} />
              </div>
              <span className={styles.photoBadge}>MAX 36 / HALL · DOUBT DESK</span>
            </div>
          </section>
        </div>

        <section id="system" ref={sysPinRef} className={styles.pinIndigo}>
          <div className={styles.sysGrid}>
            <div>
              <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#FFD2C8', margin: 0 }}>01 · The Weekly System</p>
              <h2 style={{ fontFamily: 'var(--c-display)', fontSize: 'clamp(2.2rem, 4.8vw, 3.8rem)', textTransform: 'uppercase', margin: '0.4rem 0 1.6rem', lineHeight: 0.94 }}>Built for consistency.</h2>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {SYSTEM.map((s, idx) => (
                  <button key={s.num} type="button" onClick={() => setSysIdx(idx)} className={`${styles.sysCard} ${idx === sysIdx ? styles.sysActive : ''}`}>
                    <div style={{ fontFamily: 'var(--c-mono)', fontSize: '0.68rem', fontWeight: 700, color: idx === sysIdx ? 'var(--c-red)' : '#FFD2C8' }}>STEP {s.num}</div>
                    <div style={{ fontFamily: 'var(--c-display)', fontSize: '1.35rem', textTransform: 'uppercase', margin: '0.15rem 0' }}>{s.title}</div>
                    <p style={{ margin: 0, fontSize: '0.88rem', opacity: 0.86 }}>{s.note}</p>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', aspectRatio: '4 / 3', border: '3px solid #fff', boxShadow: '14px 14px 0 #FF3D1F', overflow: 'hidden' }}>
              <Image key={SYSTEM[sysIdx].img} src={SYSTEM[sysIdx].img} alt={SYSTEM[sysIdx].title} fill sizes="(max-width: 960px) 94vw, 46vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </section>

        <section id="scholarship" className={styles.section}>
          <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--c-red)', margin: 0 }}>02 · Interactive Fee &amp; Waiver Estimator</p>
          <h2 style={{ fontFamily: 'var(--c-display)', fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)', color: 'var(--c-indigo)', textTransform: 'uppercase', margin: '0.4rem 0 0' }}>Calculate your net tuition.</h2>

          <div className={styles.calcBox}>
            <div>
              <div className={styles.tabRow}>
                {(Object.keys(TRACKS) as TrackKey[]).map((k) => (
                  <button key={k} type="button" onClick={() => setTrack(k)} className={`${styles.tabBtn} ${track === k ? styles.tabActive : ''}`}>{k}</button>
                ))}
              </div>
              <label style={{ display: 'block', marginTop: '1.6rem', fontFamily: 'var(--c-mono)', fontSize: '0.78rem', fontWeight: 700 }}>
                Indicative Mock / Test Score: {score}%
                <input type="range" min={50} max={99} value={score} onChange={(e) => setScore(Number(e.target.value))} style={{ width: '100%', accentColor: '#FF3D1F', marginTop: '0.5rem' }} />
              </label>
              <p style={{ fontSize: '0.84rem', color: 'var(--c-mute)', marginTop: '0.8rem' }}>{info.cap} · {info.schedule} · Sample illustration only.</p>
            </div>
            <div style={{ background: 'var(--c-indigo)', color: '#fff', padding: '2rem', border: '3px solid var(--c-ink)', boxShadow: '10px 10px 0 #FF3D1F' }}>
              <span style={{ fontFamily: 'var(--c-mono)', fontSize: '0.7rem', letterSpacing: '0.14em', color: '#FFD2C8' }}>EST. MERIT WAIVER: {waiverPct}% OFF</span>
              <div style={{ fontFamily: 'var(--c-display)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', margin: '0.35rem 0' }}>₹{netFee.toLocaleString('en-IN')}<span style={{ fontSize: '0.4em' }}> / yr</span></div>
              <div style={{ fontSize: '0.82rem', opacity: 0.82 }}>Base tuition: ₹{info.baseFee.toLocaleString('en-IN')} / yr</div>
            </div>
          </div>
        </section>

        <section id="demo" className={styles.section} style={{ paddingTop: 0 }}>
          <div style={{ background: '#ffffff', border: '3px solid var(--c-indigo)', boxShadow: '12px 12px 0 var(--c-indigo)', padding: 'clamp(1.6rem, 3.5vw, 2.8rem)', maxWidth: 680 }}>
            <p style={{ fontFamily: 'var(--c-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--c-red)', textTransform: 'uppercase', margin: 0 }}>03 · Attend A Live Lecture</p>
            <h2 style={{ fontFamily: 'var(--c-display)', fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', color: 'var(--c-indigo)', margin: '0.35rem 0 1.2rem' }}>Book a free demo seat.</h2>
            {sent ? (
              <div><p>Demo request ready for <strong>{name}</strong> ({track}).</p><a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.redBtn}>Send on WhatsApp →</a></div>
            ) : (
              <form onSubmit={onSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
                <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Student / Parent name" required />
                <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit WhatsApp number" required />
                <button type="submit" className={styles.redBtn} style={{ minHeight: 50 }}>Request Free Demo →</button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>RANKHAUS · SG Highway, Ahmedabad · +91 98000 00108</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#FFD2C8', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
