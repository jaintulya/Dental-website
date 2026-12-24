'use client';

import Link from 'next/link';
import { useMemo, useState, type FormEvent } from 'react';
import {
  ALL_SERVICES,
  SALON_BRAND,
  STYLIST_FOLIO,
  TIME_SLOTS,
  inr,
} from '@/components/salon/content';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/salon/salon.module.css';

export function ChairBooking() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['c1']);
  const [stylist, setStylist] = useState<string>('Any available');
  const [slot, setSlot] = useState<string>(TIME_SLOTS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const selected = useMemo(
    () => ALL_SERVICES.filter((s) => selectedIds.includes(s.id)),
    [selectedIds],
  );
  const total = selected.reduce((sum, s) => sum + s.price, 0);
  const mins = selected.reduce((sum, s) => sum + s.mins, 0);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selected.length === 0) {
      setError('Select at least one service to prepare your ticket.');
      return;
    }
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Add your name and a 10-digit mobile number (sample form).');
      return;
    }
    if (!consent) {
      setError('Tick the privacy consent box before continuing.');
      return;
    }
    setError('');
    setConfirmed(true);
  };

  const waUrl = buildWhatsAppLink(
    SALON_BRAND.whatsappNumber,
    `Hi Kajri Hair House, I would like to reserve: ${selected.map((s) => s.name).join(', ')} with ${stylist} around ${slot}. Name: ${name.trim()}.`,
  );

  return (
    <section id="reserve" className={styles.section} aria-labelledby="reserve-heading">
      <p className={styles.eyebrow}>Reserve · Sample Chair Ticket</p>
      <h2 id="reserve-heading" className={styles.h2}>
        Build your <i>appointment</i>
      </h2>

      <form onSubmit={handleSubmit} className={styles.bookGrid} noValidate>
        <div>
          <h3 className={styles.stepHead}>01. Services</h3>
          <div className={styles.chipGrid}>
            {ALL_SERVICES.map((svc) => {
              const active = selectedIds.includes(svc.id);
              return (
                <button
                  key={svc.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleService(svc.id)}
                  className={`${styles.chip} ${active ? styles.chipActive : ''}`}
                >
                  {svc.name} · {inr(svc.price)}
                </button>
              );
            })}
          </div>

          <h3 className={styles.stepHead}>02. Stylist</h3>
          <div className={styles.chipGrid}>
            {['Any available', ...STYLIST_FOLIO.map((s) => s.name)].map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={stylist === st}
                onClick={() => setStylist(st)}
                className={`${styles.chip} ${stylist === st ? styles.chipActive : ''}`}
              >
                {st}
              </button>
            ))}
          </div>

          <h3 className={styles.stepHead}>03. Preferred Time</h3>
          <div className={styles.chipGrid}>
            {TIME_SLOTS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={slot === t}
                onClick={() => setSlot(t)}
                className={`${styles.chip} ${slot === t ? styles.chipActive : ''}`}
              >
                {t}
              </button>
            ))}
          </div>

          <h3 className={styles.stepHead}>04. Guest Details</h3>
          <div className={styles.formRow}>
            <input
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.textInput}
            />
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              aria-label="Mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={styles.textInput}
            />
          </div>
        </div>

        <aside className={styles.ticket} aria-label="Appointment summary">
          <p className={styles.eyebrow}>Chair Ticket</p>
          {selected.length === 0 ? (
            <p className={styles.stylistNote}>Pick a service from the list to begin.</p>
          ) : (
            <ul className={styles.ticketList}>
              {selected.map((s) => (
                <li key={s.id} className={styles.ticketItem}>
                  <span>{s.name}</span>
                  <span>{inr(s.price)}</span>
                </li>
              ))}
            </ul>
          )}

          <p className={styles.eyebrow} style={{ color: 'var(--s-taupe)' }}>
            {stylist} · {slot} · {mins} min
          </p>

          <div className={styles.ticketTotal}>
            <span>Total</span>
            <span>{inr(total)}</span>
          </div>

          {confirmed ? (
            <div>
              <p className={styles.editorialLead} style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
                Sample request prepared for <strong>{name.trim()}</strong>. No data was stored on a server.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className={styles.chip}
                >
                  Edit ticket
                </button>
              </div>
            </div>
          ) : (
            <>
              <label className={styles.consentLabel}>
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  Sample demo consent (DPDP Act 2023): on a live salon site, your contact is used
                  only to confirm this booking and erased on request via{' '}
                  <Link href="/legal" className={styles.footerLink} style={{ textDecoration: 'underline' }}>
                    privacy notice
                  </Link>
                  .
                </span>
              </label>

              {error && <p className={styles.errorText} role="alert">{error}</p>}

              <button type="submit" className={styles.primaryBtn} style={{ width: '100%' }}>
                Request Chair Slot
              </button>
            </>
          )}
        </aside>
      </form>
    </section>
  );
}
