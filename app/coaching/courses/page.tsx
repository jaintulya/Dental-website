import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { COACHING_DATA } from '@/data/coaching';

export const metadata: Metadata = {
  title: 'Academic Programs & Courses | Aura Academy',
  description:
    'JEE Main & Advanced, NEET UG, Foundation 9–10, and Repeaters tracks with small batch caps in Navrangpura.',
};

export default function CoachingCoursesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
          01 / Curriculum Index
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#0F2447] sm:text-5xl">
          All Academic Batches
        </h1>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {COACHING_DATA.courses.map((course) => (
          <Link
            key={course.slug}
            href={`/coaching/courses/${course.slug}`}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[#0F2447]"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={course.image}
                alt={course.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 46vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-lg bg-[#0F2447] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                {course.track}
              </span>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#0D9488]">
                {course.targetClass} · {course.batchCap}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-coaching-display)] text-2xl font-bold text-[#0F2447]">
                {course.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {course.summary}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="font-bold text-[#0F2447]">
                  ₹{course.annualFeeInr.toLocaleString('en-IN')} / yr
                </span>
                <span className="font-semibold text-[#D97706]">
                  Full Syllabus Breakdown →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Program Comparison Matrix */}
      <section className="mt-16 border-t border-slate-200 pt-14">
        <h2 className="font-[family-name:var(--font-coaching-display)] text-3xl font-bold text-[#0F2447]">
          Batch Schedule &amp; Class Cap Overview
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-[#0F2447] text-[11px] font-bold tracking-wider text-white uppercase">
              <tr>
                <th className="p-4">Program</th>
                <th className="p-4">Target Class</th>
                <th className="p-4">Class Limit</th>
                <th className="p-4">Timing</th>
                <th className="p-4">Annual Tuition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {COACHING_DATA.courses.map((c) => (
                <tr key={c.slug}>
                  <td className="p-4 font-bold text-[#0F2447]">{c.title}</td>
                  <td className="p-4">{c.targetClass}</td>
                  <td className="p-4">{c.batchCap}</td>
                  <td className="p-4">{c.schedule}</td>
                  <td className="p-4 font-bold text-[#0D9488]">
                    ₹{c.annualFeeInr.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
