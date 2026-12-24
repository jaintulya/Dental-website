'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { HOTEL_BRAND } from '@/components/hotel-resort/content';
import styles from '@/components/hotel-resort/hotel.module.css';

interface RiverhouseShellProps {
  children: ReactNode;
}

export function RiverhouseShell({ children }: RiverhouseShellProps) {
  return (
    <div className={styles.hotelRoot}>
      <a href="#hotel-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.compassHeader}>
        <Link href="/hotel-resort" className={styles.brandMark}>
          {HOTEL_BRAND.name}
        </Link>
        <nav className={styles.navRow} aria-label="Kothi 11 navigation">
          <Link href="/hotel-resort#day" className={styles.navLink}>Timeline</Link>
          <Link href="/hotel-resort#suites" className={styles.navLink}>Suites</Link>
          <Link href="/hotel-resort/dining" className={styles.navLink}>Dining</Link>
          <Link href="/hotel-resort#stay" className={styles.navCta}>Check Dates</Link>
        </nav>
      </header>

      <main id="hotel-main">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>{HOTEL_BRAND.name}</p>
              <p style={{ margin: 0 }}>{HOTEL_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0' }}>{HOTEL_BRAND.checkInOut}</p>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>Reservations (Fictional)</p>
              <a href={HOTEL_BRAND.phoneHref} className={styles.footerLink}>{HOTEL_BRAND.phoneDisplay}</a>
              <br />
              <a href={`mailto:${HOTEL_BRAND.email}`} className={styles.footerLink}>{HOTEL_BRAND.email}</a>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>Explore</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem' }}>
                <Link href="/hotel-resort/rooms" className={styles.footerLink}>Suites</Link>
                <Link href="/hotel-resort/dining" className={styles.footerLink}>Dining</Link>
                <Link href="/hotel-resort/experiences" className={styles.footerLink}>Experiences</Link>
                <Link href="/hotel-resort/contact" className={styles.footerLink}>Contact</Link>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(243,231,211,0.16)', fontSize: '0.75rem' }}>
            {HOTEL_BRAND.note} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
