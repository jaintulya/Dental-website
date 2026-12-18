import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return GYM_DATA.programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = GYM_DATA.programs.find((p) => p.slug === slug);
  if (!program) return { title: 'Program Not Found' };
  return {
    title: `${program.title} | Aura Iron Club`,
    description: program.summary,
  };
}

export default async function GymProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = GYM_DATA.programs.find((p) => p.slug === slug);
  if (!program) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/gym/programs"
        className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#C8F135] uppercase hover:underline"
      >
        <ArrowLeft size={14} />
        <span>All Training Programs</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-block bg-[#C8F135] px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-[#09090B] uppercase">
            {program.track} · {program.level}
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-gym-display)] text-5xl text-white sm:text-7xl">
            {program.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            {program.summary}
          </p>

          <div className="relative mt-8 aspect-[16/10] overflow-hidden border border-white/15">
            <Image
              src={program.image}
              alt={program.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <h2 className="mt-10 font-[family-name:var(--font-gym-display)] text-3xl text-white">
            WEEKLY TRAINING ARCHITECTURE
          </h2>
          <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {program.weeklySplit.map((row) => (
              <div
                key={row.day}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-mono text-xs font-bold tracking-wider text-[#C8F135] uppercase">
                  {row.day}
                </span>
                <span className="text-sm text-neutral-200">{row.focus}</span>
              </div>
            ))}
          </div>

          <h2 className="mt-10 font-[family-name:var(--font-gym-display)] text-3xl text-white">
            INCLUDED DELIVERABLES
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-300">
            {program.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#C8F135]" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 border border-white/15 bg-[#141417] p-6 sm:p-8">
            <p className="font-mono text-xs tracking-wider text-[#C8F135] uppercase">
              Trial Booking · {program.leadCoach}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-gym-display)] text-4xl text-white">
              EXPERIENCE THIS SESSION
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-neutral-400">
              {program.sessionLength} coached session · {program.weeklyCadence}.
              Book an assessment pass to test the floor.
            </p>

            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={GYM_DATA.brand}
                whatsappNumber={GYM_DATA.whatsappNumber}
                submitLabel="Reserve Trial Spot"
                selectLabel="Program Track"
                defaultOption={program.title}
                options={GYM_DATA.programs.map((p) => ({
                  label: p.title,
                  value: p.title,
                }))}
                theme="dark"
                buttonClassName="bg-[#C8F135] text-[#09090B] hover:bg-white font-extrabold uppercase tracking-wider text-xs"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
