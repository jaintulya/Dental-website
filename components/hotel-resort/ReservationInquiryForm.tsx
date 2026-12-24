'use client';

import { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import {
  calculateStayTariff,
  formatInr,
  MEAL_PLANS,
  type MealPlanId,
  RIVERHOUSE_DATA,
} from '@/data/hotel-resort';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export interface StaySelection {
  pavilionSlug: string;
  nights: number;
  mealPlan: MealPlanId;
}

interface ReservationInquiryFormProps {
  selection?: StaySelection;
  onSelectionChange?: (next: StaySelection) => void;
  initialPavilionSlug?: string;
  initialNights?: number;
  initialMealPlan?: MealPlanId;
}

interface FormErrors {
  guestName?: string;
  email?: string;
  phone?: string;
  arrivalDate?: string;
}

function generateBookingRef(name: string, phone: string, nights: number): string {
  const seed = `${name.trim().toUpperCase()}${phone.replace(/\D/g, '')}${nights}`;
  let acc = 4129;
  for (let i = 0; i < seed.length; i += 1) {
    acc = (acc * 31 + seed.charCodeAt(i)) % 9000;
  }
  const code = String(1000 + acc).slice(0, 4);
  return `C9-ORC-${code}`;
}

export function ReservationInquiryForm({
  selection,
  onSelectionChange,
  initialPavilionSlug = RIVERHOUSE_DATA.pavilions[0].slug,
  initialNights = 2,
  initialMealPlan = 'half-board',
}: ReservationInquiryFormProps) {
  const [internalSelection, setInternalSelection] = useState<StaySelection>({
    pavilionSlug: initialPavilionSlug,
    nights: Math.min(7, Math.max(1, initialNights)),
    mealPlan: initialMealPlan,
  });

  const active = selection ?? internalSelection;
  const updateSelection = (patch: Partial<StaySelection>) => {
    const next: StaySelection = { ...active, ...patch };
    if (onSelectionChange) {
      onSelectionChange(next);
    } else {
      setInternalSelection(next);
    }
  };

  const [guests, setGuests] = useState(2);
  const [arrivalDate, setArrivalDate] = useState('2026-11-14');
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const tariff = calculateStayTariff(active.pavilionSlug, active.nights, active.mealPlan);

  const whatsappMessage = [
    `Namaste ${RIVERHOUSE_DATA.brand},`,
    `I would like to request a reservation:`,
    `• Pavilion: ${tariff.pavilion.name}`,
    `• Stay: ${tariff.nights} ${tariff.nights === 1 ? 'night' : 'nights'} (Arrival: ${arrivalDate || 'Flexible'})`,
    `• Meal Plan: ${tariff.mealPlan.label}`,
    `• Guests: ${guests}`,
    `• Estimated Tariff: ${formatInr(tariff.grandTotal)}`,
    guestName.trim() ? `• Guest Name: ${guestName.trim()}` : null,
    confirmationRef ? `• Inquiry Ref: ${confirmationRef}` : null,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppLink(RIVERHOUSE_DATA.whatsappNumber, whatsappMessage);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter the primary guest’s full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address for your stay dossier.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a 10-digit phone or WhatsApp number.';
    }
    if (!arrivalDate.trim()) {
      nextErrors.arrivalDate = 'Please choose a preferred arrival date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setConfirmationRef(null);
      return;
    }

    setErrors({});
    setConfirmationRef(generateBookingRef(guestName, phone, tariff.nights));
  };

  return (
    <div className="grid gap-8 rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
      {/* Left: Form Inputs */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D49542] uppercase">
            Direct Estate Reservations
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1] sm:text-3xl">
            Configure Your Riverhouse Stay
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#B7C3C2]">
            Handled directly by General Manager Devendra Bundela’s desk (Sample Demo). No aggregator
            surcharges; flexible modifications up to 7 days prior to arrival.
          </p>
        </div>

        {/* Pavilion / Nights / Meal Plan Row */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="c9-pavilion"
              className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              Pavilion
            </label>
            <select
              id="c9-pavilion"
              value={active.pavilionSlug}
              onChange={(e) => updateSelection({ pavilionSlug: e.target.value })}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            >
              {RIVERHOUSE_DATA.pavilions.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="c9-nights"
              className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              Nights (1–7)
            </label>
            <select
              id="c9-nights"
              value={active.nights}
              onChange={(e) => updateSelection({ nights: Number(e.target.value) })}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] tabular-nums focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Night' : 'Nights'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="c9-meal"
              className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              Meal Plan
            </label>
            <select
              id="c9-meal"
              value={active.mealPlan}
              onChange={(e) => updateSelection({ mealPlan: e.target.value as MealPlanId })}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            >
              {MEAL_PLANS.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Arrival Date & Guests */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="c9-arrival"
              className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              <Calendar size={13} className="text-[#D49542]" aria-hidden="true" />
              <span>Preferred Arrival</span>
            </label>
            <input
              id="c9-arrival"
              type="date"
              value={arrivalDate}
              onChange={(e) => setArrivalDate(e.target.value)}
              aria-invalid={Boolean(errors.arrivalDate)}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] tabular-nums focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            />
            {errors.arrivalDate && (
              <p role="alert" className="mt-1.5 text-xs text-[#D49542]">
                {errors.arrivalDate}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="c9-guests"
              className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              <Users size={13} className="text-[#D49542]" aria-hidden="true" />
              <span>Guests</span>
            </label>
            <select
              id="c9-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] tabular-nums focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests (2 Adults + 1 Child)</option>
            </select>
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="c9-name"
              className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              Full Name
            </label>
            <input
              id="c9-name"
              type="text"
              autoComplete="name"
              placeholder="e.g., Ananya Deshmukh"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              aria-invalid={Boolean(errors.guestName)}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] placeholder:text-[#B7C3C2]/55 focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            />
            {errors.guestName && (
              <p role="alert" className="mt-1.5 text-xs text-[#D49542]">
                {errors.guestName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="c9-email"
              className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              Email Address
            </label>
            <input
              id="c9-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] placeholder:text-[#B7C3C2]/55 focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 text-xs text-[#D49542]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="c9-phone"
              className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
            >
              Phone / WhatsApp
            </label>
            <input
              id="c9-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98000 00000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className="mt-2 min-h-[46px] w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 text-sm text-[#F3ECE1] placeholder:text-[#B7C3C2]/55 focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs text-[#D49542]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="c9-notes"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#B7C3C2] uppercase"
          >
            Transfers, Dietary Preferences or Rituals (Optional)
          </label>
          <textarea
            id="c9-notes"
            rows={3}
            placeholder="Jhansi station pickup, Jain/Sattvik menu, dawn kayaking slot..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-2 w-full rounded-lg border border-[#F3ECE1]/18 bg-[#0B1A1E] px-3.5 py-2.5 text-sm text-[#F3ECE1] placeholder:text-[#B7C3C2]/55 focus:border-[#D49542] focus:outline-none focus:ring-1 focus:ring-[#D49542]"
          />
        </div>

        {confirmationRef && (
          <div
            role="status"
            className="rounded-xl border border-[#D49542]/45 bg-[#183239] p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#D49542]" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D49542] uppercase">
                  Inquiry Logged · Reference {confirmationRef}
                </p>
                <p className="text-sm leading-relaxed text-[#F3ECE1]">
                  Thank you, {guestName.trim()}. Our Sample Town reservations desk has registered your{' '}
                  {tariff.nights}-night request for the <strong>{tariff.pavilion.name}</strong> (
                  {tariff.mealPlan.label}). For immediate suite allocation, continue on WhatsApp
                  below.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D49542] px-7 text-xs font-bold tracking-[0.16em] text-[#0B1A1E] uppercase transition-colors hover:bg-[#E1A658] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE1]"
          >
            Request Reservation
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#F3ECE1]/25 bg-[#0B1A1E] px-6 text-xs font-semibold tracking-[0.14em] text-[#F3ECE1] uppercase transition-colors hover:border-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
          >
            <MessageCircle size={15} className="text-[#D49542]" aria-hidden="true" />
            <span>WhatsApp Concierge</span>
          </a>
        </div>
      </form>

      {/* Right: Live Tariff Ledger */}
      <aside className="flex flex-col justify-between rounded-xl border border-[#F3ECE1]/14 bg-[#0B1A1E] p-6 lg:col-span-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D49542] uppercase">
            Live Stay Ledger
          </p>
          <h4 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl text-[#F3ECE1]">
            {tariff.pavilion.name}
          </h4>
          <p className="mt-1 font-[family-name:var(--font-hotel-serif)] text-base italic text-[#B7C3C2]">
            {tariff.pavilion.pavilionRange} · {tariff.pavilion.sizeSqFt} · {tariff.pavilion.riverView}
          </p>

          <dl className="mt-6 space-y-3 border-y border-[#F3ECE1]/12 py-5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#B7C3C2]">
                Seasonal Pavilion Rate × {tariff.nights}{' '}
                {tariff.nights === 1 ? 'night' : 'nights'}
              </dt>
              <dd className="font-semibold text-[#F3ECE1] tabular-nums">
                {formatInr(tariff.pavilionSubtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#B7C3C2]">{tariff.mealPlan.label} Supplement</dt>
              <dd className="font-semibold text-[#F3ECE1] tabular-nums">
                {tariff.mealSubtotal === 0 ? 'Included' : formatInr(tariff.mealSubtotal)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-[#F3ECE1]/12 pt-4">
              <dt className="text-xs font-semibold tracking-[0.18em] text-[#D49542] uppercase">
                Estimated Total
              </dt>
              <dd className="font-[family-name:var(--font-hotel-display)] text-3xl text-[#F3ECE1] tabular-nums">
                {formatInr(tariff.grandTotal)}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-[#B7C3C2]">
            {tariff.mealPlan.description} Taxes as applicable in Madhya Pradesh.
          </p>
        </div>

        <div className="mt-6 rounded-lg border border-[#F3ECE1]/10 bg-[#12262B] p-4">
          <div className="flex items-start gap-2.5">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#D49542]" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-[#B7C3C2]">
              Direct inquiries include complimentary coordination for Jhansi Junction (VGLJ)
              pickups and priority Dawn Kayaking slots on the Sarang River.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
