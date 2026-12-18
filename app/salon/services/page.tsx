'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { SALON_DATA } from '@/data/salon';

const CATEGORIES = [
  'All',
  'Hair Couture',
  'Bridal Atelier',
  'Skin Rituals',
  'Nails & Brow',
] as const;

export default function SalonServicesPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');

  const items =
    cat === 'All'
      ? SALON_DATA.services
      : SALON_DATA.services.filter((s) => s.category === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#23171B]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C6B4E] uppercase">
            01 / Curated Treatments
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-salon-serif)] text-5xl text-[#23171B] sm:text-6xl">
            Service Menu & Tariffs
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition ${
                cat === c
                  ? 'bg-[#23171B] text-[#FAF6F2]'
                  : 'border border-[#23171B]/20 text-[#23171B] hover:border-[#23171B]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((svc) => (
          <article
            key={svc.slug}
            className="flex flex-col overflow-hidden border border-[#23171B]/12 bg-white"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={svc.image}
                alt={svc.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 31vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.18em] text-[#9C6B4E] uppercase">
                  <span>{svc.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {svc.duration}
                  </span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-salon-serif)] text-2xl text-[#23171B]">
                  {svc.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#23171B]/75">
                  {svc.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#23171B]/10 pt-4">
                <span className="text-sm font-semibold text-[#23171B]">
                  ₹{svc.priceInr.toLocaleString('en-IN')}
                </span>
                <Link
                  href={`/salon/services/${svc.slug}`}
                  className="text-xs font-semibold tracking-wider text-[#9C6B4E] uppercase hover:underline"
                >
                  Details & Steps →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
