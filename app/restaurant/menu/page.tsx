'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { RESTAURANT_DATA } from '@/data/restaurant';

const DIETARY_FILTERS = ['All', 'Signature', 'Jain Friendly', 'Gluten-Free'] as const;

export default function RestaurantMenuPage() {
  const [filter, setFilter] = useState<(typeof DIETARY_FILTERS)[number]>('All');

  const dishes =
    filter === 'All'
      ? RESTAURANT_DATA.dishes
      : RESTAURANT_DATA.dishes.filter((d) =>
          d.dietaryTags.includes(filter),
        );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#231914]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
            01 / Dining Room Menu
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#231914]">
            Seasonal Kitchen &amp; Elixirs
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#6B5B51]">
            Starting from ₹360. Filter below for signature fire plates, Jain
            preparations cooked in dedicated copper vessels, and gluten-free
            millet options.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DIETARY_FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setFilter(tag)}
              className={`min-h-[42px] rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition ${
                filter === tag
                  ? 'bg-[#B84326] text-[#FAF6EE]'
                  : 'border border-[#231914]/20 bg-[#FAF6EE] text-[#6B5B51] hover:border-[#B84326] hover:text-[#231914]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {dishes.map((dish) => (
          <Link
            key={dish.slug}
            href={`/restaurant/menu/${dish.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#231914]/12 bg-[#F0E8DA]/65 transition hover:border-[#B84326]/50"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={dish.image}
                alt={dish.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 31vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#B84326]">
                  <span className="inline-flex items-center gap-2 uppercase tracking-wider">
                    <span
                      className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border border-[#3F5E45] bg-[#FAF6EE]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3F5E45]" />
                    </span>
                    {dish.course}
                  </span>
                  <span className="font-[family-name:var(--font-restaurant-serif)] text-lg text-[#231914] tabular-nums">
                    ₹{dish.priceInr}
                  </span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914] group-hover:text-[#B84326]">
                  {dish.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B5B51]">
                  {dish.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#231914]/10 pt-3">
                {dish.dietaryTags.map((t) => (
                  <span
                    key={t}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      t === 'Jain Friendly'
                        ? 'bg-[#3F5E45]/15 text-[#3F5E45]'
                        : 'bg-[#231914]/8 text-[#6B5B51]'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
