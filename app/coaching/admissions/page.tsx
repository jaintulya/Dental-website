import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Admissions & Batch Dates | Aura Academy',
  description:
    'Transparent step-by-step admissions calendar and diagnostic baseline orientation at Navrangpura.',
};

const STEPS = [
  {
    step: '01',
    title: 'Campus Visit & Free Demo Class',
    detail: 'Students attend a real topic session while parents review our annual study planner and fee table.',
  },
  {
    step: '02',
    title: 'Foundational Readiness Check',
    detail: 'A short 45-minute diagnostic worksheet identifies conceptual comfort in Mathematics & Science before batch placement.',
  },
  {
    step: '03',
    title: 'Batch Confirmation & Study Kit',
    detail: 'Receive printed NCERT-aligned workbooks, test portal credentials, and mentor contact ahead of opening week.',
  },
];

export default function CoachingAdmissionsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
          04 / Enrollment Calendar
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#0F2447] sm:text-5xl">
          Simple Three-Step Admissions Process
        </h1>
      </div>

      <div className="mt-10 space-y-6">
        {STEPS.map((s) => (
          <div
            key={s.step}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-7 sm:flex-row sm:items-start sm:gap-8"
          >
            <span className="font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#D97706]">
              {s.step}
            </span>
            <div>
              <h2 className="text-xl font-bold text-[#0F2447]">{s.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {s.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/coaching/contact"
        className="mt-10 inline-flex min-h-[46px] items-center rounded-lg bg-[#D97706] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#0F2447]"
      >
        Schedule Step 01 Counselling →
      </Link>
    </div>
  );
}
