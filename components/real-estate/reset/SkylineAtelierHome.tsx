'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, ScrollTrigger, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/real-estate/reset/skyline-atelier.module.css';

const ZOOM_STAGES = [
  { code: 'ALT 120M · SKYLINE', title: 'Architectural homes above the skyline.', copy: 'A 22-storey west-facing silhouette with deep shaded decks along Ambli-Bopal.', img: '/assets/real-estate/villa-exterior.jpg' },
  { code: 'FLOOR 14 · ARRIVAL', title: 'Two private homes per floor.', copy: 'Dedicated lift foyers, zero shared bedroom walls, and acoustic glazing.', img: '/assets/real-estate/jabalpur-bungalow.jpg' },
  { code: 'UNIT 14B · INTERIOR', title: '4,400 sq.ft. bathed in daylight.', copy: 'Open living span straight out to recessed sunset decks and teak joinery.', img: '/assets/real-estate/interior-living.jpg' },
];

const ROOMS = [
  { id: 'living', code: 'R1', name: 'Living & Dining Hall', size: '24 × 15 ft · 360 sq.ft.', facing: 'West Sunset Deck', x: 24, y: 24, w: 230, h: 150 },
  { id: 'deck', code: 'R2', name: 'Recessed Verandah Deck', size: '24 × 6 ft · 144 sq.ft.', facing: 'Open West', x: 24, y: 184, w: 230, h: 52 },
  { id: 'kitchen', code: 'R3', name: 'Closed Dry/Wet Kitchen', size: '13 × 10 ft · 130 sq.ft.', facing: 'North Utility', x: 266, y: 24, w: 130, h: 100 },
  { id: 'master', code: 'R4', name: 'Primary Suite', size: '15 × 13 ft · 195 sq.ft.', facing: 'East Morning', x: 266, y: 134, w: 170, h: 102 },
  { id: 'study', code: 'R5', name: 'Bedroom 2 / Study', size: '12 × 11 ft · 132 sq.ft.', facing: 'East Quiet', x: 406, y: 24, w: 110, h: 100 },
  { id: 'bed3', code: 'R6', name: 'Bedroom 3', size: '13 × 11 ft · 143 sq.ft.', facing: 'South Corner', x: 446, y: 134, w: 70, h: 102 },
] as const;

const LISTINGS = [
  { name: 'Banyan Court 4BHK Villa', area: 'Ambli-Bopal Rd · 4,400 sq.ft.', price: '₹5.8 Cr', img: '/assets/real-estate/villa-exterior.jpg' },
  { name: 'Glass Horizon Penthouse', area: 'Sindhu Bhavan · 3,650 sq.ft.', price: '₹4.2 Cr', img: '/assets/real-estate/interior-living.jpg' },
  { name: 'Verandah Garden Bungalow', area: 'Thaltej · 5,100 sq.ft.', price: '₹6.9 Cr', img: '/assets/real-estate/jabalpur-bungalow.jpg' },
];

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function SkylineAtelierHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const zoomPinRef = useRef<HTMLElement>(null);
  const zoomMediaRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [roomId, setRoomId] = useState<(typeof ROOMS)[number]['id']>('living');
  const [priceCr, setPriceCr] = useState(4.2);
  const [years, setYears] = useState(20);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (zoomPinRef.current && zoomMediaRef.current) {
        ScrollTrigger.create({
          trigger: zoomPinRef.current, start: 'top top', end: '+=180%', pin: true, scrub: 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(zoomMediaRef.current, { scale: 1 + p * 0.24 });
            setZoomIdx(Math.min(ZOOM_STAGES.length - 1, Math.floor(p * ZOOM_STAGES.length)));
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const stage = ZOOM_STAGES[zoomIdx];
  const activeRoom = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];

  const emi = useMemo(() => {
    const principal = priceCr * 1e7 * 0.8;
    const r = 0.086 / 12;
    const n = years * 12;
    return Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)).toLocaleString('en-IN');
  }, [priceCr, years]);

  const waUrl = buildWhatsAppLink('919800000105', `Hi Skyline Atelier, private viewing enquiry. Budget ~₹${priceCr} Cr (${years} yr loan).`);

  return (
    <div ref={rootRef} className={styles.reRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/real-estate" className={styles.brand}>Skyline Atelier</Link>
        <nav className={styles.navLinks} aria-label="Real estate navigation">
          <a href="#plan">Floor Plan</a>
          <a href="#emi">EMI Tool</a>
          <Link href="/real-estate/properties">Portfolio</Link>
        </nav>
        <a href="#emi" className={styles.amberBtn}>Private Visit</a>
      </header>

      <main>
        <section ref={zoomPinRef} className={styles.zoomPin}>
          <div ref={zoomMediaRef} className={styles.zoomMedia}>
            <Image key={stage.img} src={stage.img} alt={stage.title} fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.zoomScrim} aria-hidden="true" />
          <div className={styles.zoomInner}>
            <p className={styles.kicker}>{stage.code}</p>
            <h1 className={styles.heroTitle}>{stage.title}</h1>
            <p style={{ margin: '1rem 0 1.6rem', maxWidth: '46ch', color: 'rgba(244,246,249,0.88)', lineHeight: 1.6 }}>{stage.copy}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a href="#plan" className={styles.amberBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>Inspect Floor Plan ↓</a>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.4rem', border: '1px solid rgba(244,246,249,0.45)', color: '#F4F6F9', textDecoration: 'none', fontFamily: 'var(--re-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Book Viewing</a>
            </div>
            <div className={styles.specRail}>
              <span>3 / 4 / 5 BHK Mandates</span>
              <span>West Ahmedabad Belt</span>
              <span>RERA: SAMPLE-DEMO-ONLY</span>
            </div>
          </div>
        </section>

        <section id="plan" className={styles.lightBand}>
          <div className={styles.section}>
            <p className={styles.kicker} style={{ color: 'var(--re-cobalt)' }}>01 · Interactive Blueprint</p>
            <h2 className={styles.h2}>Tap any room to inspect dimensions.</h2>
            <div className={styles.planGrid}>
              <div className={styles.blueprintCard}>
                <svg viewBox="0 0 540 260" role="img" aria-label="Interactive apartment blueprint" style={{ width: '100%', height: 'auto', display: 'block' }}>
                  {ROOMS.map((r) => {
                    const active = r.id === roomId;
                    return (
                      <g key={r.id} onClick={() => setRoomId(r.id)} style={{ cursor: 'pointer' }}>
                        <rect
                          x={r.x} y={r.y} width={r.w} height={r.h}
                          fill={active ? '#2563EB' : '#F4F6F9'}
                          stroke="#091326" strokeWidth={active ? 3 : 1.5}
                          style={{ transition: 'fill 220ms ease' }}
                        />
                        <text x={r.x + r.w / 2} y={r.y + r.h / 2} textAnchor="middle" fill={active ? '#FFFFFF' : '#091326'} fontSize="11" fontWeight="700" fontFamily="monospace">
                          {r.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className={styles.roomInfoBox}>
                <p className={styles.kicker}>{activeRoom.code} · {activeRoom.facing}</p>
                <h3 style={{ fontFamily: 'var(--re-display)', fontSize: '1.65rem', margin: '0.4rem 0' }}>{activeRoom.name}</h3>
                <p style={{ fontFamily: 'var(--re-mono)', fontSize: '0.9rem', color: '#9DB0CE', margin: '0 0 1.4rem' }}>{activeRoom.size}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {ROOMS.map((r) => (
                    <button key={r.id} type="button" onClick={() => setRoomId(r.id)} style={{ minHeight: 36, paddingInline: '0.75rem', border: '1px solid rgba(255,255,255,0.25)', background: r.id === roomId ? 'var(--re-amber)' : 'transparent', color: r.id === roomId ? '#091326' : '#F4F6F9', fontFamily: 'var(--re-mono)', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer' }}>
                      {r.code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="emi" className={styles.emiBand}>
          <div className={styles.section}>
            <div style={{ display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}>
              <div>
                <p className={styles.kicker}>02 · Live Planner</p>
                <h2 className={styles.h2}>Monthly EMI Estimate.</h2>
                <label style={{ display: 'block', marginTop: '1.4rem', fontFamily: 'var(--re-mono)', fontSize: '0.78rem' }}>
                  Property Value: ₹{priceCr.toFixed(1)} Cr
                  <input type="range" min={1.5} max={10} step={0.1} value={priceCr} onChange={(e) => setPriceCr(Number(e.target.value))} style={{ width: '100%', accentColor: '#FF8A00', marginTop: '0.4rem' }} />
                </label>
                <label style={{ display: 'block', marginTop: '1.1rem', fontFamily: 'var(--re-mono)', fontSize: '0.78rem' }}>
                  Tenure: {years} Years
                  <input type="range" min={5} max={30} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ width: '100%', accentColor: '#2563EB', marginTop: '0.4rem' }} />
                </label>
              </div>
              <div style={{ background: '#0F1C36', border: '2px solid var(--re-amber)', padding: 'clamp(1.6rem, 3vw, 2.6rem)' }}>
                <p className={styles.kicker} style={{ color: '#60A5FA' }}>Indicative Monthly Payment (80% Loan @ 8.6%)</p>
                <div style={{ fontFamily: 'var(--re-display)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', color: 'var(--re-amber)', fontVariantNumeric: 'tabular-nums', margin: '0.4rem 0 1.2rem' }}>₹{emi}</div>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.amberBtn} style={{ width: '100%', minHeight: 50 }}>Schedule Site Visit →</a>
              </div>
            </div>

            <div className={styles.propGrid}>
              {LISTINGS.map((p) => (
                <TiltPlate key={p.name} maxTilt={5}>
                  <article className={styles.propCard}>
                    <div className={styles.propImg}><Image src={p.img} alt={p.name} fill sizes="(max-width: 860px) 94vw, 31vw" style={{ objectFit: 'cover' }} /></div>
                    <div style={{ padding: '1.25rem' }}>
                      <p className={styles.kicker}>{p.area}</p>
                      <h3 style={{ fontFamily: 'var(--re-display)', fontSize: '1.15rem', margin: '0.35rem 0 0.5rem' }}>{p.name}</h3>
                      <strong style={{ color: '#60A5FA', fontFamily: 'var(--re-mono)' }}>{p.price}</strong>
                    </div>
                  </article>
                </TiltPlate>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>SKYLINE ATELIER · Ambli-Bopal, Ahmedabad · +91 98000 00105</span>
          <span>Sample demonstration site · RERA: SAMPLE-DEMO-ONLY · <Link href="/legal" style={{ color: 'var(--re-amber)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
