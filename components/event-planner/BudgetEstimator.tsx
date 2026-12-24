'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { BUDGET_ADDONS, ESTIMATOR_SCOPES } from '@/data/event-planner';

export function BudgetEstimator() {
  const [selectedScopeId, setSelectedScopeId] = useState<string>(
    ESTIMATOR_SCOPES[1].id
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([
    'mandap-architecture',
  ]);

  const activeScope =
    ESTIMATOR_SCOPES.find((s) => s.id === selectedScopeId) ?? ESTIMATOR_SCOPES[0];

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const addonsTotal = BUDGET_ADDONS.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  ).reduce(
    (acc, addon) => ({
      min: acc.min + addon.minLakhs,
      max: acc.max + addon.maxLakhs,
    }),
    { min: 0, max: 0 }
  );

  const totalMin = activeScope.baseMinLakhs + addonsTotal.min;
  const totalMax = activeScope.baseMaxLakhs + addonsTotal.max;
  const formattedBracket = `₹${totalMin}L – ₹${totalMax}L`;

  const consultHref = `/event-planner/contact?scope=${encodeURIComponent(
    activeScope.label
  )}&estimate=${encodeURIComponent(formattedBracket)}`;

  return (
    <section
      id="budget-estimator"
      className="border-y border-[#7A2032]/15 bg-[#F2EAE0] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#7A2032] uppercase">
            Production Investment Estimator
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-events-display)] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] text-[#1F1315]">
            Celebration Scope &amp; Guest-Count Ledger
          </h2>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.75] text-[#5E4A4E]">
            Select your celebration scale and optional in-house production modules to
            preview an indicative ₹ investment bracket and architectural deliverables.
          </p>
        </div>

        {/* Scope Selector Tabs */}
        <div
          role="tablist"
          aria-label="Celebration Scope Options"
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ESTIMATOR_SCOPES.map((scope) => {
            const isSelected = scope.id === activeScope.id;
            return (
              <button
                key={scope.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedScopeId(scope.id)}
                className={`flex min-h-[92px] flex-col justify-between border p-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2032] ${
                  isSelected
                    ? 'border-[#220C10] bg-[#220C10] text-[#FAF3E8]'
                    : 'border-[#7A2032]/25 bg-[#FBF7F0] text-[#1F1315] hover:border-[#7A2032]'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
                    isSelected ? 'text-[#D4A84F]' : 'text-[#7A2032]'
                  }`}
                >
                  {scope.guestRange}
                </span>
                <span className="mt-2 font-[family-name:var(--font-events-display)] text-lg leading-snug">
                  {scope.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Estimator Body */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Scope Details + Add-On Modules */}
          <div className="space-y-8 border border-[#7A2032]/20 bg-[#FBF7F0] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7A2032]/15 pb-4">
                <h3 className="font-[family-name:var(--font-events-display)] text-2xl text-[#1F1315]">
                  {activeScope.label}
                </h3>
                <span className="text-xs font-semibold tracking-[0.16em] text-[#7A2032] uppercase">
                  {activeScope.duration}
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#5E4A4E]">
                {activeScope.summary}
              </p>
            </div>

            {/* Technical Specs */}
            <dl className="grid gap-5 border-y border-[#7A2032]/15 py-5 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.18em] text-[#7A2032] uppercase">
                  Floristry Direction
                </dt>
                <dd className="mt-1.5 text-sm leading-[1.65] text-[#1F1315]">
                  {activeScope.floralSpec}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.18em] text-[#7A2032] uppercase">
                  Lighting &amp; Acoustics
                </dt>
                <dd className="mt-1.5 text-sm leading-[1.65] text-[#1F1315]">
                  {activeScope.lightingSpec}
                </dd>
              </div>
            </dl>

            {/* Optional Production Modules */}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7A2032] uppercase">
                Optional In-House Modules (Click to Include)
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {BUDGET_ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`flex items-start gap-3 border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2032] ${
                        checked
                          ? 'border-[#7A2032] bg-[#F2EAE0]'
                          : 'border-[#7A2032]/20 bg-[#FBF7F0] hover:border-[#7A2032]/50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                          checked
                            ? 'border-[#7A2032] bg-[#7A2032] text-[#FAF3E8]'
                            : 'border-[#5E4A4E]/50 bg-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check size={13} />}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-[#1F1315]">
                          {addon.label}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-[#5E4A4E]">
                          {addon.detail}
                        </span>
                        <span className="mt-2 block text-xs font-semibold tabular-nums text-[#7A2032]">
                          +₹{addon.minLakhs}L – ₹{addon.maxLakhs}L
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Royal Burgundy Investment Dossier */}
          <div className="flex flex-col justify-between border border-[#D4A84F]/40 bg-[#220C10] p-7 text-[#FAF3E8] sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#D4A84F] uppercase">
                <Sparkles size={14} aria-hidden="true" />
                <span>Indicative Production Bracket</span>
              </div>

              <p
                aria-live="polite"
                className="mt-4 font-[family-name:var(--font-events-display)] text-[clamp(2.25rem,4vw,3.35rem)] leading-none tabular-nums text-[#FAF3E8]"
              >
                {formattedBracket}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#D7C3C6]">
                Base production: ₹{activeScope.baseMinLakhs}L – ₹{activeScope.baseMaxLakhs}L
                {addonsTotal.min > 0
                  ? ` + Selected modules: ₹${addonsTotal.min}L – ₹${addonsTotal.max}L`
                  : ' · No add-on modules selected'}
                . Excludes venue rental &amp; catering.
              </p>

              <div className="mt-6 border-t border-[#D4A84F]/25 pt-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4A84F] uppercase">
                  Included Deliverables
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-[1.6] text-[#FAF3E8]">
                  {activeScope.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D4A84F]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-[#D4A84F]/20 pt-4 text-xs text-[#D7C3C6]">
                <strong className="font-semibold text-[#FAF3E8]">On-Ground Team:</strong>{' '}
                {activeScope.hospitalityNote}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href={consultHref}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#D4A84F] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3E8]"
              >
                <span>Lock Scope &amp; Check Dates</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
