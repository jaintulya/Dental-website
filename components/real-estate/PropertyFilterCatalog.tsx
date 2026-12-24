'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { RotateCcw } from 'lucide-react';
import {
  BUDGET_BRACKETS,
  NEIGHBORHOOD_NAMES,
  PROPERTIES,
  PROPERTY_TYPES,
  matchesBudgetBracket,
  type BudgetBracketId,
  type NeighborhoodName,
  type PropertyType,
} from '@/data/real-estate';
import { PropertyCard } from './PropertyCard';

export function PropertyFilterCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const neighborhoodParam = searchParams.get('neighborhood') ?? 'All';
  const typeParam = searchParams.get('type') ?? 'All';
  const budgetParam = (searchParams.get('budget') ?? 'all') as BudgetBracketId;

  const activeNeighborhood = NEIGHBORHOOD_NAMES.includes(
    neighborhoodParam as NeighborhoodName
  )
    ? (neighborhoodParam as NeighborhoodName)
    : 'All';

  const activeType = PROPERTY_TYPES.includes(typeParam as PropertyType)
    ? (typeParam as PropertyType)
    : 'All';

  const activeBudget = BUDGET_BRACKETS.some((b) => b.id === budgetParam)
    ? budgetParam
    : 'all';

  function updateQuery(next: {
    neighborhood?: 'All' | NeighborhoodName;
    type?: 'All' | PropertyType;
    budget?: BudgetBracketId;
  }) {
    const n = next.neighborhood ?? activeNeighborhood;
    const t = next.type ?? activeType;
    const b = next.budget ?? activeBudget;

    const params = new URLSearchParams();
    if (n !== 'All') params.set('neighborhood', n);
    if (t !== 'All') params.set('type', t);
    if (b !== 'all') params.set('budget', b);

    const qs = params.toString();
    router.replace(qs ? `/real-estate/properties?${qs}` : '/real-estate/properties', {
      scroll: false,
    });
  }

  const filtered = PROPERTIES.filter((item) => {
    if (activeNeighborhood !== 'All' && item.neighborhood !== activeNeighborhood) {
      return false;
    }
    if (activeType !== 'All' && item.type !== activeType) {
      return false;
    }
    if (!matchesBudgetBracket(item.priceInr, activeBudget)) {
      return false;
    }
    return true;
  });

  const hasFilters =
    activeNeighborhood !== 'All' || activeType !== 'All' || activeBudget !== 'all';

  return (
    <div>
      {/* Swiss Hairline Filter Bar */}
      <div className="grid grid-cols-1 divide-y divide-[#D9D9D4] border border-[#D9D9D4] bg-[#F3F3F0] md:grid-cols-12 md:divide-x md:divide-y-0">
        <div className="px-5 py-4 md:col-span-4">
          <label
            htmlFor="catalog-neighborhood"
            className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]"
          >
            Neighborhood
          </label>
          <select
            id="catalog-neighborhood"
            value={activeNeighborhood}
            onChange={(e) =>
              updateQuery({
                neighborhood: e.target.value as 'All' | NeighborhoodName,
              })
            }
            className="mt-1.5 w-full bg-transparent text-sm font-medium text-[#111615] focus:outline-none"
          >
            <option value="All">All Sample District Enclaves</option>
            {NEIGHBORHOOD_NAMES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="px-5 py-4 md:col-span-3">
          <label
            htmlFor="catalog-type"
            className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]"
          >
            Property Type
          </label>
          <select
            id="catalog-type"
            value={activeType}
            onChange={(e) =>
              updateQuery({ type: e.target.value as 'All' | PropertyType })
            }
            className="mt-1.5 w-full bg-transparent text-sm font-medium text-[#111615] focus:outline-none"
          >
            <option value="All">All Typologies</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="px-5 py-4 md:col-span-3">
          <label
            htmlFor="catalog-budget"
            className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]"
          >
            Budget Bracket
          </label>
          <select
            id="catalog-budget"
            value={activeBudget}
            onChange={(e) =>
              updateQuery({ budget: e.target.value as BudgetBracketId })
            }
            className="mt-1.5 w-full bg-transparent text-sm font-medium text-[#111615] focus:outline-none"
          >
            {BUDGET_BRACKETS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between px-5 py-4 md:col-span-2 md:justify-center">
          {hasFilters ? (
            <button
              type="button"
              onClick={() =>
                updateQuery({ neighborhood: 'All', type: 'All', budget: 'all' })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#183A2C] hover:text-[#111615]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          ) : (
            <span className="text-xs font-medium tabular-nums text-[#505957]">
              {filtered.length} Mandates
            </span>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between border-b border-[#D9D9D4] pb-4 text-xs uppercase tracking-[0.14em] text-[#505957]">
        <span>
          Displaying <strong className="tabular-nums text-[#111615]">{filtered.length}</strong>{' '}
          verified {filtered.length === 1 ? 'mandate' : 'mandates'}
        </span>
        <span className="hidden sm:inline">All listings MP RERA &amp; title audited</span>
      </div>

      {/* Listings Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, index) => (
            <PropertyCard key={property.slug} property={property} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-[#D9D9D4] bg-[#F3F3F0] p-10 text-center">
          <p
            className="text-2xl font-normal text-[#111615]"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            No active mandates match this exact filter combination.
          </p>
          <p className="mx-auto mt-2 max-w-[48ch] text-sm text-[#505957]">
            We also hold off-market heritage bungalow and plot mandates in Napier Town and
            Civil Lines. Reset your filters or contact our desk directly.
          </p>
          <button
            type="button"
            onClick={() =>
              updateQuery({ neighborhood: 'All', type: 'All', budget: 'all' })
            }
            className="mt-6 inline-flex cursor-pointer items-center gap-2 bg-[#183A2C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#111615]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Show All 06 Active Mandates
          </button>
        </div>
      )}
    </div>
  );
}
