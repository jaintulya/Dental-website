import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, CheckCircle2, ClipboardCheck, Users } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { CoachingCounsellingForm } from '@/components/coaching/CoachingCounsellingForm';

export const metadata: Metadata = {
  title: 'Admissions & S96-SAT Scholarship Test (2026–27)',
  description:
    'Register for the Sunday S96-SAT Scholarship Test (up to 90% tuition waiver) and free demo lecture sitting at Sankhya 96 Institute, Kota.',
};

const ADMISSION_STEPS = [
  {
    step: 'STEP 01',
    title: 'Register for Sunday S96-SAT',
    detail:
      'Submit the online admission desk form below (zero test fee) to receive an instant provisional admit slip.',
  },
  {
    step: 'STEP 02',
    title: 'Take the 90-Min Diagnostic Paper',
    detail:
      'Attempt S96-SAT at Academic Block C-14, Kota or via proctored online mode every Sunday at 10:00 AM.',
  },
  {
    step: 'STEP 03',
    title: 'Merit Waiver & HOD Review',
    detail:
      'Receive your scholarship tier (20% to 90% waiver) within 24 hours along with a 1-on-1 HOD diagnostic sheet.',
  },
  {
    step: 'STEP 04',
    title: 'Lock One of 36 Batch Seats',
    detail:
      'Confirm enrollment via annual tuition or 0% monthly EMI before the 36-student hall cap closes.',
  },
] as const;

export default function CoachingAdmissionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b-2 border-[#0B192C] pb-6">
        <p className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.14em] text-[#C23424] uppercase">
          2026–27 ADMISSION CYCLE · STRICTLY 36 STUDENTS PER BATCH
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coach-display)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0B192C]">
          S96-SAT Scholarship Test &amp; Admissions
        </h1>
        <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-[#445368] sm:text-base">
          Admissions into our JEE, NEET UG, and Class 9–10 Foundation cohorts
          are merit-guided through the weekly{' '}
          <strong className="font-semibold text-[#0B192C]">S96-SAT</strong>{' '}
          diagnostic exam, awarding up to 90% tuition waiver.
        </p>
      </div>

      {/* 4-Step Admission Process */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ADMISSION_STEPS.map((item) => (
          <div
            key={item.step}
            className="border border-[#0B192C]/20 bg-white p-5"
          >
            <p className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#123F7A] uppercase">
              {item.step}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-coach-display)] text-lg font-bold text-[#0B192C]">
              {item.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#445368]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Scholarship Brackets Table */}
      <div className="mt-8 border border-[#0B192C]/20 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C]/15 bg-[#0B192C] px-5 py-3 text-white">
          <span className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.12em] uppercase">
            S96-SAT MERIT SCHOLARSHIP BRACKETS (2026–27)
          </span>
          <span className="font-[family-name:var(--font-coach-mono)] text-[11px] text-[#CBD5E1]">
            {COACHING_DATA.brand.satSchedule}
          </span>
        </div>
        <div className="grid divide-y divide-[#0B192C]/15 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {COACHING_DATA.scholarshipBrackets.map((bracket) => (
            <div key={bracket.band} className="p-5">
              <p className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                {bracket.band}
              </p>
              <p className="mt-1 font-[family-name:var(--font-coach-display)] text-2xl font-extrabold text-[#123F7A] tabular-nums">
                {bracket.tuitionWaiver}
              </p>
              <p className="mt-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#0B192C] tabular-nums">
                {bracket.scoreRange}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#445368]">
                {bracket.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Desk + Live Seat Ledger */}
      <section
        id="scholarship-form"
        className="mt-10 grid scroll-mt-24 gap-8 lg:grid-cols-12"
      >
        <div className="border-2 border-[#0B192C] bg-white p-6 sm:p-8 lg:col-span-7">
          <CoachingCounsellingForm />
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="border border-[#0B192C]/20 bg-white p-6">
            <h2 className="font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
              Live 2026–27 Batch Seat Availability
            </h2>
            <div className="mt-4 divide-y divide-[#0B192C]/12">
              {COACHING_DATA.upcomingBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="flex items-center justify-between gap-3 py-3 text-xs"
                >
                  <div>
                    <Link
                      href={`/coaching/courses/${batch.courseSlug}`}
                      className="font-bold text-[#0B192C] hover:text-[#123F7A] hover:underline"
                    >
                      {batch.batchCode} · {batch.track}
                    </Link>
                    <p className="mt-0.5 font-[family-name:var(--font-coach-mono)] text-[11px] text-[#445368] tabular-nums">
                      Starts {batch.startDate}
                    </p>
                  </div>
                  <span className="shrink-0 bg-[#FCECEB] px-2.5 py-1 font-[family-name:var(--font-coach-mono)] font-semibold text-[#A82A1C] tabular-nums">
                    {String(batch.seatsRemaining).padStart(2, '0')} /{' '}
                    {batch.seatsTotal}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#0B192C]/20 bg-white p-6">
            <h2 className="font-[family-name:var(--font-coach-display)] text-lg font-bold text-[#0B192C]">
              Documents Required for Enrollment
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs text-[#445368]">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>
                  2 passport-size student photographs &amp; school ID / Aadhaar
                  copy
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ClipboardCheck
                  size={15}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>
                  Latest Class 9–12 report card or previous JEE / NEET scorecard
                  (for dropper batches)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Calendar
                  size={15}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>
                  S96-SAT Scholarship Merit Certificate (if availing 20%–90%
                  tuition waiver)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Users
                  size={15}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>
                  Parent attendance recommended for the initial 15-minute HOD
                  counselling desk
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
