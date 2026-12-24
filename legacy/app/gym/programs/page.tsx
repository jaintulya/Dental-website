import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';

export const metadata: Metadata = {
  title: 'Training Programs',
  description:
    'Barbell Strength Block, Hypertrophy Architecture, Metabolic Turf & Engine, and Mobility & Joint Resilience coached in 12-week cycles at Loha 14 Barbell Club, Sample District.',
};

export default function GymProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <header className="border-b border-[#F4F3EE]/14 pb-10">
        <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
          {'02 // PROGRAMMING ARCHITECTURE'}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.92] tracking-[0.02em] text-[#F4F3EE] uppercase">
          FOUR STRUCTURED TRACKS
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#9EA3AE] sm:text-[16px]">
          Every Loha 14 Barbell Club program runs on 12-week synchronized mesocycles, capped at 10 lifters
          per coaching bay so every set is watched, logged, and progressed.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {GYM_DATA.programs.map((program) => (
          <article
            key={program.slug}
            className="group flex flex-col justify-between border border-[#F4F3EE]/14 bg-[#141518] transition-colors hover:border-[#FF521B]/70"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#F4F3EE]/14 bg-[#09090B]">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 94vw, 46vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 border border-[#FF521B]/50 bg-[#09090B]/90 px-2.5 py-1 font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#FF521B] uppercase">
                  {`${program.index} // ${program.code}`}
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 font-[family-name:var(--font-gym-mono)] text-[11px] text-[#9EA3AE] uppercase">
                  <span>{program.level}</span>
                  <span>·</span>
                  <span>{program.sessionLength}</span>
                  <span>·</span>
                  <span>{program.weeklyCadence}</span>
                </div>

                <h2 className="mt-3 font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.03em] text-[#F4F3EE] uppercase">
                  {program.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9EA3AE]">{program.summary}</p>

                <div className="mt-5 border-t border-[#F4F3EE]/10 pt-4 font-[family-name:var(--font-gym-mono)] text-xs text-[#F4F3EE]">
                  <span className="text-[#9EA3AE]">LEAD COACH: </span>
                  <span>{program.leadCoach}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#F4F3EE]/12 p-6 pt-4">
              <Link
                href={`/gym/programs/${program.slug}`}
                className="inline-flex min-h-[46px] w-full items-center justify-between bg-[#09090B] px-4 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] text-[#F4F3EE] uppercase transition-colors group-hover:bg-[#FF521B] group-hover:text-[#09090B]"
              >
                <span>Inspect Weekly Split & Outcomes</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
