import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { CourseLedgerClient } from '@/components/coaching/CourseLedgerClient';

export const metadata: Metadata = {
  title: 'Courses & 2026–27 Fee Ledger',
  description:
    'Transparent printed annual tuition, 0% EMI schedules, S96-SAT scholarship waiver brackets up to 90%, and full syllabus modules for JEE, NEET UG, and Class 9–10 Foundation in Kota.',
};

export default function CoachingCoursesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b-2 border-[#0B192C] pb-6">
        <p className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.14em] text-[#123F7A] uppercase">
          ACADEMIC PROGRAMS · 2026–27 FEE LEDGER
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coach-display)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0B192C]">
          Courses, Printed Tuition &amp; S96-SAT Waivers
        </h1>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#445368] sm:text-base">
          Every classroom cohort at {COACHING_DATA.brand.name} is strictly
          capped at 36 students. Printed annual fees include all 18-booklet
          problem archives, CBT/OMR testing labs, and daily HOD doubt desks.
        </p>
      </div>

      <div className="mt-8">
        <CourseLedgerClient showScholarshipBrackets />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#0B192C]/20 bg-white p-6">
        <div>
          <p className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#C23424] uppercase">
            UNSURE WHICH TRACK FITS YOUR CURRENT PREPARATION?
          </p>
          <p className="mt-1 font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
            Book a Free Diagnostic Sitting &amp; S96-SAT Evaluation
          </p>
        </div>
        <Link
          href="/coaching/admissions#scholarship-form"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#C23424] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#A6281A]"
        >
          <span>Register for S96-SAT</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
