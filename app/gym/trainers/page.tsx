import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, ArrowRight, CheckCircle2, Dumbbell, Flame } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';

export const metadata: Metadata = {
  title: 'Coaching Team | Aura Iron Club',
  description:
    'Meet the strength, hypertrophy, and metabolic conditioning coaches leading Aura Iron Club in Prahlad Nagar, Ahmedabad.',
};

const ONBOARDING_STEPS = [
  {
    num: '01',
    title: 'Ankle, Hip & Shoulder Mobility Check',
    detail:
      'Before loading a barbell on Day 1, your assigned floor lead evaluates squat depth, overhead lockout, and hinge mechanics.',
  },
  {
    num: '02',
    title: 'Baseline Strength & Conditioning Audit',
    detail:
      'Sub-maximal RPE testing establishes safe starting working weights and Zone-2 turf/erg pacing tailored to your work schedule.',
  },
  {
    num: '03',
    title: 'Quarterly Progress & Form Check-Ins',
    detail:
      'Every 12 weeks your training logbook, bar velocity notes, and body-composition metrics are reviewed 1-on-1 with your lead coach.',
  },
];

export default function GymTrainersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs tracking-[0.22em] text-[#C8F135] uppercase">
            03 / Coaching Floor
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-5xl text-white sm:text-7xl">
            SENIOR PERFORMANCE COACHES
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300">
            Unlike commercial gyms where trainers work on supplement commissions,
            our salaried coaching staff cap floor capacity so your bracing,
            tempo, and joint alignment stay actively coached on every rep.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 border border-white/15 bg-[#141417] p-5 lg:col-span-4">
          <div>
            <p className="font-[family-name:var(--font-gym-display)] text-4xl text-[#C8F135]">
              1 : 10
            </p>
            <p className="font-mono text-[10px] text-neutral-400 uppercase">
              Max Floor Coach Ratio
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-gym-display)] text-4xl text-white">
              8+ YRS
            </p>
            <p className="font-mono text-[10px] text-neutral-400 uppercase">
              Avg Coaching Tenure
            </p>
          </div>
        </div>
      </div>

      {/* Coaches Grid */}
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {GYM_DATA.coaches.map((coach) => (
          <article
            key={coach.id}
            className="flex flex-col overflow-hidden border border-white/15 bg-[#141417]"
          >
            <div className="relative aspect-[4/4.4] bg-neutral-900">
              <Image
                src={coach.image}
                alt={coach.imageAlt}
                fill
                sizes="(max-width: 768px) 94vw, 31vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#C8F135] uppercase">
                  <Award size={13} />
                  <span>{coach.role}</span>
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-gym-display)] text-3xl text-white">
                  {coach.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-neutral-400">
                  {coach.specialization} · {coach.experience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                  {coach.bio}
                </p>
              </div>

              <Link
                href="/gym/contact"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase hover:border-[#C8F135] hover:text-[#C8F135]"
              >
                <span>Book Assessment With {coach.name.split(' ')[0]}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Day-1 Assessment & Floor Environment */}
      <section className="mt-20 grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[16/11] overflow-hidden border border-white/15 bg-neutral-900">
            <Image
              src="/assets/gym/facility.jpg"
              alt="Calibrated racks and cold plunge recovery suite at Aura Iron Club"
              fill
              sizes="(max-width: 1024px) 94vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="mt-5 border border-white/15 bg-[#121215] p-6">
            <p className="flex items-center gap-2 font-mono text-xs font-bold text-[#C8F135] uppercase">
              <Flame size={14} />
              <span>Training Floor Specifications</span>
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-neutral-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#C8F135]" />
                <span>12 Power racks with calibrated steel competition plates</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#C8F135]" />
                <span>45-meter indoor Sprint Turf lane + Assault AirBikes</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#C8F135]" />
                <span>Private 8°C cold contrast plunge & cedar infrared sauna</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#C8F135] uppercase">
            <Dumbbell size={14} />
            <span>How Your Coaching Starts</span>
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-gym-display)] text-4xl text-white sm:text-5xl">
            DAY-1 ASSESSMENT &amp; ONBOARDING PROTOCOL
          </h2>
          <div className="mt-8 space-y-4">
            {ONBOARDING_STEPS.map((st) => (
              <div
                key={st.num}
                className="flex gap-5 border border-white/12 bg-[#141417] p-6"
              >
                <span className="font-[family-name:var(--font-gym-display)] text-4xl text-[#C8F135]">
                  {st.num}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-gym-display)] text-2xl text-white">
                    {st.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                    {st.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
