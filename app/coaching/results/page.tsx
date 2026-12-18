import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ClipboardCheck } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';

export const metadata: Metadata = {
  title: 'Student Stories | Aura Academy',
  description:
    'Student improvement journeys and parent reflections on small-batch mentoring.',
};

const AUDIT_CYCLE = [
  {
    step: 'WEEK 01 · TOPIC CONCEPT CHECK',
    title: 'Derivation & NCERT Line Mapping',
    detail:
      'Class worksheets pair foundational board problems with tricky competitive multi-concept prompts before homework submission.',
  },
  {
    step: 'WEEK 02 · SIMULATED OMR / CBT TEST',
    title: 'Timed Under-Pressure Diagnostics',
    detail:
      'Every fortnight test isolates conceptual gaps vs sign/calculation slips vs guessing penalties inside the student’s personal binder.',
  },
  {
    step: 'WEEK 03 · 1-ON-1 ERROR REMEDIATION',
    title: 'Targeted Micro-Practice Sheets',
    detail:
      'Each student receives 25 focused correction questions specifically targeting chapters that slowed down accuracy on the previous test.',
  },
];

export default function CoachingResultsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-slate-200 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
            03 / Mentorship Outcomes
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#0F2447] sm:text-5xl">
            Student Learning Stories
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Student progress stories showing how consistent diagnostic error
            audits and 36-student rooms build steady accuracy without pressure.
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-6">
          <Image
            src="/assets/coaching/mentorship.jpg"
            alt="Educator reviewing test notebooks individually with a student"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {COACHING_DATA.studentStories.map((st) => (
          <article
            key={st.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div>
              <span className="inline-block rounded bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-[#D97706] uppercase">
                {st.batch}
              </span>
              <h2 className="mt-3 text-lg font-bold text-[#0F2447]">
                {st.student}
              </h2>
              <p className="mt-2 text-xs font-semibold text-[#0D9488]">
                {st.outcome}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                “{st.quote}”
              </p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-16 border-t border-slate-200 pt-14">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
          <ClipboardCheck size={14} />
          <span>Continuous Feedback Loop</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-3xl font-bold text-[#0F2447]">
          Our 14-Day Diagnostic Error Audit Cycle
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {AUDIT_CYCLE.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <p className="font-mono text-[10px] font-bold tracking-wider text-[#0D9488] uppercase">
                {stage.step}
              </p>
              <h3 className="mt-2 font-bold text-[#0F2447]">{stage.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/coaching/admissions"
          className="mt-10 inline-flex min-h-[46px] items-center rounded-lg bg-[#0F2447] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#D97706]"
        >
          See Admissions Steps &amp; Calendar →
        </Link>
      </section>
    </div>
  );
}
