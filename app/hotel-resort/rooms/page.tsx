import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { HOTEL_DATA } from '@/data/hotel';

export const metadata: Metadata = {
  title: 'Pavilions & Plunge Villas | Aura Retreat',
  description:
    'Explore plunge pool villas, wetlands verandah suites, and courtyard rooms at Aura Retreat.',
};

const INCLUDED_WITH_EVERY_STAY = [
  'Artisanal breakfast at the Glass Conservatory',
  'Evening orchard high-tea tray by the lotus pond',
  'Complimentary high-speed fiber Wi-Fi across pavilions',
  'Dedicated covered EV charger & shaded valet bay',
  'Flexible late check-out upon weekday availability',
  'Bicycles for calm morning wetland track rides',
];

export default function HotelRoomsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1B362D]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B89352] uppercase">
            01 / Sanctuary Accommodations
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-5xl text-[#1B362D]">
            Pavilions &amp; Suites
          </h1>
          <p className="mt-3 max-w-xl text-sm text-[#1B362D]/75">
            Eighteen secluded ground-level sandstone residences spaced across four
            landscaped acres for total quiet.
          </p>
        </div>
        <Link
          href="/hotel-resort/contact"
          className="inline-flex min-h-[44px] w-fit items-center rounded-full bg-[#1B362D] px-6 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#B89352]"
        >
          Check Weekend Dates
        </Link>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {HOTEL_DATA.suites.map((suite) => (
          <Link
            key={suite.slug}
            href={`/hotel-resort/rooms/${suite.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#1B362D]/12 bg-white transition hover:border-[#B89352]"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={suite.image}
                alt={suite.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 31vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#B89352] uppercase">
                  {suite.tier} · {suite.sizeSqFt} · {suite.maxGuests}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-3xl text-[#1B362D]">
                  {suite.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#1B362D]/75">
                  {suite.summary}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#1B362D]/10 pt-4 text-xs">
                <span className="font-semibold text-[#1B362D]">
                  ₹{suite.nightlyRateInr.toLocaleString('en-IN')} / night
                </span>
                <span className="font-semibold text-[#B89352]">Details →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Complimentary Stay Inclusions */}
      <section className="mt-16 rounded-2xl border border-[#1B362D]/12 bg-white p-8 sm:p-10">
        <h2 className="font-[family-name:var(--font-hotel-serif)] text-3xl text-[#1B362D]">
          Complimentary With Every Stay
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED_WITH_EVERY_STAY.map((item) => (
            <p key={item} className="flex items-start gap-2.5 text-sm text-[#1B362D]/85">
              <Check size={16} className="mt-0.5 shrink-0 text-[#B89352]" />
              <span>{item}</span>
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
