'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { gsap, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { DiscussWebsiteModal } from '@/components/showcase/DiscussWebsiteModal';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import styles from '@/components/showcase/hub.module.css';

const HubStage3D = dynamic(() => import('@/components/showcase/HubStage3D'), {
  ssr: false,
  loading: () => null,
});

const SECTORS = [
  'All',
  'Health & Beauty',
  'Food & Hospitality',
  'Real Estate & Living',
  'Fitness & Auto',
  'Education',
  'Events & Weddings',
] as const;

type Sector = (typeof SECTORS)[number];

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function ShowcaseHubClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const tunnelScrollRef = useRef(0);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [sector, setSector] = useState<Sector>('All');
  const [discussOpen, setDiscussOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeIdx, setActiveIdx] = useState(1); // Highlight Gym or Dentist live preview

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

      gsap.to({}, {
        scrollTrigger: {
          trigger: '#hub-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            tunnelScrollRef.current = self.progress;
          },
        },
      });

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
            end: () => `+=${Math.max(1000, getDist())}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const items =
    sector === 'All'
      ? SHOWCASE_BUSINESSES
      : SHOWCASE_BUSINESSES.filter((b) => b.sectorGroup === sector);

  const spotlight = SHOWCASE_BUSINESSES[activeIdx] || SHOWCASE_BUSINESSES[0];
  const tickerItems = SHOWCASE_BUSINESSES.map((b) => `${b.number} · ${b.simpleTitle.toUpperCase()}`);

  const getSpanClass = (idx: number, total: number) => {
    if (total !== 12) return styles.spanHalf;
    const pattern = [
      styles.spanFull,
      styles.spanWide,
      styles.spanNarrow,
      styles.spanNarrow,
      styles.spanWide,
      styles.spanHalf,
      styles.spanHalf,
      styles.spanWide,
      styles.spanNarrow,
      styles.spanNarrow,
      styles.spanWide,
      styles.spanFull,
    ];
    return pattern[idx] || styles.spanHalf;
  };

  return (
    <div ref={rootRef} className={styles.hubRoot}>
      <div className={styles.progressRail} aria-hidden="true">
        <div ref={progressBarRef} className={styles.progressFill} />
      </div>
      <a href="#index" className={styles.skipLink}>Skip to 12 live websites</a>

      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <Link href="/" className={styles.brandWrap}>
          <span className={styles.brandDot} aria-hidden="true" />
          <span className={styles.brandName}>Showcase Studio</span>
        </Link>
        <div className={styles.headerActions}>
          <a href="#index" className={styles.headerLink}>Index 01–12</a>
          <a href="#exhibition" className={styles.headerLink}>Gallery</a>
          <button type="button" onClick={() => setDiscussOpen(true)} className={styles.limeBtn}>Enquire</button>
        </div>
      </header>

      <section id="hub-hero" className={styles.hero} aria-label="12 Live Business Websites Exhibition">
        <div className={styles.stageCanvas}>
          <HubStage3D scrollRef={tunnelScrollRef} />
        </div>
        <div className={styles.heroVignette} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div>
            <p className={styles.heroKicker}>
              <span>Scroll-Driven 3D Exhibition</span>
              <span>·</span>
              <span>12 Independent Worlds</span>
            </p>
            <h1 className={styles.heroTitle}>
              12 Worlds.{' '}
              <span className={styles.heroTitleOutline}>One Link.</span>
            </h1>
          </div>

          <div className={styles.heroBottomRow}>
            <p className={styles.heroLead}>
              Twelve original business websites — each with its own true mood, colour system,
              interactive tools, and scroll cinema. Scroll to fly through the gallery.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a href="#index" className={styles.limeBtn} style={{ minHeight: 48, paddingInline: '1.6rem' }}>
                Explore 12 Sites ↓
              </a>
              <button type="button" onClick={() => setDiscussOpen(true)} className={styles.outlineHeroBtn}>
                Book Custom Site
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[...tickerItems, ...tickerItems].map((label, idx) => (
            <span key={idx}>{label}</span>
          ))}
        </div>
      </div>

      {/* Interactive Live-Preview Index Ledger */}
      <section id="index" className={styles.indexBand}>
        <div className={styles.indexInner}>
          <div>
            <p style={{ margin: '0 0 0.5rem', fontFamily: 'var(--h-mono)', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--h-lime)' }}>
              Hover or tap to preview · Click to launch
            </p>
            <h2 style={{ fontFamily: 'var(--h-display)', fontSize: 'clamp(2rem, 4.4vw, 3.6rem)', margin: '0 0 1.6rem', lineHeight: 0.94 }}>
              Live Exhibition Index.
            </h2>
            <div className={styles.ledgerList}>
              {SHOWCASE_BUSINESSES.map((biz, idx) => (
                <Link
                  key={biz.id}
                  href={biz.route}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`${styles.ledgerRow} ${idx === activeIdx ? styles.ledgerRowActive : ''}`}
                >
                  <span style={{ fontFamily: 'var(--h-mono)', fontSize: '0.72rem', fontWeight: 700 }}>{biz.number}</span>
                  <span>
                    <strong style={{ fontFamily: 'var(--h-display)', fontSize: 'clamp(1.1rem, 1.9vw, 1.45rem)', display: 'block', lineHeight: 1.05 }}>{biz.name}</strong>
                    <span style={{ fontSize: '0.76rem', opacity: 0.72 }}>{biz.simpleTitle}</span>
                  </span>
                  <span style={{ fontFamily: 'var(--h-mono)', fontSize: '0.75rem' }}>↗</span>
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.previewStage}>
            <TiltPlate maxTilt={6}>
              <Link href={spotlight.route} style={{ display: 'block', textDecoration: 'none', color: '#ffffff' }}>
                <div className={styles.previewFrame}>
                  <Image
                    key={spotlight.id}
                    src={spotlight.previewImage}
                    alt={spotlight.previewAlt}
                    fill
                    sizes="(max-width: 960px) 94vw, 45vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className={styles.previewCap}>
                    <div>
                      <span style={{ fontFamily: 'var(--h-mono)', fontSize: '0.66rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--h-lime)' }}>
                        {spotlight.number} · {spotlight.simpleTitle}
                      </span>
                      <div style={{ fontFamily: 'var(--h-display)', fontSize: '1.8rem', fontWeight: 800, lineHeight: 1 }}>
                        {spotlight.name}
                      </div>
                    </div>
                    <span style={{ background: spotlight.palette.accent, width: 16, height: 16, borderRadius: '50%', border: '2px solid #fff', flexShrink: 0 }} aria-hidden="true" />
                  </div>
                </div>
                <p style={{ margin: '0.9rem 0 0', fontSize: '0.9rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>
                  {spotlight.tagline}
                </p>
              </Link>
            </TiltPlate>
          </div>
        </div>
      </section>

      {/* Pinned Horizontal Spotlight Reel */}
      <section ref={reelPinRef} className={styles.reelSection}>
        <div className={styles.reelHeader}>
          <div>
            <p style={{ margin: 0, fontFamily: 'var(--h-mono)', fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--h-lime)' }}>
              Sideways Gallery Reel
            </p>
            <h2 style={{ fontFamily: 'var(--h-display)', fontSize: 'clamp(2.2rem, 4.8vw, 4rem)', margin: '0.3rem 0 0', lineHeight: 0.92 }}>
              Scroll through every world.
            </h2>
          </div>
        </div>
        <div className={styles.reelViewport}>
          <div ref={reelTrackRef} className={styles.reelTrack}>
            {SHOWCASE_BUSINESSES.map((biz) => (
              <Link key={biz.id} href={biz.route} className={styles.reelCard}>
                <div className={styles.reelImg}>
                  <Image src={biz.previewImage} alt={biz.previewAlt} fill sizes="(max-width: 960px) 82vw, 36vw" style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--h-mono)', fontSize: '0.64rem', color: 'var(--h-lime)', letterSpacing: '0.14em' }}>
                      {biz.number} · {biz.simpleTitle.toUpperCase()}
                    </div>
                    <div style={{ fontFamily: 'var(--h-display)', fontSize: '1.35rem', fontWeight: 800 }}>{biz.name}</div>
                  </div>
                  <span style={{ fontSize: '1.2rem', color: 'var(--h-lime)' }}>↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <main id="exhibition" className={styles.gallerySection}>
        <div className={styles.galleryTop}>
          <div>
            <p style={{ margin: 0, fontFamily: 'var(--h-mono)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--h-cobalt)' }}>
              Showing {items.length} of 12 standalone websites
            </p>
            <h2 className={styles.galleryHeading}>Filter By Industry.</h2>
          </div>
          <div className={styles.filterRow} role="tablist" aria-label="Filter websites by industry">
            {SECTORS.map((s) => (
              <button key={s} type="button" role="tab" aria-selected={sector === s} onClick={() => setSector(s)} className={`${styles.filterBtn} ${sector === s ? styles.filterBtnActive : ''}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {items.map((biz, idx) => {
            const spanClass = getSpanClass(idx, items.length);
            const isFull = spanClass === styles.spanFull;
            return (
              <article key={biz.id} className={spanClass}>
                <Link href={biz.route} className={styles.cardLink}>
                  <TiltPlate maxTilt={5}>
                    <div className={`${styles.cardMedia} ${isFull ? styles.cardMediaWide : ''}`}>
                      <Image src={biz.previewImage} alt={biz.previewAlt} fill sizes={isFull ? '96vw' : '(max-width: 900px) 94vw, 52vw'} style={{ objectFit: 'cover' }} />
                      <span className={styles.cardNumberBadge}>{biz.number}</span>
                    </div>
                  </TiltPlate>
                  <div className={styles.cardMeta}>
                    <div>
                      <p className={styles.cardCategory}>{biz.simpleTitle}</p>
                      <h3 className={styles.cardTitle}>{biz.name}</h3>
                    </div>
                    <span className={styles.cardArrow} aria-hidden="true">↗</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </main>

      <section className={styles.commissionBand}>
        <div className={styles.commissionInner}>
          <div>
            <p style={{ margin: 0, fontFamily: 'var(--h-mono)', fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--h-lime)' }}>
              Custom Designed &amp; Developed
            </p>
            <h2 className={styles.commissionTitle}>Want one built around your brand?</h2>
          </div>
          <button type="button" onClick={() => setDiscussOpen(true)} className={styles.limeBtn} style={{ minHeight: 54, paddingInline: '2rem', fontSize: '0.78rem' }}>
            Discuss Your Website →
          </button>
        </div>
      </section>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1420, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>12 independent fictional showcase websites crafted for demonstration.</span>
          <Link href="/legal" style={{ color: 'var(--h-lime)', textDecoration: 'underline' }}>Sample Data &amp; Privacy</Link>
        </div>
      </footer>

      <DiscussWebsiteModal open={discussOpen} onClose={() => setDiscussOpen(false)} />
    </div>
  );
}
