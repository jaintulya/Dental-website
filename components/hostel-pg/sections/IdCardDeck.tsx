'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ROOM_DECK, inr } from '@/components/hostel-pg/content';
import styles from '@/components/hostel-pg/hostel.module.css';

interface IdCardDeckProps {
  onPickRoom: (id: string) => void;
}

export function IdCardDeck({ onPickRoom }: IdCardDeckProps) {
  const [idx, setIdx] = useState(1);
  const card = ROOM_DECK[idx];

  const next = () => {
    const n = (idx + 1) % ROOM_DECK.length;
    setIdx(n);
    onPickRoom(ROOM_DECK[n].id);
  };

  return (
    <section id="deck" className={styles.deckSection} aria-labelledby="deck-heading">
      <div className={styles.section}>
        <div className={styles.deckGrid}>
          <div>
            <span className={styles.stickerTag} style={{ background: '#FFFFFF' }}>
              RESIDENT ID DECK · {idx + 1} / {ROOM_DECK.length}
            </span>
            <h2 id="deck-heading" className={styles.h2}>
              Flick through the rooms.
            </h2>
            <p className={styles.lead} style={{ color: '#26231d' }}>
              Every bed comes with a mattress, lockable wardrobe, study lamp, and honest rent
              shown right on the card.
            </p>

            <div className={styles.pinBtnRow} style={{ marginTop: '1.5rem' }}>
              {ROOM_DECK.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => {
                    setIdx(i);
                    onPickRoom(r.id);
                  }}
                  className={`${styles.pinBtn} ${i === idx ? styles.pinBtnActive : ''}`}
                  style={{ background: i === idx ? '#141414' : '#ffffff', color: i === idx ? '#ffd43b' : '#141414' }}
                >
                  {r.code} · {r.title.split(' ')[0]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className={styles.primaryBtn}
              style={{ marginTop: '1.25rem' }}
            >
              Flick Next ID Card →
            </button>
          </div>

          <article
            className={styles.idCard}
            style={{ transform: `rotate(${idx === 0 ? -1.5 : idx === 1 ? 1.2 : -0.8}deg)` }}
          >
            <div className={styles.punchHole} aria-hidden="true" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontFamily: 'var(--p-mono)', fontSize: '0.74rem', fontWeight: 700 }}>{card.code}</span>
              <span className={styles.stickerTag} style={{ background: card.color, boxShadow: '2px 2px 0 #141414', padding: '0.2rem 0.55rem' }}>
                {card.badge}
              </span>
            </div>

            <div className={styles.idPhoto}>
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 900px) 88vw, 420px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <h3 style={{ fontFamily: 'var(--p-display)', fontSize: '1.65rem', fontWeight: 800, margin: '1rem 0 0' }}>
              {card.title}
            </h3>
            <p style={{ fontFamily: 'var(--p-mono)', fontSize: '1.25rem', fontWeight: 700, margin: '0.25rem 0 0.65rem' }}>
              {inr(card.baseRent)} <span style={{ fontSize: '0.76rem', color: '#514c44' }}>/ month base</span>
            </p>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: '#514c44', margin: 0 }}>{card.note}</p>
            <p style={{ fontFamily: 'var(--p-mono)', fontSize: '0.72rem', margin: '0.85rem 0 0', paddingTop: '0.75rem', borderTop: '2px dashed rgba(20,20,20,0.22)' }}>
              {card.desk} · {card.wifi}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
