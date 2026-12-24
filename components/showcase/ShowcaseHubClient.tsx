'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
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

export function ShowcaseHubClient() {
  const [sector, setSector] = useState<Sector>('All');
  const [discussOpen, setDiscussOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items =
    sector === 'All'
      ? SHOWCASE_BUSINESSES
      : SHOWCASE_BUSINESSES.filter((b) => b.sectorGroup === sector);

  const tickerItems = SHOWCASE_BUSINESSES.map((b) => `${b.number} · ${b.simpleTitle.toUpperCase()}`);

  const getSpanClass = (idx: number, total: number) => {
    if (total !== 12) return styles.spanHalf;
    // Asymmetric editorial poster rhythm: full, 7/5, 5/7, 6/6, 7/5, 5/7, full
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
    <div className={styles.hubRoot}>
      <a href="#exhibition" className={styles.skipLink}>
        Skip to 12 live websites
      </a>

      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <Link href="/" className={styles.brandWrap}>
          <span className={styles.brandDot} aria-hidden="true" />
          <span className={styles.brandName}>Showcase Studio</span>
        </Link>

        <div className={styles.headerActions}>
          <a href="#exhibition" className={styles.headerLink}>
            12 Live Worlds
          </a>
          <button type="button" onClick={() => setDiscussOpen(true)} className={styles.limeBtn}>
            Enquire
          </button>
        </div>
      </header>

      <section className={styles.hero} aria-label="12 Live Business Websites Exhibition">
        <div className={styles.stageCanvas}>
          <HubStage3D />
        </div>
        <div className={styles.heroVignette} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div>
            <p className={styles.heroKicker}>
              <span>Interactive Design Collection</span>
              <span>·</span>
              <span>12 Independent Brands</span>
            </p>
            <h1 className={styles.heroTitle}>
              12 Worlds.{' '}
              <span className={styles.heroTitleOutline}>One Link.</span>
            </h1>
          </div>

          <div className={styles.heroBottomRow}>
            <p className={styles.heroLead}>
              Twelve completely different business websites — built with bold color worlds,
              expressive typography, real photography, and spatial motion. Open any industry below
              to walk through the live site.
            </p>

            <div className={styles.heroCtaGroup}>
              <a href="#exhibition" className={styles.limeBtn} style={{ minHeight: 48, paddingInline: '1.5rem' }}>
                Explore Exhibition ↓
              </a>
              <button
                type="button"
                onClick={() => setDiscussOpen(true)}
                className={styles.outlineHeroBtn}
                style={{ background: 'transparent', cursor: 'pointer' }}
              >
                Book a Custom Site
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

      <main id="exhibition" className={styles.gallerySection}>
        <div className={styles.galleryTop}>
          <div>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--h-mono)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--h-cobalt)',
              }}
            >
              Showing {items.length} of 12 standalone websites
            </p>
            <h2 className={styles.galleryHeading}>Pick Your Industry.</h2>
          </div>

          <div className={styles.filterRow} role="tablist" aria-label="Filter websites by industry">
            {SECTORS.map((s) => {
              const active = sector === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSector(s)}
                  className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.grid}>
          {items.map((biz, idx) => {
            const spanClass = getSpanClass(idx, items.length);
            const isFull = spanClass === styles.spanFull;
            const isNarrow = spanClass === styles.spanNarrow;

            return (
              <article key={biz.id} className={spanClass}>
                <Link href={biz.route} className={styles.cardLink}>
                  <div className={styles.tiltOuter}>
                    <TiltPlate className={styles.tiltCard} maxTilt={6}>
                      <div
                        className={`${styles.cardMedia} ${
                          isFull
                            ? styles.cardMediaWide
                            : isNarrow
                              ? styles.cardMediaTall
                              : ''
                        }`}
                      >
                        <Image
                          src={biz.previewImage}
                          alt={biz.previewAlt}
                          fill
                          sizes={isFull ? '96vw' : '(max-width: 900px) 94vw, 52vw'}
                          priority={idx < 2}
                          style={{ objectFit: 'cover' }}
                        />
                        <div className={styles.cardSheen} aria-hidden="true" />
                        <span className={styles.cardNumberBadge}>{biz.number}</span>
                        <div className={styles.cardAccentStrip}>
                          <span className={styles.swatchPair} aria-hidden="true">
                            <span
                              className={styles.swatchDot}
                              style={{ backgroundColor: biz.palette.bg }}
                            />
                            <span
                              className={styles.swatchDot}
                              style={{ backgroundColor: biz.palette.accent }}
                            />
                            <span
                              className={styles.swatchDot}
                              style={{ backgroundColor: biz.palette.text }}
                            />
                          </span>
                          <span
                            style={{
                              fontFamily: 'var(--h-mono)',
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              letterSpacing: '0.14em',
                              textTransform: 'uppercase',
                            }}
                          >
                            Enter Live Site ↗
                          </span>
                        </div>
                      </div>
                    </TiltPlate>
                  </div>

                  <div className={styles.cardMeta}>
                    <div>
                      <p className={styles.cardCategory}>{biz.simpleTitle}</p>
                      <h3 className={styles.cardTitle}>{biz.name}</h3>
                      <p className={styles.cardDesc}>{biz.tagline}</p>
                    </div>
                    <span className={styles.cardArrow} aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </main>

      <section className={styles.commissionBand} aria-label="Commission a custom website">
        <div className={styles.commissionInner}>
          <div>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--h-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--h-lime)',
              }}
            >
              Custom Designed &amp; Developed
            </p>
            <h2 className={styles.commissionTitle}>Want one built around your brand?</h2>
          </div>

          <button
            type="button"
            onClick={() => setDiscussOpen(true)}
            className={styles.limeBtn}
            style={{ minHeight: 54, paddingInline: '2rem', fontSize: '0.78rem' }}
          >
            Discuss Your Website →
          </button>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>12 independent fictional showcase websites crafted for demonstration.</span>
          <Link href="/legal" style={{ color: 'var(--h-lime)', textDecoration: 'underline' }}>
            Sample Data &amp; Privacy
          </Link>
        </div>
      </footer>

      <DiscussWebsiteModal open={discussOpen} onClose={() => setDiscussOpen(false)} />
    </div>
  );
}
