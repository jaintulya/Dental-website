'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { gsap, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/interior-design/reset/terra-form.module.css';

const PIGMENTS = [
  { id: 'cobalt', label: 'Ultramarine', color: '#1A45E8', paper: '#F8F7F3', tint: '#D8E0FA' },
  { id: 'clay', label: 'Terracotta', color: '#C85631', paper: '#FAF7F3', tint: '#F2DDD3' },
  { id: 'forest', label: 'Forest Jade', color: '#144535', paper: '#F4F7F5', tint: '#D2E2DA' },
] as const;

const MONOGRAPHS = [
  { num: '01', title: 'Limewash Courtyard Home', area: '3,400 sq.ft. · Turnkey', img: '/assets/interior-design/nagpur-lime-living.jpg' },
  { num: '02', title: 'Warm Teak & Stone Kitchen', area: 'Custom Joinery · 2026', img: '/assets/interior-design/kitchen-timber.jpg' },
  { num: '03', title: 'Minimal Travertine Suite', area: 'Primary Suite & Bath', img: '/assets/interior-design/suite-minimal.jpg' },
  { num: '04', title: 'Hearth Lounge Pavilion', area: 'Residential Living', img: '/assets/interior-design/living-stone.jpg' },
];

const FURNITURE_PIECES = [
  { id: 'rug', label: 'Handwoven Wool Rug', price: 68000 },
  { id: 'sofa', label: 'Low Linen Lounge Sofa', price: 145000 },
  { id: 'table', label: 'Solid Teak Coffee Table', price: 54000 },
  { id: 'lamp', label: 'Sculptural Brass Floor Lamp', price: 32000 },
  { id: 'tree', label: 'Indoor Olive Planter', price: 18500 },
] as const;

const FINISH_TIERS = [
  { id: 'essential', label: 'Essential', min: 1900, max: 2500 },
  { id: 'arch', label: 'Architectural', min: 2600, max: 3500 },
  { id: 'bespoke', label: 'Bespoke', min: 3800, max: 5200 },
] as const;

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedSnapshot = () => prefersReducedMotion();

export function TerraFormHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, getReducedSnapshot, () => false);
  const [pigmentIdx, setPigmentIdx] = useState(0);
  const [split, setSplit] = useState(46);
  const [reelActiveIdx, setReelActiveIdx] = useState(1);
  const [selectedPieces, setSelectedPieces] = useState<string[]>(['rug', 'sofa', 'table', 'tree']);
  const [sqft, setSqft] = useState(2100);
  const [tierId, setTierId] = useState<(typeof FINISH_TIERS)[number]['id']>('arch');

  useSmoothScroll({ lerp: 0.08 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
        });
      }

      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, {
          scale: 1.1,
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: '#tf-hero', start: 'top top', end: 'bottom top', scrub: true },
        });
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
            trigger: pin,
            start: 'top top',
            end: () => `+=${Math.max(850, getDist())}`,
            pin: true,
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(MONOGRAPHS.length, Math.max(1, Math.round(self.progress * (MONOGRAPHS.length - 1)) + 1));
              setReelActiveIdx(i);
            },
          },
        });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const p = PIGMENTS[pigmentIdx];
  const tier = FINISH_TIERS.find((t) => t.id === tierId) ?? FINISH_TIERS[1];
  const lowLakhs = Math.round((sqft * tier.min) / 100000);
  const highLakhs = Math.round((sqft * tier.max) / 100000);

  const pieceTotal = useMemo(
    () =>
      selectedPieces.reduce((sum, id) => {
        const item = FURNITURE_PIECES.find((x) => x.id === id);
        return sum + (item ? item.price : 0);
      }, 0),
    [selectedPieces],
  );

  const togglePiece = (id: string) => {
    setSelectedPieces((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const waUrl = buildWhatsAppLink(
    '919800000106',
    `Hi Terra Form Studio, turnkey consultation.\nArea: ${sqft} sq.ft. (${tier.label})\nPalette: ${p.label}\nIndicative range: ₹${lowLakhs}L–₹${highLakhs}L\nPieces: ${selectedPieces.join(', ') || 'none'}`,
  );

  return (
    <div
      ref={rootRef}
      className={styles.idRoot}
      style={{ '--id-accent': p.color, '--id-paper': p.paper } as CSSProperties}
    >
      <div className={styles.progressRail} aria-hidden="true">
        <div ref={progressBarRef} className={styles.progressFill} />
      </div>

      <header className={styles.header}>
        <Link href="/interior-design" className={styles.brand}>Terra Form Studio</Link>
        <nav className={styles.navLinks} aria-label="Interior design navigation">
          <a href="#atelier">Transform</a>
          <a href="#monographs">Work</a>
          <a href="#arrange">Floor Plan</a>
          <Link href="/interior-design/projects">Archive</Link>
        </nav>
        <a href="#estimate" className={styles.accentBtn}>Consult</a>
      </header>

      <main>
        {/* CHAPTER 0: Bright Architectural Daylight Hero */}
        <section id="tf-hero" className={styles.hero}>
          <div ref={heroMediaRef} className={styles.heroMedia}>
            <Image
              src="/assets/interior-design/hero-reset.jpg"
              alt="Curved sunlit limewash living room with bold ultramarine artwork and sculptural terracotta chair"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.heroScrim} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div>
              <p className={styles.heroKicker}>Thaltej, Ahmedabad · Bright Turnkey Architecture</p>
              <h1 className={styles.heroTitle}>
                Light, pigment <em>&amp; proportion.</em>
              </h1>
            </div>

            <div className={styles.swatchBar}>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Palette: {p.label}
              </span>
              {PIGMENTS.map((sw, i) => (
                <button
                  key={sw.id}
                  type="button"
                  aria-label={`Shift studio palette to ${sw.label}`}
                  aria-pressed={i === pigmentIdx}
                  onClick={() => setPigmentIdx(i)}
                  className={`${styles.swatchBtn} ${i === pigmentIdx ? styles.swatchActive : ''}`}
                  style={{ background: sw.color }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 1: Interactive Empty Blueprint -> Styled Room Reveal */}
        <section id="atelier" className={styles.compareBand}>
          <div className={styles.section}>
            <p className={styles.eyebrow}>01 · Spatial Transformation</p>
            <h2 className={styles.h2}>Drag from <em>blueprint</em> to living room.</h2>

            <div className={styles.compareFrame}>
              <Image
                src="/assets/interior-design/nagpur-lime-living.jpg"
                alt="Completed limewash living room filled with natural sunlight and warm teak furniture"
                fill
                sizes="(max-width: 1400px) 94vw, 1340px"
                style={{ objectFit: 'cover' }}
              />

              <div className={styles.blueprintLayer} style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
                <Image
                  src="/assets/interior-design/nagpur-lime-living.jpg"
                  alt="Architectural shell drafting overlay"
                  fill
                  sizes="(max-width: 1400px) 94vw, 1340px"
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.blueprintGrid} aria-hidden="true" />
              </div>

              <span className={styles.compareLabel} style={{ left: '1rem' }}>Shell &amp; Grid</span>
              <span className={styles.compareLabel} style={{ right: '1rem', color: p.color }}>Styled Turnkey</span>

              <div className={styles.dividerLine} style={{ left: `${split}%` }} aria-hidden="true">
                <span className={styles.dividerKnob}>⇆</span>
              </div>
            </div>

            <input
              type="range"
              min={8}
              max={92}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Slide between architectural shell and styled room"
              style={{ width: '100%', accentColor: p.color, marginTop: '1.1rem', cursor: 'pointer' }}
            />
          </div>
        </section>

        {/* CHAPTER 2: Pinned Horizontal Monograph Gallery */}
        <section id="monographs" ref={reelPinRef} className={styles.reelSection}>
          <div className={styles.reelHeader}>
            <div>
              <p className={styles.eyebrow}>02 · Selected Monographs</p>
              <h2 className={styles.h2}>Rooms built for <em>daylight.</em></h2>
            </div>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--id-accent)' }}>
              0{reelActiveIdx} / 0{MONOGRAPHS.length}
            </span>
          </div>

          <div className={styles.reelViewport}>
            <div ref={reelTrackRef} className={styles.reelTrack}>
              {MONOGRAPHS.map((m) => (
                <article key={m.num} className={styles.monoSlide}>
                  <div className={styles.monoImg}>
                    <Image
                      src={m.img}
                      alt={m.title}
                      fill
                      sizes="(max-width: 960px) 84vw, 52vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className={styles.monoMeta}>
                    <div>
                      <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--id-accent)' }}>
                        PROJECT {m.num}
                      </span>
                      <h3 style={{ fontFamily: 'var(--id-display)', fontSize: 'clamp(1.55rem, 2.5vw, 2.2rem)', margin: '0.15rem 0 0', fontWeight: 500 }}>
                        {m.title}
                      </h3>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--id-mute)', whiteSpace: 'nowrap' }}>{m.area}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 3: Interactive Top-Down Floor-Plan Arranger */}
        <section id="arrange" className={styles.planBand}>
          <div className={styles.section}>
            <p className={styles.eyebrow}>03 · Interactive Drafting Board</p>
            <h2 className={styles.h2}>Arrange the <em>living bay.</em></h2>

            <div className={styles.planGrid}>
              <div className={styles.planCanvas}>
                <svg viewBox="0 0 560 360" role="img" aria-label="Interactive top-down living room furniture layout" style={{ width: '100%', height: 'auto', display: 'block' }}>
                  {/* Outer Architectural Walls */}
                  <rect x="24" y="24" width="512" height="312" fill="#FFFFFF" stroke="#121210" strokeWidth="4" />
                  <line x1="180" y1="24" x2="380" y2="24" stroke="#1A45E8" strokeWidth="5" opacity="0.6" />
                  <text x="280" y="16" textAnchor="middle" fill="#575852" fontSize="10" letterSpacing="2">NORTH DAYLIGHT WINDOW</text>

                  {/* Woven Rug */}
                  <rect
                    x="130"
                    y="108"
                    width="300"
                    height="170"
                    rx="4"
                    fill={p.tint}
                    stroke={p.color}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    style={{ opacity: selectedPieces.includes('rug') ? 1 : 0, transition: 'opacity 320ms ease' }}
                  />

                  {/* Low Linen Sofa */}
                  <g style={{ opacity: selectedPieces.includes('sofa') ? 1 : 0, transform: selectedPieces.includes('sofa') ? 'translateY(0)' : 'translateY(14px)', transition: 'all 340ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                    <rect x="165" y="218" width="230" height="58" rx="8" fill="#121210" />
                    <rect x="172" y="226" width="104" height="36" rx="4" fill="#F8F7F3" />
                    <rect x="284" y="226" width="104" height="36" rx="4" fill="#F8F7F3" />
                    <text x="280" y="250" textAnchor="middle" fill="#121210" fontSize="9" fontWeight="700" letterSpacing="1.5">SOFA</text>
                  </g>

                  {/* Teak Coffee Table */}
                  <g style={{ opacity: selectedPieces.includes('table') ? 1 : 0, transform: selectedPieces.includes('table') ? 'scale(1)' : 'scale(0.88)', transformOrigin: '280px 168px', transition: 'all 320ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                    <rect x="224" y="142" width="112" height="50" rx="4" fill="#C48F65" stroke="#121210" strokeWidth="1.5" />
                    <text x="280" y="171" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" letterSpacing="1.5">TEAK</text>
                  </g>

                  {/* Brass Floor Lamp */}
                  <g style={{ opacity: selectedPieces.includes('lamp') ? 1 : 0, transition: 'opacity 320ms ease' }}>
                    <circle cx="136" cy="246" r="18" fill={p.color} opacity="0.22" />
                    <circle cx="136" cy="246" r="9" fill={p.color} stroke="#121210" strokeWidth="1.5" />
                  </g>

                  {/* Olive Planter */}
                  <g style={{ opacity: selectedPieces.includes('tree') ? 1 : 0, transition: 'opacity 320ms ease' }}>
                    <circle cx="468" cy="86" r="24" fill="#3B6B4F" opacity="0.25" />
                    <circle cx="468" cy="86" r="15" fill="#1D4A35" stroke="#121210" strokeWidth="1.5" />
                    <text x="468" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700">OLIVE</text>
                  </g>
                </svg>
              </div>

              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {FURNITURE_PIECES.map((item) => {
                  const active = selectedPieces.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => togglePiece(item.id)}
                      className={`${styles.pieceBtn} ${active ? styles.pieceBtnActive : ''}`}
                    >
                      <span style={{ fontWeight: 600 }}>{active ? '✓ ' : '+ '}{item.label}</span>
                      <span style={{ fontSize: '0.8rem', color: active ? 'var(--id-accent)' : 'var(--id-mute)', fontWeight: 700 }}>
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </button>
                  );
                })}
                <div style={{ marginTop: '0.6rem', padding: '1rem 1.1rem', background: 'var(--id-paper)', borderLeft: `4px solid ${p.color}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Selected Furniture</span>
                  <strong style={{ fontFamily: 'var(--id-display)', fontSize: '1.65rem', color: 'var(--id-accent)' }}>
                    ₹{pieceTotal.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 4: Turnkey Estimator */}
        <section id="estimate" className={styles.estBand}>
          <div className={styles.section} style={{ paddingBlock: 0, display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', margin: 0, opacity: 0.85 }}>
                04 · Turnkey Budget Guide
              </p>
              <h2 className={styles.h2} style={{ color: '#FFFFFF' }}>Plan your space.</h2>
              <div className={styles.tierRow}>
                {FINISH_TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTierId(t.id)}
                    className={`${styles.tierBtn} ${tierId === t.id ? styles.tierBtnActive : ''}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <label style={{ display: 'block', marginTop: '1.4rem', fontSize: '0.92rem' }}>
                Carpet Area: <strong>{sqft.toLocaleString('en-IN')} sq.ft.</strong>
                <input
                  type="range"
                  min={800}
                  max={5500}
                  step={100}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#FFFFFF', marginTop: '0.5rem' }}
                />
              </label>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.4)', padding: 'clamp(1.6rem, 3vw, 2.5rem)' }}>
              <p style={{ margin: 0, fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                {tier.label} Turnkey Range ({p.label})
              </p>
              <div style={{ fontFamily: 'var(--id-display)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', margin: '0.4rem 0' }}>
                ₹{lowLakhs}L – ₹{highLakhs}L
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 48,
                  paddingInline: '1.6rem',
                  background: '#FFFFFF',
                  color: '#121210',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginTop: '0.8rem',
                }}
              >
                Send Project Brief →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>TERRA FORM STUDIO · Thaltej, Ahmedabad · +91 98000 00106</span>
          <span>
            Sample demonstration site ·{' '}
            <Link href="/legal" style={{ color: 'var(--id-accent)', textDecoration: 'underline' }}>Privacy Notice</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
