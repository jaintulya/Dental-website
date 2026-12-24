'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { DOCK_LINKS, GYM_BRAND } from '@/components/gym/content';
import styles from '@/components/gym/gym.module.css';

interface GymShellProps {
  children: ReactNode;
}

/**
 * Isolated shell for Loha 14 Barbell Club (/gym).
 * Uses a minimal top corner wordmark + floating iron bottom dock (NO sticky glass top navbar).
 */
export function GymShell({ children }: GymShellProps) {
  return (
    <div className={styles.gymRoot}>
      <a href="#gym-main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.topStrip}>
        <Link href="/gym" className={styles.wordmark}>
          <span className={styles.wordmarkMark} aria-hidden="true">IV</span>
          <span>IRON VOLTAGE</span>
        </Link>
        <div className={styles.topMeta}>
          <span className={styles.topDot} aria-hidden="true" />
          <span>{GYM_BRAND.hoursShort}</span>
        </div>
      </header>

      <main id="gym-main">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p className={styles.footerBig} aria-hidden="true">IRON VOLTAGE</p>
          <div className={styles.footerMeta}>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>LOCATION (SAMPLE)</p>
              <p style={{ margin: 0 }}>{GYM_BRAND.address}</p>
              <p style={{ margin: '0.25rem 0 0', color: '#92969e' }}>{GYM_BRAND.hoursShort}</p>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>DESK (FICTIONAL)</p>
              <a href={GYM_BRAND.phoneHref} className={styles.footerLink}>
                {GYM_BRAND.phoneDisplay}
              </a>
              <br />
              <a href={`mailto:${GYM_BRAND.email}`} className={styles.footerLink}>
                {GYM_BRAND.email}
              </a>
            </div>
            <div>
              <p className={styles.kicker} style={{ marginBottom: '0.4rem' }}>PAGES</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.1rem' }}>
                <Link href="/gym/programs" className={styles.footerLink}>Programs</Link>
                <Link href="/gym/schedule" className={styles.footerLink}>Schedule</Link>
                <Link href="/gym/memberships" className={styles.footerLink}>Rates</Link>
                <Link href="/gym/trainers" className={styles.footerLink}>Coaches</Link>
                <Link href="/gym/contact" className={styles.footerLink}>Walk-in</Link>
              </div>
            </div>
          </div>
          <p className={styles.footerNote}>
            {GYM_BRAND.platformNote} · <Link href="/legal" className={styles.footerLink}>Privacy &amp; sample notice</Link>
          </p>
        </div>
      </footer>

      <nav className={styles.dock} aria-label="Iron Voltage navigation">
        {DOCK_LINKS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`${styles.dockLink} ${item.id === 'try' ? styles.dockLinkCta : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
