'use client';

import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, MessageSquare, Users } from 'lucide-react';
import {
  dietaryOptions,
  diningSpaces,
  dinnerSlots,
  guestCounts,
  restaurantInfo,
  weekendLunchSlots,
} from '@/data/restaurant';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

type ServicePeriod = 'dinner' | 'lunch';

interface ReservationErrors {
  date?: string;
  name?: string;
  phone?: string;
}

interface ConfirmedReservation {
  reference: string;
  service: ServicePeriod;
  date: string;
  slot: string;
  guests: string;
  space: string;
  dietary: string;
  name: string;
  phone: string;
  notes: string;
  whatsappUrl: string;
}

function buildReferenceCode(name: string, phone: string, slot: string): string {
  const seed = `${name.trim().toUpperCase()}-${phone.replace(/\D/g, '')}-${slot}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  return `BB-${1000 + hash}`;
}

export function ReservationForm() {
  const [service, setService] = useState<ServicePeriod>('dinner');
  const [date, setDate] = useState('2026-05-15');
  const [slot, setSlot] = useState<string>(dinnerSlots[1]);
  const [guests, setGuests] = useState<string>('2');
  const [space, setSpace] = useState<string>(diningSpaces[0].name);
  const [dietary, setDietary] = useState<string>(dietaryOptions[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  const availableSlots = service === 'dinner' ? dinnerSlots : weekendLunchSlots;

  const handleServiceChange = (nextService: ServicePeriod) => {
    setService(nextService);
    setSlot(nextService === 'dinner' ? dinnerSlots[1] : weekendLunchSlots[0]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ReservationErrors = {};

    if (!date.trim()) {
      nextErrors.date = 'Please choose your preferred dining date.';
    }
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter the guest name for the reservation.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const reference = buildReferenceCode(name, phone, slot);
    const serviceLabel = service === 'dinner' ? 'Dinner (Tue–Sun)' : 'Weekend Lunch (Sat–Sun)';
    const messageLines = [
      `Hello Koyla 09,`,
      `Reservation Request (${reference})`,
      `Guest: ${name.trim()} (${phone.trim()})`,
      `Service: ${serviceLabel}`,
      `Date & Seating: ${date} at ${slot}`,
      `Party Size: ${guests} guests`,
      `Preferred Area: ${space}`,
      `Dietary Preference: ${dietary}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setConfirmed({
      reference,
      service,
      date,
      slot,
      guests,
      space,
      dietary,
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      whatsappUrl: buildWhatsAppLink(restaurantInfo.whatsapp, messageLines),
    });
  };

  if (confirmed) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[#E89B2D]/45 bg-[#1B1410] p-7 sm:p-9"
      >
        <div className="flex items-center gap-3 text-[#E89B2D]">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">
            Reservation Request Logged
          </span>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-rest-display)] text-3xl text-[#F5EDE0]">
          We look forward to welcoming you, {confirmed.name}.
        </h3>
        <p className="mt-2 text-sm text-[#C4B39D]">
          Reference <strong className="font-mono text-[#E89B2D]">{confirmed.reference}</strong> has
          been prepared. Tap below to send your confirmed table details directly to our C-Scheme
          host desk on WhatsApp.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#F5EDE0]/12 bg-[#110D0B] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
              Date &amp; Seating
            </dt>
            <dd className="mt-1 font-semibold tabular-nums text-[#F5EDE0]">
              {confirmed.date} · {confirmed.slot} (
              {confirmed.service === 'dinner' ? 'Dinner' : 'Weekend Lunch'})
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
              Guests &amp; Room
            </dt>
            <dd className="mt-1 font-semibold text-[#F5EDE0]">
              {confirmed.guests} Guests · {confirmed.space}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
              Dietary Preference
            </dt>
            <dd className="mt-1 text-[#F5EDE0]">{confirmed.dietary}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
              Contact
            </dt>
            <dd className="mt-1 tabular-nums text-[#F5EDE0]">{confirmed.phone}</dd>
          </div>
          {confirmed.notes ? (
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
                Special Notes
              </dt>
              <dd className="mt-1 text-[#F5EDE0]">{confirmed.notes}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={confirmed.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E89B2D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#110D0B] transition-colors hover:bg-[#ECA948]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Confirm via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="inline-flex items-center justify-center rounded-full border border-[#F5EDE0]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5EDE0] transition-colors hover:border-[#E89B2D] hover:text-[#E89B2D]"
          >
            Modify Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410] p-6 sm:p-8 lg:p-10"
    >
      {/* Service Period */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]">
          01 · Service Period
        </span>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleServiceChange('dinner')}
            aria-pressed={service === 'dinner'}
            className={`rounded-2xl border px-4 py-3 text-left transition-colors ${
              service === 'dinner'
                ? 'border-[#E89B2D] bg-[#33221A] text-[#F5EDE0]'
                : 'border-[#F5EDE0]/12 bg-[#110D0B] text-[#C4B39D] hover:border-[#F5EDE0]/30'
            }`}
          >
            <span className="block text-sm font-semibold text-[#F5EDE0]">Evening Dinner</span>
            <span className="mt-0.5 block text-xs text-[#C4B39D]">Tue – Sun · 18:30 – 23:30</span>
          </button>
          <button
            type="button"
            onClick={() => handleServiceChange('lunch')}
            aria-pressed={service === 'lunch'}
            className={`rounded-2xl border px-4 py-3 text-left transition-colors ${
              service === 'lunch'
                ? 'border-[#E89B2D] bg-[#33221A] text-[#F5EDE0]'
                : 'border-[#F5EDE0]/12 bg-[#110D0B] text-[#C4B39D] hover:border-[#F5EDE0]/30'
            }`}
          >
            <span className="block text-sm font-semibold text-[#F5EDE0]">Weekend Lunch</span>
            <span className="mt-0.5 block text-xs text-[#C4B39D]">Sat – Sun · 12:30 – 15:30</span>
          </button>
        </div>
      </div>

      {/* Date & Party Size */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="res-date"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#E89B2D]" aria-hidden="true" />
            <span>Preferred Date</span>
          </label>
          <input
            id="res-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={Boolean(errors.date)}
            className="mt-2.5 w-full rounded-xl border border-[#F5EDE0]/18 bg-[#110D0B] px-4 py-3 text-sm tabular-nums text-[#F5EDE0] focus:border-[#E89B2D] focus:outline-none"
          />
          {errors.date ? (
            <p className="mt-1.5 text-xs font-medium text-[#F08A78]">{errors.date}</p>
          ) : (
            <p className="mt-1.5 text-xs text-[#C4B39D]">Note: We are closed on Mondays.</p>
          )}
        </div>

        <div>
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]">
            <Users className="h-3.5 w-3.5 text-[#E89B2D]" aria-hidden="true" />
            <span>Guests</span>
          </span>
          <div className="mt-2.5 grid grid-cols-6 gap-2">
            {guestCounts.map((count) => {
              const active = guests === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => setGuests(count)}
                  aria-pressed={active}
                  className={`rounded-xl py-3 text-sm font-semibold tabular-nums transition-colors ${
                    active
                      ? 'bg-[#E89B2D] text-[#110D0B]'
                      : 'border border-[#F5EDE0]/15 bg-[#110D0B] text-[#F5EDE0] hover:border-[#E89B2D]/50'
                  }`}
                >
                  {count}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Seating Slots */}
      <div>
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]">
          <Clock className="h-3.5 w-3.5 text-[#E89B2D]" aria-hidden="true" />
          <span>Seating Time (Tasting seatings at 19:00 &amp; 21:30)</span>
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {availableSlots.map((time) => {
            const active = slot === time;
            return (
              <button
                key={time}
                type="button"
                onClick={() => setSlot(time)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-xs font-semibold tabular-nums tracking-[0.12em] transition-colors ${
                  active
                    ? 'bg-[#E89B2D] text-[#110D0B]'
                    : 'border border-[#F5EDE0]/15 bg-[#110D0B] text-[#F5EDE0] hover:border-[#E89B2D]/50'
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dining Space & Dietary */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="res-space"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]"
          >
            Preferred Dining Area
          </label>
          <select
            id="res-space"
            value={space}
            onChange={(e) => setSpace(e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-[#F5EDE0]/18 bg-[#110D0B] px-4 py-3 text-sm text-[#F5EDE0] focus:border-[#E89B2D] focus:outline-none"
          >
            {diningSpaces.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="res-dietary"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]"
          >
            Dietary Preference
          </label>
          <select
            id="res-dietary"
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-[#F5EDE0]/18 bg-[#110D0B] px-4 py-3 text-sm text-[#F5EDE0] focus:border-[#E89B2D] focus:outline-none"
          >
            {dietaryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Guest Contact */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="res-name"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]"
          >
            Full Name *
          </label>
          <input
            id="res-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Meera Singhania"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="mt-2.5 w-full rounded-xl border border-[#F5EDE0]/18 bg-[#110D0B] px-4 py-3 text-sm text-[#F5EDE0] placeholder:text-[#C4B39D]/55 focus:border-[#E89B2D] focus:outline-none"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs font-medium text-[#F08A78]">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="res-phone"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]"
          >
            Mobile / WhatsApp *
          </label>
          <input
            id="res-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className="mt-2.5 w-full rounded-xl border border-[#F5EDE0]/18 bg-[#110D0B] px-4 py-3 text-sm tabular-nums text-[#F5EDE0] placeholder:text-[#C4B39D]/55 focus:border-[#E89B2D] focus:outline-none"
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs font-medium text-[#F08A78]">{errors.phone}</p>
          ) : null}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label
          htmlFor="res-notes"
          className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]"
        >
          Occasion, Tasting Menu, or Allergy Notes (Optional)
        </label>
        <textarea
          id="res-notes"
          rows={3}
          placeholder="Let us know if you would like the Seven-Course Tasting, anniversary seating, or high-chair."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-2.5 w-full rounded-xl border border-[#F5EDE0]/18 bg-[#110D0B] px-4 py-3 text-sm text-[#F5EDE0] placeholder:text-[#C4B39D]/55 focus:border-[#E89B2D] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#E89B2D] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#110D0B] transition-colors hover:bg-[#ECA948] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E89B2D]"
      >
        Request Table Reservation
      </button>
    </form>
  );
}
