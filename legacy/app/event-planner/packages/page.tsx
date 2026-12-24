import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { BudgetEstimator } from '@/components/event-planner/BudgetEstimator';
import {
  INVESTMENT_TIERS,
  STUDIO_FAQS,
  ZAROKAAR_BRAND,
} from '@/data/event-planner';

export const metadata: Metadata = {
  title: 'Investment Tiers & Budget Estimator',
  description:
    'Transparent starting ₹ investment brackets, interactive celebration scope estimator, and private commission FAQs for Zarokaar Celebrations, Bhopal.',
};

export default function PackagesPage() {
  return (
    <div className="bg-[#FBF7F0]">
      {/* Royal Burgundy Header */}
      <section className="border-b border-[#D4A84F]/25 bg-[#220C10] py-16 text-[#FAF3E8] sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D4A84F] uppercase">
            {ZAROKAAR_BRAND.seasonDocket}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-events-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.06] text-[#FAF3E8]">
            Transparent Production Investment
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.78] text-[#D7C3C6]">
            Every celebration is quoted on a single open-book production ledger—covering
            architectural design, in-house carpentry, cold-chain floristry, lighting,
            and director-led show-calling.
          </p>
        </div>
      </section>

      {/* Three Curated Investment Tiers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {INVESTMENT_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between border p-7 sm:p-8 ${
                  isFeatured
                    ? 'border-[#D4A84F] bg-[#220C10] text-[#FAF3E8]'
                    : 'border-[#7A2032]/20 bg-[#F2EAE0] text-[#1F1315]'
                }`}
              >
                <div>
                  <p
                    className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
                      isFeatured ? 'text-[#D4A84F]' : 'text-[#7A2032]'
                    }`}
                  >
                    {tier.guestBand} · {tier.duration}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-events-display)] text-2xl">
                    {tier.name}
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? 'text-[#D7C3C6]' : 'text-[#5E4A4E]'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <p
                    className={`mt-6 border-y py-4 font-[family-name:var(--font-events-display)] text-3xl tabular-nums ${
                      isFeatured
                        ? 'border-[#D4A84F]/25 text-[#D4A84F]'
                        : 'border-[#7A2032]/15 text-[#1F1315]'
                    }`}
                  >
                    {tier.startingFigure}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm leading-[1.6]">
                    {tier.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <Check
                          size={15}
                          className={`mt-1 shrink-0 ${
                            isFeatured ? 'text-[#D4A84F]' : 'text-[#7A2032]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/event-planner/contact?scope=${encodeURIComponent(
                      tier.name
                    )}&estimate=${encodeURIComponent(tier.startingFigure)}`}
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition ${
                      isFeatured
                        ? 'bg-[#D4A84F] text-[#220C10] hover:bg-[#FAF3E8]'
                        : 'bg-[#7A2032] text-[#FAF3E8] hover:bg-[#220C10]'
                    }`}
                  >
                    <span>Inquire for Dates</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Scope & Guest-Count Budget Estimator */}
      <BudgetEstimator />

      {/* Studio FAQs */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-22 lg:px-10">
        <p className="text-[11px] font-semibold tracking-[0.24em] text-[#7A2032] uppercase">
          Commission Protocol
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-events-display)] text-3xl text-[#1F1315]">
          Frequently Asked Questions
        </h2>

        <dl className="mt-10 divide-y divide-[#7A2032]/20 border-y border-[#7A2032]/20">
          {STUDIO_FAQS.map((faq) => (
            <div key={faq.question} className="py-6">
              <dt className="font-[family-name:var(--font-events-display)] text-xl text-[#1F1315]">
                {faq.question}
              </dt>
              <dd className="mt-3 max-w-[66ch] text-[15px] leading-[1.78] text-[#5E4A4E]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
