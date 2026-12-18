import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';

export const metadata: Metadata = {
  title: 'Training Programs | Aura Iron Club',
  description:
    'Periodized strength blocks, hypertrophy coaching, turf conditioning, and private barbell sessions in Prahlad Nagar, Ahmedabad.',
};

export default function GymProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-white/10 pb-10">
        <p className="font-mono text-xs tracking-[0.22em] text-[#C8F135] uppercase">
          01 / Training Tracks
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-5xl text-white sm:text-7xl">
          STRUCTURED PROGRAMS BUILT FOR LONGEVITY
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300">
          Every program runs on 8–12 week progressive cycles logged directly in
          your training profile. Select a track below to inspect weekly splits
          and coach focus.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {GYM_DATA.programs.map((program) => (
          <article
            key={program.slug}
            className="flex flex-col overflow-hidden border border-white/15 bg-[#141417]"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={program.image}
                alt={program.imageAlt}
                fill
                sizes="(max-width: 768px) 94vw, 46vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 bg-[#C8F135] px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-[#09090B] uppercase">
                {program.track}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-[#C8F135]" />
                    {program.sessionLength}
                  </span>
                  <span>·</span>
                  <span>{program.weeklyCadence}</span>
                  <span>·</span>
                  <span>{program.level}</span>
                </div>

                <h2 className="mt-3 font-[family-name:var(--font-gym-display)] text-4xl text-white">
                  {program.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {program.summary}
                </p>

                <ul className="mt-5 space-y-2 text-xs text-neutral-300">
                  {program.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-[#C8F135]"
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-mono text-xs text-neutral-400">
                  Lead: {program.leadCoach}
                </span>
                <Link
                  href={`/gym/programs/${program.slug}`}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#C8F135] px-4 py-2 text-xs font-extrabold tracking-wider text-[#09090B] uppercase hover:bg-white"
                >
                  <span>Full Split & Specs</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
