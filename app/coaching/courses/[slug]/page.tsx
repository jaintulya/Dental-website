import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return COACHING_DATA.courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COACHING_DATA.courses.find((c) => c.slug === slug);
  if (!course) return { title: 'Course Not Found' };
  return {
    title: `${course.title} | Aura Academy`,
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/coaching/courses"
        className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0D9488] uppercase hover:underline"
      >
        <ArrowLeft size={14} />
        <span>All Academic Courses</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-lg bg-[#0F2447] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
            {course.track} · {course.batchCap}
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#0F2447] sm:text-5xl">
            {course.title}
          </h1>
          <p className="mt-2 text-sm font-semibold text-[#D97706]">
            {course.targetClass} · {course.schedule}
          </p>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src={course.image}
              alt={course.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-700">
            {course.summary}
          </p>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-[#0F2447]">Weekly Academic Rhythm</h2>
            <p className="mt-1 text-sm text-slate-600">{course.weeklyRhythm}</p>
            <p className="mt-3 text-sm font-semibold text-[#0F2447]">
              Annual Tuition Fee: ₹
              {course.annualFeeInr.toLocaleString('en-IN')}
            </p>
          </div>

          <h2 className="mt-8 font-[family-name:var(--font-coaching-display)] text-2xl font-bold text-[#0F2447]">
            Included Academic Modules & Testing
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            {course.modules.map((mod) => (
              <li key={mod} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-[#0D9488]"
                />
                <span>{mod}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold tracking-wider text-[#D97706] uppercase">
              Free Orientation Sitting
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-2xl font-bold text-[#0F2447]">
              Book Trial Class for This Track
            </h2>
            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={COACHING_DATA.brand}
                whatsappNumber={COACHING_DATA.whatsappNumber}
                submitLabel="Book Demo Class"
                selectLabel="Target Course"
                defaultOption={course.title}
                options={COACHING_DATA.courses.map((c) => ({
                  label: `${c.title} (${c.targetClass})`,
                  value: c.title,
                }))}
                secondaryFieldLabel="Student Current Class & School"
                secondaryFieldPlaceholder="e.g. Class 10 CBSE · Satellite"
                theme="light"
                buttonClassName="bg-[#0F2447] text-white hover:bg-[#D97706] uppercase tracking-wider text-xs font-bold"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
