'use client';

import { useState } from 'react';
import {
  COACHING_DATA,
  type ResultExam,
  type ResultYear,
} from '@/data/coaching';

type ExamFilter = 'All Exams' | ResultExam;
type YearFilter = 'All Years' | ResultYear;

const EXAM_FILTERS: ExamFilter[] = [
  'All Exams',
  'JEE Adv',
  'JEE Main',
  'NEET UG',
];
const YEAR_FILTERS: YearFilter[] = ['All Years', '2025', '2024', '2023'];

export function ResultsWallClient() {
  const [selectedExam, setSelectedExam] = useState<ExamFilter>('All Exams');
  const [selectedYear, setSelectedYear] = useState<YearFilter>('All Years');

  const filtered = COACHING_DATA.results.filter((row) => {
    const matchesExam =
      selectedExam === 'All Exams' || row.exam === selectedExam;
    const matchesYear =
      selectedYear === 'All Years' || row.year === selectedYear;
    return matchesExam && matchesYear;
  });

  return (
    <div>
      {/* Dual-Axis Filter Strip */}
      <div className="flex flex-col justify-between gap-3 border border-[#0B192C]/20 bg-white p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
            EXAM:
          </span>
          {EXAM_FILTERS.map((exam) => {
            const active = selectedExam === exam;
            return (
              <button
                key={exam}
                type="button"
                onClick={() => setSelectedExam(exam)}
                aria-pressed={active}
                className={`min-h-[36px] border px-3 py-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#123F7A] bg-[#123F7A] text-white'
                    : 'border-[#0B192C]/20 bg-[#F5F7FA] text-[#0B192C] hover:border-[#123F7A]'
                }`}
              >
                {exam}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
            COHORT YEAR:
          </span>
          {YEAR_FILTERS.map((year) => {
            const active = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                aria-pressed={active}
                className={`min-h-[36px] border px-3 py-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'border-[#0B192C] bg-[#0B192C] text-white'
                    : 'border-[#0B192C]/20 bg-[#F5F7FA] text-[#0B192C] hover:border-[#0B192C]'
                }`}
              >
                {year}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ledger Table */}
      <div className="mt-4 overflow-x-auto border border-[#0B192C]/20 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#0B192C]/20 bg-[#F5F7FA] font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.1em] text-[#445368] uppercase">
              <th className="px-4 py-3">AIR / Percentile</th>
              <th className="px-4 py-3">Student &amp; Hometown</th>
              <th className="px-4 py-3">Exam &amp; Year</th>
              <th className="px-4 py-3">Score &amp; Batch</th>
              <th className="px-4 py-3">Academic Audit Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0B192C]/12 text-sm">
            {filtered.map((item) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-[#F5F7FA]/70"
              >
                <td className="px-4 py-3.5 align-top">
                  <span className="inline-block bg-[#EAF0F8] px-2.5 py-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#123F7A] tabular-nums">
                    {item.rankOrPercentile}
                  </span>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <p className="font-bold text-[#0B192C]">{item.studentName}</p>
                  <p className="font-[family-name:var(--font-coach-mono)] text-[11px] text-[#445368]">
                    {item.hometown} · {item.program}
                  </p>
                </td>
                <td className="px-4 py-3.5 align-top font-[family-name:var(--font-coach-mono)] text-xs tabular-nums">
                  <span className="font-semibold text-[#0B192C]">
                    {item.exam}
                  </span>
                  <span className="ml-2 text-[#445368]">{item.year}</span>
                </td>
                <td className="px-4 py-3.5 align-top font-[family-name:var(--font-coach-mono)] text-xs tabular-nums">
                  <p className="font-semibold text-[#0B192C]">
                    {item.scoreDetail}
                  </p>
                  <p className="text-[11px] text-[#445368]">{item.batchCode}</p>
                </td>
                <td className="max-w-[34ch] px-4 py-3.5 align-top text-xs leading-relaxed text-[#445368]">
                  {item.studyNote}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-coach-mono)] text-[11px] text-[#445368]">
        <span className="tabular-nums">
          DISPLAYING {filtered.length} VERIFIED CLASSROOM-ENROLLED COHORT
          RECORDS (2023–2025)
        </span>
        <span>
          SAMPLE ARCHIVE · ONLY FULL-YEAR KOTA CLASSROOM STUDENTS LISTED
        </span>
      </div>
    </div>
  );
}
