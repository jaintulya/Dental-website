'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { INT_BRAND } from '@/components/interior-design/content';
import styles from '@/components/interior-design/interior.module.css';

interface StudioShellProps {
  children: ReactNode;
}

export function StudioShell({ children }: StudioShellProps) {
  return (
    <div className={styles.intRoot}>
      <a href="#int-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.header}>
        <Link href="/interior-design" className={styles.brand}>
          {INT_BRAND.name}
        </Link>
        <nav className={styles.nav} aria-label="Terra Form Studio navigation">
          <Link href="/interior-design#plan" className={styles.navLink}>Plan</Link>
          <Link href="/interior-design#compare" className={styles.navLink}>Compare</Link>
          <Link href="/interior-design/projects" className={styles.navLink}>Work</Link>
          <Link href="/interior-design#consult" className={styles.navCta}>Consult</Link>
        </nav>
      </header>

      <main id="int-main">{children}</main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.4rem' }}>{INT_BRAND.name}</p>
              <p style={{ margin: 0 }}>{INT_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0' }}>{INT_BRAND.hours}</p>
            </div>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.4rem' }}>Studio Desk (Fictional)</p>
              <a href={INT_BRAND.phoneHref} className={styles.footerLink}>{INT_BRAND.phoneDisplay}</a>
              <br />
              <a href={`mailto:${INT_BRAND.email}`} className={styles.footerLink}>{INT_BRAND.email}</a>
            </div>
            <div>
              <p className={styles.eyebrow} style={{ marginBottom: '0.4rem' }}>Archive</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem' }}>
                <Link href="/interior-design/projects" className={styles.footerLink}>Projects</Link>
                <Link href="/interior-design/services" className={styles.footerLink}>Services</Link>
                <Link href="/interior-design/process" className={styles.footerLink}>Process</Link>
                <Link href="/interior-design/contact" className={styles.footerLink}>Consult</Link>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(43,51,39,0.16)', fontSize: '0.75rem' }}>
            {INT_BRAND.note} ·{' '}
            <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
              Privacy &amp; sample notice
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
