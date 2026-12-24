'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { formatInr, GYM_DATA } from '@/data/gym';

type Cadence = 'monthly' | 'quarterly' | 'annual';

const CADENCE_OPTIONS: {
  id: Cadence;
  label: string;
  months: number;
  badge?: string;
}[] = [
  { id: 'monthly', label: 'Monthly', months: 1 },
  { id: 'quarterly', label: 'Quarterly', months: 3, badge: 'SAVE ~11%' },
  { id: 'annual', label: 'Annual', months: 12, badge: 'BEST RATE' },
];

const SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
};

export function MembershipCalculator() {
  const [cadence, setCadence] = useState<Cadence>('quarterly');
  const [includePt, setIncludePt] = useState(false);

  const selectedMeta =
    CADENCE_OPTIONS.find((c) => c.id === cadence) ?? CADENCE_OPTIONS[1];

  const ptCost =
    cadence === 'monthly'
      ? GYM_DATA.ptAddOn.monthlyRate
      : cadence === 'quarterly'
        ? GYM_DATA.ptAddOn.quarterlyRate
        : GYM_DATA.ptAddOn.annualRate;

  return (
    <div className="space-y-8">
      {/* Control Bar */}
      <div className="flex flex-col gap-5 border border-[#F4F3EE]/12 bg-[#141518] p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Cadence Switcher with layoutId */}
        <div
          role="tablist"
          aria-label="Membership billing cadence"
          className="inline-flex flex-wrap gap-1.5 border border-[#F4F3EE]/12 bg-[#09090B] p-1"
        >
          {CADENCE_OPTIONS.map((option) => {
            const active = cadence === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCadence(option.id)}
                className={`relative flex min-h-[42px] items-center gap-2 px-4 py-2 font-[family-name:var(--font-gym-mono)] text-[11px] font-bold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B] ${
                  active
                    ? 'text-[#09090B]'
                    : 'text-[#9EA3AE] hover:text-[#F4F3EE]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="membership-cadence-pill"
                    transition={SPRING}
                    className="absolute inset-0 bg-[#FF521B]"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
                {option.badge && (
                  <span
                    className={`relative z-10 hidden text-[9px] sm:inline ${
                      active ? 'text-[#09090B]/80' : 'text-[#FF521B]'
                    }`}
                  >
                    · {option.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 1-on-1 Coaching Add-On Toggle */}
        <div className="flex items-center justify-between gap-4 border border-[#F4F3EE]/12 bg-[#09090B] px-4 py-3 lg:justify-end">
          <div>
            <p className="font-[family-name:var(--font-gym-mono)] text-[11px] font-bold tracking-[0.14em] text-[#F4F3EE] uppercase">
              {GYM_DATA.ptAddOn.label}
            </p>
            <p className="text-xs text-[#9EA3AE]">{GYM_DATA.ptAddOn.detail}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={includePt}
            aria-label="Toggle 1-on-1 Coaching Add-On"
            onClick={() => setIncludePt((prev) => !prev)}
            className={`relative flex h-7 w-13 shrink-0 items-center border p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B] ${
              includePt
                ? 'justify-end border-[#FF521B] bg-[#FF521B]'
                : 'justify-start border-[#F4F3EE]/25 bg-[#141518]'
            }`}
          >
            <motion.span
              layout
              transition={SPRING}
              className={`h-5 w-5 ${includePt ? 'bg-[#09090B]' : 'bg-[#F4F3EE]'}`}
            />
          </button>
        </div>
      </div>

      {/* Tier Matrix */}
      <div className="grid gap-6 lg:grid-cols-3">
        {GYM_DATA.tiers.map((tier) => {
          const baseTotal = tier.pricing[cadence];
          const total = baseTotal + (includePt ? ptCost : 0);
          const perMonth = Math.round(total / selectedMeta.months);

          const fullMonthlyRef =
            (tier.pricing.monthly +
              (includePt ? GYM_DATA.ptAddOn.monthlyRate : 0)) *
            selectedMeta.months;
          const savings = Math.max(0, fullMonthlyRef - total);

          const planParam = `${tier.name} (${selectedMeta.label}${includePt ? ' + 8 PT' : ''})`;

          return (
            <article
              key={tier.id}
              className={`flex flex-col justify-between border p-6 sm:p-7 ${
                tier.popular
                  ? 'border-[#FF521B] bg-[#141518]'
                  : 'border-[#F4F3EE]/12 bg-[#141518]/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-gym-mono)] text-[11px] font-bold tracking-[0.18em] text-[#FF521B] uppercase tabular-nums">
                    TIER {tier.index}
                  </span>
                  {tier.popular && (
                    <span className="bg-[#FF521B] px-2.5 py-0.5 font-[family-name:var(--font-gym-mono)] text-[10px] font-bold tracking-[0.14em] text-[#09090B] uppercase">
                      MOST CHOSEN
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.02em] text-[#F4F3EE] uppercase">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9EA3AE]">
                  {tier.tagline}
                </p>

                {/* Live Price Readout */}
                <div className="mt-6 border-y border-[#F4F3EE]/12 py-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-[family-name:var(--font-gym-mono)] text-3xl font-bold tracking-tight text-[#F4F3EE] tabular-nums sm:text-4xl">
                      {formatInr(perMonth)}
                    </span>
                    <span className="font-[family-name:var(--font-gym-mono)] text-xs text-[#9EA3AE] uppercase">
                      / MONTH
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-gym-mono)] text-[11px] text-[#9EA3AE] tabular-nums">
                    <span>
                      BILLED {formatInr(total)} ({selectedMeta.label.toUpperCase()})
                    </span>
                    {savings > 0 && (
                      <span className="font-semibold text-[#FF521B]">
                        SAVE {formatInr(savings)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Feature List */}
                <ul className="mt-6 space-y-3 text-sm text-[#F4F3EE]/90">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[#FF521B]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {includePt && (
                    <li className="flex items-start gap-2.5 font-medium text-[#FF521B]">
                      <Check
                        size={15}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[#FF521B]"
                      />
                      <span>+8 Private 1-on-1 Coaching Sessions / Month</span>
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href={`/gym/contact?plan=${encodeURIComponent(planParam)}`}
                  className={`flex min-h-[48px] w-full items-center justify-between px-4 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-bold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B] ${
                    tier.popular
                      ? 'bg-[#FF521B] text-[#09090B] hover:bg-[#F4F3EE]'
                      : 'border border-[#F4F3EE]/25 bg-[#09090B] text-[#F4F3EE] hover:border-[#FF521B] hover:bg-[#FF521B] hover:text-[#09090B]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
