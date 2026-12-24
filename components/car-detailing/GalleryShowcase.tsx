'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BAY_DOSSIERS, type GalleryCategory } from '@/data/car-detailing';
import { ClipReveal } from './ClipReveal';

const CATEGORIES: GalleryCategory[] = ['All', 'PPF', 'Paint Correction', 'Ceramic'];

export function GalleryShowcase() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? BAY_DOSSIERS
      : BAY_DOSSIERS.filter((item) => item.category === activeCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter bay dossiers by protection category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252] ${
                isActive
                  ? 'bg-[#4FE0F5] text-white'
                  : 'border border-white/15 bg-[#13161C] text-[#9DA4B0] hover:text-[#F4F5F7]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((dossier, idx) => (
          <ClipReveal key={dossier.id} delay={idx * 0.06}>
            <article className="overflow-hidden rounded-2xl border border-white/12 bg-[#13161C]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090A0D]">
                <Image
                  src={dossier.image}
                  alt={dossier.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded border border-white/15 bg-[#090A0D]/85 px-2.5 py-1 font-[family-name:var(--font-auto-mono)] text-[11px] text-[#F4F5F7] backdrop-blur-sm">
                  {dossier.jobCode}
                </span>
                <span className="absolute top-3.5 right-3.5 rounded bg-[#4FE0F5] px-2.5 py-1 font-[family-name:var(--font-auto-mono)] text-[11px] font-medium text-white">
                  {dossier.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-auto-display)] text-xl font-bold text-[#F4F5F7]">
                    {dossier.vehicle}
                  </h3>
                  <span className="font-[family-name:var(--font-auto-mono)] text-xs text-[#F05252]">
                    {dossier.bayHours}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#9DA4B0]">
                  {dossier.finish} · <span className="text-[#F4F5F7]">{dossier.service}</span>
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <p className="font-[family-name:var(--font-auto-mono)] text-xs text-[#9DA4B0]">
                    {dossier.specNote}
                  </p>
                  <Link
                    href="/car-detailing/booking"
                    className="inline-flex shrink-0 items-center gap-1 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.1em] uppercase text-[#F4F5F7] hover:text-[#F05252]"
                  >
                    <span>Book Similar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </ClipReveal>
        ))}
      </div>
    </div>
  );
}
