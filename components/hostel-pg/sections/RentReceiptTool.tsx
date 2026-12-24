'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  DAY_TIMELINE,
  PG_BRAND,
  ROOM_DECK,
  inr,
} from '@/components/hostel-pg/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/hostel-pg/hostel.module.css';

interface RentReceiptToolProps {
  selectedRoomId: string;
}

export function RentReceiptTool({ selectedRoomId }: RentReceiptToolProps) {
  const [roomId, setRoomId] = useState(selectedRoomId);
  const [ac, setAc] = useState(true);
  const [meals, setMeals] = useState(true);
  const [laundry, setLaundry] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const room = ROOM_DECK.find((r) => r.id === roomId) ?? ROOM_DECK[1];
  const acFee = ac ? 1800 : 0;
  const mealFee = meals ? 2400 : 0;
  const laundryFee = laundry ? 600 : 0;
  const monthly = room.baseRent + acFee + mealFee + laundryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Enter your name and a 10-digit mobile number (sample form).');
      return;
    }
    if (!consent) {
      setError('Tick the privacy consent box.');
      return;
    }
    setError('');
    setDone(true);
  };

  const waUrl = buildWhatsAppLink(
    PG_BRAND.whatsappNumber,
    `Hi Kamra 22, room visit request: ${room.title}, AC: ${ac ? 'Yes' : 'No'}, Meals: ${meals ? 'Yes' : 'No'}, Laundry: ${laundry ? 'Yes' : 'No'}. Est: ${inr(monthly)}/mo. Name: ${name.trim()}.`,
  );

  return (
    <section id="rent" className={styles.section} aria-labelledby="rent-heading">
      <span className={styles.stickerTag} style={{ background: '#FF6B57' }}>
        RECEIPT TOOL · ZERO HIDDEN FEES
      </span>
      <h2 id="rent-heading" className={styles.h2}>
        Build your monthly rent
      </h2>

      <div className={styles.receiptGrid}>
        <div className={styles.receiptCard}>
          <p style={{ margin: '0 0 1rem', fontWeight: 700, borderBottom: '2px solid #141414', paddingBottom: '0.6rem' }}>
            {PG_BRAND.name} · SAMPLE RENT SLIP
          </p>

          <div className={styles.pinBtnRow} style={{ marginBottom: '1rem' }}>
            {ROOM_DECK.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={roomId === r.id}
                onClick={() => setRoomId(r.id)}
                className={`${styles.pinBtn} ${roomId === r.id ? styles.pinBtnActive : ''}`}
              >
                {r.title.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className={styles.pinBtnRow} style={{ marginBottom: '1.25rem' }}>
            <button type="button" aria-pressed={ac} onClick={() => setAc(!ac)} className={`${styles.pinBtn} ${ac ? styles.pinBtnActive : ''}`}>
              AC (+₹1,800)
            </button>
            <button type="button" aria-pressed={meals} onClick={() => setMeals(!meals)} className={`${styles.pinBtn} ${meals ? styles.pinBtnActive : ''}`}>
              3 Meals (+₹2,400)
            </button>
            <button type="button" aria-pressed={laundry} onClick={() => setLaundry(!laundry)} className={`${styles.pinBtn} ${laundry ? styles.pinBtnActive : ''}`}>
              Laundry (+₹600)
            </button>
          </div>

          <div className={styles.receiptRow}><span>{room.title}</span><span>{inr(room.baseRent)}</span></div>
          <div className={styles.receiptRow}><span>Air Conditioning</span><span>{ac ? inr(acFee) : '—'}</span></div>
          <div className={styles.receiptRow}><span>Home-style Veg Meals</span><span>{meals ? inr(mealFee) : '—'}</span></div>
          <div className={styles.receiptRow}><span>Weekly Laundry</span><span>{laundry ? inr(laundryFee) : '—'}</span></div>
          <div className={styles.receiptRow} style={{ borderBottom: '2px solid #141414', fontWeight: 700, fontSize: '1.05rem', marginTop: '0.35rem' }}>
            <span>MONTHLY TOTAL</span><span>{inr(monthly)}</span>
          </div>
          <p style={{ fontSize: '0.72rem', color: '#514c44', margin: '0.75rem 0 0' }}>
            Refundable security deposit: {inr(room.deposit)} (30-day written notice). Sample figures.
          </p>
        </div>

        <div className={styles.receiptCard} style={{ background: '#FBF6EC' }}>
          {done ? (
            <div>
              <p style={{ fontWeight: 700, margin: 0 }}>VISIT PASS READY</p>
              <h3 style={{ fontFamily: 'var(--p-display)', fontSize: '1.8rem', margin: '0.5rem 0' }}>
                See you soon, {name.trim()}.
              </h3>
              <p style={{ fontFamily: 'var(--p-body)', fontSize: '0.92rem', color: '#514c44' }}>
                Room: <strong>{room.title}</strong> (~{inr(monthly)}/mo). Demo only — nothing stored.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                  Open WhatsApp Draft
                </a>
                <button type="button" onClick={() => setDone(false)} className={styles.pinBtn}>Edit</button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <p style={{ fontWeight: 700, margin: '0 0 1rem' }}>BOOK A 10-MIN TOUR (SAMPLE)</p>
              <label className={styles.label}>
                Your Name
                <input type="text" autoComplete="name" placeholder="Student / parent name" value={name} onChange={(e) => setName(e.target.value)} className={styles.input} />
              </label>
              <label className={styles.label}>
                Mobile Number
                <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} className={styles.input} />
              </label>
              <label className={styles.consent}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  Sample demo notice (DPDP Act 2023): on a live residence site, your number is
                  used only to schedule the tour and deleted on request via{' '}
                  <Link href="/legal" style={{ color: '#141414', textDecoration: 'underline' }}>privacy notice</Link>.
                </span>
              </label>
              {error && <p role="alert" style={{ color: '#9c2519', fontSize: '0.76rem', margin: '0 0 0.85rem' }}>{error}</p>}
              <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                Hold Tour Slot
              </button>
            </form>
          )}
        </div>
      </div>

      <div style={{ marginTop: '4rem' }}>
        <span className={styles.stickerTag} style={{ background: '#65D9A8' }}>
          A NORMAL WEEKDAY
        </span>
        <div className={styles.timelineStrip}>
          {DAY_TIMELINE.map((t) => (
            <div key={t.time} className={styles.timeChip}>
              <strong style={{ fontFamily: 'var(--p-mono)', fontSize: '0.82rem' }}>{t.time}</strong>
              <h3 style={{ fontFamily: 'var(--p-display)', fontSize: '1.15rem', margin: '0.35rem 0 0.25rem' }}>{t.label}</h3>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#514c44' }}>{t.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
