'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { REST_BRAND } from '@/components/restaurant/content';
import styles from '@/components/restaurant/restaurant.module.css';

interface RestaurantShellProps {
  children: ReactNode;
}

const DRAWER_LINKS = [
  { label: 'The Dining Room', meta: '01', href: '/restaurant' },
  { label: 'Fire & Craft', meta: '02', href: '/restaurant#craft' },
  { label: 'Evening Menu', meta: '03', href: '/restaurant#menu' },
  { label: 'The Courtyard', meta: '04', href: '/restaurant#spaces' },
  { label: 'Reservations', meta: '05', href: '/restaurant#reserve' },
  { label: 'Full Archive', meta: 'Pages', href: '/restaurant/menu' },
] as const;

/**
 * Isolated editorial shell for Koyla 09 (/restaurant).
 * Minimal transparent-to-frosted top bar with left full-height index drawer.
 */
export function RestaurantShell({ children }: RestaurantShellProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className={styles.restRoot}>
      <a href="#rest-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.headerLeft}>
          <button
            type="button"
            className={styles.navAction}
            aria-expanded={open}
            aria-controls="koyla-drawer"
            onClick={() => setOpen(true)}
          >
            <span aria-hidden="true">≡</span>
            <span>Menu</span>
          </button>
          <Link href="/restaurant#craft" className={`${styles.navAction} ${styles.navDesktopOnly}`}>
            The Hearth
          </Link>
          <Link href="/restaurant#menu" className={`${styles.navAction} ${styles.navDesktopOnly}`}>
            Ledger
          </Link>
        </div>

        <Link href="/restaurant" className={styles.brandMark}>
          {REST_BRAND.nameUpper}
        </Link>

        <div className={styles.headerRight}>
          <Link href="/restaurant/story" className={`${styles.navAction} ${styles.navDesktopOnly}`}>
            Story
          </Link>
          <Link href="/restaurant#reserve" className={styles.reserveNavBtn}>
            Reserve
          </Link>
        </div>
      </header>

      {open && (
        <div
          className={styles.drawerBackdrop}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="koyla-drawer"
        aria-label="Saffron Smoke index"
        aria-hidden={!open}
        className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className={styles.drawerMeta}>{REST_BRAND.subtitle}</span>
            <button
              type="button"
              className={styles.navAction}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              Close ×
            </button>
          </div>

          <ul className={styles.drawerList}>
            {DRAWER_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={styles.drawerLink}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className={styles.drawerMeta}>{item.meta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.drawerMeta} style={{ lineHeight: 1.7 }}>
          <div>{REST_BRAND.address}</div>
          <div>{REST_BRAND.hoursShort}</div>
          <div style={{ marginTop: '0.5rem', color: 'var(--r-brass)' }}>{REST_BRAND.phoneDisplay}</div>
        </div>
      </nav>

      <main id="rest-main">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p className={styles.footerWordmark} aria-hidden="true">
            {REST_BRAND.nameUpper}
          </p>

          <div className={styles.footerGrid}>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.65rem' }}>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                Location &amp; Hours
              </p>
              <p style={{ margin: 0 }}>{REST_BRAND.address}</p>
              <p style={{ margin: '0.35rem 0 0' }}>{REST_BRAND.hoursShort}</p>
              <p style={{ margin: '0.35rem 0 0', color: 'var(--r-paper)' }}>
                Evening Seatings · {REST_BRAND.seatings}
              </p>
            </div>

            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.65rem' }}>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                Reservations Desk
              </p>
              <a href={REST_BRAND.phoneHref} className={styles.footerLink}>
                {REST_BRAND.phoneDisplay}
              </a>
              <br />
              <a href={`mailto:${REST_BRAND.email}`} className={styles.footerLink}>
                {REST_BRAND.email}
              </a>
            </div>

            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.65rem' }}>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                Directory
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.4rem' }}>
                <Link href="/restaurant/menu" className={styles.footerLink}>
                  Menu
                </Link>
                <Link href="/restaurant/story" className={styles.footerLink}>
                  Story
                </Link>
                <Link href="/restaurant/gallery" className={styles.footerLink}>
                  Gallery
                </Link>
                <Link href="/restaurant/reservations" className={styles.footerLink}>
                  Reservations
                </Link>
              </div>
            </div>
          </div>

          <p className={styles.footerNote}>
            {REST_BRAND.note} · {REST_BRAND.fssaiSample} ·{' '}
            <Link
              href="/legal"
              className={styles.footerLink}
              style={{ textDecoration: 'underline' }}
            >
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
