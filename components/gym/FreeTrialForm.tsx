'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface FreeTrialFormProps {
  defaultPlan?: string;
  compact?: boolean;
}

interface FormState {
  name: string;
  phone: string;
  goal: string;
  slot: string;
}

const GOALS = [
  'Barbell Strength Block',
  'Hypertrophy & Muscle Density',
  'Metabolic Turf & Engine',
  'Mobility & Joint Resilience',
  'Open Iron Warehouse Access',
];

const SLOTS = [
  'Early Morning (05:30 – 08:30)',
  'Midday Floor (11:00 – 15:00)',
  'Evening Prime (17:30 – 21:30)',
  'Weekend Trial (Sat / Sun Morning)',
];

export function FreeTrialForm({
  defaultPlan,
  compact = false,
}: FreeTrialFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    goal: defaultPlan || GOALS[0],
    slot: SLOTS[0],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) {
      next.name = 'Enter your full name (min 2 characters).';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!values.goal.trim()) {
      next.goal = 'Select a primary training focus.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  const whatsappConfirmUrl = buildWhatsAppLink(
    GYM_DATA.whatsappNumber,
    `Hi Loha 14 Barbell Club (Bay 14, Sector C), I just requested a 45-Min Floor Trial.\nName: ${form.name}\nPhone: ${form.phone}\nFocus: ${form.goal}\nWindow: ${form.slot}`
  );

  if (submitted) {
    return (
      <div className="border border-[#FF521B] bg-[#141518] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-[#FF521B]">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span className="font-[family-name:var(--font-gym-mono)] text-xs font-bold tracking-[0.16em] uppercase">
            FLOOR TRIAL DOCKET LOGGED
          </span>
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.02em] text-[#F4F3EE] uppercase">
          RACK RESERVED FOR {form.name.toUpperCase()}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9EA3AE]">
          Our coaching desk at Bay 14 (Sector C) will confirm your 45-min
          movement screen and barbell session within 30 minutes during floor
          hours.
        </p>

        <dl className="mt-6 grid gap-3 border-y border-[#F4F3EE]/12 py-4 font-[family-name:var(--font-gym-mono)] text-xs sm:grid-cols-2">
          <div>
            <dt className="text-[#9EA3AE] uppercase">FOCUS</dt>
            <dd className="mt-1 text-[#F4F3EE]">{form.goal}</dd>
          </div>
          <div>
            <dt className="text-[#9EA3AE] uppercase">PREFERRED WINDOW</dt>
            <dd className="mt-1 text-[#F4F3EE]">{form.slot}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappConfirmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#FF521B] px-5 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-bold tracking-[0.14em] text-[#09090B] uppercase transition-colors hover:bg-[#F4F3EE]"
          >
            <span>FAST-TRACK ON WHATSAPP</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex min-h-[48px] items-center justify-center border border-[#F4F3EE]/20 bg-[#09090B] px-4 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] text-[#9EA3AE] uppercase transition-colors hover:text-[#F4F3EE]"
          >
            EDIT DETAILS
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#F4F3EE]/12 bg-[#141518] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F3EE]/12 pb-4">
        <div>
          <p className="font-[family-name:var(--font-gym-mono)] text-[11px] font-bold tracking-[0.18em] text-[#FF521B] uppercase">
            COMPLIMENTARY 45-MIN FLOOR TRIAL
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-gym-display)] text-2xl tracking-[0.02em] text-[#F4F3EE] uppercase sm:text-3xl">
            {compact ? 'RESERVE YOUR RACK.' : 'CLAIM YOUR WAREHOUSE PASS.'}
          </h3>
        </div>
        {defaultPlan && (
          <span className="border border-[#FF521B]/50 bg-[#09090B] px-2.5 py-1 font-[family-name:var(--font-gym-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#FF521B] uppercase">
            {defaultPlan}
          </span>
        )}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className={compact ? 'sm:col-span-2' : ''}>
          <label
            htmlFor="gym-trial-name"
            className="block font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#9EA3AE] uppercase"
          >
            Full Name *
          </label>
          <input
            id="gym-trial-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="e.g. Rohan Deshmukh"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'gym-trial-name-error' : undefined}
            className="mt-2 w-full border border-[#F4F3EE]/15 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F3EE] placeholder:text-[#9EA3AE]/60 focus:border-[#FF521B] focus:outline-none"
          />
          {errors.name && (
            <p
              id="gym-trial-name-error"
              role="alert"
              className="mt-1.5 font-[family-name:var(--font-gym-mono)] text-[11px] text-[#FF521B]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className={compact ? 'sm:col-span-2' : ''}>
          <label
            htmlFor="gym-trial-phone"
            className="block font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#9EA3AE] uppercase"
          >
            Mobile / WhatsApp *
          </label>
          <input
            id="gym-trial-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+91 98000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? 'gym-trial-phone-error' : undefined
            }
            className="mt-2 w-full border border-[#F4F3EE]/15 bg-[#09090B] px-3.5 py-3 font-[family-name:var(--font-gym-mono)] text-sm text-[#F4F3EE] placeholder:text-[#9EA3AE]/60 focus:border-[#FF521B] focus:outline-none"
          />
          {errors.phone && (
            <p
              id="gym-trial-phone-error"
              role="alert"
              className="mt-1.5 font-[family-name:var(--font-gym-mono)] text-[11px] text-[#FF521B]"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="gym-trial-goal"
            className="block font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#9EA3AE] uppercase"
          >
            Training Track / Selected Tier
          </label>
          <select
            id="gym-trial-goal"
            value={form.goal}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, goal: e.target.value }))
            }
            className="mt-2 w-full border border-[#F4F3EE]/15 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F3EE] focus:border-[#FF521B] focus:outline-none"
          >
            {defaultPlan && !GOALS.includes(defaultPlan) && (
              <option value={defaultPlan}>{defaultPlan}</option>
            )}
            {GOALS.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="gym-trial-slot"
            className="block font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#9EA3AE] uppercase"
          >
            Preferred Floor Window
          </label>
          <select
            id="gym-trial-slot"
            value={form.slot}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, slot: e.target.value }))
            }
            className="mt-2 w-full border border-[#F4F3EE]/15 bg-[#09090B] px-3.5 py-3 text-sm text-[#F4F3EE] focus:border-[#FF521B] focus:outline-none"
          >
            {SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 flex min-h-[50px] w-full items-center justify-between bg-[#FF521B] px-5 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-bold tracking-[0.16em] text-[#09090B] uppercase transition-colors hover:bg-[#F4F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B]"
      >
        <span>CLAIM 45-MIN FLOOR TRIAL</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>

      <p className="mt-3 font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.1em] text-[#9EA3AE] uppercase">
        NO SALES AMBUSH · CALIBRATED FLOOR TOUR + MOVEMENT SCREEN INCLUDED
      </p>
    </form>
  );
}
