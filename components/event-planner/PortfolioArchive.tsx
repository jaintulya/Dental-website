'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import {
  CELEBRATION_MONOGRAPHS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from '@/data/event-planner';
import { CurtainRevealFrame } from './CurtainRevealFrame';

export function PortfolioArchive() {
  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? CELEBRATION_MONOGRAPHS
      : CELEBRATION_MONOGRAPHS.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Hairline Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter Celebration Monographs"
        className="flex flex-wrap gap-2 border-y border-[#7A2032]/20 py-4"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`min-h-[42px] px-5 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2032] ${
                isActive
                  ? 'bg-[#220C10] text-[#FAF3E8]'
                  : 'border border-[#7A2032]/20 bg-[#FBF7F0] text-[#1F1315] hover:border-[#7A2032] hover:text-[#7A2032]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Monograph Spreads */}
      <div className="mt-12 space-y-16">
        {filtered.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={item.slug}
              className="grid items-center gap-8 border-b border-[#7A2032]/15 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
            >
              <div className={reversed ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'}>
                <CurtainRevealFrame>
                  <Link
                    href={`/event-planner/portfolio/${item.slug}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border border-[#7A2032]/20 bg-[#F2EAE0]"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </Link>
                </CurtainRevealFrame>
              </div>

              <div className={reversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'}>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2032] uppercase">
                  {item.category} · {item.season}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-events-display)] text-2xl leading-[1.15] text-[#1F1315] sm:text-3xl">
                  <Link
                    href={`/event-planner/portfolio/${item.slug}`}
                    className="transition hover:text-[#7A2032]"
                  >
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#5E4A4E]">
                  {item.editorialLead}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#7A2032]/15 py-4 text-xs">
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#7A2032] uppercase">
                      <MapPin size={12} aria-hidden="true" />
                      Venue
                    </dt>
                    <dd className="mt-1 font-medium text-[#1F1315]">
                      {item.venue}, {item.city}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#7A2032] uppercase">
                      <Users size={12} aria-hidden="true" />
                      Scale
                    </dt>
                    <dd className="mt-1 font-medium tabular-nums text-[#1F1315]">
                      {item.guestCount} · {item.investmentRange}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <Link
                    href={`/event-planner/portfolio/${item.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#7A2032] uppercase transition hover:text-[#1F1315]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
