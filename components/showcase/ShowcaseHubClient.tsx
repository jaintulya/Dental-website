'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Armchair,
  ArrowUpRight,
  BedDouble,
  Building2,
  Car,
  Dumbbell,
  Flower2,
  GraduationCap,
  Hotel,
  LayoutGrid,
  MessageCircle,
  PartyPopper,
  Scissors,
  Smile,
  UtensilsCrossed,
} from 'lucide-react';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { DiscussWebsiteModal } from '@/components/showcase/DiscussWebsiteModal';

const SECTOR_FILTERS = [
  'All Categories',
  'Health & Beauty',
  'Food & Hospitality',
  'Real Estate & Living',
  'Fitness & Auto',
  'Education',
  'Events & Weddings',
] as const;

type SectorFilter = (typeof SECTOR_FILTERS)[number];

const CARD_ICONS: Record<string, typeof LayoutGrid> = {
  dentist: Smile,
  gym: Dumbbell,
  salon: Scissors,
  restaurant: UtensilsCrossed,
  'real-estate': Building2,
  'interior-design': Armchair,
  'hotel-resort': Hotel,
  coaching: GraduationCap,
  'car-detailing': Car,
  spa: Flower2,
  'hostel-pg': BedDouble,
  'event-planner': PartyPopper,
};

export function ShowcaseHubClient() {
  const prefersReduced = useReducedMotion();
  const [activeSector, setActiveSector] = useState<SectorFilter>('All Categories');
  const [discussOpen, setDiscussOpen] = useState(false);

  const visibleBusinesses =
    activeSector === 'All Categories'
      ? SHOWCASE_BUSINESSES
      : SHOWCASE_BUSINESSES.filter((b) => b.sectorGroup === activeSector);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF8F5] text-zinc-900 selection:bg-zinc-900 selection:text-white">
      {/* Clean Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#FAF8F5]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2 cursor-pointer">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white sm:h-9 sm:w-9">
              <LayoutGrid size={16} aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-sm font-bold tracking-tight text-zinc-950 sm:text-base">
              Sample Websites
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setDiscussOpen(true)}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-zinc-900 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#9A6B42] sm:min-h-[40px] sm:gap-2 sm:px-5 sm:py-2 sm:text-xs cursor-pointer"
          >
            <MessageCircle size={13} aria-hidden="true" />
            <span>Discuss About Website</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        {/* Compact Natural Header Strip */}
        <section className="border-b border-zinc-200/90 pb-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9A6B42] uppercase">
              Website Portfolio · 12 Live Industries
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-showcase-serif)] text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.06] tracking-tight text-zinc-950">
              See our <span className="italic text-[#9A6B42]">website samples.</span>
            </h1>
            <p className="mt-2.5 max-w-[60ch] text-base leading-relaxed text-zinc-600">
              Explore 12 tailored sample websites built for real local businesses—fast,
              mobile-first layouts with transparent pricing, WhatsApp enquiry flows, and
              bespoke typography.
            </p>
          </div>
        </section>

        {/* All 12 Websites — Unified Compact Directory */}
        <section id="directory" className="pt-7">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
            <div
              role="tablist"
              aria-label="Filter website samples by category"
              className="flex flex-wrap gap-2"
            >
              {SECTOR_FILTERS.map((sector) => {
                const active = activeSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSector(sector)}
                    className={`relative min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-zinc-900 text-white shadow-xs'
                        : 'border border-zinc-300/90 bg-white text-zinc-700 hover:border-zinc-900 hover:text-zinc-950'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-zinc-500">
              Showing {visibleBusinesses.length} websites
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBusinesses.map((biz, idx) => {
              const Icon = CARD_ICONS[biz.id] || LayoutGrid;
              return (
                <motion.article
                  key={biz.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2) }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg"
                >
                  <div>
                    <Link
                      href={biz.route}
                      className="relative block aspect-[16/10] overflow-hidden bg-zinc-100 cursor-pointer"
                    >
                      <Image
                        src={biz.previewImage}
                        alt={biz.previewAlt}
                        fill
                        sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                        preload={idx < 3}
                        className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          biz.id === 'dentist' || biz.id === 'salon'
                            ? 'object-top'
                            : 'object-center'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-zinc-900 shadow-xs backdrop-blur-sm">
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                          style={{ backgroundColor: biz.palette.accent }}
                          aria-hidden="true"
                        >
                          <Icon size={11} />
                        </span>
                        <span>{biz.number}</span>
                      </div>
                    </Link>

                    <div className="p-5">
                      <p className="text-[11px] font-semibold tracking-wide text-[#9A6B42] uppercase">
                        {biz.sampleLabel}
                      </p>
                      <h2 className="mt-1 font-[family-name:var(--font-showcase-serif)] text-2xl text-zinc-950">
                        <Link
                          href={biz.route}
                          className="hover:underline cursor-pointer"
                        >
                          {biz.simpleTitle}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                        {biz.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-zinc-100 px-5 py-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-zinc-500">
                        {biz.pages.length} sections / pages
                      </span>
                      <Link
                        href={biz.route}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9A6B42] cursor-pointer"
                      >
                        <span>Open Website</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white py-7 pb-24 text-zinc-600 md:pb-9">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-zinc-900">
            Website Samples Showcase
          </p>
          <p className="text-xs text-zinc-500">
            Explore any business website preview above or use the header button to enquire.
          </p>
        </div>
      </footer>

      <DiscussWebsiteModal
        open={discussOpen}
        onClose={() => setDiscussOpen(false)}
      />
    </div>
  );
}
