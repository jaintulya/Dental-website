import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users } from 'lucide-react';
import { EVENT_PLANNER_DATA } from '@/data/event-planner';

export const metadata: Metadata = {
  title: 'Celebration Portfolio | Utsav Events & Weddings, Bhopal',
  description:
    'Explore real weddings, Sangeet stages, corporate galas, and candlelit celebrations delivered across Bhopal, Indore, and Madhya Pradesh.',
};

export default function EventPortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#C59B43]/35 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
            02 / Celebration Archive
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(2rem,4vw,3.25rem)] leading-tight text-[#231B17]">
            Real Weddings &amp; Galas Delivered
          </h1>
          <p className="mt-3 max-w-[60ch] text-base text-[#73645A]">
            Every celebration below is tagged with its venue, city, and guest
            count so you can gauge scale and styling firsthand.
          </p>
        </div>
        <Link
          href="/event-planner/contact"
          className="inline-flex min-h-[44px] w-fit items-center bg-[#8C2332] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase transition hover:bg-[#231B17]"
        >
          Plan a Similar Event
        </Link>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {EVENT_PLANNER_DATA.portfolio.map((item) => (
          <figure
            key={item.id}
            className="overflow-hidden border border-[#C59B43]/35 bg-white"
          >
            <div className="relative aspect-[16/10] bg-[#F3ECE1]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 94vw, 46vw"
                className="object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#231B17]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#E6C97E] uppercase">
                {item.category}
              </span>
            </div>
            <figcaption className="p-6">
              <div className="flex flex-wrap items-center gap-4 border-b border-[#C59B43]/25 pb-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-[#8C2332]">
                  <MapPin size={13} aria-hidden="true" />
                  <span>
                    {item.venue}, {item.city}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#73645A]">
                  <Users size={13} aria-hidden="true" />
                  <span>{item.guestCount}</span>
                </span>
              </div>
              <h2 className="mt-3.5 font-[family-name:var(--font-events-display)] text-2xl text-[#231B17]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#73645A]">
                {item.scope}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
