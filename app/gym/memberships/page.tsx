'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, HelpCircle } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';

const MEMBERSHIP_FAQS = [
  {
    q: 'Can I pause my membership during outstation work travel?',
    a: 'Yes — quarterly memberships include up to 14 freeze days and annual plans include up to 45 days cleanly tracked from the front desk.',
  },
  {
    q: 'Is an onboarding assessment mandatory before small-group classes?',
    a: 'All new members start with one 45-minute mobility & baseline session with Coach Vikram’s team so weights and movements match your body safely.',
  },
  {
    q: 'Do you lock members into annual auto-renewal contracts?',
    a: 'Never. Monthly and quarterly plans run on transparent upfront billing with zero cancellation penalties or hidden initiation fees.',
  },
];

export default function GymMembershipsClientPage() {
  const [cycle, setCycle] = useState<'monthly' | 'quarterly' | 'annual'>(
    'quarterly',
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.22em] text-[#C8F135] uppercase">
            02 / Plans & Tariffs
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-5xl text-white sm:text-7xl">
            MEMBERSHIP COMPARISON
          </h1>
          <p className="mt-3 max-w-xl text-sm text-neutral-300">
            Transparent membership rates in INR. Toggle between Monthly, Quarterly,
            and Annual billing to compare options.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['monthly', 'quarterly', 'annual'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCycle(item)}
              className={`min-h-[42px] px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase transition ${
                cycle === item
                  ? 'bg-[#C8F135] text-[#09090B]'
                  : 'border border-white/20 text-neutral-300 hover:border-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {GYM_DATA.tiers.map((tier) => (
          <div
            key={tier.id}
            className={`flex flex-col justify-between border p-8 ${
              tier.popular
                ? 'border-[#C8F135] bg-[#161912]'
                : 'border-white/15 bg-[#111114]'
            }`}
          >
            <div>
              <h2 className="font-[family-name:var(--font-gym-display)] text-4xl text-white">
                {tier.name}
              </h2>
              <p className="mt-2 text-sm text-neutral-400">{tier.tagline}</p>
              <div className="my-6 border-y border-white/10 py-5">
                <p className="font-[family-name:var(--font-gym-display)] text-5xl text-[#C8F135]">
                  ₹{tier.pricing[cycle].toLocaleString('en-IN')}
                </p>
                <p className="mt-1 font-mono text-xs text-neutral-400 uppercase">
                  Billed {cycle}
                </p>
              </div>

              <ul className="space-y-3 text-sm text-neutral-200">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-[#C8F135]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/gym/contact"
              className={`mt-8 flex min-h-[48px] items-center justify-center text-xs font-extrabold tracking-widest uppercase transition ${
                tier.popular
                  ? 'bg-[#C8F135] text-[#09090B] hover:bg-white'
                  : 'border border-white/25 text-white hover:border-[#C8F135] hover:text-[#C8F135]'
              }`}
            >
              {tier.ctaLabel}
            </Link>
          </div>
        ))}
      </div>

      <section className="mt-20 border-t border-white/10 pt-14">
        <div className="flex items-center gap-2 font-mono text-xs text-[#C8F135] uppercase">
          <HelpCircle size={15} />
          <span>Membership Policy FAQ</span>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {MEMBERSHIP_FAQS.map((faq) => (
            <div key={faq.q} className="border border-white/10 bg-[#141417] p-6">
              <h3 className="text-base font-semibold text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
