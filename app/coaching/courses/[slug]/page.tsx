import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { CoachingCounsellingForm } from '@/components/coaching/CoachingCounsellingForm';

export function generateStaticParams() {
  return COACHING_DATA.courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COACHING_DATA.courses.find((c) => c.slug === slug);
  if (!course) {
    return { title: 'Course Not Found' };
  }
  return {
    title: `${course.title} (${course.code})`,
    description: course.summary,
  };
}

export default async function CoachingCourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COACHING_DATA.courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const matchingBatches = COACHING_DATA.upcomingBatches.filter(
    (b) => b.courseSlug === course.slug,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/coaching/courses"
        className="inline-flex min-h-[42px] items-center gap-2 font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.08em] text-[#123F7A] uppercase hover:underline"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>All Courses &amp; Fee Ledger</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-coach-mono)] text-[11px]">
            <span className="bg-[#0B192C] px-2.5 py-1 font-semibold tracking-[0.08em] text-white uppercase">
              {course.track}
            </span>
            <span className="border border-[#0B192C]/20 bg-white px-2.5 py-1 font-semibold text-[#0B192C] tabular-nums">
              {course.code}
            </span>
            <span className="bg-[#EAF0F8] px-2.5 py-1 font-semibold text-[#123F7A]">
              {course.targetClass}
            </span>
            <span className="bg-[#FCECEB] px-2.5 py-1 font-semibold text-[#A82A1C] tabular-nums">
              Up to {course.maxScholarshipPct}% S96-SAT Waiver
            </span>
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-coach-display)] text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0B192C]">
            {course.title}
          </h1>

          <p className="mt-4 max-w-[64ch] text-[15px] leading-relaxed text-[#445368] sm:text-base">
            {course.summary}
          </p>

          <figure className="mt-6 border border-[#0B192C]/20 bg-white p-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EEF5]">
              <Image
                src={course.image}
                alt={course.imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between border-t border-[#0B192C]/10 px-2 pt-2 pb-1 font-[family-name:var(--font-coach-mono)] text-[10px] tracking-[0.1em] text-[#445368] uppercase">
              <span>ACADEMIC BLOCK C-14 · KOTA CLASSROOM</span>
              <span className="text-[#123F7A] tabular-nums">{course.code}</span>
            </figcaption>
          </figure>

          {/* Transparent Fee & Academic Rhythm Box */}
          <div className="mt-8 grid gap-5 border-2 border-[#0B192C] bg-white p-6 sm:grid-cols-2">
            <div>
              <p className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                PRINTED ANNUAL TUITION (ALL INCLUSIVE)
              </p>
              <p className="mt-1 font-[family-name:var(--font-coach-mono)] text-3xl font-semibold text-[#0B192C] tabular-nums">
                ₹{course.annualFeeInr.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-[#445368]"> / yr</span>
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#123F7A] tabular-nums">
                0% EMI: ₹{course.monthlyEmiInr.toLocaleString('en-IN')} / month
              </p>
            </div>
            <div className="space-y-2 border-t border-[#0B192C]/15 pt-4 text-xs text-[#445368] sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
              <p className="flex items-center gap-2 font-semibold text-[#0B192C] tabular-nums">
                <Users
                  size={14}
                  className="text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>
                  Strictly Max {course.batchCap} Students · {course.duration}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock
                  size={14}
                  className="text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>{course.schedule}</span>
              </p>
              <p className="flex items-center gap-2">
                <Calendar
                  size={14}
                  className="text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>{course.testFrequency}</span>
              </p>
            </div>
          </div>

          <div className="mt-8 border border-[#0B192C]/20 bg-white p-6">
            <h2 className="font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
              Weekly Academic Rhythm
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#445368]">
              {course.weeklyRhythm}
            </p>
          </div>

          <h2 className="mt-8 font-[family-name:var(--font-coach-display)] text-2xl font-bold text-[#0B192C]">
            Syllabus Modules &amp; Testing Architecture
          </h2>
          <ul className="mt-4 divide-y divide-[#0B192C]/15 border border-[#0B192C]/20 bg-white">
            {course.modules.map((mod) => (
              <li
                key={mod}
                className="flex items-start gap-3 p-4 text-sm leading-relaxed text-[#0B192C]"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <span>{mod}</span>
              </li>
            ))}
          </ul>

          {matchingBatches.length > 0 ? (
            <div className="mt-8 border border-[#0B192C]/20 bg-white p-6">
              <h2 className="font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
                Upcoming Indraprastha Campus Intake
              </h2>
              <div className="mt-4 space-y-3">
                {matchingBatches.map((batch) => (
                  <div
                    key={batch.id}
                    className="flex flex-wrap items-center justify-between gap-3 border border-[#0B192C]/15 bg-[#F5F7FA] p-4 text-xs"
                  >
                    <div>
                      <p className="font-[family-name:var(--font-coach-mono)] font-semibold text-[#0B192C] tabular-nums">
                        Batch {batch.batchCode} · Starts {batch.startDate}
                      </p>
                      <p className="mt-0.5 text-[#445368]">{batch.shift}</p>
                    </div>
                    <span className="bg-[#FCECEB] px-2.5 py-1 font-[family-name:var(--font-coach-mono)] font-semibold text-[#A82A1C] tabular-nums">
                      {String(batch.seatsRemaining).padStart(2, '0')} /{' '}
                      {batch.seatsTotal} seats open
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 border-2 border-[#0B192C] bg-white p-6 sm:p-7">
            <CoachingCounsellingForm
              selectedCourse={course.title}
              selectedBatchCode={matchingBatches[0]?.batchCode}
              heading="Register for S96-SAT & Demo Class"
              compact
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
