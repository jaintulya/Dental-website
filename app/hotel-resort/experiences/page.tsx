import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Compass, Sun } from 'lucide-react';
import { HOTEL_DATA } from '@/data/hotel';

export const metadata: Metadata = {
  title: 'Experiences & Trails | Aura Retreat',
  description:
    'Guided birding wetlands trails, orchard high tea, botanical Alchemy, and hearth dinners at Aura Retreat.',
};

const SEASONAL_NOTES = [
  {
    season: 'Nov – Feb · Migratory Wetland Winter',
    focus:
      'Flamingo & rosy pelican dawn boat sightings across reed beds, evening woodfire pits, and winter orchard harvests.',
  },
  {
    season: 'Mar – Jun · Summer Plunge Siestas',
    focus:
      'Chilled rose-vetiver welcome infusions, shaded pavilion afternoon rest, and stargazing walks past dusk.',
  },
  {
    season: 'Jul – Oct · Monsoon Greens',
    focus:
      'Terrace rain tea tastings, fresh ginger Ayurvedic scrubs, and misty morning conservatory dining.',
  },
];

export default function HotelExperiencesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#1B362D]/15 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#B89352] uppercase">
            <Compass size={13} />
            <span>02 / Seasonal Trails</span>
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-hotel-serif)] text-5xl text-[#1B362D]">
            Unscripted Retreat Experiences
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#1B362D]/75">
            No blaring loudspeakers or crowded resort animation teams — our daily
            rhythm follows wetland bird calls, golden lawn light, and calm fireside
            evenings.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#1B362D]/15 lg:col-span-6">
          <Image
            src="/assets/hotel-resort/hero.jpg"
            alt="Quiet lotus courtyard and palm canopies at Aura Retreat"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Daily Rituals Timeline */}
      <div className="mt-10 divide-y divide-[#1B362D]/15 border-b border-[#1B362D]/15">
        {HOTEL_DATA.experiences.map((exp) => (
          <div key={exp.title} className="grid gap-4 py-7 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <span className="font-mono text-xs font-semibold text-[#B89352] uppercase">
                {exp.time}
              </span>
            </div>
            <div className="sm:col-span-8">
              <h2 className="font-[family-name:var(--font-hotel-serif)] text-3xl text-[#1B362D]">
                {exp.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1B362D]/75">
                {exp.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Three Seasons at Nal Sarovar */}
      <section className="mt-16">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#B89352] uppercase">
          <Sun size={13} />
          <span>Year-Round Calendar</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-4xl text-[#1B362D]">
          Three Seasons Across the Sanctuary
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {SEASONAL_NOTES.map((s) => (
            <div
              key={s.season}
              className="rounded-2xl border border-[#1B362D]/12 bg-white p-6"
            >
              <h3 className="font-semibold text-[#1B362D]">{s.season}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#1B362D]/75">
                {s.focus}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/hotel-resort/contact"
          className="mt-10 inline-flex min-h-[46px] items-center rounded-full bg-[#1B362D] px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#B89352]"
        >
          Plan Your Retreat Itinerary →
        </Link>
      </section>
    </div>
  );
}
