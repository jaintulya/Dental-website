'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Calendar } from 'lucide-react';
import {
  dentalTreatments,
  dentistClinic,
  treatmentCategories,
  type TreatmentCategory,
} from '@/data/dentist';
import { useDentalBooking } from './DentalBookingContext';

type FilterValue = 'All' | TreatmentCategory;

export function TreatmentsDirectoryClient() {
  const { openBooking } = useDentalBooking();
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('All');

  const filtered =
    selectedCategory === 'All'
      ? dentalTreatments
      : dentalTreatments.filter((t) => t.category === selectedCategory);

  return (
    <div className="bg-[#F4F7F5]">
      {/* Masthead */}
      <section className="border-b border-[#CCD6D1] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/dentist"
            className="inline-flex min-h-11 items-center gap-1.5 font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#425A53] hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Toothwright Overview
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#135E4B]">
                {dentistClinic.coordinates}
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-dental-display)] text-[clamp(2.25rem,4.6vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#0D241E]">
                Treatments &amp; ₹ Fee Ledger
              </h1>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#425A53] lg:col-span-4 lg:text-right">
              Every procedure at Plot 19, E-3 Quarter is performed personally by
              Dr. Nalin Deshmukh or Dr. Kavya Deshmukh with published fee
              ranges.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter treatments by specialty"
            className="mt-9 flex flex-wrap gap-2"
          >
            {(['All', ...treatmentCategories] as FilterValue[]).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-11 border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B] ${
                    active
                      ? 'border-[#0D241E] bg-[#0D241E] text-[#F4F7F5]'
                      : 'border-[#CCD6D1] bg-[#FFFFFF] text-[#0D241E] hover:border-[#135E4B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hairline Ledger */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="divide-y divide-[#CCD6D1] border-y border-[#CCD6D1]">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-start"
              >
                <div className="flex items-center gap-3 lg:col-span-2 lg:flex-col lg:items-start lg:gap-1">
                  <span className="font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#135E4B] tabular-nums">
                    PROC {item.code}
                  </span>
                  <span className="font-[family-name:var(--font-dental-mono)] text-[11px] uppercase tracking-[0.12em] text-[#425A53]">
                    {item.category}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="font-[family-name:var(--font-dental-display)] text-2xl font-medium tracking-[-0.02em] text-[#0D241E]">
                    <Link
                      href={`/dentist/treatments/${item.slug}`}
                      className="inline-flex items-center gap-1.5 hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#135E4B]"
                        aria-hidden="true"
                      />
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#425A53]">
                    {item.summary}
                  </p>
                  <p className="mt-3 font-[family-name:var(--font-dental-mono)] text-xs text-[#425A53]">
                    Lead Specialist: <span className="text-[#0D241E]">{item.leadDoctor}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:flex-col lg:items-end lg:text-right">
                  <div>
                    <p className="font-[family-name:var(--font-dental-mono)] text-base font-semibold text-[#0D241E] tabular-nums">
                      {item.feeRange}
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-dental-mono)] text-xs text-[#425A53] tabular-nums">
                      {item.duration} · {item.visits}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href={`/dentist/treatments/${item.slug}`}
                      className="inline-flex min-h-11 items-center border border-[#CCD6D1] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#0D241E] transition-colors hover:bg-[#E6ECE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                    >
                      View Dossier
                    </Link>
                    <button
                      type="button"
                      onClick={() => openBooking({ treatment: item.name })}
                      className="inline-flex min-h-11 items-center gap-1.5 bg-[#135E4B] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D4738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      Book Slot
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
