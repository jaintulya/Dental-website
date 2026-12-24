'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/car-detailing/reset/apex-gloss.module.css';

const PACKAGES = [
  { name: '2-Stage Swirl Correction', price: '₹18,500', note: 'Machine polish, gloss restoration & sealant.' },
  { name: '9H Ceramic Shield', price: '₹32,000', note: 'Multi-layer hydrophobic coating + wheel faces.' },
  { name: 'Full Body 190-Micron TPU PPF', price: '₹1,15,000', note: 'Self-healing film in dust-free IR bay.' },
];

export function ApexGlossHome() {
  const [lamp, setLamp] = useState({ x: 65, y: 45 });
  const [split, setSplit] = useState(50);

  return (
    <div className={styles.carRoot}>
      <header className={styles.header}>
        <Link href="/car-detailing" className={styles.brand}>
          <span style={{ width: 10, height: 10, background: 'var(--a-cyan)', display: 'inline-block' }} aria-hidden="true" />
          Apex Gloss Lab
        </Link>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <Link href="/car-detailing/packages" className={styles.headerNavLink}>Packages</Link>
          <a href="#packages" className={styles.cyanBtn}>Book Bay</a>
        </div>
      </header>

      <main>

      <section
        className={styles.hero}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setLamp({ x: Math.round(((e.clientX - r.left) / r.width) * 100), y: Math.round(((e.clientY - r.top) / r.height) * 100) });
        }}
        style={{ '--lx': `${lamp.x}%`, '--ly': `${lamp.y}%` } as CSSProperties}
      >
        <Image
          src="/assets/car-detailing/led-tunnel-hero.jpg"
          alt="Glossy black coupe parked inside dark hex-LED inspection tunnel"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p className={styles.kicker}>Thaltej Cross Rd, Ahmedabad · One Car Per Bay</p>
          <h1 className={styles.heroTitle}>Mirror Depth. Sealed Paint.</h1>
          <p style={{ maxWidth: '46ch', color: 'rgba(221,229,238,0.88)', lineHeight: 1.65, margin: '1.1rem 0 1.8rem' }}>
            Optical paint correction, 9H ceramic coatings, and plotter-cut self-healing TPU PPF
            installed inside climate-controlled IR curing bays.
          </p>
          <a href="#packages" className={styles.cyanBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
            View Protection Packages →
          </a>
          <div className={styles.hudRail}>
            <span>9H Ceramic Shield</span>
            <span>190-Micron Self-Healing TPU PPF</span>
            <span>Climate-Controlled IR Bay</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.kicker}>01 · Real Optical Comparison</p>
        <h2 style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(2.2rem, 4.8vw, 4rem)', textTransform: 'uppercase', margin: '0.4rem 0 1.8rem' }}>
          Before &amp; After Paint Correction.
        </h2>
        <div className={styles.compareBox}>
          <Image src="/assets/car-detailing/paint-after.jpg" alt="Corrected mirror paint finish" fill sizes="(max-width: 1360px) 94vw, 1300px" style={{ objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <Image src="/assets/car-detailing/paint-before.jpg" alt="Uncorrected paint surface before polish" fill sizes="(max-width: 1360px) 94vw, 1300px" style={{ objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${split}%`, width: 3, background: 'var(--a-amber)', zIndex: 4 }} aria-hidden="true" />
        </div>
        <input type="range" min={5} max={95} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare paint before and after" style={{ width: '100%', accentColor: '#FF9500', marginTop: '1rem', cursor: 'pointer' }} />
      </section>

      <section id="packages" className={styles.section} style={{ paddingTop: 0 }}>
        <p className={styles.kicker}>02 · Bay Menu (Hatch / Sedan Base)</p>
        <h2 style={{ fontFamily: 'var(--a-display)', fontSize: 'clamp(2.2rem, 4.8vw, 4rem)', textTransform: 'uppercase', margin: '0.4rem 0 0' }}>
          Protection Tiers.
        </h2>
        <div className={styles.pkgGrid}>
          {PACKAGES.map((pkg) => (
            <TiltPlate key={pkg.name} maxTilt={6}>
              <div className={styles.pkgCard}>
                <h3 style={{ fontFamily: 'var(--a-display)', fontSize: '1.35rem', textTransform: 'uppercase', margin: 0 }}>{pkg.name}</h3>
                <div className={styles.pkgPrice}>{pkg.price}</div>
                <p style={{ color: 'var(--a-mute)', margin: '0 0 1.2rem', lineHeight: 1.55 }}>{pkg.note}</p>
                <a
                  href={buildWhatsAppLink('919800000109', `Hi Apex Gloss Lab, quote enquiry for ${pkg.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cyanBtn}
                >
                  Book Quote →
                </a>
              </div>
            </TiltPlate>
          ))}
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>APEX GLOSS LAB · Thaltej Cross Rd, Ahmedabad · +91 98000 00109</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--a-cyan)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
