'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { SPA_BRAND } from '@/components/spa/content';
import styles from '@/components/spa/spa.module.css';

interface SpaShellProps {
  children: ReactNode;
}

/**
 * Whisper-quiet isolated shell for Lotus Mist (/spa).
 * Minimal single hairline top bar with just wordmark + Ritual + Book.
 */
export function SpaShell({ children }: SpaShellProps) {
  return (
    <div className={styles.spaRoot}>
      <a href="#spa-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.quietNav}>
        <Link href="/spa" className={styles.navWordmark}>
          {SPA_BRAND.name}
        </Link>
        <nav className={styles.navLinks} aria-label="Lotus Mist navigation">
          <Link href="/spa#ritual" className={styles.navLink}>Ritual</Link>
          <Link href="/spa#book" className={styles.navLink}>Book</Link>
        </nav>
      </header>

      <main id="spa-main">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p className={styles.eyebrow} style={{ color: '#e4ba9b', marginBottom: '0.4rem' }}>{SPA_BRAND.name}</p>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>{SPA_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.86rem', opacity: 0.85 }}>{SPA_BRAND.hours}</p>
            </div>
            <div>
              <p className={styles.eyebrow} style={{ color: '#e4ba9b', marginBottom: '0.4rem' }}>Desk (Fictional)</p>
              <a href={SPA_BRAND.phoneHref} className={styles.footerLink}>{SPA_BRAND.phoneDisplay}</a>
              <br />
              <a href={`mailto:${SPA_BRAND.email}`} className={styles.footerLink}>{SPA_BRAND.email}</a>
            </div>
            <div>
              <p className={styles.eyebrow} style={{ color: '#e4ba9b', marginBottom: '0.4rem' }}>Archive</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem', fontSize: '0.9rem' }}>
                <Link href="/spa/treatments" className={styles.footerLink}>Treatments</Link>
                <Link href="/spa/therapists" className={styles.footerLink}>Therapists</Link>
                <Link href="/spa/packages" className={styles.footerLink}>Packages</Link>
                <Link href="/spa/booking" className={styles.footerLink}>Booking</Link>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(234,227,213,0.18)', fontSize: '0.76rem', opacity: 0.85 }}>
            {SPA_BRAND.disclaimer} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
