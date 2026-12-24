'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import {
  SPA_DATA,
  SPA_DURATIONS,
  SPA_THERAPIST_PREFERENCES,
  SPA_TIME_SLOTS,
  formatInr,
  type SpaDurationMins,
} from '@/data/spa';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface RitualBookingFormProps {
  initialRitualSlug?: string;
  initialDuration?: number;
  initialPackageName?: string;
}

interface FormErrors {
  guestName?: string;
  phone?: string;
  date?: string;
}

export function RitualBookingForm({
  initialRitualSlug,
  initialDuration,
  initialPackageName,
}: RitualBookingFormProps) {
  const matchedTreatment =
    SPA_DATA.treatments.find((t) => t.slug === initialRitualSlug) ?? SPA_DATA.treatments[0];
  const validInitialDuration: SpaDurationMins =
    initialDuration === 60 || initialDuration === 90 || initialDuration === 120
      ? initialDuration
      : 90;

  const [ritualSlug, setRitualSlug] = useState<string>(matchedTreatment.slug);
  const [duration, setDuration] = useState<SpaDurationMins>(validInitialDuration);
  const [date, setDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>(SPA_TIME_SLOTS[1]);
  const [practitioner, setPractitioner] = useState<string>(SPA_THERAPIST_PREFERENCES[0]);
  const [guestName, setGuestName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>(
    initialPackageName ? `Interested in retreat/folio: ${initialPackageName}` : ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<boolean>(false);

  const selectedTreatment =
    SPA_DATA.treatments.find((t) => t.slug === ritualSlug) ?? SPA_DATA.treatments[0];
  const selectedDurationObj =
    selectedTreatment.durations.find((d) => d.mins === duration) ??
    selectedTreatment.durations[0];

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (guestName.trim().length < 2) {
      next.guestName = 'Please enter your full name so Pallavi Das can prepare your arrival.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit mobile number for confirmation.';
    }
    if (!date.trim()) {
      next.date = 'Please select your preferred sanctuary date.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setConfirmed(true);
    }
  }

  const whatsappSummary = [
    `Namaskar Neer & Clay,`,
    `I would like to confirm my sanctuary reservation at Forest Park Botanical Lane:`,
    `• Guest: ${guestName.trim()}`,
    `• Mobile: ${phone.trim()}`,
    `• Ritual: ${selectedTreatment.title}`,
    `• Duration: ${selectedDurationObj.mins} min (${formatInr(selectedDurationObj.priceInr)})`,
    `• Preferred Date & Sitting: ${date} at ${timeSlot}`,
    `• Practitioner Preference: ${practitioner}`,
    notes.trim() ? `• Notes: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppLink(SPA_DATA.whatsappNumber, whatsappSummary);

  if (confirmed) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#1B241E]/20 bg-[#1B241E] text-[#F3EFE8] p-7 sm:p-10 space-y-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F3EFE8]/15 pb-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C98A63]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ritual Folio Prepared</span>
            </span>
            <h3 className="font-[family-name:var(--font-spa-display)] text-2xl sm:text-3xl text-[#F3EFE8]">
              {selectedTreatment.title}
            </h3>
            <p className="font-[family-name:var(--font-spa-serif)] italic text-lg text-[#B9C2BA]">
              Held provisionally for {guestName.trim()} · Forest Park Sanctuary
            </p>
          </div>
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C98A63]/60 bg-[#243028] font-[family-name:var(--font-spa-display)] text-sm tracking-[0.14em] text-[#F3EFE8]">
            {SPA_DATA.monogram}
          </span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C98A63]">
              Duration &amp; Tariff
            </dt>
            <dd className="mt-1 text-base text-[#F3EFE8] tabular-nums">
              {selectedDurationObj.mins} Minutes · {formatInr(selectedDurationObj.priceInr)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C98A63]">
              Preferred Sitting
            </dt>
            <dd className="mt-1 text-base text-[#F3EFE8] tabular-nums">
              {date} · {timeSlot}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C98A63]">
              Practitioner Note
            </dt>
            <dd className="mt-1 text-base text-[#B9C2BA]">{practitioner}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C98A63]">
              Contact Number
            </dt>
            <dd className="mt-1 text-base text-[#B9C2BA] tabular-nums">{phone.trim()}</dd>
          </div>
        </dl>

        {notes.trim() && (
          <div className="rounded-xl bg-[#243028] p-4 text-sm text-[#B9C2BA]">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C98A63] mb-1">
              Sanctuary Note
            </p>
            <p>{notes.trim()}</p>
          </div>
        )}

        <div className="border-t border-[#F3EFE8]/15 pt-6 space-y-4">
          <p className="text-sm text-[#B9C2BA] leading-relaxed">
            Tap below to send your prepared ritual folio directly to Sanctuary Hostess{' '}
            <span className="text-[#F3EFE8]">Pallavi Das</span> on WhatsApp for immediate room confirmation, or call{' '}
            <a href={SPA_DATA.phoneHref} className="text-[#C98A63] underline underline-offset-4">
              {SPA_DATA.phoneDisplay}
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C98A63] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1B241E] transition-colors hover:bg-[#d89c77]"
            >
              <span>Send Folio on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setConfirmed(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[#F3EFE8]/25 bg-[#243028] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F3EFE8] transition-colors hover:border-[#C98A63] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#C98A63]" aria-hidden="true" />
              <span>Edit Details</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#1E2520]/15 bg-[#F2EDE4] p-6 sm:p-9 space-y-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1E2520]/15 pb-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
            Private Sanctuary Reservation
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-spa-display)] text-2xl text-[#1E2520]">
            Compose Your Sitting
          </h3>
        </div>
        <div className="text-right">
          <p className="font-[family-name:var(--font-spa-display)] text-2xl text-[#1E2520] tabular-nums">
            {formatInr(selectedDurationObj.priceInr)}
          </p>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#515B53] tabular-nums">
            {selectedDurationObj.mins} Min Tariff
          </p>
        </div>
      </div>

      {/* Ritual Select */}
      <div className="space-y-2">
        <label
          htmlFor="spa-ritual-select"
          className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
        >
          Ritual Selection
        </label>
        <select
          id="spa-ritual-select"
          value={ritualSlug}
          onChange={(e) => setRitualSlug(e.target.value)}
          className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
        >
          {SPA_DATA.treatments.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.code} · {t.title}
            </option>
          ))}
        </select>
        <p className="text-xs text-[#515B53]">{selectedDurationObj.ritualNote}</p>
      </div>

      {/* Duration Toggle */}
      <div className="space-y-2">
        <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]">
          Sitting Duration
        </span>
        <div className="grid grid-cols-3 gap-2.5">
          {SPA_DURATIONS.map((mins) => {
            const option = selectedTreatment.durations.find((d) => d.mins === mins);
            const active = duration === mins;
            return (
              <button
                key={mins}
                type="button"
                onClick={() => setDuration(mins)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1B241E] bg-[#1B241E] text-[#F3EFE8]'
                    : 'border-[#1E2520]/20 bg-[#E7E0D3]/60 text-[#1E2520] hover:border-[#8C4A27]'
                }`}
              >
                <span className="block text-xs font-bold uppercase tracking-[0.14em] tabular-nums">
                  {mins} min
                </span>
                {option && (
                  <span
                    className={`mt-0.5 block text-xs tabular-nums ${
                      active ? 'text-[#C98A63]' : 'text-[#515B53]'
                    }`}
                  >
                    {formatInr(option.priceInr)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Date & Time Slot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="spa-date"
            className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
          >
            Preferred Date
          </label>
          <input
            id="spa-date"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            aria-invalid={Boolean(errors.date)}
            className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
          />
          {errors.date && (
            <p className="text-xs font-bold text-[#8C4A27]" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="spa-time"
            className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
          >
            Sitting Time
          </label>
          <select
            id="spa-time"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
          >
            {SPA_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Practitioner Preference */}
      <div className="space-y-2">
        <label
          htmlFor="spa-practitioner"
          className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
        >
          Practitioner Preference
        </label>
        <select
          id="spa-practitioner"
          value={practitioner}
          onChange={(e) => setPractitioner(e.target.value)}
          className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
        >
          {SPA_THERAPIST_PREFERENCES.map((pref) => (
            <option key={pref} value={pref}>
              {pref}
            </option>
          ))}
        </select>
      </div>

      {/* Guest Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="spa-guest-name"
            className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
          >
            Full Name
          </label>
          <input
            id="spa-guest-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Ananya Pattnaik"
            value={guestName}
            onChange={(e) => {
              setGuestName(e.target.value);
              if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: undefined }));
            }}
            aria-invalid={Boolean(errors.guestName)}
            className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] placeholder:text-[#515B53]/70 focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
          />
          {errors.guestName && (
            <p className="text-xs font-bold text-[#8C4A27]" role="alert">
              {errors.guestName}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="spa-phone"
            className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
          >
            Mobile / WhatsApp
          </label>
          <input
            id="spa-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98000 00000"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] placeholder:text-[#515B53]/70 focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
          />
          {errors.phone && (
            <p className="text-xs font-bold text-[#8C4A27]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Optional Health / Comfort Note */}
      <div className="space-y-2">
        <label
          htmlFor="spa-notes"
          className="block text-xs font-bold uppercase tracking-[0.18em] text-[#1E2520]"
        >
          Comfort or Vaidya Notes <span className="font-normal text-[#515B53]">(Optional)</span>
        </label>
        <textarea
          id="spa-notes"
          rows={3}
          placeholder="Pressure preference, sensitive joints, pregnancy, or preferred botanical aroma..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-lg border border-[#1E2520]/20 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1E2520] placeholder:text-[#515B53]/70 focus:border-[#8C4A27] focus:outline-none focus:ring-1 focus:ring-[#8C4A27]"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#515B53]">
          No advance payment required online. Settled at the sanctuary desk.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-[#1B241E] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F3EFE8] transition-colors hover:bg-[#8C4A27] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A27]"
        >
          Prepare Ritual Folio
        </button>
      </div>
    </form>
  );
}
