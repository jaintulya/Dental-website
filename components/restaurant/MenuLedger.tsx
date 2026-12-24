'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Flame } from 'lucide-react';
import {
  courseCategories,
  formatInr,
  menuDishes,
  type CourseCategoryId,
} from '@/data/restaurant';
import { DietaryMark } from '@/components/restaurant/DietaryMark';

type DietaryFilter = 'all' | 'vegetarian' | 'signature';

interface MenuLedgerProps {
  initialCategory?: CourseCategoryId | 'all';
  showAllOption?: boolean;
}

export function MenuLedger({
  initialCategory = 'small-plates',
  showAllOption = true,
}: MenuLedgerProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategoryId | 'all'>(initialCategory);
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');

  const filteredDishes = menuDishes.filter((dish) => {
    const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
    const matchesDietary =
      dietaryFilter === 'all' ||
      (dietaryFilter === 'vegetarian' && dish.isVeg) ||
      (dietaryFilter === 'signature' && dish.isSignature);
    return matchesCategory && matchesDietary;
  });

  const activeCategoryMeta =
    activeCategory === 'all'
      ? {
          label: 'Complete Seasonal Menu',
          subtitle:
            'Every course from our C-Scheme wood-fire hearth, fermentation larder, and brass handi kitchen.',
        }
      : courseCategories.find((cat) => cat.id === activeCategory);

  return (
    <div className="space-y-8">
      {/* Course Switcher Tabs */}
      <div className="flex flex-col gap-5 border-b border-[#F5EDE0]/15 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div
          role="tablist"
          aria-label="Menu courses"
          className="flex flex-wrap gap-2"
        >
          {showAllOption ? (
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#E89B2D] text-[#110D0B]'
                  : 'border border-[#F5EDE0]/15 bg-[#1B1410] text-[#C4B39D] hover:border-[#E89B2D]/50 hover:text-[#F5EDE0]'
              }`}
            >
              All Courses
            </button>
          ) : null}

          {courseCategories.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selected
                    ? 'bg-[#E89B2D] text-[#110D0B]'
                    : 'border border-[#F5EDE0]/15 bg-[#1B1410] text-[#C4B39D] hover:border-[#E89B2D]/50 hover:text-[#F5EDE0]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Dietary Filter Pills */}
        <div
          role="group"
          aria-label="Dietary and highlight filters"
          className="flex items-center gap-2 self-start lg:self-auto"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'vegetarian', label: 'Vegetarian' },
              { id: 'signature', label: 'Signature' },
            ] as const
          ).map((pill) => {
            const active = dietaryFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDietaryFilter(pill.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                  active
                    ? 'border border-[#E89B2D] bg-[#33221A] text-[#E89B2D]'
                    : 'border border-[#F5EDE0]/15 bg-transparent text-[#C4B39D] hover:border-[#F5EDE0]/35 hover:text-[#F5EDE0]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Course Caption */}
      {activeCategoryMeta ? (
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h3 className="font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0]">
            {activeCategoryMeta.label}
          </h3>
          <p className="max-w-xl text-sm text-[#C4B39D]">{activeCategoryMeta.subtitle}</p>
        </div>
      ) : null}

      {/* Hairline-Ruled Printed Menu Ledger */}
      {filteredDishes.length === 0 ? (
        <div className="rounded-2xl border border-[#F5EDE0]/12 bg-[#1B1410] p-8 text-center">
          <p className="font-[family-name:var(--font-rest-display)] text-xl text-[#F5EDE0]">
            No dishes match that filter in this course.
          </p>
          <p className="mt-2 text-sm text-[#C4B39D]">
            Try switching back to All or exploring another course from the hearth.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setDietaryFilter('all');
            }}
            className="mt-5 rounded-full bg-[#E89B2D] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#110D0B] hover:bg-[#ECA948]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-[#F5EDE0]/12 border-y border-[#F5EDE0]/12">
          {filteredDishes.map((dish) => (
            <li key={dish.slug}>
              <Link
                href={`/restaurant/menu/${dish.slug}`}
                className="group grid grid-cols-1 gap-4 py-6 transition-colors hover:bg-[#1B1410]/65 sm:grid-cols-12 sm:items-start sm:px-4"
              >
                <div className="sm:col-span-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <DietaryMark isVeg={dish.isVeg} />
                    <h4 className="font-[family-name:var(--font-rest-display)] text-xl text-[#F5EDE0] transition-colors group-hover:text-[#E89B2D] sm:text-2xl">
                      {dish.name}
                    </h4>
                    {dish.isSignature ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E89B2D]/45 bg-[#1B1410] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E89B2D]">
                        <Flame className="h-3 w-3" aria-hidden="true" />
                        Signature
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C4B39D]">
                    {dish.provenance}
                  </p>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#F5EDE0]/85">
                    {dish.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:col-span-3 sm:flex-col sm:items-end sm:justify-between sm:gap-4">
                  <span className="font-semibold tabular-nums text-lg text-[#F5EDE0]">
                    {formatInr(dish.priceInr)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#E89B2D]">
                    <span>Tasting Notes</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
