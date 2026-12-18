import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { EVENT_PLANNER_DATA } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export const metadata: Metadata = {
  title: 'Wedding & Event Packages | Utsav Events & Weddings, Bhopal',
  description:
    'Transparent starting packages for Haldi & Mehendi, 2-day wedding decor & production, and destination palace weddings in MP.',
};

export default function EventPackagesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#C59B43]/35 pb-8">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
          03 / Investment &amp; Pricing Guide
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(2rem,4vw,3.25rem)] leading-tight text-[#231B17]">
          Transparent Starting Packages
        </h1>
        <p className="mt-3 max-w-[62ch] text-base text-[#73645A]">
          Every package is itemised line-by-line before signing — with zero
          hidden vendor commissions or surprise day-of charges.
        </p>
      </div>

      <div className="mt-12 grid gap-7 lg:grid-cols-3">
        {EVENT_PLANNER_DATA.packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`flex flex-col justify-between border p-7 ${
              pkg.popular
                ? 'border-[#8C2332] bg-[#231B17] text-[#FCF9F4]'
                : 'border-[#C59B43]/40 bg-white text-[#231B17]'
            }`}
          >
            <div>
              <p
                className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
                  pkg.popular ? 'text-[#E6C97E]' : 'text-[#8C2332]'
                }`}
              >
                {pkg.tier}
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-events-display)] text-2xl">
                {pkg.name}
              </h2>
              <div className="mt-4 border-y border-[#C59B43]/30 py-4">
                <p
                  className={`text-[11px] font-semibold tracking-wider uppercase ${
                    pkg.popular ? 'text-[#F3ECE1]/70' : 'text-[#73645A]'
                  }`}
                >
                  Starting from
                </p>
                <p
                  className={`mt-1 font-[family-name:var(--font-events-display)] text-3xl tabular-nums ${
                    pkg.popular ? 'text-[#E6C97E]' : 'text-[#8C2332]'
                  }`}
                >
                  ₹{pkg.startingPriceInr.toLocaleString('en-IN')}
                </p>
                <p
                  className={`mt-1.5 text-xs ${
                    pkg.popular ? 'text-[#F3ECE1]/75' : 'text-[#73645A]'
                  }`}
                >
                  {pkg.idealFor}
                </p>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className={`mt-0.5 shrink-0 ${
                        pkg.popular ? 'text-[#C59B43]' : 'text-[#8C2332]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={
                        pkg.popular ? 'text-[#F3ECE1]/90' : 'text-[#231B17]/85'
                      }
                    >
                      {h}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildWhatsAppLink(
                EVENT_PLANNER_DATA.whatsappNumber,
                `Hello Utsav Events, I would like an itemised quote for ${pkg.name}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-7 flex min-h-[46px] items-center justify-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                pkg.popular
                  ? 'bg-[#C59B43] text-[#231B17] hover:bg-[#FCF9F4]'
                  : 'bg-[#8C2332] text-[#FCF9F4] hover:bg-[#231B17]'
              }`}
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>Request Itemised Quote</span>
            </a>
          </div>
        ))}
      </div>

      {/* Frequently Asked Questions */}
      <section className="mt-16 border-t border-[#C59B43]/35 pt-14">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
          Planning Clarity
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-3xl text-[#231B17]">
          Frequently Asked Questions
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EVENT_PLANNER_DATA.faqs.map((faq) => (
            <div
              key={faq.question}
              className="border border-[#C59B43]/35 bg-white p-6"
            >
              <h3 className="font-[family-name:var(--font-events-display)] text-lg text-[#231B17]">
                {faq.question}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#73645A]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 border border-[#C59B43]/40 bg-[#F3ECE1] p-7 sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="font-[family-name:var(--font-events-display)] text-2xl text-[#231B17]">
              Need a decor-only or custom corporate proposal?
            </h3>
            <p className="mt-1 text-sm text-[#73645A]">
              Share your venue name and guest count for a tailored 48-hour
              estimate.
            </p>
          </div>
          <Link
            href="/event-planner/contact"
            className="mt-4 inline-flex min-h-[46px] items-center bg-[#8C2332] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase transition hover:bg-[#231B17] sm:mt-0"
          >
            Book Studio Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
