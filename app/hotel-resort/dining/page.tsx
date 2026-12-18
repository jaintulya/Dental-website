import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Utensils } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Conservatory Dining | Aura Retreat',
  description:
    'Orchard-to-table morning spreads, sunset chai pavilions, and private sandstone dinners at Aura Retreat.',
};

const MEAL_MOMENTS = [
  {
    timing: '07:30 AM – 10:30 AM',
    title: 'Conservatory Morning Table',
    dishes:
      'Warm methi bhakri with white makkhan, cold-pressed orchard guava nectar, spiced egg bhurji, and single-estate south Indian filter coffee.',
  },
  {
    timing: '04:30 PM – 05:45 PM',
    title: 'Lawn Cardamom Chai & Farsan Tray',
    dishes:
      'Served beside the reflection pool — baked millet khakhra, fresh coriander dip, warm ginger chai, and roasted cashew brittle.',
  },
  {
    timing: '07:30 PM – 10:15 PM',
    title: 'Lantern Hearth & Regional Kitchen',
    dishes:
      'Slow clay-pot black dal, hand-patted bajra rotla, charred paneer over garden greens, and saffron rabri set in earthenware.',
  },
];

export default function HotelDiningPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-[#1B362D]/15 pb-8">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B89352] uppercase">
          03 / Orchard Table
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-5xl text-[#1B362D]">
          The Glass Conservatory &amp; Lawn Hearth
        </h1>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#1B362D]/15 lg:col-span-7">
          <Image
            src="/assets/hotel-resort/dining-pavilion.jpg"
            alt="Resort glass dining conservatory surrounded by gardens"
            fill
            sizes="(max-width: 1024px) 92vw, 58vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-[family-name:var(--font-hotel-serif)] text-3xl text-[#1B362D]">
            Seasonal Kitchens Without Rigid Buffets
          </h2>
          <p className="text-sm leading-relaxed text-[#1B362D]/75">
            Every stay includes freshly cooked seasonal spreads prioritizing
            regionally sourced vegetables, cold-pressed oils, dedicated Jain
            preparations on request, and intimate candlelit dining lawns.
          </p>
          <Link
            href="/hotel-resort/contact"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#1B362D] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#B89352]"
          >
            Inquire for Dining &amp; Stay
          </Link>
        </div>
      </div>

      <section className="mt-16 border-t border-[#1B362D]/15 pt-14">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#B89352] uppercase">
          <Utensils size={13} />
          <span>From Morning Light to Lanterns</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-4xl text-[#1B362D]">
          Daily Culinary Rhythm
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {MEAL_MOMENTS.map((m) => (
            <div
              key={m.title}
              className="rounded-2xl border border-[#1B362D]/12 bg-white p-6"
            >
              <p className="font-mono text-[10px] font-bold tracking-wider text-[#B89352] uppercase">
                {m.timing}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-2xl text-[#1B362D]">
                {m.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#1B362D]/75">
                {m.dishes}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
