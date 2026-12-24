'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/event-planner/reset/velvet-marigold.module.css';

const DOSSIERS = [
  { num: '01', title: 'Twilight Courtyard Pheras', meta: '3-Day Palace Buyout · 340 Guests', img: '/assets/event-planner/mandap.jpg' },
  { num: '02', title: 'Mirror Runway Sangeet Gala', meta: 'Concert Stage & Sufi Night · 460 Guests', img: '/assets/event-planner/sangeet.jpg' },
  { num: '03', title: 'Candlelit Reception Banquet', meta: 'Seated 5-Course Dinner · 130 Guests', img: '/assets/event-planner/table-styling.jpg' },
  { num: '04', title: 'Founders Leadership Forum', meta: 'Corporate Black-Tie · 280 Guests', img: '/assets/event-planner/corporate.jpg' },
];

const FUNCTIONS = [
  { id: 'haldi', label: 'Mehendi & Haldi Courtyard', costL: 8 },
  { id: 'sangeet', label: 'Concert Stage Sangeet', costL: 16 },
  { id: 'pheras', label: 'Architectural Mandap Pheras', costL: 22 },
  { id: 'reception', label: 'Seated Banquet Reception', costL: 14 },
] as const;

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function VelvetMarigoldHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [reelIdx, setReelIdx] = useState(1);
  const [selectedFns, setSelectedFns] = useState<string[]>(['sangeet', 'pheras']);
  const [guests, setGuests] = useState(250);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (curtainRef.current) {
        gsap.fromTo(
          curtainRef.current,
          { clipPath: 'inset(8% 12% 8% 12%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '#vm-hero', start: 'top top', end: 'bottom top', scrub: true } },
        );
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
            pin: true, scrub: 0.5, invalidateOnRefresh: true,
            onUpdate: (self) => setReelIdx(Math.min(DOSSIERS.length, Math.max(1, Math.round(self.progress * (DOSSIERS.length - 1)) + 1))),
          },
        });
      });
      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const baseLakhs = useMemo(
    () => selectedFns.reduce((sum, id) => sum + (FUNCTIONS.find((f) => f.id === id)?.costL ?? 0), 0),
    [selectedFns],
  );
  const scaleFactor = guests / 200;
  const estLow = Math.max(6, Math.round(baseLakhs * scaleFactor * 0.85));
  const estHigh = Math.max(10, Math.round(baseLakhs * scaleFactor * 1.2));

  const waUrl = buildWhatsAppLink(
    '919800000112',
    `Hi Velvet Marigold, private date inquiry.\nFunctions: ${selectedFns.join(', ') || 'Full wedding'}\nGuests: ~${guests}\nIndicative scope: ₹${estLow}L–₹${estHigh}L`,
  );

  return (
    <div ref={rootRef} className={styles.evRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/event-planner" className={styles.brand}>Velvet Marigold</Link>
        <nav className={styles.navLinks} aria-label="Event planner navigation">
          <a href="#runway">Monographs</a>
          <a href="#scope">Budget Scope</a>
          <Link href="/event-planner/portfolio">Portfolio</Link>
        </nav>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.goldBtn}>Inquire Date</a>
      </header>

      <main>
        <section id="vm-hero" className={styles.curtainPin}>
          <div ref={curtainRef} className={styles.curtainFrame}>
            <Image src="/assets/event-planner/hero.jpg" alt="Heritage courtyard wedding mandap illuminated by warm fairy lights at twilight" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.curtainScrim} aria-hidden="true" />
          <div className={styles.heroInner}>
            <span style={{ width: 84, height: 1.5, background: 'var(--ev-gold)', marginBottom: '0.9rem' }} aria-hidden="true" />
            <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ev-gold)', margin: 0 }}>
              CG Road Atelier · 14 Commissions Per Year
            </p>
            <h1 className={styles.heroTitle}>Weddings built like <em>cinema.</em></h1>
            <a href="#runway" className={styles.goldBtn} style={{ minHeight: 50, paddingInline: '1.8rem', marginTop: '1.8rem' }}>Explore Monographs ↓</a>
          </div>
        </section>

        <section id="runway" ref={reelPinRef} className={styles.reelSection}>
          <div className={styles.reelHeader}>
            <div>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ev-crimson)', margin: 0 }}>01 · Selected Productions</p>
              <h2 style={{ fontFamily: 'var(--ev-display)', fontSize: 'clamp(2.3rem, 5vw, 4.2rem)', margin: '0.35rem 0 0', fontWeight: 500 }}>Runway <em>Monographs.</em></h2>
            </div>
            <span style={{ fontSize: '0.84rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--ev-crimson)' }}>0{reelIdx} / 0{DOSSIERS.length}</span>
          </div>
          <div className={styles.reelViewport}>
            <div ref={reelTrackRef} className={styles.reelTrack}>
              {DOSSIERS.map((d) => (
                <article key={d.num} className={styles.dossierCard}>
                  <Image src={d.img} alt={d.title} fill sizes="(max-width: 960px) 84vw, 50vw" style={{ objectFit: 'cover' }} />
                  <div className={styles.dossierCap}>
                    <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ev-gold)' }}>{d.num} · {d.meta}</span>
                    <h3 style={{ fontFamily: 'var(--ev-display)', fontSize: '1.75rem', margin: '0.25rem 0 0', fontWeight: 500 }}>{d.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="scope" className={styles.scopeBand}>
          <div className={styles.scopeGrid}>
            <div>
              <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ev-gold)', margin: 0 }}>02 · Interactive Scope Builder</p>
              <h2 style={{ fontFamily: 'var(--ev-display)', fontSize: 'clamp(2.3rem, 4.8vw, 4rem)', margin: '0.4rem 0 1.4rem', fontWeight: 500 }}>Choreograph your weekend.</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {FUNCTIONS.map((fn) => {
                  const active = selectedFns.includes(fn.id);
                  return (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => setSelectedFns((prev) => (active ? prev.filter((x) => x !== fn.id) : [...prev, fn.id]))}
                      className={`${styles.eventChip} ${active ? styles.eventChipActive : ''}`}
                    >
                      {active ? '✓ ' : '+ '}{fn.label}
                    </button>
                  );
                })}
              </div>
              <label style={{ display: 'block', marginTop: '1.6rem', fontSize: '0.9rem' }}>
                Guest Count: <strong>{guests} Guests</strong>
                <input type="range" min={80} max={600} step={20} value={guests} onChange={(e) => setGuests(Number(e.target.value))} style={{ width: '100%', accentColor: '#EAB308', marginTop: '0.5rem' }} />
              </label>
            </div>

            <div style={{ background: 'var(--ev-noir)', border: '2px solid var(--ev-gold)', padding: 'clamp(1.6rem, 3vw, 2.6rem)' }}>
              <p style={{ margin: 0, fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ev-gold)' }}>Indicative Production Range (Sample)</p>
              <div style={{ fontFamily: 'var(--ev-display)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', margin: '0.4rem 0 1.2rem' }}>
                ₹{estLow}L – ₹{estHigh}L
              </div>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.goldBtn} style={{ width: '100%', minHeight: 50 }}>
                Check Date Availability →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>VELVET MARIGOLD · CG Road Heritage House, Ahmedabad · +91 98000 00112</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--ev-gold)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
