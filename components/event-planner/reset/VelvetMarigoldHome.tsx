'use client';

import Image from 'next/image';
import Link from 'next/link';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/event-planner/reset/velvet-marigold.module.css';

const DOSSIERS = [
  { title: 'Twilight Courtyard Pheras', meta: '3-Day Palace Buyout · 340 Guests', img: '/assets/event-planner/mandap.jpg' },
  { title: 'Mirror Runway Sangeet Gala', meta: 'Concert Stage & Sufi Night · 460 Guests', img: '/assets/event-planner/sangeet.jpg' },
  { title: 'Candlelit Reception Banquet', meta: 'Seated 5-Course Dinner · 130 Guests', img: '/assets/event-planner/table-styling.jpg' },
  { title: 'Founders Leadership Forum', meta: 'Corporate Black-Tie · 280 Guests', img: '/assets/event-planner/corporate.jpg' },
];

export function VelvetMarigoldHome() {
  return (
    <div className={styles.evRoot}>
      <header className={styles.header}>
        <Link href="/event-planner" className={styles.brand}>Velvet Marigold</Link>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <Link href="/event-planner/portfolio" className={styles.headerNavLink}>Portfolio</Link>
          <a
            href={buildWhatsAppLink('919800000112', 'Hi Velvet Marigold, private wedding/event consultation enquiry.')}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.goldBtn}
          >
            Inquire Date
          </a>
        </div>
      </header>

      <main>

      <section className={styles.hero}>
        <Image
          src="/assets/event-planner/hero.jpg"
          alt="Heritage courtyard wedding mandap illuminated by warm fairy lights and floral arches at twilight"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <span className={styles.heroGoldRule} aria-hidden="true" />
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ev-gold)', margin: 0 }}>
            CG Road Atelier · 14 Commissions Per Year
          </p>
          <h1 className={styles.heroTitle}>
            Weddings built like <em>cinema.</em>
          </h1>
          <p style={{ maxWidth: '46ch', color: 'rgba(253,246,236,0.9)', lineHeight: 1.65, margin: '1.1rem 0 1.8rem' }}>
            Architectural mandaps, theatrical sangeet staging, floral engineering, and full guest
            hospitality choreographed by one dedicated production house.
          </p>
          <a href="#portfolio" className={styles.goldBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
            Explore Dossiers ↓
          </a>
        </div>
      </section>

      <section id="portfolio" className={styles.bandMag}>
        <div className={styles.section} style={{ paddingBlock: 0 }}>
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ev-gold)', margin: 0 }}>
            Selected Celebrations
          </p>
          <h2 style={{ fontFamily: 'var(--ev-display)', fontSize: 'clamp(2.4rem, 5vw, 4.4rem)', margin: '0.4rem 0 0', fontWeight: 500 }}>
            Production <em>Monographs.</em>
          </h2>
          <div className={styles.deckGrid}>
            {DOSSIERS.map((d) => (
              <TiltPlate key={d.title} maxTilt={5}>
                <article className={styles.dossierCard}>
                  <Image src={d.img} alt={d.title} fill sizes="(max-width: 820px) 94vw, 46vw" style={{ objectFit: 'cover' }} />
                  <div className={styles.dossierCap}>
                    <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ev-gold)' }}>{d.meta}</span>
                    <h3 style={{ fontFamily: 'var(--ev-display)', fontSize: '1.75rem', margin: '0.25rem 0 0', fontWeight: 500 }}>{d.title}</h3>
                  </div>
                </article>
              </TiltPlate>
            ))}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>VELVET MARIGOLD · CG Road Heritage House, Ahmedabad · +91 98000 00112</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--ev-gold)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
