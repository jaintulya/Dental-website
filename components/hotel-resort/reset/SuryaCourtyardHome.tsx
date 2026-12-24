'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { gsap, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/hotel-resort/reset/surya-courtyard.module.css';

const TIMELINE = [
  { time: '06:30', title: 'Morning Mist', note: 'Cool sandstone walkways & chai beside the still courtyard pool.', img: '/assets/hotel-resort/hero.jpg', bg: '#0E5566' },
  { time: '13:00', title: 'Sunlit Pavilion', note: 'Shaded verandahs, plunge pools & quiet afternoon reading.', img: '/assets/hotel-resort/pool-villa.jpg', bg: '#0A4352' },
  { time: '18:15', title: 'Lake Golden Hour', note: 'Carved jharokha balconies facing warm sunset water.', img: '/assets/hotel-resort/lake-suite.jpg', bg: '#072D3B' },
  { time: '20:30', title: 'Lantern Courtyard', note: 'Floating diyas, live sitar notes & candlelit regional dining.', img: '/assets/hotel-resort/hero-reset.jpg', bg: '#061822' },
];

const SUITES = [
  { name: 'Pool Pavilion Villa', rate: 32000, img: '/assets/hotel-resort/pool-villa.jpg', note: 'Private heated plunge court & stone verandah' },
  { name: 'Jharokha Lake Suite', rate: 24500, img: '/assets/hotel-resort/lake-suite.jpg', note: 'Cantilevered carved balcony over reflection water' },
  { name: 'Lantern Courtyard Room', rate: 18500, img: '/assets/hotel-resort/dining-pavilion.jpg', note: 'Quiet garden wing with brass lantern dining' },
];

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function SuryaCourtyardHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [dayIdx, setDayIdx] = useState(0);
  const [suiteIdx, setSuiteIdx] = useState(0);
  const [nights, setNights] = useState(2);
  const [dining, setDining] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, { scale: 1.12, yPercent: 14, ease: 'none', scrollTrigger: { trigger: '#sc-hero', start: 'top top', end: 'bottom top', scrub: true } });
      }
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        const track = reelTrackRef.current;
        const pin = reelPinRef.current;
        if (!track || !pin) return;
        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
        gsap.to(track, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin, start: 'top top', end: () => `+=${Math.max(850, getDist())}`,
            pin: true, scrub: 0.55, invalidateOnRefresh: true,
            onUpdate: (self) => setDayIdx(Math.min(TIMELINE.length - 1, Math.floor(self.progress * TIMELINE.length))),
          },
        });
      });
      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const suite = SUITES[suiteIdx];
  const diningCost = dining ? 3800 * nights : 0;
  const total = useMemo(() => suite.rate * nights + diningCost, [suite.rate, nights, diningCost]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setDone(true);
  };

  const waUrl = buildWhatsAppLink('919800000107', `Hi Surya Courtyard, direct stay enquiry.\nSuite: ${suite.name} (${nights} nights${dining ? ' + half-board dining' : ''})\nEst. ₹${total.toLocaleString('en-IN')}\nName: ${name.trim()}`);

  return (
    <div ref={rootRef} className={styles.hrRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/hotel-resort" className={styles.brand}>Surya Courtyard</Link>
        <nav className={styles.navLinks} aria-label="Resort navigation">
          <a href="#drift">Day to Night</a>
          <a href="#suites">Suites</a>
          <Link href="/hotel-resort/dining">Dining</Link>
        </nav>
        <a href="#stay" className={styles.goldBtn}>Check Dates</a>
      </header>

      <main>
        <section id="sc-hero" className={styles.hero}>
          <div ref={heroMediaRef} className={styles.heroMedia}>
            <Image src="/assets/hotel-resort/hero-reset.jpg" alt="Heritage sandstone arches reflecting warm lanterns over tranquil lagoon pool" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.heroScrim} aria-hidden="true" />
          <div className={styles.heroInner}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--hr-gold)', margin: 0 }}>Udaipur Road · 11 Private Sandstone Suites</p>
            <h1 className={styles.heroTitle}>Surya Courtyard</h1>
            <span className={styles.heroRule} aria-hidden="true" />
            <p style={{ fontFamily: 'var(--hr-serif)', fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)', fontStyle: 'italic', maxWidth: '44ch', margin: '0 0 1.8rem' }}>
              Drift sideways from cool morning mist to lantern-lit courtyard stillness.
            </p>
            <a href="#drift" className={styles.goldBtn} style={{ minHeight: 50, paddingInline: '1.9rem' }}>Begin Journey ↓</a>
          </div>
        </section>

        <section id="drift" ref={reelPinRef} className={styles.reelSection} style={{ background: TIMELINE[dayIdx].bg }}>
          <div className={styles.reelHeader}>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--hr-gold)', margin: 0 }}>01 · {TIMELINE[dayIdx].time} Hour</p>
              <h2 className={styles.h2}>Day into lantern night.</h2>
            </div>
            <span style={{ fontSize: '0.82rem', letterSpacing: '0.18em', color: 'var(--hr-gold)' }}>0{dayIdx + 1} / 0{TIMELINE.length}</span>
          </div>
          <div className={styles.reelViewport}>
            <div ref={reelTrackRef} className={styles.reelTrack}>
              {TIMELINE.map((t) => (
                <article key={t.time} className={styles.daySlide}>
                  <Image src={t.img} alt={t.title} fill sizes="(max-width: 960px) 84vw, 46vw" style={{ objectFit: 'cover' }} />
                  <div className={styles.dayScrim} aria-hidden="true" />
                  <div className={styles.dayCap}>
                    <span style={{ fontSize: '0.72rem', letterSpacing: '0.18em', color: 'var(--hr-gold)' }}>{t.time} HRS</span>
                    <h3 style={{ fontFamily: 'var(--hr-display)', fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', margin: '0.25rem 0 0.35rem', fontWeight: 400 }}>{t.title}</h3>
                    <p style={{ margin: 0, color: 'rgba(244,247,248,0.88)', fontSize: '0.92rem' }}>{t.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="suites" className={styles.lightBand}>
          <div className={styles.section}>
            <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--hr-teal)', margin: 0 }}>02 · Select Your Door</p>
            <h2 className={styles.h2}>Eleven quiet sanctuaries.</h2>
            <div className={styles.suiteGrid}>
              {SUITES.map((s, idx) => (
                <article key={s.name} onClick={() => setSuiteIdx(idx)} className={`${styles.archCard} ${idx === suiteIdx ? styles.archCardActive : ''}`}>
                  <div className={styles.archFrame}>
                    <Image src={s.img} alt={s.name} fill sizes="(max-width: 860px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--hr-display)', fontSize: '1.45rem', margin: '1rem 0 0.25rem' }}>{s.name}</h3>
                  <p style={{ margin: 0, color: '#456068', fontSize: '0.9rem' }}>{s.note}</p>
                  <p style={{ margin: '0.45rem 0 0', color: 'var(--hr-teal)', fontWeight: 700 }}>₹{s.rate.toLocaleString('en-IN')} / night</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stay" className={styles.stayBand}>
          <div className={styles.section} style={{ paddingBlock: 0, display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--hr-gold)', margin: 0 }}>03 · Direct Reservation</p>
              <h2 className={styles.h2}>Estimated tariff: <span style={{ color: 'var(--hr-gold)' }}>₹{total.toLocaleString('en-IN')}</span></h2>
              <p style={{ fontFamily: 'var(--hr-serif)', fontSize: '1.2rem', marginTop: '0.8rem' }}>{suite.name} · {nights} nights{dining ? ' · Courtyard dining included' : ''}</p>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginTop: '0.8rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                <input type="checkbox" checked={dining} onChange={(e) => setDining(e.target.checked)} style={{ accentColor: '#F5A623', width: 18, height: 18 }} />
                Add half-board courtyard dining (+₹3,800/night)
              </label>
            </div>
            <div style={{ background: 'var(--hr-deep)', border: '1px solid rgba(245,166,35,0.5)', padding: 'clamp(1.5rem, 3vw, 2.4rem)' }}>
              {done ? (
                <div><h3 style={{ fontFamily: 'var(--hr-display)', fontSize: '1.6rem', margin: 0 }}>Stay draft ready for {name}.</h3><a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.goldBtn} style={{ marginTop: '1rem' }}>Send on WhatsApp →</a></div>
              ) : (
                <form onSubmit={onSubmit}>
                  <label className={styles.label}>Suite<select className={styles.input} value={suiteIdx} onChange={(e) => setSuiteIdx(Number(e.target.value))}>{SUITES.map((s, i) => <option key={s.name} value={i}>{s.name}</option>)}</select></label>
                  <label className={styles.label}>Nights<select className={styles.input} value={nights} onChange={(e) => setNights(Number(e.target.value))}>{[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Night' : 'Nights'}</option>)}</select></label>
                  <label className={styles.label}>Guest Name<input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required /></label>
                  <label className={styles.label}>Mobile / WhatsApp<input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required /></label>
                  <button type="submit" className={styles.goldBtn} style={{ width: '100%', minHeight: 50 }}>Check Availability →</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>SURYA COURTYARD · Udaipur Road, Gujarat · +91 98000 00107</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--hr-gold)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
