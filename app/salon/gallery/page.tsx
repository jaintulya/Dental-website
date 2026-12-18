'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { SALON_DATA, type SalonLookItem } from '@/data/salon';

const FILTER_TABS = ['All', 'Bridal', 'Colour & Gloss', 'Atelier Space'] as const;

export default function SalonGalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]>('All');
  const [selected, setSelected] = useState<SalonLookItem | null>(null);

  const items =
    filter === 'All'
      ? SALON_DATA.lookbook
      : SALON_DATA.lookbook.filter((l) => l.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#23171B]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C6B4E] uppercase">
            03 / Visual Archive
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-salon-serif)] text-5xl text-[#23171B] sm:text-6xl">
            Editorial Lookbook
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition ${
                filter === t
                  ? 'bg-[#23171B] text-white'
                  : 'border border-[#23171B]/20 text-[#23171B]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group overflow-hidden border border-[#23171B]/12 bg-white text-left"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE5DC]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 45vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#9C6B4E] uppercase">
                {item.category} · {item.stylist}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-salon-serif)] text-2xl text-[#23171B]">
                {item.title}
              </h2>
              <p className="mt-1 text-xs text-[#23171B]/70">{item.note}</p>
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#FAF6F2] p-4"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow"
            >
              <X size={18} />
            </button>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={selected.image}
                alt={selected.imageAlt}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 px-2 pb-2">
              <h3 className="font-[family-name:var(--font-salon-serif)] text-2xl text-[#23171B]">
                {selected.title}
              </h3>
              <p className="text-sm text-[#23171B]/75">{selected.note}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
