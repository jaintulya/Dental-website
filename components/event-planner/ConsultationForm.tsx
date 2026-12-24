'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { ESTIMATOR_SCOPES, ZAROKAAR_BRAND } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface FormState {
  hostName: string;
  phone: string;
  email: string;
  scope: string;
  tentativeDate: string;
  venueOrCity: string;
  guestCount: string;
  notes: string;
}

interface FormErrors {
  hostName?: string;
  phone?: string;
  tentativeDate?: string;
  venueOrCity?: string;
}

const SCOPE_OPTIONS = [
  ...ESTIMATOR_SCOPES.map((s) => s.label),
  'Custom Destination Production',
];

function ConsultationFormInner({
  defaultScope,
  compact = false,
}: {
  defaultScope?: string;
  compact?: boolean;
}) {
  const searchParams = useSearchParams();
  const paramScope = searchParams.get('scope');
  const paramEstimate = searchParams.get('estimate');
  const paramCelebration = searchParams.get('celebration');

  const initialScope =
    paramScope && SCOPE_OPTIONS.includes(paramScope)
      ? paramScope
      : defaultScope && SCOPE_OPTIONS.includes(defaultScope)
      ? defaultScope
      : ESTIMATOR_SCOPES[1].label;

  const initialNotes = [
    paramCelebration ? `Inspired by monograph: ${paramCelebration}.` : '',
    paramEstimate ? `Estimator bracket: ${paramEstimate}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const [form, setForm] = useState<FormState>({
    hostName: '',
    phone: '',
    email: '',
    scope: initialScope,
    tentativeDate: '',
    venueOrCity: '',
    guestCount: '250 – 400 Guests',
    notes: initialNotes,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDossier, setSubmittedDossier] = useState<{
    referenceCode: string;
    snapshot: FormState;
  } | null>(null);

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (form.hostName.trim().length < 2) {
      nextErrors.hostName = 'Please enter the host or family name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (form.tentativeDate.trim().length < 3) {
      nextErrors.tentativeDate = 'Please share your tentative dates or preferred month.';
    }
    if (form.venueOrCity.trim().length < 2) {
      nextErrors.venueOrCity = 'Please mention your preferred venue or city.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const tail = digitsOnly.slice(-4);
    setSubmittedDossier({
      referenceCode: `ZC-26-${tail}`,
      snapshot: { ...form },
    });
  };

  if (submittedDossier) {
    const { referenceCode, snapshot } = submittedDossier;
    const whatsappMessage = [
      `Namaste Zarokaar Celebrations (Ref: ${referenceCode}),`,
      `Host: ${snapshot.hostName}`,
      `Scope: ${snapshot.scope}`,
      `Dates: ${snapshot.tentativeDate}`,
      `Venue / City: ${snapshot.venueOrCity}`,
      `Guests: ${snapshot.guestCount}`,
      snapshot.notes ? `Notes: ${snapshot.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = buildWhatsAppLink(
      ZAROKAAR_BRAND.whatsappNumber,
      whatsappMessage
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#D4A84F]/50 bg-[#220C10] p-7 text-[#FAF3E8] sm:p-10"
      >
        <div className="flex items-center gap-3 text-[#D4A84F]">
          <CheckCircle2 size={22} aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.24em] uppercase">
            Consultation Dossier Logged · {referenceCode}
          </span>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-events-display)] text-2xl text-[#FAF3E8] sm:text-3xl">
          Thank you, {snapshot.hostName}.
        </h3>
        <p className="mt-3 max-w-[54ch] text-sm leading-[1.75] text-[#D7C3C6]">
          Your tentative date dossier has been prepared for Creative Director Rudrakshi
          Scindia-Joshi and Hospitality Lead Ananya Purohit. Send it directly via
          WhatsApp for an immediate calendar check.
        </p>

        <dl className="mt-6 grid gap-4 border-y border-[#D4A84F]/25 py-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-semibold tracking-[0.2em] text-[#D4A84F] uppercase">
              Celebration Scope
            </dt>
            <dd className="mt-1 text-[#FAF3E8]">{snapshot.scope}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold tracking-[0.2em] text-[#D4A84F] uppercase">
              Tentative Dates
            </dt>
            <dd className="mt-1 text-[#FAF3E8]">{snapshot.tentativeDate}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold tracking-[0.2em] text-[#D4A84F] uppercase">
              Venue / City
            </dt>
            <dd className="mt-1 text-[#FAF3E8]">{snapshot.venueOrCity}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold tracking-[0.2em] text-[#D4A84F] uppercase">
              Estimated Guests
            </dt>
            <dd className="mt-1 text-[#FAF3E8]">{snapshot.guestCount}</dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D4A84F] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8]"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Send Dossier on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedDossier(null)}
            className="inline-flex min-h-[48px] items-center gap-2 border border-[#D4A84F]/45 px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#FAF3E8] uppercase transition hover:border-[#D4A84F] hover:text-[#D4A84F]"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Edit Dossier</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`border border-[#7A2032]/20 bg-[#FBF7F0] ${
        compact ? 'p-6 sm:p-8' : 'p-7 sm:p-10'
      }`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Host Name */}
        <div>
          <label
            htmlFor="zc-host-name"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Host / Family Name *
          </label>
          <input
            id="zc-host-name"
            type="text"
            required
            value={form.hostName}
            onChange={(e) => handleChange('hostName', e.target.value)}
            placeholder="e.g. Devika & Raghavendra Singh"
            aria-invalid={Boolean(errors.hostName)}
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] placeholder:text-[#5E4A4E]/70 focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          />
          {errors.hostName && (
            <p className="mt-1.5 text-xs font-medium text-[#7A2032]">
              {errors.hostName}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="zc-phone"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="zc-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] placeholder:text-[#5E4A4E]/70 focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-[#7A2032]">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Celebration Scope */}
        <div className="sm:col-span-2">
          <label
            htmlFor="zc-scope"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Celebration Scope
          </label>
          <select
            id="zc-scope"
            value={form.scope}
            onChange={(e) => handleChange('scope', e.target.value)}
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          >
            {SCOPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Tentative Dates */}
        <div>
          <label
            htmlFor="zc-dates"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Tentative Dates / Month *
          </label>
          <input
            id="zc-dates"
            type="text"
            required
            value={form.tentativeDate}
            onChange={(e) => handleChange('tentativeDate', e.target.value)}
            placeholder="e.g. 20–22 November 2026"
            aria-invalid={Boolean(errors.tentativeDate)}
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] placeholder:text-[#5E4A4E]/70 focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          />
          {errors.tentativeDate && (
            <p className="mt-1.5 text-xs font-medium text-[#7A2032]">
              {errors.tentativeDate}
            </p>
          )}
        </div>

        {/* Venue / City */}
        <div>
          <label
            htmlFor="zc-venue"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Preferred Venue or City *
          </label>
          <input
            id="zc-venue"
            type="text"
            required
            value={form.venueOrCity}
            onChange={(e) => handleChange('venueOrCity', e.target.value)}
            placeholder="e.g. Deccan Courtyard Palace (Sample Venue)"
            aria-invalid={Boolean(errors.venueOrCity)}
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] placeholder:text-[#5E4A4E]/70 focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          />
          {errors.venueOrCity && (
            <p className="mt-1.5 text-xs font-medium text-[#7A2032]">
              {errors.venueOrCity}
            </p>
          )}
        </div>

        {/* Estimated Guests */}
        <div>
          <label
            htmlFor="zc-guests"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Estimated Guest Count
          </label>
          <select
            id="zc-guests"
            value={form.guestCount}
            onChange={(e) => handleChange('guestCount', e.target.value)}
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          >
            <option value="80 – 150 Guests">80 – 150 Guests</option>
            <option value="150 – 250 Guests">150 – 250 Guests</option>
            <option value="250 – 400 Guests">250 – 400 Guests</option>
            <option value="400 – 600 Guests">400 – 600 Guests</option>
            <option value="600+ Guests">600+ Guests</option>
          </select>
        </div>

        {/* Email (optional) */}
        <div>
          <label
            htmlFor="zc-email"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Email Address (Optional)
          </label>
          <input
            id="zc-email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="host@example.com"
            className="mt-2 min-h-[46px] w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-2.5 text-sm text-[#1F1315] placeholder:text-[#5E4A4E]/70 focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          />
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label
            htmlFor="zc-notes"
            className="block text-[11px] font-semibold tracking-[0.18em] text-[#1F1315] uppercase"
          >
            Ceremonies &amp; Aesthetic Notes
          </label>
          <textarea
            id="zc-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Share multi-day events, architectural references, or hospitality requirements..."
            className="mt-2 w-full border border-[#7A2032]/25 bg-[#FBF7F0] px-4 py-3 text-sm text-[#1F1315] placeholder:text-[#5E4A4E]/70 focus:border-[#7A2032] focus:outline-none focus:ring-1 focus:ring-[#7A2032]"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#5E4A4E]">
          Private responses within 24 hours from our Shamla Hills studio.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[50px] items-center justify-center bg-[#7A2032] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FAF3E8] uppercase transition hover:bg-[#220C10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2032]"
        >
          Request Private Consultation
        </button>
      </div>
    </form>
  );
}

export function ConsultationForm(props: {
  defaultScope?: string;
  compact?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <div className="border border-[#7A2032]/20 bg-[#FBF7F0] p-8 text-sm text-[#5E4A4E]">
          Preparing private consultation dossier...
        </div>
      }
    >
      <ConsultationFormInner {...props} />
    </Suspense>
  );
}
