'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export interface EnquiryFieldSelectOption {
  label: string;
  value: string;
}

interface ShowcaseEnquiryFormProps {
  businessName: string;
  whatsappNumber: string;
  submitLabel: string;
  selectLabel: string;
  options: EnquiryFieldSelectOption[];
  defaultOption?: string;
  secondaryFieldLabel?: string;
  secondaryFieldPlaceholder?: string;
  dateLabel?: string;
  theme?: 'dark' | 'light';
  accentClassName?: string;
  buttonClassName?: string;
  cardClassName?: string;
  successHeadline?: string;
}

export function ShowcaseEnquiryForm({
  businessName,
  whatsappNumber,
  submitLabel,
  selectLabel,
  options,
  defaultOption,
  secondaryFieldLabel = 'Preferred date',
  secondaryFieldPlaceholder = 'e.g. This Saturday morning',
  dateLabel,
  theme = 'light',
  buttonClassName = 'bg-neutral-950 text-white hover:bg-neutral-800',
  cardClassName = '',
  successHeadline = 'Enquiry received',
}: ShowcaseEnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedOption, setSelectedOption] = useState(
    defaultOption || options[0]?.value || '',
  );
  const [extraNote, setExtraNote] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const isDark = theme === 'dark';

  const inputBase = isDark
    ? 'w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-400 focus:border-white focus:outline-none'
    : 'w-full border border-black/15 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none';

  const labelBase = isDark
    ? 'block text-[11px] font-semibold tracking-[0.14em] text-neutral-300 uppercase mb-1.5'
    : 'block text-[11px] font-semibold tracking-[0.14em] text-neutral-600 uppercase mb-1.5';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    const digits = phone.replace(/\D/g, '').replace(/^(91|0)/, '');

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const whatsappPrefill = `Hello ${businessName}, my name is ${name || 'a visitor'}. Enquiry for: ${selectedOption}${
    extraNote ? ` (${extraNote})` : ''
  }. Phone: ${phone || 'N/A'}.`;

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-xl border p-6 ${
          isDark
            ? 'border-white/15 bg-white/5 text-white'
            : 'border-black/10 bg-white text-neutral-900'
        } ${cardClassName}`}
      >
        <div className="mb-3 flex items-center gap-2 text-emerald-600">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span className="text-xs font-bold tracking-wider uppercase">
            Request noted
          </span>
        </div>
        <h3 className="text-xl font-semibold">{successHeadline}</h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isDark ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          Thank you, <strong>{name}</strong>. Your request for{' '}
          <strong>{selectedOption}</strong> is ready — tap below to send it
          directly to our WhatsApp desk for quick confirmation.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(whatsappNumber, whatsappPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setExtraNote('');
            }}
            className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
              isDark
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-black/20 text-neutral-900 hover:bg-black/5'
            }`}
          >
            Reset form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`space-y-4 ${cardClassName}`}
    >
      <div>
        <label htmlFor={`name-${businessName}`} className={labelBase}>
          Your Name
        </label>
        <input
          id={`name-${businessName}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          aria-invalid={Boolean(errors.name)}
          className={`${inputBase} rounded-lg`}
        />
        {errors.name ? (
          <p className="mt-1 text-xs font-medium text-rose-500" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={`phone-${businessName}`} className={labelBase}>
          Mobile Number
        </label>
        <input
          id={`phone-${businessName}`}
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="10-digit mobile (e.g. 98000 00000)"
          aria-invalid={Boolean(errors.phone)}
          className={`${inputBase} rounded-lg`}
        />
        {errors.phone ? (
          <p className="mt-1 text-xs font-medium text-rose-500" role="alert">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={`option-${businessName}`} className={labelBase}>
          {selectLabel}
        </label>
        <select
          id={`option-${businessName}`}
          value={selectedOption}
          onChange={(e) => setSelectedOption(e.target.value)}
          className={`${inputBase} rounded-lg ${
            isDark ? 'bg-neutral-900 text-white' : ''
          }`}
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-white text-neutral-900"
            >
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`note-${businessName}`} className={labelBase}>
          {dateLabel || secondaryFieldLabel}
        </label>
        <input
          id={`note-${businessName}`}
          type="text"
          value={extraNote}
          onChange={(e) => setExtraNote(e.target.value)}
          placeholder={secondaryFieldPlaceholder}
          className={`${inputBase} rounded-lg`}
        />
      </div>

      <button
        type="submit"
        className={`flex min-h-[48px] w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold tracking-wide transition ${buttonClassName}`}
      >
        {submitLabel}
      </button>

      <p
        className={`text-[11px] leading-relaxed ${
          isDark ? 'text-neutral-400' : 'text-neutral-500'
        }`}
      >
        Submit your details for an instant WhatsApp summary or reception desk
        callback.
      </p>
    </form>
  );
}
