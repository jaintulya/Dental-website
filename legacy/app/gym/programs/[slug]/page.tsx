import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { FreeTrialForm } from '@/components/gym/FreeTrialForm';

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
    title: program.title,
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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <Link
        href="/gym/programs"
        className="inline-flex min-h-[44px] items-center gap-2 font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] text-[#FF521B] uppercase hover:text-[#F4F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B]"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>All Training Programs</span>
      </Link>

      <div className="mt-6 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] uppercase">
            <span className="border border-[#FF521B] bg-[#141518] px-2.5 py-1 text-[#FF521B]">
              {`${program.index} // ${program.code}`}
            </span>
            <span className="text-[#9EA3AE]">
              {program.level} · {program.sessionLength} · {program.weeklyCadence}
            </span>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-gym-display)] text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.94] tracking-[0.02em] text-[#F4F3EE] uppercase">
            {program.title}
          </h1>

          <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-[#9EA3AE]">
            {program.summary}
          </p>

          <p className="mt-4 border-l-2 border-[#FF521B] pl-3 font-[family-name:var(--font-gym-mono)] text-xs text-[#F4F3EE]">
            LEAD COACH: {program.leadCoach} · TRACK: {program.track}
          </p>

          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden border border-[#F4F3EE]/14 bg-[#141518]">
            <Image
              src={program.image}
              alt={program.imageAlt}
              fill
              preload
              sizes="(max-width: 1024px) 94vw, 52vw"
              className="object-cover"
            />
          </div>

          <section aria-labelledby="weekly-split-heading" className="mt-10">
            <h2
              id="weekly-split-heading"
              className="font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.02em] text-[#F4F3EE] uppercase"
            >
              WEEKLY TRAINING SPLIT
            </h2>
            <div className="mt-4 divide-y divide-[#F4F3EE]/14 border-y border-[#F4F3EE]/14">
              {program.weeklySplit.map((row) => (
                <div
                  key={row.day}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] text-[#FF521B] uppercase tabular-nums">
                    {row.day}
                  </span>
                  <span className="text-[15px] text-[#F4F3EE]">{row.focus}</span>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="deliverables-heading" className="mt-10">
            <h2
              id="deliverables-heading"
              className="font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.02em] text-[#F4F3EE] uppercase"
            >
              WHAT IS INCLUDED
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] text-[#F4F3EE]/90">
              {program.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5">
                  <Check
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#FF521B]"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-8">
            <FreeTrialForm defaultPlan={program.title} compact />
          </div>
        </aside>
      </div>
    </div>
  );
}
