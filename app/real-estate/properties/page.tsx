'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, MessageCircle } from 'lucide-react';
import { REALTY_DATA } from '@/data/real-estate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const MARKETS = [
  'All Neighborhoods',
  'Ambli–Bopal',
  'Sindhu Bhavan Road',
  'Thaltej',
  'Science City',
] as const;

export default function RealEstatePropertiesPage() {
  const [market, setMarket] = useState<(typeof MARKETS)[number]>(
    'All Neighborhoods',
  );

  const items =
    market === 'All Neighborhoods'
      ? REALTY_DATA.listings
      : REALTY_DATA.listings.filter((l) => l.neighborhood === market);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#181D1C]/12 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
            01 / Active Mandates
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#181D1C]">
            Residences &amp; Villas
          </h1>
          <p className="mt-2 text-base text-[#5A6360]">
            Verified RERA carpet specifications starting from ₹4.90 Cr.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {MARKETS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMarket(m)}
              className={`min-h-[40px] rounded px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition ${
                market === m
                  ? 'bg-[#1B4332] text-white'
                  : 'border border-[#181D1C]/15 bg-white text-[#5A6360] hover:border-[#1B4332] hover:text-[#181D1C]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.slug}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#181D1C]/12 bg-white shadow-sm transition hover:border-[#B08D57]"
          >
            <Link
              href={`/real-estate/properties/${item.slug}`}
              className="relative aspect-[16/10] block overflow-hidden bg-[#ECE8DF]"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 46vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#5A6360]">
                  <span className="flex items-center gap-1 font-semibold">
                    <MapPin size={13} className="text-[#B08D57]" aria-hidden="true" />
                    {item.neighborhood}
                  </span>
                  <span className="font-bold text-[#1B4332] tabular-nums">
                    {item.priceDisplay}
                  </span>
                </div>
                <Link href={`/real-estate/properties/${item.slug}`}>
                  <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C] group-hover:text-[#1B4332]">
                    {item.title}
                  </h2>
                </Link>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-y border-[#181D1C]/12 py-2 text-xs font-semibold text-[#181D1C]">
                  <span>{item.config.split('·')[0].trim()}</span>
                  <span className="text-[#B08D57]">|</span>
                  <span className="tabular-nums">Carpet {item.carpetSqFt}</span>
                  <span className="text-[#B08D57]">|</span>
                  <span className="text-[#1B4332]">{item.possession}</span>
                </div>
                <p className="mt-3 text-sm text-[#5A6360]">{item.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <a
                  href={buildWhatsAppLink(
                    REALTY_DATA.whatsappNumber,
                    `Hello Aura Realty, please share the brochure for ${item.title} (${item.priceDisplay}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#1B4332] px-4 py-2 font-bold tracking-wider text-white uppercase hover:bg-[#143326]"
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>WhatsApp Brochure</span>
                </a>
                <Link
                  href={`/real-estate/properties/${item.slug}`}
                  className="font-bold tracking-wider text-[#B08D57] uppercase hover:text-[#1B4332]"
                >
                  View Floor Specs →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
