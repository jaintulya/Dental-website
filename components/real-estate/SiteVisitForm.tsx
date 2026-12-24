'use client';

import { useState } from 'react';
import { CheckCircle2, MessageSquare, Calendar } from 'lucide-react';
import { VERANDAH_PLINTH } from '@/data/real-estate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface SiteVisitFormProps {
  propertyTitle?: string;
  mandateCode?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  preferredSlot?: string;
}

export function SiteVisitForm({
  propertyTitle,
  mandateCode,
}: SiteVisitFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Weekday Morning (10:30 AM – 1:00 PM)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const subjectLine = propertyTitle
    ? `${mandateCode ? `${mandateCode} — ` : ''}${propertyTitle}`
    : 'Private Sample District Residential Consultation';

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!preferredSlot) {
      next.preferredSlot = 'Select a preferred viewing window.';
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  }

  const whatsappMessage = [
    `Hello Plinth 08,`,
    `I would like to schedule a private site visit for: ${subjectLine}.`,
    fullName ? `Name: ${fullName}` : null,
    phone ? `Phone: ${phone}` : null,
    preferredSlot ? `Preferred Window: ${preferredSlot}` : null,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppLink(
    VERANDAH_PLINTH.whatsappNumber,
    whatsappMessage
  );

  if (submitted) {
    return (
      <div className="border border-[#183A2C] bg-[#FFFFFF] p-6 sm:p-7">
        <div className="flex items-center gap-2.5 text-[#183A2C]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em]">
            Viewing Request Logged
          </p>
        </div>
        <h3
          className="mt-3 text-2xl font-normal text-[#111615]"
          style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
        >
          Thank you, {fullName}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#505957]">
          Your private viewing request for <strong className="text-[#111615]">{subjectLine}</strong>{' '}
          ({preferredSlot}) has been recorded for Siddharth Bajpai &amp; Nandini Tiwari’s desk.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 bg-[#183A2C] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#111615]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Send Dossier Request on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setNotes('');
            }}
            className="w-full cursor-pointer border border-[#D9D9D4] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#505957] hover:border-[#111615] hover:text-[#111615]"
          >
            Edit Request Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#D9D9D4] bg-[#FFFFFF] p-6 sm:p-7"
    >
      <div className="border-b border-[#D9D9D4] pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
          Accompanied Viewing
        </p>
        <h3
          className="mt-1.5 text-2xl font-normal text-[#111615]"
          style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
        >
          Schedule Private Site Visit
        </h3>
        {propertyTitle && (
          <p className="mt-1 text-xs text-[#505957]">
            Mandate: <span className="font-medium text-[#111615]">{subjectLine}</span>
          </p>
        )}
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="visit-full-name"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#505957]"
          >
            Full Name *
          </label>
          <input
            id="visit-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Dr. Anurag Shrivastava"
            className="mt-1.5 w-full border border-[#D9D9D4] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111615] placeholder:text-[#505957]/60 focus:border-[#183A2C] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="visit-phone"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#505957]"
          >
            Mobile / WhatsApp Number *
          </label>
          <input
            id="visit-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98000 00000"
            className="mt-1.5 w-full border border-[#D9D9D4] bg-[#FFFFFF] px-3.5 py-2.5 text-sm tabular-nums text-[#111615] placeholder:text-[#505957]/60 focus:border-[#183A2C] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="visit-email"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#505957]"
          >
            Email (Optional, for RERA Dossier PDF)
          </label>
          <input
            id="visit-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="mt-1.5 w-full border border-[#D9D9D4] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111615] placeholder:text-[#505957]/60 focus:border-[#183A2C] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="visit-slot"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#505957]"
          >
            Preferred Viewing Window *
          </label>
          <select
            id="visit-slot"
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="mt-1.5 w-full border border-[#D9D9D4] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111615] focus:border-[#183A2C] focus:outline-none"
          >
            <option value="Weekday Morning (10:30 AM – 1:00 PM)">
              Weekday Morning (10:30 AM – 1:00 PM)
            </option>
            <option value="Weekday Late Afternoon (4:00 PM – 6:30 PM)">
              Weekday Late Afternoon (4:00 PM – 6:30 PM)
            </option>
            <option value="Saturday Private Walkthrough">
              Saturday Private Walkthrough
            </option>
            <option value="NRI Video Walkthrough (WhatsApp / Zoom)">
              NRI Video Walkthrough (WhatsApp / Zoom)
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="visit-notes"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#505957]"
          >
            Requirements or Questions
          </label>
          <textarea
            id="visit-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share preferred plot orientation, family move-in timeline, or financing queries."
            className="mt-1.5 w-full border border-[#D9D9D4] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111615] placeholder:text-[#505957]/60 focus:border-[#183A2C] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#183A2C] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] transition-colors hover:bg-[#111615]"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          Request Private Viewing
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 border border-[#111615] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#111615] transition-colors hover:bg-[#F3F3F0]"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[#183A2C]" aria-hidden="true" />
          Direct WhatsApp Handoff
        </a>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[#505957]">
        Direct advisory line: <span className="tabular-nums text-[#111615]">{VERANDAH_PLINTH.phoneDisplay}</span>.
        We never share buyer details with third-party portals.
      </p>
    </form>
  );
}
