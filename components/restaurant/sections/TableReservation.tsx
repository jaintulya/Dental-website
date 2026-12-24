'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  BILL_DISHES,
  DINNER_SLOTS,
  REST_BRAND,
  REST_IMAGES,
  SEATING_ZONES,
  inr,
} from '@/components/restaurant/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/restaurant/restaurant.module.css';

interface TableReservationProps {
  order: Record<string, number>;
  selectedZone: string;
  onSelectZone: (zone: string) => void;
}

export function TableReservation({ order, selectedZone, onSelectZone }: TableReservationProps) {
  const [slot, setSlot] = useState<string>(DINNER_SLOTS[3]);
  const [guests, setGuests] = useState('4');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const attached = BILL_DISHES.filter((d) => (order[d.id] || 0) > 0);
  const total = attached.reduce((s, d) => s + d.price * (order[d.id] || 0), 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    if (!consent) {
      setError('Please accept the privacy notice to prepare your table request.');
      return;
    }
    setError('');
    setDone(true);
  };

  const dishLine = attached.length
    ? `\nPre-order notes: ${attached.map((d) => `${order[d.id]}× ${d.name}`).join(', ')}`
    : '';
  const waUrl = buildWhatsAppLink(
    REST_BRAND.whatsappNumber,
    `Hi Koyla 09, table for ${guests} at ${selectedZone}, ${slot}. Name: ${name.trim()}.${dishLine}`,
  );

  return (
    <>
      <section id="spaces" className={styles.roomsSection} aria-labelledby="rest-spaces-heading">
        <div className={styles.container}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            Architecture &amp; Atmosphere
          </p>
          <h2 id="rest-spaces-heading" className={styles.sectionTitle}>
            Three rooms <em>after dusk.</em>
          </h2>

          <div className={styles.courtyardFeature}>
            <Image
              src={REST_IMAGES.courtyard}
              alt="Terracotta sandstone courtyard lit by woven brass lanterns, palms, timber pergolas, and candlelit walnut tables at blue hour"
              fill
              sizes="(max-width: 1320px) 94vw, 1280px"
              style={{ objectFit: 'cover' }}
            />
            <div className={styles.courtyardOverlay}>
              <div>
                <p className={styles.eyebrow} style={{ marginBottom: '0.35rem' }}>
                  Open-Air Sanctuary · 26 Seats
                </p>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--r-display)',
                    fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                    color: 'var(--r-paper)',
                  }}
                >
                  The Sandstone Courtyard
                </p>
              </div>
              <a href="#reserve" className={styles.ghostBtn}>
                Hold This Space <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className={styles.roomsRow} role="radiogroup" aria-label="Preferred dining room">
            {SEATING_ZONES.map((z) => {
              const active = selectedZone === z.label;
              return (
                <button
                  key={z.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectZone(z.label)}
                  className={`${styles.roomSelect} ${active ? styles.roomSelectActive : styles.roomSelectIdle}`}
                >
                  <p className={styles.eyebrow}>{z.capacity}</p>
                  <h3 className={styles.roomName}>{z.label}</h3>
                  <p className={styles.roomNote}>{z.note}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="reserve" className={styles.reserveSection} aria-labelledby="rest-reserve-heading">
        <div className={styles.container}>
          <div className={styles.reserveGrid}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                Evening Desk
              </p>
              <h2 id="rest-reserve-heading" className={styles.sectionTitle}>
                Hold a table <em>near the fire.</em>
              </h2>
              <p
                style={{
                  margin: '1.25rem 0 0',
                  maxWidth: '42ch',
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--r-ash)',
                }}
              >
                Tables are held for 15 minutes past the seating time. For private courtyard dinners
                or groups of 8 and above, our desk coordinates bespoke set menus directly.
              </p>

              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.4rem',
                  borderTop: '1px solid var(--r-rule)',
                  fontFamily: 'var(--r-mono)',
                  fontSize: '0.74rem',
                  lineHeight: 2,
                  color: 'var(--r-ash)',
                }}
              >
                <div>{REST_BRAND.address}</div>
                <div>{REST_BRAND.hoursShort}</div>
                <div style={{ color: 'var(--r-paper)' }}>{REST_BRAND.phoneDisplay}</div>
              </div>
            </div>

            <div className={styles.reserveFormBox}>
              {done ? (
                <div>
                  <p className={styles.eyebrow}>
                    <span className={styles.eyebrowRule} aria-hidden="true" />
                    Table Request Prepared
                  </p>
                  <h3
                    className={styles.sectionTitle}
                    style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginTop: '0.5rem' }}
                  >
                    {guests} guests at <em>{slot}.</em>
                  </h3>
                  <p style={{ marginTop: '0.9rem', fontSize: '0.95rem', color: 'var(--r-ash)' }}>
                    Room preference: <strong style={{ color: 'var(--r-paper)' }}>{selectedZone}</strong>.
                    {attached.length > 0 && (
                      <>
                        {' '}
                        Pre-order note attached: {attached.length}{' '}
                        {attached.length === 1 ? 'dish' : 'dishes'} ({inr(total)}).
                      </>
                    )}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.8rem' }}>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.primaryBtn}
                    >
                      Confirm on WhatsApp <span aria-hidden="true">→</span>
                    </a>
                    <button
                      type="button"
                      className={styles.ghostBtn}
                      onClick={() => setDone(false)}
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {attached.length > 0 && (
                    <div
                      style={{
                        padding: '0.85rem 1rem',
                        border: '1px solid var(--r-rule-strong)',
                        background: 'var(--r-surface)',
                        marginBottom: '1.35rem',
                        fontFamily: 'var(--r-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--r-brass)',
                      }}
                    >
                      Attached from ledger: {attached.map((d) => `${order[d.id]}× ${d.name}`).join(', ')} ({inr(total)})
                    </div>
                  )}

                  <div className={styles.fieldLabel}>
                    Preferred Room
                    <div className={styles.zoneBar}>
                      {SEATING_ZONES.map((z) => (
                        <button
                          key={z.id}
                          type="button"
                          aria-pressed={selectedZone === z.label}
                          onClick={() => onSelectZone(z.label)}
                          className={`${styles.zoneBtn} ${selectedZone === z.label ? styles.zoneBtnActive : ''}`}
                        >
                          {z.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
                    <label className={styles.fieldLabel}>
                      Seating Time
                      <select
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className={styles.select}
                      >
                        {DINNER_SLOTS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className={styles.fieldLabel}>
                      Party Size
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className={styles.select}
                      >
                        {['2', '3', '4', '6', '8', '10+'].map((g) => (
                          <option key={g} value={g}>
                            {g} Guests
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className={`${styles.fieldGrid} ${styles.fieldGridTwo}`}>
                    <label className={styles.fieldLabel}>
                      Guest Name
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={styles.input}
                      />
                    </label>

                    <label className={styles.fieldLabel}>
                      Mobile / WhatsApp
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="10-digit number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={styles.input}
                      />
                    </label>
                  </div>

                  <label className={styles.consent}>
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <span>
                      Your contact details are used solely to confirm this reservation and removed
                      on request (DPDP Act 2023).{' '}
                      <Link
                        href="/legal"
                        className={styles.footerLink}
                        style={{ textDecoration: 'underline' }}
                      >
                        Privacy notice
                      </Link>
                      .
                    </span>
                  </label>

                  {error && (
                    <p className={styles.errMsg} role="alert">
                      {error}
                    </p>
                  )}

                  <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                    Request Table <span aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
