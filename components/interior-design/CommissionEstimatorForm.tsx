'use client';

import { useMemo, useState } from 'react';
import { z } from 'zod';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '@/data/interior-design';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

type PropertyType = 'Bungalow Renovation' | 'New Residence / Flat' | 'Private Chamber / Studio';
type ScopeTier = 'Material & Lighting Curation' | 'Turnkey Architectural Interiors' | 'Turnkey + Bespoke Teak Joinery';

const PROPERTY_MULTIPLIER: Record<PropertyType, number> = {
  'New Residence / Flat': 1,
  'Bungalow Renovation': 1.15,
  'Private Chamber / Studio': 1.08,
};

const TIER_RATE: Record<ScopeTier, { min: number; max: number; baseWeeks: number }> = {
  'Material & Lighting Curation': { min: 1400, max: 2100, baseWeeks: 10 },
  'Turnkey Architectural Interiors': { min: 2800, max: 3700, baseWeeks: 18 },
  'Turnkey + Bespoke Teak Joinery': { min: 3600, max: 4700, baseWeeks: 22 },
};

const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{10,16}$/, 'Please enter a valid 10-digit phone or WhatsApp number.'),
  locality: z.string().trim().min(2, 'Please mention your Sample District locality or area.'),
  possessionWindow: z.string().trim().min(2, 'Please choose an expected start window.'),
  notes: z.string().trim().max(600).optional(),
});

function formatLakhsOrCrores(amountInRupees: number): string {
  if (amountInRupees >= 10000000) {
    return `₹${(amountInRupees / 10000000).toFixed(2)} Cr`;
  }
  return `₹${Math.round(amountInRupees / 100000)} L`;
}

export function CommissionEstimatorForm() {
  const [propertyType, setPropertyType] = useState<PropertyType>('New Residence / Flat');
  const [scopeTier, setScopeTier] = useState<ScopeTier>('Turnkey Architectural Interiors');
  const [carpetArea, setCarpetArea] = useState<number>(2400);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('Civil Lines / Shankar Nagar');
  const [possessionWindow, setPossessionWindow] = useState('Within 2 – 3 Months');
  const [notes, setNotes] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const estimate = useMemo(() => {
    const mult = PROPERTY_MULTIPLIER[propertyType];
    const tier = TIER_RATE[scopeTier];
    const minTotal = Math.round(carpetArea * tier.min * mult);
    const maxTotal = Math.round(carpetArea * tier.max * mult);
    const extraWeeks = carpetArea > 2200 ? Math.ceil((carpetArea - 2200) / 700) * 2 : 0;
    const minWeeks = tier.baseWeeks + extraWeeks;
    const maxWeeks = minWeeks + 4;

    return {
      budgetLabel: `${formatLakhsOrCrores(minTotal)} – ${formatLakhsOrCrores(maxTotal)}`,
      timelineLabel: `${minWeeks} – ${maxWeeks} Weeks`,
    };
  }, [carpetArea, propertyType, scopeTier]);

  const whatsAppHref = useMemo(() => {
    const message = [
      `Hello ${STUDIO_INFO.brand},`,
      `I would like to commission a studio walkthrough at Shankar Nagar Square.`,
      `• Name: ${fullName || 'Prospective Client'}`,
      `• Locality: ${locality}`,
      `• Property: ${propertyType} (${carpetArea.toLocaleString('en-IN')} sq.ft.)`,
      `• Scope: ${scopeTier}`,
      `• Indicative Band: ${estimate.budgetLabel} (${estimate.timelineLabel})`,
      `• Target Start: ${possessionWindow}`,
      notes ? `• Brief Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return buildWhatsAppLink(STUDIO_INFO.whatsappNumber, message);
  }, [
    carpetArea,
    estimate.budgetLabel,
    estimate.timelineLabel,
    fullName,
    locality,
    notes,
    possessionWindow,
    propertyType,
    scopeTier,
  ]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = inquirySchema.safeParse({
      fullName,
      phone,
      locality,
      possessionWindow,
      notes,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitted(true);
  }

  return (
    <div className="border border-[#1E1B18]/15 bg-[#F0EBE1] p-6 sm:p-8 lg:p-10">
      {/* Part 1: Interactive Cost & Timeline Estimator */}
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
          Step 01 · Indicative Scope &amp; Timeline Estimator
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="est-property-type"
              className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
            >
              Property Typology
            </label>
            <select
              id="est-property-type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value as PropertyType)}
              className="mt-2 h-11 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] px-3.5 text-[14px] text-[#1E1B18] focus:border-[#8A3923] focus:outline-none"
            >
              <option value="New Residence / Flat">New Residence / Flat</option>
              <option value="Bungalow Renovation">Bungalow Renovation</option>
              <option value="Private Chamber / Studio">Private Chamber / Studio</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="est-scope-tier"
              className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
            >
              Architectural Scope
            </label>
            <select
              id="est-scope-tier"
              value={scopeTier}
              onChange={(e) => setScopeTier(e.target.value as ScopeTier)}
              className="mt-2 h-11 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] px-3.5 text-[14px] text-[#1E1B18] focus:border-[#8A3923] focus:outline-none"
            >
              <option value="Material & Lighting Curation">Material &amp; Lighting Curation</option>
              <option value="Turnkey Architectural Interiors">
                Turnkey Architectural Interiors
              </option>
              <option value="Turnkey + Bespoke Teak Joinery">
                Turnkey + Bespoke Teak Joinery
              </option>
            </select>
          </div>
        </div>

        {/* Carpet Area Slider */}
        <div className="mt-6">
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="est-carpet-area"
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
            >
              Approximate Carpet Area
            </label>
            <span className="tabular-nums text-[15px] font-semibold text-[#1E1B18]">
              {carpetArea.toLocaleString('en-IN')} sq.ft.
            </span>
          </div>
          <input
            id="est-carpet-area"
            type="range"
            min={900}
            max={6000}
            step={100}
            value={carpetArea}
            onChange={(e) => setCarpetArea(Number(e.target.value))}
            className="mt-3 h-1.5 w-full cursor-pointer appearance-none bg-[#1E1B18]/20 accent-[#8A3923]"
          />
          <div className="mt-1.5 flex justify-between tabular-nums text-[11px] text-[#5A534C]">
            <span>900 sq.ft.</span>
            <span>3,500 sq.ft.</span>
            <span>6,000 sq.ft.</span>
          </div>
        </div>

        {/* Live Output Band */}
        <div className="mt-6 grid gap-4 border border-[#1E1B18]/15 bg-[#E6DFD3] p-5 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
              Indicative Turnkey Budget
            </p>
            <p className="mt-1 tabular-nums text-[22px] font-semibold text-[#8A3923]">
              {estimate.budgetLabel}
            </p>
          </div>
          <div className="sm:border-l sm:border-[#1E1B18]/15 sm:pl-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
              Estimated Execution Window
            </p>
            <p className="mt-1 tabular-nums text-[22px] font-semibold text-[#1E1B18]">
              {estimate.timelineLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Studio Walkthrough Inquiry Form / Confirmation */}
      <div className="mt-9 border-t border-[#1E1B18]/15 pt-8">
        {submitted ? (
          <div
            role="status"
            aria-live="polite"
            className="border border-[#8A3923]/35 bg-[#E6DFD3] p-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8A3923]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8A3923]">
                  Walkthrough Brief Recorded
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-interior-display)] text-[32px] leading-[1.1] text-[#1E1B18]">
                  Thank you, {fullName}.
                </h3>
                <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.7] text-[#5A534C]">
                  Principal Architect Mihir Kulkarni’s desk has noted your{' '}
                  <strong className="font-medium text-[#1E1B18]">
                    {carpetArea.toLocaleString('en-IN')} sq.ft. {propertyType}
                  </strong>{' '}
                  brief ({estimate.budgetLabel}, {estimate.timelineLabel}). Send your floor plan or
                  confirm a slot directly on WhatsApp below.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#8A3923] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F0EBE1] transition-colors hover:bg-[#732F1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Brief on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-[46px] items-center justify-center border border-[#1E1B18]/30 bg-[#F0EBE1] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#1E1B18] transition-colors hover:border-[#1E1B18]"
                  >
                    Edit Estimate
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
              Step 02 · Commission a Studio Walkthrough
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="walkthrough-name"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
                >
                  Full Name *
                </label>
                <input
                  id="walkthrough-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Vikramaditya Deshmukh"
                  className="mt-2 h-11 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] px-3.5 text-[14px] text-[#1E1B18] placeholder:text-[#5A534C]/70 focus:border-[#8A3923] focus:outline-none"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1.5 text-[12px] text-[#8A3923]">{fieldErrors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="walkthrough-phone"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="walkthrough-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-2 h-11 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] px-3.5 text-[14px] text-[#1E1B18] placeholder:text-[#5A534C]/70 focus:border-[#8A3923] focus:outline-none"
                />
                {fieldErrors.phone && (
                  <p className="mt-1.5 text-[12px] text-[#8A3923]">{fieldErrors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="walkthrough-locality"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
                >
                  Site Locality (Sample District) *
                </label>
                <input
                  id="walkthrough-locality"
                  type="text"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="mt-2 h-11 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] px-3.5 text-[14px] text-[#1E1B18] focus:border-[#8A3923] focus:outline-none"
                />
                {fieldErrors.locality && (
                  <p className="mt-1.5 text-[12px] text-[#8A3923]">{fieldErrors.locality}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="walkthrough-window"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
                >
                  Possession / Start Window *
                </label>
                <select
                  id="walkthrough-window"
                  value={possessionWindow}
                  onChange={(e) => setPossessionWindow(e.target.value)}
                  className="mt-2 h-11 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] px-3.5 text-[14px] text-[#1E1B18] focus:border-[#8A3923] focus:outline-none"
                >
                  <option value="Immediate (Ready Site)">Immediate (Ready Site)</option>
                  <option value="Within 2 – 3 Months">Within 2 – 3 Months</option>
                  <option value="3 – 6 Months">3 – 6 Months</option>
                  <option value="Planning Stage (6+ Months)">Planning Stage (6+ Months)</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="walkthrough-notes"
                className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]"
              >
                Spatial Brief or Material Preferences (Optional)
              </label>
              <textarea
                id="walkthrough-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share floor count, west-sun concerns, kitchen needs, or preferred walkthrough day..."
                className="mt-2 w-full border border-[#1E1B18]/25 bg-[#E6DFD3] p-3.5 text-[14px] text-[#1E1B18] placeholder:text-[#5A534C]/70 focus:border-[#8A3923] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#8A3923] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F0EBE1] transition-colors hover:bg-[#732F1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]"
              >
                <span>Commission a Walkthrough</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#1E1B18]/35 bg-[#E6DFD3] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#1E1B18] transition-colors hover:bg-[#1E1B18] hover:text-[#F0EBE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3923]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Share Floor Plan on WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
