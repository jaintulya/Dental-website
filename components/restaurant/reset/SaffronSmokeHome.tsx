'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { gsap, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/restaurant/reset/saffron-smoke.module.css';

const CHAPTERS = [
  { num: '01', title: 'Live Babul Coal', note: '410°C clean ember beds lit every afternoon before dusk.', img: '/assets/restaurant/brass-hearth.jpg' },
  { num: '02', title: 'Slow Brass Handis', note: '14-hour black lentils and saffron reductions rested on cooling coal.', img: '/assets/restaurant/dish-thali.jpg' },
  { num: '03', title: 'Chef at the Pass', note: 'Plated straight off open flame with smoked ghee and lime oil.', img: '/assets/restaurant/chef.jpg' },
  { num: '04', title: 'Lantern Courtyard', note: 'Open evening dining beneath sandstone walls and desert air.', img: '/assets/restaurant/courtyard.jpg' },
];

const MENU = {
  'Live Coal': [
    { id: 'prawns', name: 'Hearth-Seared Prawns & Scallops', note: 'Saffron emulsion, crisp curry leaf & lime oil', price: 890, veg: false },
    { id: 'paneer', name: 'Smoked Paneer Tikka', note: 'Hung saffron curd, charred peppers & ajwain', price: 480, veg: true },
    { id: 'seekh', name: 'Babul Lamb Seekh', note: 'Hand-minced shoulder, green chilli & mint chutney', price: 680, veg: false },
    { id: 'galouti', name: 'Charred Corn Galouti', note: 'Ghee-toasted miniature ulte tawe paratha', price: 420, veg: true },
  ],
  'Slow Brass': [
    { id: 'dal', name: '14-Hour Black Dal', note: 'Finished overnight on cooling hearth embers', price: 460, veg: true },
    { id: 'laalmaas', name: 'Brass Handi Laal Maas', note: 'Whole Mathania chillies & clove dhungar smoke', price: 820, veg: false },
    { id: 'bharta', name: 'Ember Aubergine Bharta', note: 'Ash-blistered brinjal & warm garlic oil', price: 420, veg: true },
    { id: 'butter', name: 'Smoked Butter Chicken', note: 'Charred thigh, tomato reduction & white butter', price: 640, veg: false },
  ],
  'Breads & Sweets': [
    { id: 'naan', name: 'Kalonji Butter Naan', note: 'Clay-wall baked with cultured bilona ghee', price: 140, veg: true },
    { id: 'khoba', name: 'Pinched Khoba Roti', note: 'Heirloom wheat with ghee-trapping pockets', price: 180, veg: true },
    { id: 'malpua', name: 'Warm Jaggery Malpua', note: 'Saffron rabri & toasted almond slivers', price: 320, veg: true },
    { id: 'phirni', name: 'Clay-Pot Rose Phirni', note: 'Slow-set rice custard & pistachio', price: 280, veg: true },
  ],
} as const;

type MenuTab = keyof typeof MENU;
const ALL_DISHES = Object.values(MENU).flat();

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function SaffronSmokeHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const emberRef = useRef<HTMLCanvasElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [tab, setTab] = useState<MenuTab>('Live Coal');
  const [billIds, setBillIds] = useState<string[]>(['prawns', 'dal', 'naan']);
  const [reelIdx, setReelIdx] = useState(1);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('4 Guests');
  const [slot, setSlot] = useState('20:00');
  const [sent, setSent] = useState(false);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  // GSAP ScrollTrigger Cinema
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, { scale: 1.12, yPercent: 14, ease: 'none', scrollTrigger: { trigger: '#ss-hero', start: 'top top', end: 'bottom top', scrub: true } });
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
            onUpdate: (self) => setReelIdx(Math.min(CHAPTERS.length, Math.max(1, Math.round(self.progress * (CHAPTERS.length - 1)) + 1))),
          },
        });
      });
      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Live Rising Charcoal Embers Canvas
  useEffect(() => {
    const canvas = emberRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => { canvas.width = canvas.clientWidth || 1280; canvas.height = canvas.clientHeight || 720; };
    resize();

    const sparks = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.4,
      vy: 0.45 + Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 0.5,
      alpha: 0.35 + Math.random() * 0.55,
    }));

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const sp of sparks) {
        sp.y -= sp.vy;
        sp.x += sp.drift + Math.sin(sp.y * 0.02) * 0.25;
        if (sp.y < -10) { sp.y = canvas.height + 10; sp.x = Math.random() * canvas.width; }
        ctx.fillStyle = sp.r > 2.2 ? `rgba(255, 158, 0, ${sp.alpha})` : `rgba(255, 59, 31, ${sp.alpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    tick();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', resize); };
  }, [reducedMotion]);

  const billItems = useMemo(() => billIds.map((id) => ALL_DISHES.find((d) => d.id === id)).filter(Boolean) as (typeof ALL_DISHES)[number][], [billIds]);
  const subtotal = useMemo(() => billItems.reduce((s, d) => s + d.price, 0), [billItems]);

  const toggleDish = (id: string) => setBillIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000104',
    `Hi Saffron Smoke, table request for ${guests} at ${slot}.\nName: ${name.trim() || 'Guest'}\nShortlisted dishes: ${billItems.map((b) => b.name).join(', ') || 'Decide at table'}`,
  );

  return (
    <div ref={rootRef} className={styles.restRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/restaurant" className={styles.brand}>Saffron Smoke</Link>
        <nav className={styles.navLinks} aria-label="Restaurant navigation">
          <a href="#journey">The Fire</a>
          <a href="#menu">Receipt Menu</a>
          <Link href="/restaurant/menu">Archive</Link>
        </nav>
        <a href="#reserve" className={styles.saffronBtn}>Reserve</a>
      </header>

      <main>
        <section id="ss-hero" className={styles.hero}>
          <div ref={heroMediaRef} className={styles.heroMedia}>
            <Image src="/assets/restaurant/hero.jpg" alt="Candlelit table with seared prawns and scallops in saffron sauce and blistered naan" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '58% 55%' }} />
          </div>
          <div className={styles.heroScrim} aria-hidden="true" />
          <canvas ref={emberRef} className={styles.emberCanvas} aria-hidden="true" />
          <div className={styles.heroFrame} aria-hidden="true" />

          <div className={styles.heroInner}>
            <p className={styles.kicker}>Bodakdev, Ahmedabad · Live Wood-Fire Dining · Tue–Sun</p>
            <h1 className={styles.heroTitle}>Wood fire, <em>saffron</em> &amp; late nights.</h1>
            <p style={{ margin: '1.1rem 0 1.8rem', maxWidth: '44ch', color: 'rgba(250,249,245,0.88)', lineHeight: 1.62 }}>
              Coastal &amp; regional small plates seared over live babul embers, simmered brass
              handis, and an interactive table receipt menu.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a href="#menu" className={styles.saffronBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>Build Tasting Bill ↓</a>
              <a href="#reserve" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.5rem', border: '1px solid rgba(250,249,245,0.42)', color: '#FAF9F5', textDecoration: 'none', fontFamily: 'var(--r-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Reserve Table</a>
            </div>
          </div>
        </section>

        <section id="journey" ref={reelPinRef} className={styles.reelSection}>
          <div className={styles.reelHeader}>
            <div>
              <p className={styles.kicker}>01 · From Coal to Courtyard</p>
              <h2 className={styles.h2}>Four chapters of <em>fire.</em></h2>
            </div>
            <span style={{ fontFamily: 'var(--r-mono)', fontSize: '0.85rem', color: 'var(--r-saffron)', letterSpacing: '0.18em' }}>0{reelIdx} / 0{CHAPTERS.length}</span>
          </div>
          <div className={styles.reelViewport}>
            <div ref={reelTrackRef} className={styles.reelTrack}>
              {CHAPTERS.map((c) => (
                <article key={c.num} className={styles.courseSlide}>
                  <Image src={c.img} alt={c.title} fill sizes="(max-width: 960px) 84vw, 50vw" style={{ objectFit: 'cover' }} />
                  <div className={styles.courseScrim} aria-hidden="true" />
                  <div className={styles.courseCap}>
                    <span style={{ fontFamily: 'var(--r-mono)', fontSize: '0.7rem', color: 'var(--r-saffron)', letterSpacing: '0.16em' }}>CHAPTER {c.num}</span>
                    <h3 style={{ fontFamily: 'var(--r-display)', fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)', margin: '0.2rem 0 0.4rem', fontWeight: 400 }}>{c.title}</h3>
                    <p style={{ margin: 0, color: 'rgba(250,249,245,0.86)', maxWidth: '40ch', lineHeight: 1.55 }}>{c.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="menu" className={styles.menuBand}>
          <div className={styles.section}>
            <p className={styles.kicker}>02 · Interactive Order Ledger</p>
            <h2 className={styles.h2}>Build your <em>evening bill.</em></h2>
            <div className={styles.tabs} role="tablist">
              {(Object.keys(MENU) as MenuTab[]).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`${styles.tabBtn} ${tab === t ? styles.tabActive : ''}`}>{t}</button>
              ))}
            </div>

            <div className={styles.menuGrid}>
              <div>
                {MENU[tab].map((d) => {
                  const picked = billIds.includes(d.id);
                  return (
                    <div key={d.id} className={styles.dishRow}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                          <span aria-label={d.veg ? 'Vegetarian' : 'Non-vegetarian'} style={{ width: 9, height: 9, background: d.veg ? '#22c55e' : '#ef4444', display: 'inline-block' }} />
                          <strong style={{ fontFamily: 'var(--r-display)', fontSize: '1.5rem', fontWeight: 400 }}>{d.name}</strong>
                        </div>
                        <p style={{ margin: '0.2rem 0 0 1.05rem', color: 'var(--r-mute)', fontSize: '0.88rem' }}>{d.note}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <span style={{ fontFamily: 'var(--r-mono)', color: 'var(--r-saffron)' }}>₹{d.price}</span>
                        <button type="button" onClick={() => toggleDish(d.id)} className={styles.addBtn} style={picked ? { background: 'var(--r-saffron)', color: '#0e0e10' } : undefined}>
                          {picked ? 'ADDED ✓' : '+ ADD'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <aside className={styles.receiptPaper} aria-label="Your tasting bill">
                <div style={{ textAlign: 'center', borderBottom: '1px dashed #0e0e10', paddingBottom: '0.85rem' }}>
                  <strong style={{ fontSize: '1.05rem', letterSpacing: '0.14em' }}>SAFFRON SMOKE</strong>
                  <div style={{ fontSize: '0.68rem', marginTop: '0.2rem' }}>TABLE DRAFT · BODAKDEV</div>
                </div>
                <div style={{ margin: '1rem 0', minHeight: 80, display: 'grid', gap: '0.55rem', fontSize: '0.78rem' }}>
                  {billItems.length === 0 ? (
                    <span style={{ opacity: 0.6 }}>Tap + ADD on dishes to estimate your table bill.</span>
                  ) : (
                    billItems.map((b) => (
                      <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <span>{b.name}</span>
                        <strong>₹{b.price}</strong>
                      </div>
                    ))
                  )}
                </div>
                <div style={{ borderTop: '1.5px solid #0e0e10', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                  <strong>EST. SUBTOTAL</strong>
                  <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                </div>
                <p style={{ fontSize: '0.65rem', opacity: 0.65, margin: '0.45rem 0 1rem' }}>Sample prices · Excl. applicable taxes</p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.saffronBtn} style={{ width: '100%', background: '#0e0e10', color: '#ff9e00' }}>
                  Pre-Share With Table →
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section id="reserve" className={styles.section}>
          <div style={{ display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', alignItems: 'start' }}>
            <div>
              <p className={styles.kicker}>03 · Reservations</p>
              <h2 className={styles.h2}>Hold a <em>hearth</em> table.</h2>
              <p style={{ color: 'var(--r-mute)', marginTop: '0.9rem', maxWidth: '40ch', lineHeight: 1.6 }}>Evening seatings at 19:00 and 21:30. Sat–Sun lunch served from 12:30.</p>
            </div>
            <div style={{ background: 'var(--r-surface)', border: '1px solid rgba(255,158,0,0.4)', padding: 'clamp(1.5rem, 3vw, 2.4rem)' }}>
              {sent ? (
                <div>
                  <h3 style={{ fontFamily: 'var(--r-display)', fontSize: '2rem', margin: 0 }}>{guests} at {slot}.</h3>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.saffronBtn} style={{ marginTop: '1rem' }}>Confirm on WhatsApp →</a>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  <label className={styles.label}>Name<input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required /></label>
                  <label className={styles.label}>WhatsApp<input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required /></label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                    <label className={styles.label}>Guests<select className={styles.input} value={guests} onChange={(e) => setGuests(e.target.value)}><option>2 Guests</option><option>4 Guests</option><option>6 Guests</option></select></label>
                    <label className={styles.label}>Seating<select className={styles.input} value={slot} onChange={(e) => setSlot(e.target.value)}><option>19:00</option><option>20:00</option><option>21:30</option></select></label>
                  </div>
                  <button type="submit" className={styles.saffronBtn} style={{ width: '100%', minHeight: 50 }}>Request Table →</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>SAFFRON SMOKE · Bodakdev, Ahmedabad · +91 98000 00104</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--r-saffron)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
