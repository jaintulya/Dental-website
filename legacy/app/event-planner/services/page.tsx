import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CurtainRevealFrame } from '@/components/event-planner/CurtainRevealFrame';
import { SERVICE_DISCIPLINES, ZAROKAAR_BRAND } from '@/data/event-planner';

export const metadata: Metadata = {
  title: 'Production Disciplines & Services',
  description:
    'Architectural mandaps, concert-grade Sangeet production, cold-chain floristry, multi-day guest hospitality, and executive corporate galas by Zarokaar Celebrations.',
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FBF7F0]">
      {/* Royal Burgundy Header */}
      <section className="border-b border-[#D4A84F]/25 bg-[#220C10] py-16 text-[#FAF3E8] sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D4A84F] uppercase">
            Six In-House Production Disciplines
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-events-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.06] text-[#FAF3E8]">
            Architecture, Floristry &amp; Precision Show-Calling
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.78] text-[#D7C3C6]">
            Backed by our 18,000 sq ft carpentry and botanical workshop in Shamla Hills,
            Zarokaar delivers every scenic structure, textile, and guest itinerary
            under one unified production ledger.
          </p>
        </div>
      </section>

      {/* Six Disciplines */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="space-y-20">
          {SERVICE_DISCIPLINES.map((discipline, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={discipline.number}
                className="grid items-center gap-8 border-b border-[#7A2032]/15 pb-18 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={
                    reversed ? 'lg:order-2 lg:col-span-6' : 'lg:col-span-6'
                  }
                >
                  <CurtainRevealFrame>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#7A2032]/20 bg-[#F2EAE0]">
                      <Image
                        src={discipline.image}
                        alt={discipline.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </CurtainRevealFrame>
                </div>

                <div
                  className={
                    reversed ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'
                  }
                >
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2032] uppercase">
                    {discipline.number} · {discipline.subtitle}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-events-display)] text-2xl leading-[1.15] text-[#1F1315] sm:text-3xl">
                    {discipline.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.78] text-[#5E4A4E]">
                    {discipline.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-6 border-y border-[#7A2032]/15 py-4 text-xs">
                    <div>
                      <span className="block font-semibold tracking-[0.16em] text-[#7A2032] uppercase">
                        Starting Investment
                      </span>
                      <span className="mt-1 block font-semibold tabular-nums text-[#1F1315]">
                        {discipline.startingBudget}
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold tracking-[0.16em] text-[#7A2032] uppercase">
                        Typical Scale
                      </span>
                      <span className="mt-1 block font-semibold tabular-nums text-[#1F1315]">
                        {discipline.guestBand}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#1F1315]">
                    {discipline.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#7A2032]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border border-[#D4A84F]/40 bg-[#220C10] p-8 text-[#FAF3E8] sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4A84F] uppercase">
              {ZAROKAAR_BRAND.seasonDocket}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-2xl text-[#FAF3E8] sm:text-3xl">
              Commission a Custom Spatial Proposal
            </h2>
          </div>
          <Link
            href="/event-planner/contact"
            className="inline-flex min-h-[50px] shrink-0 items-center gap-2.5 bg-[#D4A84F] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8]"
          >
            <span>Request Consultation</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
