'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import {
  bookingTimeSlots,
  dentalTreatments,
  dentistClinic,
} from '@/data/dentist';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { useModalFocus } from '@/lib/use-modal-focus';
import { useDentalBooking } from './DentalBookingContext';

interface FormState {
  fullName: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  treatment?: string;
}

const TREATMENT_OPTIONS = [
  'Initial Specialist Consultation (₹600)',
  ...dentalTreatments.map((t) => t.name),
];

function BookingDrawerContent({
  initialTreatment,
  initialTimeSlot,
  closeBooking,
}: {
  initialTreatment: string;
  initialTimeSlot: string;
  closeBooking: () => void;
}) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    treatment: initialTreatment,
    preferredDate: '',
    timeSlot: initialTimeSlot,
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(state: FormState): FormErrors {
    const next: FormErrors = {};
    if (state.fullName.trim().length < 2) {
      next.fullName = 'Please enter the patient’s full name.';
    }
    const digits = state.phone.replace(/\D/g, '');
    const normalized =
      digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!state.treatment.trim()) {
      next.treatment = 'Please choose a consultation or treatment type.';
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  const whatsappSummary = [
    `Hello ${dentistClinic.brand},`,
    `I would like to confirm a chair appointment.`,
    `Patient: ${form.fullName.trim() || 'New Patient'}`,
    `Mobile: ${form.phone.trim() || 'Not provided'}`,
    `Procedure: ${form.treatment}`,
    `Preferred Date: ${form.preferredDate || 'Next available specialist slot'}`,
    `Session: ${form.timeSlot}`,
    form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppLink(
    dentistClinic.whatsappNumber,
    whatsappSummary,
  );

  if (submitted) {
    return (
      <div className="space-y-6 py-2">
        <div className="border border-[#CCD6D1] bg-[#E6ECE9] p-6">
          <div className="flex items-center gap-3 text-[#135E4B]">
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <p className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.12em]">
              Chair Request Logged
            </p>
          </div>
          <h3 className="mt-3 font-[family-name:var(--font-dental-display)] text-2xl font-medium text-[#0D241E]">
            Thank you, {form.fullName.trim()}.
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#425A53]">
            Our front desk at Plot 19, E-3 Quarter will confirm your exact
            specialist slot with Dr. Nalin or Dr. Kavya Deshmukh within 15
            working minutes.
          </p>

          <dl className="mt-5 divide-y divide-[#CCD6D1] border-y border-[#CCD6D1] text-sm">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#425A53]">Procedure</dt>
              <dd className="text-right font-medium text-[#0D241E]">
                {form.treatment}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#425A53]">Session</dt>
              <dd className="text-right font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#0D241E] tabular-nums">
                {form.timeSlot}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#425A53]">Preferred Date</dt>
              <dd className="text-right font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#0D241E] tabular-nums">
                {form.preferredDate || 'Next available opening'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#425A53]">Mobile</dt>
              <dd className="text-right font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#0D241E] tabular-nums">
                {form.phone}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#135E4B] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D4738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send Summary via WhatsApp
          </a>
          <button
            type="button"
            onClick={closeBooking}
            className="inline-flex min-h-11 w-full items-center justify-center border border-[#CCD6D1] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#0D241E] transition-colors hover:bg-[#E6ECE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
          >
            Return to Practice
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <p className="text-[15px] leading-relaxed text-[#425A53]">
        Direct specialist consultation ({dentistClinic.consultationFee} payable
        at clinic). Includes full exam and printed ₹ fee estimate.
      </p>

      <div>
        <label
          htmlFor="tw-full-name"
          className="block text-sm font-semibold text-[#0D241E]"
        >
          Patient Full Name <span className="text-[#9A2C2C]">*</span>
        </label>
        <input
          id="tw-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          value={form.fullName}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, fullName: e.target.value }));
            if (errors.fullName) {
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }
          }}
          placeholder="e.g., Ritu Shrivastava"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'tw-name-err' : undefined}
          className="mt-1.5 w-full border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0D241E] placeholder:text-[#425A53]/70 focus:border-[#135E4B] focus:outline-none"
        />
        {errors.fullName && (
          <p
            id="tw-name-err"
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#9A2C2C]"
          >
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="tw-phone"
          className="block text-sm font-semibold text-[#0D241E]"
        >
          Mobile Number (India) <span className="text-[#9A2C2C]">*</span>
        </label>
        <input
          id="tw-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={form.phone}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, phone: e.target.value }));
            if (errors.phone) {
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
          placeholder="10-digit mobile e.g. 98000 00101"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'tw-phone-err' : undefined}
          className="mt-1.5 w-full border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0D241E] tabular-nums placeholder:text-[#425A53]/70 focus:border-[#135E4B] focus:outline-none"
        />
        {errors.phone && (
          <p
            id="tw-phone-err"
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#9A2C2C]"
          >
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="tw-treatment"
          className="block text-sm font-semibold text-[#0D241E]"
        >
          Treatment or Consultation <span className="text-[#9A2C2C]">*</span>
        </label>
        <select
          id="tw-treatment"
          name="treatment"
          value={form.treatment}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, treatment: e.target.value }))
          }
          className="mt-1.5 w-full border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0D241E] focus:border-[#135E4B] focus:outline-none"
        >
          {TREATMENT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.treatment && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A2C2C]">
            {errors.treatment}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="tw-date"
            className="block text-sm font-semibold text-[#0D241E]"
          >
            Preferred Date
          </label>
          <div className="relative mt-1.5">
            <input
              id="tw-date"
              name="preferredDate"
              type="date"
              value={form.preferredDate}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  preferredDate: e.target.value,
                }))
              }
              className="w-full border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0D241E] tabular-nums focus:border-[#135E4B] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="tw-slot"
            className="block text-sm font-semibold text-[#0D241E]"
          >
            Chair Session
          </label>
          <select
            id="tw-slot"
            name="timeSlot"
            value={form.timeSlot}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, timeSlot: e.target.value }))
            }
            className="mt-1.5 w-full border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0D241E] focus:border-[#135E4B] focus:outline-none"
          >
            {bookingTimeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="tw-notes"
          className="block text-sm font-semibold text-[#0D241E]"
        >
          Clinical Notes (Optional)
        </label>
        <textarea
          id="tw-notes"
          name="notes"
          rows={3}
          value={form.notes}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, notes: e.target.value }))
          }
          placeholder="Tooth sensitivity, pain duration, or specific questions..."
          className="mt-1.5 w-full border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] text-[#0D241E] placeholder:text-[#425A53]/70 focus:border-[#135E4B] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#135E4B] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D4738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
      >
        <Calendar className="h-4 w-4" aria-hidden="true" />
        Confirm Chair Request
      </button>

      <div className="border-t border-[#CCD6D1] pt-4 text-xs text-[#425A53]">
        <p className="font-[family-name:var(--font-dental-mono)] uppercase tracking-[0.12em]">
          Prefer immediate confirmation?
        </p>
        <div className="mt-2.5 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2 font-semibold text-[#135E4B] transition-colors hover:bg-[#E6ECE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Desk
          </a>
          <a
            href={dentistClinic.phoneHref}
            className="inline-flex min-h-11 items-center gap-1.5 border border-[#CCD6D1] bg-[#FFFFFF] px-3.5 py-2 font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#0D241E] tabular-nums transition-colors hover:bg-[#E6ECE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {dentistClinic.phoneDisplay}
          </a>
        </div>
      </div>
    </form>
  );
}

export function BookingDrawer() {
  const { isOpen, initialTreatment, initialTimeSlot, triggerRef, closeBooking } =
    useDentalBooking();
  const drawerRef = useRef<HTMLDivElement>(null);

  useModalFocus(isOpen, drawerRef, triggerRef, closeBooking);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="toothwright-booking-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeBooking}
            className="fixed inset-0 bg-[#0D241E]/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            ref={drawerRef}
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#CCD6D1] bg-[#F4F7F5] text-[#0D241E] shadow-2xl outline-none"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#CCD6D1] bg-[#E6ECE9] px-6 py-5">
              <div>
                <p className="font-[family-name:var(--font-dental-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[#135E4B]">
                  {dentistClinic.coordinates}
                </p>
                <h2
                  id="toothwright-booking-title"
                  className="mt-1 font-[family-name:var(--font-dental-display)] text-2xl font-medium tracking-[-0.02em] text-[#0D241E]"
                >
                  Reserve a Specialist Chair
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close appointment drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CCD6D1] bg-[#F4F7F5] text-[#0D241E] transition-colors hover:bg-[#0D241E] hover:text-[#F4F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <BookingDrawerContent
                key={`${initialTreatment}::${initialTimeSlot}`}
                initialTreatment={initialTreatment}
                initialTimeSlot={initialTimeSlot}
                closeBooking={closeBooking}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
