'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { gsap, ScrollTrigger, useSmoothScroll, useScrollRefresh, prefersReducedMotion, EASE } from '@/lib/motion';
import { LOAD_STAGES } from '@/components/gym/content';
import type { BarbellSceneState } from '@/components/gym/3d/BarbellScene';
import { BarbellFallback } from '@/components/gym/sections/BarbellFallback';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/gym/reset/iron-voltage.module.css';

const BarbellScene = dynamic(() => import('@/components/gym/3d/BarbellScene'), {
  ssr: false,
  loading: () => <BarbellFallback pairs={3} />,
});

const ZONES = [
  {
    num: '01',
    title: 'Calibrated Rack Bays',
    desc: 'Competition steel benches, oak platforms, and magnetic safeties built for quiet heavy triples.',
    metric: '10 Competition Racks',
    img: '/assets/gym/program-strength.jpg',
    alt: 'Lifters working in calibrated barbell power rack bay',
  },
  {
    num: '02',
    title: '40m Turf Sled Lane',
    desc: 'Heavy prowler drives, sandbag carries, and interval conditioning runs with zero treadmill clutter.',
    metric: '40 Meter Indoor Lane',
    img: '/assets/gym/facility.jpg',
    alt: 'Open concrete strength floor with turf sled track',
  },
  {
    num: '03',
    title: 'Coached Floor Blocks',
    desc: 'Strictly capped 8-lifter cohorts so every single rep gets real-time bar-path feedback.',
    metric: 'Max 8 Lifters / Coach',
    img: '/assets/gym/trainer-lead.jpg',
    alt: 'Strength coach guiding barbell mechanics',
  },
  {
    num: '04',
    title: 'Chalk & Night Lighting',
    desc: 'No neon disco tubes. High-contrast overhead tungsten & concrete walls designed for deep focus.',
    metric: 'Open 05:30 – 22:00',
    img: '/assets/gym/hero.jpg',
    alt: 'Athlete chalking hands next to loaded steel barbell',
  },
];

const DURATIONS = [
  { id: '1m', label: 'Monthly', months: 1, base: 3200 },
  { id: '3m', label: 'Quarterly', months: 3, base: 8400 },
  { id: '12m', label: 'Annual', months: 12, base: 28500 },
] as const;

const ADDONS = [
  { id: 'coach', label: 'Coached 8-Lifter Block', note: '5 sessions / week + load log', monthly: 3600 },
  { id: 'scan', label: 'Monthly Body & Form Audit', note: 'InBody + video bar-path check', monthly: 900 },
  { id: 'pt', label: '1-on-1 Strength Slot', note: '4 private sessions / month', monthly: 4500 },
] as const;

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedSnapshot = () => prefersReducedMotion();
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const stageProgress = (total: number, start: number, end: number) => clamp01((total - start) / (end - start));

export function IronVoltageHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroWordRef = useRef<HTMLDivElement>(null);
  const loadPinRef = useRef<HTMLElement>(null);
  const loadFlashRef = useRef<HTMLDivElement>(null);
  const loadRingRef = useRef<HTMLDivElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const sceneRef = useRef<BarbellSceneState>({
    plates: [0, 0, 0, 0, 0],
    collar: 0,
    yaw: -0.28,
    roll: 0,
    slamY: 0,
  });

  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedSnapshot, () => false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [liveKg, setLiveKg] = useState(20);
  const [reelActiveIdx, setReelActiveIdx] = useState(1);

  const [durationId, setDurationId] = useState<(typeof DURATIONS)[number]['id']>('3m');
  const [addons, setAddons] = useState<string[]>(['coach']);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Morning · 06:00–10:00');
  const [sent, setSent] = useState(false);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  // GSAP ScrollTrigger Cinema Pipeline
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    let slammed = false;
    const ctx = gsap.context(() => {
      // 1. Global Scroll Voltage Rail
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }

      // 2. Hero Parallax & Kinetic Background Word
      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, {
          yPercent: 16,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '#volt-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (heroWordRef.current) {
        gsap.to(heroWordRef.current, {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#volt-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 3. Pinned 3D Barbell Plate-Loading Stage
      if (loadPinRef.current) {
        ScrollTrigger.create({
          trigger: loadPinRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const s = sceneRef.current;
            s.plates[0] = stageProgress(p, 0.04, 0.22);
            s.plates[1] = stageProgress(p, 0.2, 0.38);
            s.plates[2] = stageProgress(p, 0.36, 0.54);
            s.plates[3] = stageProgress(p, 0.52, 0.68);
            s.plates[4] = stageProgress(p, 0.66, 0.8);
            s.collar = stageProgress(p, 0.78, 0.9);
            s.yaw = -0.34 + p * 0.62;
            s.roll = p * Math.PI * 1.4;

            // Live weight counter (20 -> 170 kg)
            const kg =
              20 +
              Math.round(s.plates[0]) * 50 +
              Math.round(s.plates[1]) * 40 +
              Math.round(s.plates[2]) * 30 +
              Math.round(s.plates[3]) * 20 +
              Math.round(s.plates[4]) * 10;
            setLiveKg(kg);

            const idx = Math.min(LOAD_STAGES.length - 1, Math.floor(p * LOAD_STAGES.length));
            setStageIdx(idx);

            // Max-load SLAM impact pulse at 90%
            if (p >= 0.89 && !slammed) {
              slammed = true;
              gsap.fromTo(
                s,
                { slamY: 0.14 },
                { slamY: -0.05, duration: 0.14, ease: EASE.snap, yoyo: true, repeat: 1, onComplete: () => { s.slamY = 0; } },
              );
              if (loadFlashRef.current) {
                gsap.fromTo(loadFlashRef.current, { opacity: 0.26 }, { opacity: 0, duration: 0.45, ease: 'power3.out' });
              }
              if (loadRingRef.current) {
                gsap.fromTo(
                  loadRingRef.current,
                  { opacity: 0.9, scale: 0.5 },
                  { opacity: 0, scale: 4.2, duration: 0.75, ease: 'power3.out' },
                );
              }
            } else if (p < 0.82 && slammed) {
              slammed = false;
            }
          },
        });
      }

      // 4. Desktop Pinned Horizontal Floor Reel
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        const track = reelTrackRef.current;
        const pin = reelPinRef.current;
        if (!track || !pin) return;
        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);

        gsap.to(track, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${Math.max(900, getDist())}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(ZONES.length, Math.max(1, Math.round(self.progress * (ZONES.length - 1)) + 1));
              setReelActiveIdx(i);
            },
          },
        });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const effectiveStageIdx = reducedMotion ? LOAD_STAGES.length - 1 : stageIdx;
  const effectiveKg = reducedMotion ? 170 : liveKg;
  const stage = LOAD_STAGES[effectiveStageIdx];
  const showWebGL = !reducedMotion && !webglFailed;
  const duration = DURATIONS.find((d) => d.id === durationId) ?? DURATIONS[1];
  const addonTotal = useMemo(
    () =>
      addons.reduce((sum, id) => {
        const a = ADDONS.find((x) => x.id === id);
        return sum + (a ? a.monthly * duration.months : 0);
      }, 0),
    [addons, duration.months],
  );
  const grandTotal = duration.base + addonTotal;
  const perDay = Math.round(grandTotal / (duration.months * 30));

  const toggleAddon = (id: string) => {
    setAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000102',
    `Hi Iron Voltage, free trial pass request.\nName: ${name.trim()}\nPhone: ${phone.trim()}\nWindow: ${slot}`,
  );

  return (
    <div ref={rootRef} className={styles.gymRoot}>
      <div className={styles.progressRail} aria-hidden="true">
        <div ref={progressBarRef} className={styles.progressFill} />
      </div>

      <header className={styles.gymHeader}>
        <Link href="/gym" className={styles.brand}>
          <span className={styles.brandBolt} aria-hidden="true" />
          <span>Iron Voltage</span>
        </Link>

        <nav className={styles.navLinks} aria-label="Iron Voltage navigation">
          <a href="#load">The Bar</a>
          <a href="#zones">Zones</a>
          <a href="#rates">Fees</a>
          <Link href="/gym/schedule">Schedule</Link>
          <Link href="/gym/trainers">Coaches</Link>
        </nav>

        <a href="#trial" className={styles.limeCta}>
          <span>Free Trial</span>
        </a>
      </header>

      <main>
        {/* CHAPTER 0: Explosive Parallax Hero */}
        <section id="volt-hero" className={styles.hero}>
          <div ref={heroMediaRef} className={styles.heroMedia}>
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
          <div className={styles.heroGridLines} aria-hidden="true" />
          <div ref={heroWordRef} className={styles.heroBgWord} aria-hidden="true">VOLT</div>

          <div className={styles.heroInner}>
            <p className={styles.kicker}>
              <span className={styles.liveDot} aria-hidden="true" />
              Prahlad Nagar, Ahmedabad · Mon–Sat 05:30–22:00
            </p>
            <h1 className={styles.heroTitle}>
              Heavy Iron.<br />
              <span className={styles.heroAccent}>Zero Fluff.</span>
            </h1>
            <div className={styles.heroBottom}>
              <p className={styles.heroLead}>
                Scroll to load 170 kg onto our calibrated 3D steel bar, glide across the concrete
                floor, and build your transparent membership live.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <a href="#load" className={styles.limeCta} style={{ minHeight: 52, paddingInline: '1.8rem' }}>
                  <span>Load The Bar ↓</span>
                </a>
                <a
                  href="#rates"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 52,
                    paddingInline: '1.5rem',
                    border: '1px solid rgba(245,246,242,0.42)',
                    color: '#F5F6F2',
                    textDecoration: 'none',
                    fontFamily: 'var(--g-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  Fee Builder
                </a>
              </div>
            </div>
            <div className={styles.scrollCue} aria-hidden="true">
              <span>↓ Scroll slowly · Interactive 3D loading bay below</span>
            </div>
          </div>
        </section>

        {/* CHAPTER 1: PINNED 3D BARBELL LOADING BAY */}
        <section id="load" ref={loadPinRef} className={styles.loadPin}>
          <div ref={loadFlashRef} className={styles.loadFlash} aria-hidden="true" />
          <div ref={loadRingRef} className={styles.loadRing} aria-hidden="true" />

          <div className={styles.loadTopBar}>
            <div>
              <p className={styles.kicker}>01 · {stage.repLabel}</p>
              <h2 className={styles.loadHeadline}>{stage.headline}</h2>
            </div>
            <div className={styles.loadCounterBox}>
              <div className={styles.loadKg}>{effectiveKg}</div>
              <div className={styles.loadUnit}>KG ON SLEEVE</div>
            </div>
          </div>

          <div className={styles.loadStageWrap}>
            {showWebGL ? (
              <BarbellScene
                sceneRef={sceneRef}
                active={true}
                onError={() => setWebglFailed(true)}
              />
            ) : (
              <BarbellFallback pairs={stage.pairs} />
            )}
          </div>

          <div className={styles.loadBottomBar}>
            <div>
              <p style={{ margin: 0, fontFamily: 'var(--g-mono)', fontSize: '0.72rem', color: 'var(--g-lime)', letterSpacing: '0.14em' }}>
                {stage.plateNote}
              </p>
              <p style={{ margin: '0.35rem 0 0', color: 'var(--g-mute)', maxWidth: '48ch', fontSize: '0.94rem' }}>
                {stage.detail}
              </p>
            </div>
            <div className={styles.stagePips} aria-hidden="true">
              {LOAD_STAGES.map((st, idx) => (
                <span key={st.id} className={`${styles.pip} ${idx <= effectiveStageIdx ? styles.pipActive : ''}`} />
              ))}
            </div>
          </div>
        </section>

        {/* Kinetic Velocity Ticker */}
        <div className={styles.ticker} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {Array.from({ length: 2 }).flatMap((_, i) => [
              <span key={`a${i}`}>CALIBRATED STEEL</span>,
              <span key={`b${i}`}>●</span>,
              <span key={`c${i}`}>170 KG MAX SLAM</span>,
              <span key={`d${i}`}>●</span>,
              <span key={`e${i}`}>40M TURF LANE</span>,
              <span key={`f${i}`}>●</span>,
              <span key={`g${i}`}>ZERO LOCK-IN</span>,
              <span key={`h${i}`}>●</span>,
            ])}
          </div>
        </div>

        {/* CHAPTER 3: PINNED HORIZONTAL FLOOR REEL */}
        <section id="zones" ref={reelPinRef} className={styles.reelSection}>
          <div className={styles.reelHeader}>
            <div>
              <p className={styles.kicker}>02 · Floor Architecture</p>
              <h2 className={styles.h2}>Four Built Zones.</h2>
            </div>
            <span style={{ fontFamily: 'var(--g-mono)', fontSize: '0.85rem', color: 'var(--g-lime)', letterSpacing: '0.18em' }}>
              0{reelActiveIdx} / 0{ZONES.length}
            </span>
          </div>

          <div className={styles.reelViewport}>
            <div ref={reelTrackRef} className={styles.reelTrack}>
              {ZONES.map((z) => (
                <article key={z.num} className={styles.zoneSlide}>
                  <Image
                    src={z.img}
                    alt={z.alt}
                    fill
                    sizes="(max-width: 960px) 84vw, 56vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className={styles.zoneOverlay} aria-hidden="true" />
                  <span className={styles.zoneBigNum} aria-hidden="true">{z.num}</span>
                  <div className={styles.zoneContent}>
                    <h3 style={{ fontFamily: 'var(--g-display)', fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', lineHeight: 0.9, textTransform: 'uppercase', margin: 0 }}>
                      {z.title}
                    </h3>
                    <p style={{ margin: '0.65rem 0 0', color: 'rgba(245,246,242,0.88)', maxWidth: '42ch', lineHeight: 1.55 }}>
                      {z.desc}
                    </p>
                    <span className={styles.zoneMetric}>{z.metric}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 4: INTERACTIVE VOLTAGE FEE CONFIGURATOR */}
        <section id="rates" className={styles.ratesBand}>
          <div className={styles.section}>
            <p className={styles.kicker}>03 · Live Fee Calculator</p>
            <h2 className={styles.h2}>Build Your Pass.</h2>

            <div className={styles.calcGrid}>
              <div>
                <div className={styles.tierRow} role="tablist" aria-label="Membership duration">
                  {DURATIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      role="tab"
                      aria-selected={durationId === d.id}
                      onClick={() => setDurationId(d.id)}
                      className={`${styles.tierBtn} ${durationId === d.id ? styles.tierBtnActive : ''}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>

                <div className={styles.addonList}>
                  {ADDONS.map((a) => {
                    const active = addons.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAddon(a.id)}
                        className={`${styles.addonBtn} ${active ? styles.addonBtnActive : ''}`}
                      >
                        <div>
                          <div style={{ fontFamily: 'var(--g-display)', fontSize: '1.35rem', textTransform: 'uppercase', fontWeight: 800 }}>
                            {a.label}
                          </div>
                          <div style={{ fontSize: '0.84rem', color: 'var(--g-mute)' }}>{a.note}</div>
                        </div>
                        <span style={{ fontFamily: 'var(--g-mono)', fontSize: '0.8rem', fontWeight: 700, color: active ? 'var(--g-lime)' : 'var(--g-mute)', whiteSpace: 'nowrap' }}>
                          {active ? '✓ ' : '+ '}₹{a.monthly.toLocaleString('en-IN')}/mo
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.readoutBox}>
                <p className={styles.kicker}>{duration.label} Total (Sample)</p>
                <div className={styles.bigPrice}>₹{grandTotal.toLocaleString('en-IN')}</div>
                <p style={{ margin: 0, fontFamily: 'var(--g-mono)', fontSize: '0.82rem', color: '#F5F6F2' }}>
                  Works out to <strong style={{ color: 'var(--g-lime)' }}>₹{perDay} / day</strong> · Zero lock-in fees
                </p>
                <p style={{ margin: '1rem 0 1.4rem', fontSize: '0.86rem', color: 'var(--g-mute)', lineHeight: 1.55 }}>
                  Includes calibrated racks, 40m turf lane, locker room, and baseline floor
                  orientation.
                </p>
                <a href="#trial" className={styles.limeCta} style={{ width: '100%', minHeight: 50 }}>
                  <span>Lock Trial Session →</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 5: LIVE-PRINTED FREE TRIAL PASS */}
        <section id="trial" className={styles.section}>
          <p className={styles.kicker}>04 · Walk In &amp; Lift</p>
          <h2 className={styles.h2}>Print Your Free Pass.</h2>

          <div className={styles.trialGrid}>
            <div className={styles.formBox}>
              {sent ? (
                <div>
                  <p className={styles.kicker}>Pass Ready To Send</p>
                  <h3 style={{ fontFamily: 'var(--g-display)', fontSize: '2.2rem', textTransform: 'uppercase', margin: '0.4rem 0' }}>
                    See you on the floor, {name}.
                  </h3>
                  <p style={{ color: 'var(--g-mute)', margin: '0 0 1.2rem' }}>Window: {slot}</p>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.limeCta} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
                    <span>Send Pass on WhatsApp →</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  <label className={styles.label}>
                    Full Name
                    <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Type to preview on pass →" required />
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
                  <button type="submit" className={styles.limeCta} style={{ width: '100%', minHeight: 52 }}>
                    <span>Generate Trial Pass →</span>
                  </button>
                </form>
              )}
            </div>

            <div className={styles.passCard} aria-live="polite">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--g-mono)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em' }}>
                <span>IRON VOLTAGE · DAY PASS</span>
                <span>#IV-2026</span>
              </div>
              <div style={{ fontFamily: 'var(--g-display)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', fontWeight: 800, lineHeight: 0.9, textTransform: 'uppercase', margin: '1rem 0 0.4rem' }}>
                {name.trim() || 'YOUR NAME HERE'}
              </div>
              <div style={{ fontFamily: 'var(--g-mono)', fontSize: '0.76rem', fontWeight: 700 }}>
                {slot.toUpperCase()}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.1rem', paddingTop: '0.8rem', borderTop: '2px solid #07080b', fontFamily: 'var(--g-mono)', fontSize: '0.68rem', fontWeight: 700 }}>
                <span>PRAHLAD NAGAR</span>
                <span>COMPLIMENTARY 1-SESSION</span>
              </div>
              <div className={styles.barcode} aria-hidden="true" />
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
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
