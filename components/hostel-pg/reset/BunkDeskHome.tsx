'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/hostel-pg/reset/bunk-desk.module.css';

const PINS = [
  { id: 'pg', label: 'BUNK & DESK', time: 'YOU ARE HERE', note: 'Warden desk on ground floor, CCTV corridors & bike bay.', x: 250, y: 155, color: '#FFE000' },
  { id: 'college', label: 'Uni Gate', time: '5 min walk', note: 'Shaded morning lane straight past the bakery.', x: 96, y: 78, color: '#00D084' },
  { id: 'metro', label: 'Transit Stop', time: '7 min walk', note: 'Direct shuttle & auto stand outside main road.', x: 405, y: 86, color: '#60A5FA' },
  { id: 'chai', label: 'Chai & Print', time: '2 min walk', note: 'Open till 23:00 for late printouts & ginger tea.', x: 112, y: 232, color: '#FF6B57' },
  { id: 'med', label: '24h Pharmacy', time: '3 min walk', note: 'Right opposite the bus stop for midnight access.', x: 398, y: 224, color: '#FF8FB1' },
] as const;

const ROOMS = [
  { id: 'triple', code: 'ID-03', label: 'Value Triple Sharing', rent: 8400, color: '#00D084', img: '/assets/hostel-pg/twin-room.jpg', note: 'Airy corner floor + 3 desks + 4 meals + 200 Mbps.' },
  { id: 'twin', code: 'ID-02', label: 'Sunlit Twin Sharing', rent: 10200, color: '#FFE000', img: '/assets/hostel-pg/indian-twin-room.jpg', note: 'Two independent study desks + balcony + attached bath.' },
  { id: 'single', code: 'ID-01', label: 'Private Study Room', rent: 14500, color: '#FF6B57', img: '/assets/hostel-pg/single-studio.jpg', note: 'Top quiet wing, 4ft desk, wardrobe & private bath.' },
] as const;

export function BunkDeskHome() {
  const [pinId, setPinId] = useState<(typeof PINS)[number]['id']>('pg');
  const [cardIdx, setCardIdx] = useState(1);
  const [ac, setAc] = useState(true);
  const [months, setMonths] = useState(6);

  const pin = PINS.find((p) => p.id === pinId) ?? PINS[0];
  const room = ROOMS[cardIdx];
  const discount = months >= 12 ? 800 : months >= 6 ? 400 : 0;
  const acFee = ac ? 1200 : 0;
  const monthly = room.rent + acFee - discount;

  return (
    <div className={styles.pgRoot}>
      <header className={styles.header}>
        <Link href="/hostel-pg" className={styles.brand}>Bunk &amp; Desk</Link>
        <nav className={styles.navLinks} aria-label="Hostel navigation">
          <a href="#deck">Room Deck</a>
          <a href="#rent">Rent Receipt</a>
          <Link href="/hostel-pg/amenities">Food &amp; Safety</Link>
        </nav>
        <a href="#rent" className={styles.cobaltBtn}>Book Tour</a>
      </header>

      <main>
        <section className={styles.hero}>
          <div>
            <span style={{ display: 'inline-block', background: 'var(--pg-mint)', border: '2.5px solid var(--pg-ink)', padding: '0.3rem 0.7rem', fontFamily: 'var(--pg-mono)', fontSize: '0.7rem', fontWeight: 700 }}>
              ZERO BROKERAGE · VASTRAPUR, AHMEDABAD
            </span>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroTitleLine}>Bright rooms.</span>
              <span className={styles.heroTitleLine}>Sorted food.</span>
              <span className={styles.heroTitleLine} style={{ color: 'var(--pg-cobalt)' }}>Zero drama.</span>
            </h1>
            <p style={{ marginTop: '1rem', color: 'var(--pg-mute)', lineHeight: 1.6 }}>
              Tap pins on the neighborhood map, flick through our Room ID deck below, and print
              your exact all-inclusive monthly receipt.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.5rem' }}>
              <a href="#deck" className={styles.cobaltBtn} style={{ minHeight: 50, paddingInline: '1.6rem' }}>Flick Room Deck ↓</a>
              <a href="#rent" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.3rem', border: '2.5px solid var(--pg-ink)', color: 'var(--pg-ink)', textDecoration: 'none', fontWeight: 700, fontSize: '0.82rem', background: '#fff' }}>Rent Receipt</a>
            </div>
          </div>

          <div className={styles.mapCard}>
            <svg viewBox="0 0 500 300" role="img" aria-label="Interactive Vastrapur campus neighborhood map" style={{ width: '100%', height: 'auto', display: 'block', background: '#161B26', borderRadius: 10 }}>
              <path d="M 40 78 L 460 86 M 112 20 L 96 280 M 398 20 L 405 280 M 40 232 L 460 224" stroke="#2D3648" strokeWidth="14" />
              {PINS.map((p) => {
                const active = p.id === pinId;
                return (
                  <g key={p.id} onClick={() => setPinId(p.id)} style={{ cursor: 'pointer' }}>
                    <circle cx={p.x} cy={p.y} r={active ? 22 : 16} fill={p.color} stroke="#0D0E12" strokeWidth="3" />
                    <text x={p.x} y={p.y + 34} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">{p.label}</text>
                  </g>
                );
              })}
            </svg>
            <div className={styles.mapNote}>
              <div><strong>{pin.label}</strong> · {pin.note}</div>
              <span style={{ background: pin.color, border: '2px solid #0D0E12', padding: '0.25rem 0.5rem', fontWeight: 700, whiteSpace: 'nowrap' }}>{pin.time}</span>
            </div>
          </div>
        </section>

        <section id="deck" className={styles.deckBand}>
          <div className={styles.deckGrid}>
            <div>
              <span style={{ display: 'inline-block', background: 'var(--pg-sun)', color: 'var(--pg-ink)', border: '2px solid var(--pg-ink)', padding: '0.25rem 0.65rem', fontFamily: 'var(--pg-mono)', fontSize: '0.7rem', fontWeight: 700 }}>
                01 · ROOM ID DECK
              </span>
              <h2 style={{ fontFamily: 'var(--pg-display)', fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)', margin: '0.6rem 0 0.8rem', lineHeight: 0.94 }}>Flick your room card.</h2>
              <p style={{ color: 'rgba(255,255,255,0.88)', lineHeight: 1.6 }}>Every bed includes 4 daily meals, 200 Mbps fiber, housekeeping, and CCTV entries.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.4rem' }}>
                {ROOMS.map((r, i) => (
                  <button key={r.id} type="button" onClick={() => setCardIdx(i)} style={{ minHeight: 42, paddingInline: '1rem', border: '2.5px solid #0D0E12', background: i === cardIdx ? 'var(--pg-sun)' : '#fff', color: '#0D0E12', fontFamily: 'var(--pg-mono)', fontWeight: 700, cursor: 'pointer' }}>
                    {r.code}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.idStack}>
              {ROOMS.map((r, i) => {
                const offset = i - cardIdx;
                return (
                  <article
                    key={r.id}
                    onClick={() => setCardIdx(i)}
                    className={styles.idCard}
                    style={{
                      transform: `translate3d(${offset * 28}px, ${Math.abs(offset) * 14}px, 0) rotate(${offset * 3.5}deg) scale(${offset === 0 ? 1 : 0.92})`,
                      zIndex: offset === 0 ? 3 : 2 - Math.abs(offset),
                      opacity: offset === 0 ? 1 : 0.72,
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 10' }}>
                      <Image src={r.img} alt={r.label} fill sizes="(max-width: 960px) 90vw, 480px" style={{ objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: 10, left: 10, background: r.color, border: '2px solid #0D0E12', padding: '0.2rem 0.55rem', fontFamily: 'var(--pg-mono)', fontSize: '0.68rem', fontWeight: 700 }}>{r.code}</span>
                    </div>
                    <div style={{ padding: '1.1rem 1.25rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <h3 style={{ fontFamily: 'var(--pg-display)', fontSize: '1.25rem', margin: 0 }}>{r.label}</h3>
                        <strong style={{ fontFamily: 'var(--pg-mono)', color: 'var(--pg-cobalt)' }}>₹{r.rent.toLocaleString('en-IN')}/mo</strong>
                      </div>
                      <p style={{ margin: '0.35rem 0 0', fontSize: '0.86rem', color: 'var(--pg-mute)' }}>{r.note}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="rent" className={styles.section}>
          <h2 style={{ fontFamily: 'var(--pg-display)', fontSize: 'clamp(2.1rem, 4.6vw, 3.6rem)', margin: 0 }}>Monthly Rent Receipt.</h2>
          <div className={styles.receiptGrid}>
            <div style={{ display: 'grid', gap: '1.2rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {ROOMS.map((r, i) => (
                  <button key={r.id} type="button" onClick={() => setCardIdx(i)} style={{ minHeight: 42, paddingInline: '1rem', border: '2.5px solid #0D0E12', background: i === cardIdx ? 'var(--pg-mint)' : '#fff', fontFamily: 'var(--pg-mono)', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}>{r.label}</button>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {[1, 6, 12].map((m) => (
                  <button key={m} type="button" onClick={() => setMonths(m)} style={{ minHeight: 42, paddingInline: '1rem', border: '2.5px solid #0D0E12', background: months === m ? 'var(--pg-sun)' : '#fff', fontFamily: 'var(--pg-mono)', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}>
                    {m === 1 ? '1 Month' : `${m} Months`}
                  </button>
                ))}
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, cursor: 'pointer' }}>
                <input type="checkbox" checked={ac} onChange={(e) => setAc(e.target.checked)} style={{ width: 20, height: 20, accentColor: '#1545F5' }} />
                Add Split AC (+₹1,200/mo)
              </label>
            </div>

            <div className={styles.receiptCard}>
              <div style={{ borderBottom: '2px dashed #0D0E12', paddingBottom: '0.6rem', fontWeight: 700 }}>BUNK &amp; DESK · RENT DRAFT</div>
              <div style={{ display: 'grid', gap: '0.45rem', margin: '0.9rem 0', fontSize: '0.82rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{room.label}</span><span>₹{room.rent.toLocaleString('en-IN')}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>AC Add-On</span><span>₹{acFee.toLocaleString('en-IN')}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{months}-Mo Waiver</span><span>-₹{discount.toLocaleString('en-IN')}</span></div>
              </div>
              <div style={{ borderTop: '2.5px solid #0D0E12', paddingTop: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong>MONTHLY TOTAL</strong>
                <strong style={{ fontFamily: 'var(--pg-display)', fontSize: '2.1rem' }}>₹{monthly.toLocaleString('en-IN')}</strong>
              </div>
              <a href={buildWhatsAppLink('919800000111', `Hi Bunk & Desk, tour request for ${room.label} (${ac ? 'AC' : 'Non-AC'}, ${months} mo at ₹${monthly}/mo).`)} target="_blank" rel="noopener noreferrer" className={styles.cobaltBtn} style={{ width: '100%', marginTop: '1rem' }}>
                Schedule Parent Tour →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>BUNK &amp; DESK · Vastrapur, Ahmedabad · +91 98000 00111</span>
          <span>Sample demonstration site · <Link href="/legal" style={{ color: '#FFE000', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}
