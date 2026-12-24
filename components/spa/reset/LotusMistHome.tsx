'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, ScrollTrigger, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/spa/reset/lotus-mist.module.css';

const POUR_STAGES = [
  { time: '00 MIN', title: 'Morning dew arrival', copy: 'Warm cotton towel, quiet shoes off, and lukewarm tulsi infusion.', bg: '#F7FAF8', ink: '#12241D', fill: 18 },
  { time: '15 MIN', title: 'Lotus petal foot soak', copy: 'Carved stone basin slows pulse before stepping into the chamber.', bg: '#E1EFE8', ink: '#12241D', fill: 46 },
  { time: '35 MIN', title: 'Warm botanical pour', copy: 'Small-batch sesame & vetiver oil warmed in copper, poured slowly.', bg: '#CBE1D8', ink: '#0E3326', fill: 74 },
  { time: '75 MIN', title: 'Stillness & rest', copy: 'Dimmed garden light, breathable linen, unhurried silence.', bg: '#0E5A42', ink: '#F7FAF8', fill: 96 },
];

const RITUALS = [
  { id: 'abhyanga', name: 'Warm Sesame Abhyanga', time: '90 mins', price: '₹4,200', goal: 'Rest', img: '/assets/spa/abhyanga-suite.jpg' },
  { id: 'shirodhara', name: 'Botanical Oil Shirodhara', time: '75 mins', price: '₹4,800', goal: 'Calm', img: '/assets/spa/botanical-oils.jpg' },
  { id: 'couples', name: 'Couples Lotus Sanctuary', time: '120 mins', price: '₹9,500', goal: 'Together', img: '/assets/spa/couples-sanctuary.jpg' },
] as const;

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function LotusMistHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLCanvasElement>(null);
  const pourPinRef = useRef<HTMLElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [pourIdx, setPourIdx] = useState(0);
  const [goal, setGoal] = useState<'Rest' | 'Calm' | 'Together'>('Calm');

  useSmoothScroll({ lerp: 0.08 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (pourPinRef.current) {
        ScrollTrigger.create({
          trigger: pourPinRef.current, start: 'top top', end: '+=180%', pin: true, scrub: 0.45,
          onUpdate: (self) => setPourIdx(Math.min(POUR_STAGES.length - 1, Math.floor(self.progress * POUR_STAGES.length))),
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Interactive Concentric Water Ripples Canvas
  useEffect(() => {
    const canvas = rippleRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const ripples: { x: number; y: number; r: number; a: number }[] = [];
    const resize = () => { canvas.width = canvas.clientWidth || 1280; canvas.height = canvas.clientHeight || 720; };
    resize();

    const spawn = (x: number, y: number) => {
      if (ripples.length > 26) ripples.shift();
      ripples.push({ x, y, r: 8, a: 0.65 });
    };
    const onMove = (e: PointerEvent) => {
      if (Math.random() > 0.35) return;
      const rect = canvas.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top);
    };
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top);
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', resize);

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.2;
        rp.a -= 0.008;
        if (rp.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(255, 255, 255, ${rp.a})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };
    draw();

    return () => { cancelAnimationFrame(rafId); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); window.removeEventListener('resize', resize); };
  }, [reducedMotion]);

  const stage = POUR_STAGES[pourIdx];
  const recommended = RITUALS.find((r) => r.goal === goal) ?? RITUALS[0];

  return (
    <div ref={rootRef} className={styles.spaRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/spa" className={styles.brand}>LOTUS MIST</Link>
        <nav className={styles.navLinks} aria-label="Spa navigation">
          <a href="#pour">Pour Cycle</a>
          <a href="#finder">Ritual Finder</a>
          <Link href="/spa/treatments">Menu</Link>
        </nav>
        <a href="#finder" className={styles.emeraldBtn}>Book Session</a>
      </header>

      <main>
        <section className={styles.hero}>
          <Image src="/assets/spa/hero-reset.jpg" alt="Sunlit stone courtyard lotus basin surrounded by sage arches" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          <div className={styles.heroScrim} aria-hidden="true" />
          <canvas ref={rippleRef} className={styles.rippleCanvas} aria-label="Touch or move cursor to ripple the water surface" />
          <div className={styles.heroInner}>
            <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0 }}>Tap or glide to ripple the basin · Ambli Garden Lane</p>
            <h1 className={styles.heroTitle}>Quiet Water.<br />Warm Oil.</h1>
            <a href="#pour" className={styles.emeraldBtn} style={{ minHeight: 50, paddingInline: '1.9rem', marginTop: '1.8rem' }}>Begin Pour Cycle ↓</a>
          </div>
        </section>

        <section id="pour" ref={pourPinRef} className={styles.pourPin} style={{ background: stage.bg, color: stage.ink }}>
          <div className={styles.pourGrid}>
            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0, opacity: 0.78 }}>01 · {stage.time}</p>
              <h2 className={styles.h2}>{stage.title}</h2>
              <p style={{ marginTop: '1rem', fontSize: '1.08rem', lineHeight: 1.65, maxWidth: '42ch', opacity: 0.88 }}>{stage.copy}</p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.6rem' }}>
                {POUR_STAGES.map((st, idx) => (
                  <button key={st.time} type="button" onClick={() => setPourIdx(idx)} style={{ minHeight: 36, paddingInline: '0.85rem', borderRadius: 999, border: '1px solid currentColor', background: idx === pourIdx ? stage.ink : 'transparent', color: idx === pourIdx ? stage.bg : stage.ink, fontSize: '0.68rem', cursor: 'pointer' }}>
                    {st.time}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <svg viewBox="0 0 280 280" role="img" aria-label={`Brass bowl filled ${stage.fill} percent with warm oil`} style={{ width: 'min(80vw, 320px)', height: 'auto' }}>
                <defs>
                  <clipPath id="bowlClip">
                    <path d="M40 120 Q40 240 140 240 Q240 240 240 120 Z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#bowlClip)">
                  <rect x="40" y={240 - (stage.fill / 100) * 120} width="200" height="140" fill="#1F8A7E" style={{ transition: 'y 420ms cubic-bezier(0.22, 1, 0.36, 1)' }} />
                </g>
                <path d="M40 120 Q40 240 140 240 Q240 240 240 120 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                <line x1="30" y1="120" x2="250" y2="120" stroke="currentColor" strokeWidth="4" />
                <text x="140" y="96" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="700" letterSpacing="3">{stage.fill}% POURED</text>
              </svg>
            </div>
          </div>
        </section>

        <section id="finder" className={styles.dewBand}>
          <div className={styles.section}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--sp-emerald)', margin: 0 }}>02 · Interactive Ritual Finder</p>
            <h2 className={styles.h2}>How do you want to feel after?</h2>
            <div className={styles.quizRow}>
              {(['Rest', 'Calm', 'Together'] as const).map((g) => (
                <button key={g} type="button" onClick={() => setGoal(g)} className={`${styles.quizBtn} ${goal === g ? styles.quizActive : ''}`}>{g}</button>
              ))}
            </div>

            <div style={{ marginTop: '1.8rem', padding: '1.4rem 1.8rem', background: '#FFFFFF', borderRadius: 18, border: '1.5px solid var(--sp-emerald)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sp-teal)', fontWeight: 700 }}>Suggested Ritual</span>
                <div style={{ fontFamily: 'var(--sp-display)', fontSize: '1.9rem' }}>{recommended.name} · {recommended.time}</div>
              </div>
              <a href={buildWhatsAppLink('919800000110', `Hi Lotus Mist, session request for ${recommended.name} (${recommended.time}).`)} target="_blank" rel="noopener noreferrer" className={styles.emeraldBtn}>
                Book {recommended.price} →
              </a>
            </div>

            <div className={styles.ritualGrid}>
              {RITUALS.map((r) => (
                <TiltPlate key={r.id} maxTilt={5}>
                  <article>
                    <div className={styles.archImg}><Image src={r.img} alt={r.name} fill sizes="(max-width: 820px) 94vw, 31vw" style={{ objectFit: 'cover' }} /></div>
                    <h3 style={{ fontFamily: 'var(--sp-display)', fontSize: '1.75rem', margin: '0.9rem 0 0.25rem' }}>{r.name}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--sp-mute)', fontSize: '0.88rem' }}>{r.time}</span>
                      <strong style={{ color: 'var(--sp-emerald)' }}>{r.price}</strong>
                    </div>
                  </article>
                </TiltPlate>
              ))}
            </div>
            <p style={{ marginTop: '2.2rem', fontSize: '0.78rem', color: 'var(--sp-mute)', maxWidth: '58ch' }}>
              Non-medical wellness note: All therapies are relaxation and bodywork rituals, not medical diagnosis or clinical treatments.
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>LOTUS MIST · Ambli Garden Lane, Ahmedabad · +91 98000 00110</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#A7F3D0', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
