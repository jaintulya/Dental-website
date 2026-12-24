'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calendar, Clock, Users } from 'lucide-react';
import { COACHING_DATA, type CourseTrack } from '@/data/coaching';

type FilterTrack = 'All Tracks' | CourseTrack;

const TRACK_FILTERS: FilterTrack[] = [
  'All Tracks',
  'JEE Main & Adv',
  'NEET UG',
  'Class 9–10 Foundation',
];

interface CourseLedgerClientProps {
  showScholarshipBrackets?: boolean;
}

export function CourseLedgerClient({
  showScholarshipBrackets = true,
}: CourseLedgerClientProps) {
  const [activeTrack, setActiveTrack] = useState<FilterTrack>('All Tracks');

  const filteredCourses =
    activeTrack === 'All Tracks'
      ? COACHING_DATA.courses
      : COACHING_DATA.courses.filter((c) => c.track === activeTrack);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#0B192C]/15 bg-white px-4 py-3">
        <div
          role="tablist"
          aria-label="Filter courses by exam track"
          className="flex flex-wrap gap-2"
        >
          {TRACK_FILTERS.map((track) => {
            const selected = activeTrack === track;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTrack(track)}
                className={`min-h-[38px] border px-3.5 py-1.5 font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.04em] transition-colors ${
                  selected
                    ? 'border-[#123F7A] bg-[#123F7A] text-white'
                    : 'border-[#0B192C]/20 bg-[#F5F7FA] text-[#0B192C] hover:border-[#123F7A] hover:text-[#123F7A]'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>
        <p className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#445368] uppercase tabular-nums">
          SHOWING {filteredCourses.length} OF {COACHING_DATA.courses.length}{' '}
          CLASSROOM TRACKS · ALL FEES IN INR
        </p>
      </div>

      {/* Ruled Broadsheet Course & Fee Ledger */}
      <div className="mt-5 divide-y divide-[#0B192C]/15 border border-[#0B192C]/20 bg-white">
        {filteredCourses.map((course) => (
          <article
            key={course.slug}
            className="grid gap-6 p-5 transition-colors hover:bg-[#F5F7FA]/60 lg:grid-cols-12 lg:items-center lg:p-6"
          >
            {/* Col 1-7: Track Metadata & Syllabus Summary */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-coach-mono)] text-[11px]">
                <span className="bg-[#0B192C] px-2 py-0.5 font-semibold tracking-[0.08em] text-white uppercase">
                  {course.track}
                </span>
                <span className="border border-[#0B192C]/20 bg-[#F5F7FA] px-2 py-0.5 font-semibold text-[#0B192C] tabular-nums">
                  {course.code}
                </span>
                <span className="bg-[#EAF0F8] px-2 py-0.5 font-semibold text-[#123F7A]">
                  {course.targetClass}
                </span>
                <span className="bg-[#FCECEB] px-2 py-0.5 font-semibold text-[#A82A1C] tabular-nums">
                  Up to {course.maxScholarshipPct}% S96-SAT Waiver
                </span>
              </div>

              <h3 className="mt-2.5 font-[family-name:var(--font-coach-display)] text-xl font-bold tracking-[-0.015em] text-[#0B192C] sm:text-2xl">
                <Link
                  href={`/coaching/courses/${course.slug}`}
                  className="hover:text-[#123F7A] hover:underline"
                >
                  {course.title}
                </Link>
              </h3>

              <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-[#445368]">
                {course.summary}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#445368]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B192C] tabular-nums">
                  <Users
                    size={13}
                    className="text-[#123F7A]"
                    aria-hidden="true"
                  />
                  Cap: {course.batchCap} Students
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock
                    size={13}
                    className="text-[#123F7A]"
                    aria-hidden="true"
                  />
                  {course.schedule}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar
                    size={13}
                    className="text-[#123F7A]"
                    aria-hidden="true"
                  />
                  {course.testFrequency}
                </span>
              </div>
            </div>

            {/* Col 8-12: Printed Fee Ledger & Drilldown */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#0B192C]/15 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                    PRINTED ANNUAL TUITION
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-coach-mono)] text-2xl font-semibold text-[#0B192C] tabular-nums sm:text-3xl">
                    ₹{course.annualFeeInr.toLocaleString('en-IN')}
                    <span className="text-xs font-normal text-[#445368]">
                      {' '}
                      / yr
                    </span>
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                    0% MONTHLY EMI
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-coach-mono)] text-sm font-semibold text-[#123F7A] tabular-nums">
                    ₹{course.monthlyEmiInr.toLocaleString('en-IN')} / mo
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={`/coaching/courses/${course.slug}`}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 bg-[#0B192C] px-4 py-2 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#123F7A]"
                >
                  <span>Full Syllabus &amp; Modules</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  href="/coaching/admissions#scholarship-form"
                  className="inline-flex min-h-[42px] items-center justify-center border border-[#C23424] bg-white px-3.5 py-2 text-xs font-bold tracking-[0.06em] text-[#C23424] uppercase transition-colors hover:bg-[#FCECEB]"
                >
                  Apply S96-SAT
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Scholarship Waiver Brackets Strip */}
      {showScholarshipBrackets ? (
        <div className="mt-6 border border-[#0B192C]/20 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C]/15 bg-[#0B192C] px-5 py-3 text-white">
            <span className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.12em] uppercase">
              S96-SAT SCHOLARSHIP WAIVER BRACKETS (2026–27)
            </span>
            <span className="font-[family-name:var(--font-coach-mono)] text-[11px] text-[#CBD5E1]">
              UP TO 90% TUITION WAIVER · CONDUCTED EVERY SUNDAY
            </span>
          </div>
          <div className="grid divide-y divide-[#0B192C]/15 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {COACHING_DATA.scholarshipBrackets.map((item) => (
              <div key={item.band} className="p-4">
                <p className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                  {item.band}
                </p>
                <p className="mt-1 font-[family-name:var(--font-coach-display)] text-2xl font-extrabold text-[#123F7A] tabular-nums">
                  {item.tuitionWaiver}
                </p>
                <p className="mt-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#0B192C] tabular-nums">
                  {item.scoreRange}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#445368]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
