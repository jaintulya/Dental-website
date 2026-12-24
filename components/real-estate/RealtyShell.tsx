'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { RE_BRAND } from '@/components/real-estate/content';
import styles from '@/components/real-estate/real-estate.module.css';

interface RealtyShellProps {
  children: ReactNode;
}

const RAIL = [
  { label: 'Sky', href: '/real-estate#skyline' },
  { label: 'Plan', href: '/real-estate#plan' },
  { label: 'EMI', href: '/real-estate#emi' },
  { label: 'Visit', href: '/real-estate#visit' },
  { label: 'All', href: '/real-estate/properties' },
] as const;

/**
 * Isolated shell for Plinth 08 (/real-estate).
 * Uses a minimal top-left corner mark + right-edge vertical Elevation Rail (distinct nav!).
 */
export function RealtyShell({ children }: RealtyShellProps) {
  return (
    <div className={styles.reRoot}>
      <a href="#re-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header>
        <Link href="/real-estate" className={styles.topWordmark}>
          <i aria-hidden="true" />
          <span>{RE_BRAND.name}</span>
        </Link>

        <div className={styles.mobileBar}>
          <Link href="/real-estate#visit" className={styles.mobileVisitBtn}>
            Visit
          </Link>
        </div>

        <nav className={styles.elevationRail} aria-label="Skyline Atelier elevation navigation">
          {RAIL.map((item) => (
            <Link key={item.label} href={item.href} className={styles.railLink}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main id="re-main">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>{RE_BRAND.name}</p>
              <p style={{ margin: 0 }}>{RE_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0' }}>{RE_BRAND.hours}</p>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>SALES LOUNGE (FICTIONAL)</p>
              <a href={RE_BRAND.phoneHref} className={styles.footerLink}>{RE_BRAND.phoneDisplay}</a>
              <br />
              <a href={`mailto:${RE_BRAND.email}`} className={styles.footerLink}>{RE_BRAND.email}</a>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>ARCHIVE</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem' }}>
                <Link href="/real-estate/properties" className={styles.footerLink}>Properties</Link>
                <Link href="/real-estate/neighborhoods" className={styles.footerLink}>Localities</Link>
                <Link href="/real-estate/about" className={styles.footerLink}>Advisory</Link>
                <Link href="/real-estate/contact" className={styles.footerLink}>Contact</Link>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(236,234,228,0.14)', fontFamily: 'var(--re-mono)', fontSize: '0.7rem' }}>
            {RE_BRAND.note} · {RE_BRAND.reraNotice} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
