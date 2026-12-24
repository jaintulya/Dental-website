'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { CAR_BRAND } from '@/components/car-detailing/content';
import styles from '@/components/car-detailing/car.module.css';

interface TarmacShellProps {
  children: ReactNode;
}

export function TarmacShell({ children }: TarmacShellProps) {
  return (
    <div className={styles.carRoot}>
      <a href="#car-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.header}>
        <Link href="/car-detailing" className={styles.brand}>
          <i aria-hidden="true" />
          <span>{CAR_BRAND.name}</span>
        </Link>
        <span className={styles.bayStatus}>{CAR_BRAND.bayLine}</span>
        <Link href="/car-detailing#build" className={styles.headerCta}>
          Book Bay
        </Link>
      </header>

      <main id="car-main">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>{CAR_BRAND.name}</p>
              <p style={{ margin: 0 }}>{CAR_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0' }}>{CAR_BRAND.hours}</p>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>Bay Desk (Fictional)</p>
              <a href={CAR_BRAND.phoneHref} className={styles.footerLink}>{CAR_BRAND.phoneDisplay}</a>
              <br />
              <a href={`mailto:${CAR_BRAND.email}`} className={styles.footerLink}>{CAR_BRAND.email}</a>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>Pages</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem' }}>
                <Link href="/car-detailing/services" className={styles.footerLink}>Services</Link>
                <Link href="/car-detailing/packages" className={styles.footerLink}>Packages</Link>
                <Link href="/car-detailing/gallery" className={styles.footerLink}>Gallery</Link>
                <Link href="/car-detailing/booking" className={styles.footerLink}>Book Bay</Link>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(238,242,246,0.14)', fontFamily: 'var(--c-mono)', fontSize: '0.7rem' }}>
            {CAR_BRAND.note} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
