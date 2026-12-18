import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Flower2, Sparkles } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';

export const metadata: Metadata = {
  title: 'Practitioners & Therapists | Aura Wellness',
  description:
    'Meet the Ayurvedic practitioners and structural bodyworkers guiding treatments at Aura Wellness.',
};

const CONSULTATION_STEPS = [
  {
    step: '01',
    title: '5-Minute Quiet Check-In',
    text: 'Every sitting starts with a calm warm tulsi-ginger infusion and brief discussion of sleep tension or stiff muscle zones.',
  },
  {
    step: '02',
    title: 'Hand-Mixed Botanical Oil Calibration',
    text: 'Therapists select cold-infused black sesame, brahmi, vetiver, or magnesium balm warmed to body temperature immediately prior.',
  },
  {
    step: '03',
    title: 'Unhurried Transition Time',
    text: 'Private rooms allow 20 extra unhurried minutes after every session for hot cedar steaming, shower recovery, and hydration.',
  },
];

export default function SpaTherapistsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#243428]/15 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#9E6B43] uppercase">
            <Flower2 size={13} />
            <span>02 / Care Team</span>
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-spa-serif)] text-5xl text-[#243428]">
            Our Practitioners
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#243428]/75">
            Trained across Kerala Ayurvedic panchkarma lineages and orthopedic
            myofascial bodywork, our team adapts stroke pressure cleanly to your
            breathing without timed sales pitches.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#243428]/12 bg-[#D8DDD1] lg:col-span-6">
          <Image
            src="/assets/spa/botanical-oils.jpg"
            alt="Small-batch infused herbal oils and botanical blossom in sunlit room"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {SPA_DATA.therapists.map((th) => (
          <article
            key={th.id}
            className="flex flex-col justify-between rounded-2xl border border-[#243428]/12 bg-white p-7"
          >
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#9E6B43] uppercase">
                {th.role}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
                {th.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#243428]/65">
                {th.modality}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#243428]/80">
                {th.bio}
              </p>
            </div>
            <Link
              href="/spa/booking"
              className="mt-6 inline-flex min-h-[42px] w-fit items-center rounded-full border border-[#243428]/25 px-5 py-2 text-xs font-semibold tracking-wider text-[#243428] uppercase hover:bg-[#243428] hover:text-white"
            >
              Request Session
            </Link>
          </article>
        ))}
      </div>

      <section className="mt-16 rounded-2xl border border-[#243428]/12 bg-white p-8 sm:p-10">
        <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#9E6B43] uppercase">
          <Sparkles size={13} />
          <span>Sanctuary Ritual Standards</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
          How Every Session Flows Inside Aura Wellness
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {CONSULTATION_STEPS.map((st) => (
            <div key={st.step} className="rounded-xl bg-[#F3EFE9] p-6">
              <span className="font-[family-name:var(--font-spa-serif)] text-3xl text-[#9E6B43]">
                {st.step}
              </span>
              <h3 className="mt-2 font-semibold text-[#243428]">{st.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#243428]/75">
                {st.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
