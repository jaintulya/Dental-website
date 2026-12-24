'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/interior-design/reset/terra-form.module.css';

const PIGMENTS = [
  { id: 'cobalt', label: 'Ultramarine', color: '#1E40AF', paper: '#F4EFE7' },
  { id: 'clay', label: 'Terracotta', color: '#C46542', paper: '#F7EFE8' },
  { id: 'forest', label: 'Forest Pine', color: '#1B3A2E', paper: '#EDF0EA' },
] as const;

const PROJECTS = [
  { title: 'Limewash Courtyard Home', area: '3,400 sq.ft. · Turnkey', img: '/assets/interior-design/nagpur-lime-living.jpg' },
  { title: 'Warm Teak & Stone Kitchen', area: 'Kitchen & Joinery', img: '/assets/interior-design/kitchen-timber.jpg' },
  { title: 'Minimal Travertine Suite', area: 'Primary Suite & Bath', img: '/assets/interior-design/suite-minimal.jpg' },
  { title: 'Hearth Lounge Study', area: 'Residential Living', img: '/assets/interior-design/living-stone.jpg' },
];

export function TerraFormHome() {
  const [pigmentIdx, setPigmentIdx] = useState(0);
  const [sqft, setSqft] = useState(1800);
  const p = PIGMENTS[pigmentIdx];
  const low = Math.round((sqft * 2200) / 100000);
  const high = Math.round((sqft * 3400) / 100000);

  const waUrl = buildWhatsAppLink(
    '919800000106',
    `Hi Terra Form Studio, consultation for ~${sqft} sq.ft. home (preferred palette: ${p.label}).`,
  );

  return (
    <div
      className={styles.idRoot}
      style={{ '--id-accent': p.color, '--id-paper': p.paper } as CSSProperties}
    >
      <header className={styles.header}>
        <Link href="/interior-design" className={styles.brand}>Terra Form Studio</Link>
        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <Link href="/interior-design/projects" style={{ color: 'var(--id-ink)', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 600 }}>Projects</Link>
          <a href="#estimate" className={styles.accentBtn}>Consult</a>
        </div>
      </header>

      <main>

      <section className={styles.hero}>
        <Image
          src="/assets/interior-design/hero-reset.jpg"
          alt="Curved limewash Indian living room with bold ultramarine abstract painting and terracotta armchair"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div>
            <p style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', margin: 0 }}>
              Thaltej, Ahmedabad · Turnkey Architecture
            </p>
            <h1 className={styles.heroTitle}>
              Stone, pigment <em>&amp; quiet light.</em>
            </h1>
          </div>

          <div className={styles.swatchBar}>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Palette: {p.label}
            </span>
            {PIGMENTS.map((sw, i) => (
              <button
                key={sw.id}
                type="button"
                aria-label={`Shift studio palette to ${sw.label}`}
                aria-pressed={i === pigmentIdx}
                onClick={() => setPigmentIdx(i)}
                className={`${styles.swatchBtn} ${i === pigmentIdx ? styles.swatchActive : ''}`}
                style={{ background: sw.color }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--id-accent)', margin: 0 }}>
          Selected Monographs
        </p>
        <h2 className={styles.h2}>Spaces built to <em>age warmly.</em></h2>
        <div className={styles.projGrid}>
          {PROJECTS.map((pr) => (
            <TiltPlate key={pr.title} maxTilt={5}>
              <article>
                <div className={styles.projImg}>
                  <Image src={pr.img} alt={pr.title} fill sizes="(max-width: 820px) 94vw, 46vw" style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '0.85rem', borderBottom: '1px solid var(--id-rule)', paddingBottom: '0.75rem' }}>
                  <h3 style={{ fontFamily: 'var(--id-display)', fontSize: '1.65rem', margin: 0 }}>{pr.title}</h3>
                  <span style={{ fontSize: '0.78rem', color: 'var(--id-mute)' }}>{pr.area}</span>
                </div>
              </article>
            </TiltPlate>
          ))}
        </div>
      </section>

      <section id="estimate" className={styles.estBand}>
        <div className={styles.section} style={{ paddingBlock: 0, display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', margin: 0, opacity: 0.85 }}>
              Turnkey Budget Guide
            </p>
            <h2 className={styles.h2} style={{ color: '#fff' }}>Estimate your space.</h2>
            <label style={{ display: 'block', marginTop: '1.4rem', fontSize: '0.9rem' }}>
              Carpet Area: <strong>{sqft.toLocaleString('en-IN')} sq.ft.</strong>
              <input type="range" min={800} max={5500} step={100} value={sqft} onChange={(e) => setSqft(Number(e.target.value))} style={{ width: '100%', accentColor: '#F4EFE7', marginTop: '0.5rem' }} />
            </label>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.35)', padding: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.74rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Indicative Turnkey Range</p>
            <div style={{ fontFamily: 'var(--id-display)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', margin: '0.4rem 0' }}>
              ₹{low}L – ₹{high}L
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', minHeight: 46, paddingInline: '1.5rem', background: '#F4EFE7', color: '#1B2A22', textDecoration: 'none', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.8rem' }}
            >
              Start Consultation →
            </a>
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>TERRA FORM STUDIO · Thaltej, Ahmedabad · +91 98000 00106</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: 'var(--id-accent)', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
