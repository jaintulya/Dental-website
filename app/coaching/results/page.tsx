import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { ResultsWallClient } from '@/components/coaching/ResultsWallClient';

export const metadata: Metadata = {
  title: 'Verified Results Ledger (2023–2025)',
  description:
    'Multi-year verified classroom results from Sankhya 96 Institute, Kota across JEE Advanced, JEE Main, and NEET UG cohorts (2023, 2024, 2025).',
};

export default function CoachingResultsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b-2 border-[#0B192C] pb-6">
        <p className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.14em] text-[#123F7A] uppercase">
          AUDITED COHORT OUTCOMES · 2023–2025
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coach-display)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0B192C]">
          Verified Results Ledger
        </h1>
        <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-[#445368] sm:text-base">
          Every rank listed below belongs to a full-year Kota classroom student
          enrolled in a strictly capped 36-seat cohort at{' '}
          {COACHING_DATA.brand.name}. Filter by examination and cohort year to
          inspect scores and batch codes.
        </p>
      </div>

      <div className="mt-8">
        <ResultsWallClient />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-2 border-[#0B192C] bg-white p-6">
        <div>
          <p className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#123F7A] uppercase">
            JOIN THE 2026–27 KOTA COHORT
          </p>
          <p className="mt-1 font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
            Take the Sunday S96-SAT Scholarship Test (Up to 90% Tuition Waiver)
          </p>
        </div>
        <Link
          href="/coaching/admissions#scholarship-form"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#C23424] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#A6281A]"
        >
          <span>Book Scholarship Test</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
