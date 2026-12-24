'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { PG_BRAND } from '@/components/hostel-pg/content';
import styles from '@/components/hostel-pg/hostel.module.css';

interface HostelShellProps {
  children: ReactNode;
}

export function HostelShell({ children }: HostelShellProps) {
  return (
    <div className={styles.pgRoot}>
      <a href="#pg-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.header}>
        <Link href="/hostel-pg" className={styles.brandSticker}>
          {PG_BRAND.name}
        </Link>
        <nav className={styles.navRow} aria-label="Bunk & Desk navigation">
          <Link href="/hostel-pg#deck" className={styles.navLink}>Rooms</Link>
          <Link href="/hostel-pg#rent" className={styles.navLink}>Rent</Link>
          <Link href="/hostel-pg/amenities" className={styles.navLink}>Mess</Link>
          <Link href="/hostel-pg#rent" className={styles.navStamp}>Book Bed</Link>
        </nav>
      </header>

      <main id="pg-main">{children}</main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1260, margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p style={{ fontFamily: 'var(--p-display)', fontSize: '1.4rem', fontWeight: 800, color: '#FFD43B', margin: '0 0 0.4rem' }}>
                {PG_BRAND.name}
              </p>
              <p style={{ margin: 0 }}>{PG_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0', opacity: 0.8 }}>{PG_BRAND.hours}</p>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--p-mono)', fontSize: '0.72rem', color: '#65D9A8', margin: '0 0 0.4rem' }}>WARDEN DESK (FICTIONAL)</p>
              <a href={PG_BRAND.phoneHref} className={styles.footerLink}>{PG_BRAND.phoneDisplay}</a>
              <br />
              <a href={`mailto:${PG_BRAND.email}`} className={styles.footerLink}>{PG_BRAND.email}</a>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--p-mono)', fontSize: '0.72rem', color: '#65D9A8', margin: '0 0 0.4rem' }}>PAGES</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem' }}>
                <Link href="/hostel-pg/rooms" className={styles.footerLink}>Rooms</Link>
                <Link href="/hostel-pg/amenities" className={styles.footerLink}>Food &amp; Safety</Link>
                <Link href="/hostel-pg/location" className={styles.footerLink}>Location</Link>
                <Link href="/hostel-pg/visit" className={styles.footerLink}>Book Visit</Link>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(251,246,236,0.18)', fontFamily: 'var(--p-mono)', fontSize: '0.7rem' }}>
            {PG_BRAND.note} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
