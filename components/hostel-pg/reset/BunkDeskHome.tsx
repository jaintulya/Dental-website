'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/hostel-pg/reset/bunk-desk.module.css';

const ROOMS = [
  { id: 'single', label: 'Single Study Room', rent: 14500, img: '/assets/hostel-pg/single-studio.jpg', note: 'Attached bath, 4ft desk & wardrobe' },
  { id: 'twin', label: 'Sunlit Twin Sharing', rent: 10200, img: '/assets/hostel-pg/indian-twin-room.jpg', note: 'Two independent desks & balconies' },
  { id: 'triple', label: 'Value Triple Sharing', rent: 8400, img: '/assets/hostel-pg/twin-room.jpg', note: 'Bright airy floor + meals + Wi-Fi' },
];

export function BunkDeskHome() {
  const [roomIdx, setRoomIdx] = useState(1);
  const [months, setMonths] = useState(6);
  const room = ROOMS[roomIdx];
  const monthly = months >= 12 ? room.rent - 800 : months >= 6 ? room.rent - 400 : room.rent;

  return (
    <div className={styles.pgRoot}>
      <header className={styles.header}>
        <Link href="/hostel-pg" className={styles.brand}>Bunk &amp; Desk</Link>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/hostel-pg/amenities" className={styles.headerNavLink}>Food &amp; Safety</Link>
          <a href="#rent" className={styles.cobaltBtn}>Book Tour</a>
        </div>
      </header>

      <main>

      <section className={styles.hero}>
        <div>
          <span style={{ display: 'inline-block', background: 'var(--pg-mint)', border: '2px solid var(--pg-ink)', padding: '0.3rem 0.7rem', fontFamily: 'var(--pg-mono)', fontSize: '0.7rem', fontWeight: 700 }}>
            ZERO BROKERAGE · VASTRAPUR, AHMEDABAD
          </span>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleLine}>Bright rooms.</span>
            <span className={styles.heroTitleLine}>Sorted food.</span>
            <span className={styles.heroTitleLine} style={{ color: 'var(--pg-cobalt)' }}>Zero drama.</span>
          </h1>
          <p style={{ marginTop: '1.1rem', color: 'var(--pg-mute)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Separate managed wings for students and working professionals with 4 daily meals,
            200 Mbps fiber, CCTV entries, and a transparent monthly rent card.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.6rem' }}>
            <a href="#rent" className={styles.cobaltBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>Calculate Rent →</a>
            <Link href="/hostel-pg/rooms" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.4rem', border: '2px solid var(--pg-ink)', color: 'var(--pg-ink)', textDecoration: 'none', fontWeight: 700, fontSize: '0.82rem', background: '#fff' }}>
              All Rooms
            </Link>
          </div>
        </div>

        <TiltPlate maxTilt={5}>
          <div className={styles.photoStage}>
            <span className={styles.stickerTop}>FROM ₹8,400/MO</span>
            <div className={styles.heroPhoto}>
              <Image src="/assets/hostel-pg/indian-twin-room.jpg" alt="Sunlit twin-sharing student PG room with study desks" fill priority sizes="(max-width: 960px) 94vw, 48vw" style={{ objectFit: 'cover' }} />
            </div>
            <span className={styles.stickerBottom}>4 MEALS · 200 MBPS</span>
          </div>
        </TiltPlate>
      </section>

      <section className={styles.section} style={{ paddingTop: 0 }}>
        <h2 style={{ fontFamily: 'var(--pg-display)', fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)', margin: 0 }}>Pick Your Room.</h2>
        <div className={styles.roomGrid}>
          {ROOMS.map((r, i) => (
            <TiltPlate key={r.id} maxTilt={5}>
              <article className={styles.roomCard} onClick={() => setRoomIdx(i)} style={{ cursor: 'pointer' }}>
                <div style={{ position: 'relative', aspectRatio: '4/3' }}>
                  <Image src={r.img} alt={r.label} fill sizes="(max-width: 820px) 94vw, 31vw" style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontFamily: 'var(--pg-display)', fontSize: '1.35rem', margin: 0 }}>{r.label}</h3>
                  <p style={{ color: 'var(--pg-mute)', fontSize: '0.9rem', margin: '0.35rem 0 0.7rem' }}>{r.note}</p>
                  <strong style={{ fontFamily: 'var(--pg-mono)', color: 'var(--pg-cobalt)', fontSize: '1.1rem' }}>
                    ₹{r.rent.toLocaleString('en-IN')}/mo
                  </strong>
                </div>
              </article>
            </TiltPlate>
          ))}
        </div>
      </section>

      <section id="rent" className={styles.rentBand}>
        <div className={styles.section} style={{ paddingBlock: 0, display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--pg-display)', fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)', margin: 0 }}>Instant Rent Card.</h2>
            <p style={{ color: 'rgba(255,255,255,0.86)', marginTop: '0.6rem' }}>
              Meals, fiber Wi-Fi, housekeeping &amp; laundry included. Refundable 1-month deposit.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.2rem' }}>
              {[1, 6, 12].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  style={{
                    minHeight: 42,
                    paddingInline: '1rem',
                    border: '2px solid #111318',
                    background: months === m ? '#FFC928' : '#ffffff',
                    color: '#111318',
                    fontFamily: 'var(--pg-mono)',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {m === 1 ? 'Monthly' : `${m} Months`}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: '#FAF8F2', color: '#111318', border: '3px solid #111318', boxShadow: '10px 10px 0 #FFC928', padding: '1.8rem' }}>
            <div style={{ fontFamily: 'var(--pg-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--pg-cobalt)' }}>
              {room.label} · {months === 1 ? '1-Month Flexible' : `${months}-Month Stay`}
            </div>
            <div style={{ fontFamily: 'var(--pg-display)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 800, margin: '0.4rem 0' }}>
              ₹{monthly.toLocaleString('en-IN')}<span style={{ fontSize: '1rem', fontWeight: 500 }}>/mo</span>
            </div>
            <a
              href={buildWhatsAppLink('919800000111', `Hi Bunk & Desk, tour request for ${room.label} (${months}-month plan at ₹${monthly}/mo).`)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cobaltBtn}
              style={{ marginTop: '0.6rem' }}
            >
              Schedule Parent Tour →
            </a>
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>BUNK &amp; DESK · Vastrapur, Ahmedabad · +91 98000 00111</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#FFC928', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
