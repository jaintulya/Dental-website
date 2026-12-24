'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SALON_DATA, type SalonLookItem } from '@/data/salon';

type LookCategory = 'All' | SalonLookItem['category'];

const LOOK_CATEGORIES: LookCategory[] = [
  'All',
  'Colour & Gloss',
  'Bridal & Editorial',
  'Atelier & Texture',
];

export function LookbookGalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<LookCategory>('All');

  const items =
    selectedCategory === 'All'
      ? SALON_DATA.lookbook
      : SALON_DATA.lookbook.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Filter Bar with layoutId underline */}
      <div
        role="tablist"
        aria-label="Lookbook categories"
        className="flex flex-wrap gap-x-8 gap-y-3 border-b border-[#1C1518]/15 pb-3"
      >
        {LOOK_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`relative pb-3 text-[12px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                active ? 'text-[#74531B]' : 'text-[#5C5052] hover:text-[#1C1518]'
              }`}
            >
              {category}
              {active && (
                <motion.span
                  layoutId="kajri-lookbook-tab-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#74531B]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Editorial Plates with Clip-Path Curtain Reveals */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
        {items.map((item, idx) => {
          const spanClass =
            item.aspect === 'landscape' ? 'md:col-span-7' : 'md:col-span-5';
          const aspectClass =
            item.aspect === 'landscape' ? 'aspect-[16/10]' : 'aspect-[4/5]';

          return (
            <article key={item.id} className={`${spanClass} space-y-4`}>
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.72,
                  delay: (idx % 2) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative ${aspectClass} overflow-hidden bg-[#FAF5F3] border border-[#1C1518]/15`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </motion.div>

              <div className="pt-2 border-t border-[#1C1518]/14 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-[#74531B] font-medium">{item.plate}</span>
                  <span className="text-[#5C5052]">{item.stylist}</span>
                </div>
                <h2
                  className="text-[24px] leading-snug text-[#1C1518]"
                  style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
                >
                  {item.title}
                </h2>
                <p className="text-[14px] leading-[1.6] text-[#5C5052] max-w-[52ch]">
                  {item.note}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom Invitation */}
      <div className="pt-8 border-t border-[#1C1518]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[14px] text-[#5C5052]">
          Bring a reference plate to your 15-minute daylight consultation at Gulmohar Court.
        </p>
        <Link
          href="/salon/booking"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors w-fit"
        >
          Reserve This Look
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
