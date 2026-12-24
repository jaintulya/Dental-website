'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Droplets } from 'lucide-react';
import {
  SPA_DATA,
  SPA_DURATIONS,
  SPA_INTENTIONS,
  formatInr,
  type SpaDurationMins,
  type SpaIntention,
} from '@/data/spa';

interface TherapyMenuSectionProps {
  compactHeader?: boolean;
}

export function TherapyMenuSection({ compactHeader = false }: TherapyMenuSectionProps) {
  const [selectedDuration, setSelectedDuration] = useState<SpaDurationMins>(90);
  const [activeIntention, setActiveIntention] = useState<'All' | SpaIntention>('All');

  const filteredTreatments =
    activeIntention === 'All'
      ? SPA_DATA.treatments
      : SPA_DATA.treatments.filter((item) => item.intentions.includes(activeIntention));

  return (
    <section
      id="ritual-ledger"
      aria-labelledby="ritual-ledger-heading"
      className="bg-[#F2EDE4] text-[#1E2520] py-20 sm:py-28 border-t border-[#1E2520]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Interactive Duration Toggle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-[#1E2520]/15">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8C4A27]">
              {compactHeader ? 'Complete Sanctuary Ledger' : 'Printed Therapy Brochure'}
            </p>
            <h2
              id="ritual-ledger-heading"
              className="font-[family-name:var(--font-spa-display)] text-3xl sm:text-5xl tracking-[-0.015em] leading-[1.12] text-[#1E2520]"
            >
              Rituals by Duration &amp; Intention
            </h2>
            <p className="font-[family-name:var(--font-spa-serif)] italic text-lg sm:text-xl text-[#515B53] max-w-2xl leading-relaxed">
              Select your preferred sitting length to inspect live sanctuary tariffs. Every appointment includes a warm vetiver foot wash, private rain shower, and unbilled courtyard tea.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end gap-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#515B53]">
              <Clock className="h-3.5 w-3.5 text-[#8C4A27]" aria-hidden="true" />
              <span>Sitting Duration</span>
            </span>
            <div
              role="group"
              aria-label="Select ritual duration"
              className="inline-flex rounded-full border border-[#1E2520]/20 bg-[#E7E0D3] p-1"
            >
              {SPA_DURATIONS.map((mins) => {
                const active = selectedDuration === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setSelectedDuration(mins)}
                    aria-pressed={active}
                    className={`rounded-full px-4 sm:px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A27] ${
                      active
                        ? 'bg-[#1B241E] text-[#F3EFE8]'
                        : 'text-[#1E2520] hover:text-[#8C4A27]'
                    }`}
                  >
                    {mins} min
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Intention Filter Row */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#1E2520]/10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter rituals by intention">
            {SPA_INTENTIONS.map((intention) => {
              const active = activeIntention === intention;
              return (
                <button
                  key={intention}
                  type="button"
                  onClick={() => setActiveIntention(intention)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A27] ${
                    active
                      ? 'bg-[#8C4A27] text-[#F2EDE4]'
                      : 'border border-[#1E2520]/15 bg-transparent text-[#515B53] hover:border-[#8C4A27] hover:text-[#1E2520]'
                  }`}
                >
                  {intention}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#515B53] tabular-nums">
            Showing <span className="font-bold text-[#1E2520]">{filteredTreatments.length}</span> rituals at{' '}
            <span className="font-bold text-[#1E2520]">{selectedDuration} min</span>
          </p>
        </div>

        {/* Printed Ledger Rows */}
        <div className="divide-y divide-[#1E2520]/15">
          {filteredTreatments.map((treatment) => {
            const activeOption =
              treatment.durations.find((d) => d.mins === selectedDuration) ?? treatment.durations[0];

            return (
              <motion.article
                key={treatment.slug}
                layout
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
              >
                {/* Index & Metadata */}
                <div className="lg:col-span-2 flex lg:flex-col items-baseline lg:items-start gap-3">
                  <span className="font-[family-name:var(--font-spa-display)] text-2xl text-[#8C4A27] tabular-nums">
                    {treatment.code}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#515B53]">
                      {treatment.primaryCategory}
                    </span>
                    <span className="text-[#515B53]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#515B53]">
                      {treatment.pressure} Pressure
                    </span>
                  </div>
                </div>

                {/* Title, Subtitle & Botanical Blend */}
                <div className="lg:col-span-6 space-y-2.5">
                  <h3 className="font-[family-name:var(--font-spa-display)] text-2xl sm:text-[1.75rem] tracking-[-0.01em] text-[#1E2520]">
                    <Link
                      href={`/spa/treatments/${treatment.slug}`}
                      className="hover:text-[#8C4A27] transition-colors"
                    >
                      {treatment.title}
                    </Link>
                  </h3>
                  <p className="font-[family-name:var(--font-spa-serif)] italic text-lg text-[#515B53]">
                    {treatment.subtitle}
                  </p>
                  <p className="text-sm text-[#515B53] leading-relaxed pt-1">
                    {activeOption.ritualNote}
                  </p>
                  <p className="inline-flex items-start gap-2 pt-1 text-xs text-[#515B53]">
                    <Droplets className="h-3.5 w-3.5 text-[#8C4A27] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{treatment.botanicalBlend}</span>
                  </p>
                </div>

                {/* Live Tariff & Actions */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-4 pt-2 lg:pt-0">
                  <div className="lg:text-right">
                    <p className="font-[family-name:var(--font-spa-display)] text-3xl text-[#1E2520] tabular-nums">
                      {formatInr(activeOption.priceInr)}
                    </p>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#515B53] tabular-nums mt-0.5">
                      {activeOption.mins} Minutes · Inclusive of Steam &amp; Tea
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/spa/treatments/${treatment.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#8C4A27] hover:text-[#1E2520] transition-colors"
                    >
                      <span>Ritual Dossier</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/spa/booking?ritual=${treatment.slug}&duration=${activeOption.mins}`}
                      className="inline-flex items-center justify-center rounded-full bg-[#1B241E] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F3EFE8] transition-colors hover:bg-[#8C4A27]"
                    >
                      Reserve
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
