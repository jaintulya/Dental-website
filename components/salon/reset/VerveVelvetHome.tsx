'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/salon/reset/verve-velvet.module.css';

const LOOKBOOK = [
  { num: '01', title: 'Dry-Cut Movement', tag: 'Cut & Shape', img: '/assets/salon/hair-atelier.jpg' },
  { num: '02', title: 'Arched Mirror Suite', tag: 'Daylight Colour', img: '/assets/salon/atelier-mirrors.jpg' },
  { num: '03', title: 'Bridal Evening Trial', tag: 'Bridal Folio', img: '/assets/salon/bridal.jpg' },
  { num: '04', title: 'Finishing Chair', tag: 'Scalp & Gloss', img: '/assets/salon/triptych-detail.jpg' },
  { num: '05', title: 'Creative Director', tag: 'Lead Stylist', img: '/assets/salon/stylist-lead.jpg' },
];

const SERVICES = [
  { id: 'cut', name: 'Precision Dry Cut & Blow-Dry', mins: 60, price: 1400 },
  { id: 'director', name: 'Creative Director Restyle', mins: 75, price: 2200 },
  { id: 'gloss', name: 'Ammonia-Free Colour & Gloss', mins: 120, price: 3900 },
  { id: 'balayage', name: 'Hand-Painted Balayage', mins: 210, price: 7200 },
  { id: 'spa', name: 'Botanical Oil Scalp Spa', mins: 60, price: 1600 },
  { id: 'bridal', name: 'Bridal Trial Session', mins: 90, price: 3800 },
] as const;

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function VerveVelvetHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [lens, setLens] = useState({ x: 56, y: 44 });
  const [reelIdx, setReelIdx] = useState(1);
  const [picked, setPicked] = useState<string[]>(['cut', 'gloss']);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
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
            trigger: pin, start: 'top top', end: () => `+=${Math.max(900, getDist())}`,
            pin: true, scrub: 0.5, invalidateOnRefresh: true,
            onUpdate: (self) => setReelIdx(Math.min(LOOKBOOK.length, Math.max(1, Math.round(self.progress * (LOOKBOOK.length - 1)) + 1))),
          },
        });
      });
      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const bag = useMemo(() => SERVICES.filter((s) => picked.includes(s.id)), [picked]);
  const totalPrice = useMemo(() => bag.reduce((s, x) => s + x.price, 0), [bag]);
  const totalMins = useMemo(() => bag.reduce((s, x) => s + x.mins, 0), [bag]);

  const toggle = (id: string) => setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const waUrl = buildWhatsAppLink(
    '919800000103',
    `Hi Verve & Velvet, chair booking request.\nServices: ${bag.map((b) => b.name).join(', ') || 'Consultation'}\nEst. Duration: ${totalMins} min · Total: ₹${totalPrice.toLocaleString('en-IN')}`,
  );

  return (
    <div ref={rootRef} className={styles.salonRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/salon" className={styles.brand}>Verve &amp; Velvet</Link>
        <nav className={styles.navLinks} aria-label="Salon navigation">
          <a href="#lookbook">Lookbook</a>
          <a href="#menu">Services</a>
          <Link href="/salon/stylists">Stylists</Link>
          <Link href="/salon/gallery">Gallery</Link>
        </nav>
        <a href="#menu" className={styles.inkBtn}>Book Chair</a>
      </header>

      <main>
        <section className={styles.hero}>
          <h1 className={styles.masthead}>
            <span>VERVE</span> <em>&amp; Velvet</em>
          </h1>

          <div className={styles.mirrorGrid}>
            <div
              className={styles.mirrorStage}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setLens({ x: Math.round(((e.clientX - r.left) / r.width) * 100), y: Math.round(((e.clientY - r.top) / r.height) * 100) });
              }}
            >
              <Image
                src="/assets/salon/hero.jpg"
                alt="Editorial portrait inside bright sunlit hair salon"
                fill
                priority
                sizes="(max-width: 900px) 94vw, 64vw"
                style={{ objectFit: 'cover', filter: 'grayscale(100%) contrast(1.06)' }}
              />
              <div
                className={styles.mirrorLens}
                style={{ clipPath: `circle(125px at ${lens.x}% ${lens.y}%)` }}
              >
                <Image
                  src="/assets/salon/hero.jpg"
                  alt="Full colour daylight mirror lens reveal"
                  fill
                  sizes="(max-width: 900px) 94vw, 64vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <span className={styles.mirrorHint}>Move mirror across portrait</span>
            </div>

            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--s-cerise)', margin: 0 }}>
                Sindhu Bhavan · Tue–Sun 10:00–20:30
              </p>
              <p style={{ margin: '0.85rem 0 1.4rem', color: 'var(--s-mute)', lineHeight: 1.65 }}>
                Private daylight chairs, dry precision cutting, ammonia-free colour gloss, and
                bridal styling tested under evening warmth before your wedding date.
              </p>
              <a href="#menu" className={styles.inkBtn} style={{ minHeight: 48, paddingInline: '1.6rem' }}>Build Chair Session →</a>
            </div>
          </div>
        </section>

        <div className={styles.scissorsRule} aria-hidden="true"><span>✂ Issue 04 · Visual Runway</span></div>

        <section id="lookbook" ref={reelPinRef} className={styles.reelSection} style={{ marginTop: '2.5rem' }}>
          <div className={styles.reelHeader}>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--s-cerise)', margin: 0 }}>01 · Editorial Spread</p>
              <h2 className={styles.h2} style={{ color: '#fff' }}>Cut, Colour <em>&amp; Light.</em></h2>
            </div>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--s-cerise)' }}>0{reelIdx} / 0{LOOKBOOK.length}</span>
          </div>
          <div className={styles.reelViewport}>
            <div ref={reelTrackRef} className={styles.reelTrack}>
              {LOOKBOOK.map((l) => (
                <article key={l.num} className={styles.lookCard}>
                  <div className={styles.lookImg}>
                    <Image src={l.img} alt={l.title} fill sizes="(max-width: 960px) 80vw, 32vw" style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ fontFamily: 'var(--s-display)', fontSize: '1.45rem', margin: 0 }}>{l.title}</h3>
                    <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--s-cerise)' }}>{l.num} · {l.tag}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="menu" className={styles.section}>
          <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--s-cerise)', margin: 0 }}>02 · Chair Service Menu</p>
          <h2 className={styles.h2}>Pick your <em>appointment.</em></h2>

          <div className={styles.menuGrid}>
            <div style={{ borderTop: '1px solid var(--s-rule)' }}>
              {SERVICES.map((sv) => {
                const active = picked.includes(sv.id);
                return (
                  <div key={sv.id} className={styles.svcRow}>
                    <div>
                      <strong style={{ fontFamily: 'var(--s-display)', fontSize: '1.35rem', fontWeight: 600 }}>{sv.name}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--s-mute)', marginTop: '0.15rem' }}>{sv.mins} mins</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                      <strong>₹{sv.price.toLocaleString('en-IN')}</strong>
                      <button type="button" onClick={() => toggle(sv.id)} className={`${styles.pickBtn} ${active ? styles.pickBtnActive : ''}`}>{active ? 'Added ✓' : '+ Add'}</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className={styles.bagCard} aria-label="Selected chair services">
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--s-cerise)' }}>Your Chair Ticket</div>
              <div style={{ fontFamily: 'var(--s-display)', fontSize: 'clamp(2.4rem, 4.5vw, 3.4rem)', fontWeight: 700, margin: '0.35rem 0' }}>
                ₹{totalPrice.toLocaleString('en-IN')}
              </div>
              <p style={{ margin: '0 0 1.2rem', fontSize: '0.84rem', color: 'var(--s-mute)' }}>
                Est. session time: <strong>{totalMins} mins</strong> ({bag.length} selected)
              </p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.inkBtn} style={{ width: '100%', minHeight: 48 }}>
                Reserve on WhatsApp →
              </a>
            </aside>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>VERVE &amp; VELVET · Sindhu Bhavan, Ahmedabad · +91 98000 00103</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#FF8FB1', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
