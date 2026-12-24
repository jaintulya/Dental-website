'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { gsap, ScrollTrigger, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/car-detailing/reset/apex-gloss.module.css';

const COAT_LAYERS = [
  { id: 'ceramic', label: '9H Ceramic Shield', unit: '+2.5 µm', depth: 121, color: '#00E5FF', note: 'Cross-linked hydrophobic barrier cured under IR lamps.' },
  { id: 'clear', label: 'Factory Clear Coat', unit: '44 µm', depth: 118, color: '#CBD5E1', note: 'Swirls live strictly inside this lacquer layer.' },
  { id: 'base', label: 'Base Pigment Coat', unit: '22 µm', depth: 74, color: '#E11D48', note: 'Never touched — logged via ultrasonic gauge first.' },
  { id: 'primer', label: 'Primer Surfacer', unit: '32 µm', depth: 52, color: '#64748B', note: 'Measured baseline bonding pigment to body panel.' },
  { id: 'metal', label: 'Aluminium / Steel', unit: 'Core', depth: 0, color: '#94A3B8', note: 'Structural substrate preserved across every edge.' },
] as const;

const SIZES = [
  { id: 'hatch', label: 'Hatchback', mult: 1 },
  { id: 'sedan', label: 'Sedan', mult: 1.15 },
  { id: 'suv', label: 'SUV / MUV', mult: 1.35 },
] as const;

const PACKAGES = [
  { id: 'polish', name: '2-Stage Swirl Correction', base: 16500, days: '2 Days' },
  { id: 'ceramic', name: '9H Ceramic Shield (3-Yr)', base: 29500, days: '3 Days' },
  { id: 'ppf', name: 'Full 190-Micron TPU PPF', base: 98000, days: '5 Days' },
] as const;

const EXTRAS = [
  { id: 'wheels', label: 'Alloy & Caliper Coat', price: 5500 },
  { id: 'glass', label: 'Hydrophobic Glass', price: 2400 },
  { id: 'cabin', label: 'Leather & Cabin Reset', price: 4200 },
] as const;

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function ApexGlossHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const layerPinRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [lamp, setLamp] = useState({ x: 64, y: 48 });
  const [activeLayer, setActiveLayer] = useState(0);
  const [split, setSplit] = useState(48);
  const [sizeId, setSizeId] = useState<(typeof SIZES)[number]['id']>('sedan');
  const [pkgId, setPkgId] = useState<(typeof PACKAGES)[number]['id']>('ceramic');
  const [extras, setExtras] = useState<string[]>(['glass']);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  // ScrollTrigger Pipeline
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
          scale: 1.12,
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: '#ag-hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }
      if (layerPinRef.current) {
        ScrollTrigger.create({
          trigger: layerPinRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(COAT_LAYERS.length - 1, Math.floor(self.progress * COAT_LAYERS.length));
            setActiveLayer(idx);
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Interactive Hydrophobic Water-Beading Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const drops: { x: number; y: number; r: number; vx: number; vy: number }[] = [];

    const resize = () => {
      const w = canvas.clientWidth || 800;
      const h = canvas.clientHeight || 360;
      canvas.width = w;
      canvas.height = h;
    };
    resize();

    for (let i = 0; i < 42; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 4 + Math.random() * 12,
        vx: 0,
        vy: 0.25 + Math.random() * 0.45,
      });
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (let i = 0; i < 2; i++) {
        if (drops.length > 90) drops.shift();
        drops.push({ x: px + (Math.random() - 0.5) * 32, y: py + (Math.random() - 0.5) * 20, r: 5 + Math.random() * 10, vx: (Math.random() - 0.5) * 0.6, vy: 1.1 + Math.random() * 1.4 });
      }
    };
    canvas.addEventListener('pointermove', onPointer);
    canvas.addEventListener('pointerdown', onPointer);
    window.addEventListener('resize', resize);

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle glossy panel lines
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let y = 40; y < canvas.height; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      for (const d of drops) {
        d.x += d.vx;
        d.y += d.vy;
        d.vy = Math.min(2.6, d.vy + 0.015);
        if (d.y - d.r > canvas.height) {
          d.y = -d.r;
          d.x = Math.random() * canvas.width;
          d.vy = 0.4 + Math.random() * 0.8;
        }
        const grad = ctx.createRadialGradient(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.1, d.x, d.y, d.r);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        grad.addColorStop(0.45, 'rgba(0, 229, 255, 0.38)');
        grad.addColorStop(1, 'rgba(0, 40, 60, 0.12)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  const layer = COAT_LAYERS[activeLayer];
  const size = SIZES.find((s) => s.id === sizeId) ?? SIZES[1];
  const pkg = PACKAGES.find((p) => p.id === pkgId) ?? PACKAGES[1];
  const extraSum = useMemo(() => extras.reduce((s, id) => s + (EXTRAS.find((x) => x.id === id)?.price ?? 0), 0), [extras]);
  const total = Math.round(pkg.base * size.mult) + extraSum;

  const waUrl = buildWhatsAppLink(
    '919800000109',
    `Hi Apex Gloss Lab, bay quote request.\nVehicle: ${size.label}\nPackage: ${pkg.name}\nExtras: ${extras.join(', ') || 'None'}\nEstimated: ₹${total.toLocaleString('en-IN')}`,
  );

  return (
    <div ref={rootRef} className={styles.carRoot}>
      <div className={styles.progressRail} aria-hidden="true">
        <div ref={progressBarRef} className={styles.progressFill} />
      </div>

      <header className={styles.header}>
        <Link href="/car-detailing" className={styles.brand}>
          <span style={{ width: 10, height: 10, background: 'var(--a-cyan)', display: 'inline-block' }} aria-hidden="true" />
          Apex Gloss Lab
        </Link>
        <nav className={styles.navLinks} aria-label="Car detailing navigation">
          <a href="#layers">Depth Gauge</a>
          <a href="#hydro">Hydro Lab</a>
          <a href="#compare">Compare</a>
          <Link href="/car-detailing/packages">Packages</Link>
        </nav>
        <a href="#quote" className={styles.cyanBtn}>Book Bay</a>
      </header>

      <main>
        {/* CHAPTER 0: Inspection Lamp Hero */}
        <section
          id="ag-hero"
          className={styles.hero}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setLamp({ x: Math.round(((e.clientX - r.left) / r.width) * 100), y: Math.round(((e.clientY - r.top) / r.height) * 100) });
          }}
          style={{ '--lx': `${lamp.x}%`, '--ly': `${lamp.y}%` } as CSSProperties}
        >
          <div ref={heroMediaRef} className={styles.heroMedia}>
            <Image src="/assets/car-detailing/led-tunnel-hero.jpg" alt="Glossy black coupe inside dark hex-LED detailing tunnel" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.heroScrim} aria-hidden="true" />
          <div className={styles.heroInner}>
            <p className={styles.kicker}>Thaltej Cross Rd, Ahmedabad · Move cursor to inspect gloss</p>
            <h1 className={styles.heroTitle}>Mirror Depth. Sealed Paint.</h1>
            <p style={{ maxWidth: '46ch', color: 'rgba(244,248,251,0.88)', lineHeight: 1.62, margin: '1.1rem 0 1.8rem' }}>
              Optical swirl correction, 9H ceramic coatings, and 190-micron self-healing TPU PPF
              installed inside climate-controlled IR curing bays.
            </p>
            <a href="#layers" className={styles.cyanBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
              Inspect Paint Layers ↓
            </a>
            <div className={styles.hudRail}>
              <span>9H Ceramic Shield</span>
              <span style={{ textTransform: 'none' }}>190-Micron Self-Healing TPU PPF</span>
              <span>IR Curing Tunnel</span>
            </div>
          </div>
        </section>

        {/* CHAPTER 1: Pinned 5-Layer Paint Depth Gauge */}
        <section id="layers" ref={layerPinRef} className={styles.layerPin}>
          <div className={styles.layerGrid}>
            <div>
              <p className={styles.kicker}>01 · Ultrasonic Depth Reading</p>
              <div className={styles.gaugeReadout}>
                {layer.depth}<span style={{ fontSize: '0.35em', marginLeft: '0.2rem', textTransform: 'none' }}>µm</span>
              </div>
              <h2 style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', textTransform: 'uppercase', margin: '0.6rem 0 0.4rem' }}>
                {layer.label}
              </h2>
              <p style={{ color: 'var(--a-mute)', maxWidth: '44ch', lineHeight: 1.65, margin: 0 }}>{layer.note}</p>
            </div>

            <div className={styles.stackStage}>
              {COAT_LAYERS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`${styles.coatBar} ${idx === activeLayer ? styles.coatBarActive : ''}`}
                  style={{ background: idx === activeLayer ? 'rgba(0,229,255,0.1)' : 'var(--a-surface)', color: 'var(--a-ink)', cursor: 'pointer', textAlign: 'left' }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}>
                    <span style={{ width: 14, height: 14, background: c.color, display: 'inline-block' }} aria-hidden="true" />
                    <strong style={{ fontFamily: 'var(--a-display)', fontSize: '1.1rem', textTransform: 'uppercase' }}>{c.label}</strong>
                  </span>
                  <span style={{ fontFamily: 'var(--a-mono)', fontSize: '0.78rem', color: c.color, textTransform: 'none' }}>{c.unit}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 2: Live Hydrophobic Water-Beading Canvas */}
        <section id="hydro" className={styles.hydroBand}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <p className={styles.kicker}>02 · Live 9H Hydrophobic Lab</p>
            <h2 style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(2rem, 4.4vw, 3.6rem)', textTransform: 'uppercase', margin: '0.35rem 0 0' }}>
              Move across the hood to bead water.
            </h2>
          </div>
          <div className={styles.hydroBox}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} aria-label="Interactive hydrophobic water beading simulation" />
            <span style={{ position: 'absolute', bottom: '1rem', left: '1.2rem', fontFamily: 'var(--a-mono)', fontSize: '0.68rem', color: 'var(--a-cyan)', letterSpacing: '0.16em', textTransform: 'uppercase', pointerEvents: 'none' }}>
              Drag or tap surface · 110° Contact Angle Simulation
            </span>
          </div>
        </section>

        {/* CHAPTER 3: Optical Before / After Comparison */}
        <section id="compare" className={styles.section}>
          <p className={styles.kicker}>03 · Optical Paint Correction</p>
          <h2 style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(2.2rem, 4.8vw, 4rem)', textTransform: 'uppercase', margin: '0.4rem 0 0' }}>
            Drag from swirl haze to mirror gloss.
          </h2>
          <div className={styles.compareBox}>
            <Image src="/assets/car-detailing/paint-after.jpg" alt="Corrected mirror gloss finish" fill sizes="(max-width: 1400px) 94vw, 1340px" style={{ objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - split}% 0 0)` }}>
              <Image src="/assets/car-detailing/paint-before.jpg" alt="Swirl marked paint before machine polish" fill sizes="(max-width: 1400px) 94vw, 1340px" style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${split}%`, width: 3, background: 'var(--a-amber)', zIndex: 4 }} aria-hidden="true" />
          </div>
          <input type="range" min={6} max={94} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare paint before and after correction" style={{ width: '100%', accentColor: '#FF9500', marginTop: '1rem', cursor: 'pointer' }} />
        </section>

        {/* CHAPTER 4: Live Vehicle Quote Builder */}
        <section id="quote" className={styles.section} style={{ paddingTop: 0 }}>
          <p className={styles.kicker}>04 · Bay Quote Builder</p>
          <h2 style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)', textTransform: 'uppercase', margin: '0.35rem 0 0' }}>
            Build your protection ticket.
          </h2>

          <div className={styles.quoteGrid}>
            <div style={{ display: 'grid', gap: '1.4rem' }}>
              <div>
                <p className={styles.kicker} style={{ marginBottom: '0.6rem' }}>Vehicle Size</p>
                <div className={styles.chipRow}>
                  {SIZES.map((s) => (
                    <button key={s.id} type="button" onClick={() => setSizeId(s.id)} className={`${styles.chipBtn} ${sizeId === s.id ? styles.chipActive : ''}`}>{s.label}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className={styles.kicker} style={{ marginBottom: '0.6rem' }}>Core Package</p>
                <div className={styles.chipRow}>
                  {PACKAGES.map((p) => (
                    <button key={p.id} type="button" onClick={() => setPkgId(p.id)} className={`${styles.chipBtn} ${pkgId === p.id ? styles.chipActive : ''}`}>{p.name}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className={styles.kicker} style={{ marginBottom: '0.6rem' }}>Add-Ons</p>
                <div className={styles.chipRow}>
                  {EXTRAS.map((x) => {
                    const active = extras.includes(x.id);
                    return (
                      <button
                        key={x.id}
                        type="button"
                        onClick={() => setExtras((prev) => (active ? prev.filter((k) => k !== x.id) : [...prev, x.id]))}
                        className={`${styles.chipBtn} ${active ? styles.chipActive : ''}`}
                      >
                        {active ? '✓ ' : '+ '}{x.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={styles.quoteCard}>
              <p className={styles.kicker}>{size.label} · {pkg.days} Bay Slot (Sample)</p>
              <div style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(2.8rem, 5.2vw, 4.2rem)', color: 'var(--a-cyan)', margin: '0.45rem 0', fontVariantNumeric: 'tabular-nums' }}>
                ₹{total.toLocaleString('en-IN')}
              </div>
              <p style={{ color: 'var(--a-mute)', margin: '0 0 1.4rem', fontSize: '0.88rem' }}>{pkg.name}</p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.cyanBtn} style={{ width: '100%', minHeight: 50 }}>
                Send Quote on WhatsApp →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>APEX GLOSS LAB · Thaltej Cross Rd, Ahmedabad · +91 98000 00109</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--a-cyan)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
