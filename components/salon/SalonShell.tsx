'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { SALON_BRAND } from '@/components/salon/content';
import styles from '@/components/salon/salon.module.css';

interface SalonShellProps {
  children: ReactNode;
}

const DRAWER_LINKS = [
  { num: '01', label: 'The Index', href: '/salon#index' },
  { num: '02', label: 'Lookbook', href: '/salon#lookbook' },
  { num: '03', label: 'Bridal Folio', href: '/salon#bridal' },
  { num: '04', label: 'Stylists', href: '/salon#stylists' },
  { num: '05', label: 'Reserve Chair', href: '/salon#reserve' },
] as const;

/**
 * Isolated magazine-folio shell for Kajri Hair House (/salon).
 * Uses a minimal top folio bar + full-height blush index drawer (distinct from Gym dock).
 */
export function SalonShell({ children }: SalonShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div className={styles.salonRoot}>
      <a href="#salon-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.folioHeader}>
        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={menuOpen}
          aria-controls="salon-index-drawer"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span>{menuOpen ? 'Close' : 'Index'}</span>
        </button>

        <Link href="/salon" className={styles.folioLogo} onClick={() => setMenuOpen(false)}>
          {SALON_BRAND.mastheadTop} <i>{SALON_BRAND.mastheadSub}</i>
        </Link>

        <Link href="/salon#reserve" className={styles.reserveLink} onClick={() => setMenuOpen(false)}>
          Reserve
        </Link>
      </header>

      <div
        id="salon-index-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Verve & Velvet menu"
        aria-hidden={!menuOpen}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}
      >
        <div className={styles.drawerTop}>
          <span className={styles.eyebrow}>{SALON_BRAND.issue}</span>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
        </div>

        <ul className={styles.drawerList}>
          {DRAWER_LINKS.map((item) => (
            <li key={item.num} className={styles.drawerItem}>
              <Link
                href={item.href}
                className={styles.drawerLink}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <span className={styles.drawerNum}>{item.num}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.drawerFoot}>
          <span>{SALON_BRAND.hours}</span>
          <a href={SALON_BRAND.phoneHref} className={styles.footerLink}>
            {SALON_BRAND.phoneDisplay}
          </a>
          <span>{SALON_BRAND.address}</span>
        </div>
      </div>

      <main id="salon-main">{children}</main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <p className={styles.footerMast}>
            {SALON_BRAND.mastheadTop} <i>{SALON_BRAND.mastheadSub}</i>
          </p>
          <div className={styles.footerGrid}>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.45rem' }}>
                Colophon (Sample)
              </p>
              <p style={{ margin: 0 }}>{SALON_BRAND.address}</p>
              <p style={{ margin: '0.3rem 0 0' }}>{SALON_BRAND.hours}</p>
            </div>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.45rem' }}>
                Desk (Fictional)
              </p>
              <a href={SALON_BRAND.phoneHref} className={styles.footerLink}>
                {SALON_BRAND.phoneDisplay}
              </a>
              <br />
              <a href={`mailto:${SALON_BRAND.email}`} className={styles.footerLink}>
                {SALON_BRAND.email}
              </a>
            </div>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.45rem' }}>
                Archive
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem 1.2rem' }}>
                <Link href="/salon/services" className={styles.footerLink}>Services</Link>
                <Link href="/salon/stylists" className={styles.footerLink}>Stylists</Link>
                <Link href="/salon/gallery" className={styles.footerLink}>Lookbook</Link>
                <Link href="/salon/booking" className={styles.footerLink}>Booking</Link>
              </div>
            </div>
          </div>
          <p className={styles.footerNote}>
            {SALON_BRAND.note} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
