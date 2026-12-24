'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import {
  SALON_DATA,
  SALON_SERVICE_CATEGORIES,
  type SalonServiceCategory,
  formatInr,
} from '@/data/salon';

interface ServiceMenuSectionProps {
  compact?: boolean;
}

export function ServiceMenuSection({ compact = false }: ServiceMenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SalonServiceCategory>(
    SALON_SERVICE_CATEGORIES[0]
  );

  const filteredServices = SALON_DATA.services.filter(
    (s) => s.category === activeCategory
  );

  return (
    <section
      aria-labelledby="atelier-menu-heading"
      className={compact ? 'py-20 md:py-28 bg-[#FAF5F3]/65 border-y border-[#1C1518]/12' : 'py-14 md:py-20'}
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#1C1518]/15">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium">
              Atelier Print Tariff · 2026 Edition
            </p>
            <h2
              id="atelier-menu-heading"
              className="text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.06] tracking-[-0.015em] text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              The Service <span className="italic font-normal">Menu.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
            <p className="text-[14px] leading-[1.65] text-[#5C5052] max-w-[40ch] lg:text-right">
              Transparent ₹ tariffs printed without hidden tiers. Every colour and cut begins with a
              complimentary 15-minute daylight diagnostic.
            </p>
            {compact && (
              <Link
                href="/salon/services"
                className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#74531B] font-medium hover:underline underline-offset-4"
              >
                Full Tariff &amp; Protocol
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Category Tabs with Framer Motion layoutId Espresso Plum Underline */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex flex-wrap gap-x-8 gap-y-3 pt-6 pb-4 border-b border-[#1C1518]/15"
        >
          {SALON_SERVICE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-3 text-[12px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'text-[#74531B]'
                    : 'text-[#5C5052] hover:text-[#1C1518]'
                }`}
              >
                {category}
                {isSelected && (
                  <motion.span
                    layoutId="kajri-service-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#74531B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Print-Style Hairline Ledger */}
        <div className="mt-2 bg-[#F2E7E4] border border-[#1C1518]/14">
          {/* Column Header Strip */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-7 py-3.5 border-b border-[#1C1518]/14 text-[11px] uppercase tracking-[0.2em] text-[#5C5052] bg-[#FAF5F3]/45">
            <div className="col-span-1">No.</div>
            <div className="col-span-6">Ritual &amp; Composition</div>
            <div className="col-span-2 text-right">Duration</div>
            <div className="col-span-1 text-right">Tariff</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="divide-y divide-[#1C1518]/12"
            >
              {filteredServices.map((service) => (
                <article
                  key={service.slug}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center px-5 sm:px-7 py-6 hover:bg-[#FAF5F3]/40 transition-colors"
                >
                  {/* Code */}
                  <div className="md:col-span-1 text-[12px] tabular-nums tracking-[0.16em] text-[#74531B] font-medium">
                    {service.code}
                  </div>

                  {/* Title + Description */}
                  <div className="md:col-span-6 space-y-1.5">
                    <h3
                      className="text-[22px] sm:text-[24px] leading-[1.18] text-[#1C1518]"
                      style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
                    >
                      <Link
                        href={`/salon/services/${service.slug}`}
                        className="hover:text-[#74531B] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#5C5052] max-w-[54ch]">
                      {service.summary}
                    </p>
                  </div>

                  {/* Duration */}
                  <div className="md:col-span-2 flex md:justify-end items-center gap-1.5 text-[13px] tabular-nums text-[#5C5052]">
                    <Clock className="w-3.5 h-3.5 text-[#74531B] md:hidden" />
                    <span>{service.duration}</span>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-1 md:text-right text-[17px] font-medium tabular-nums text-[#1C1518]">
                    {formatInr(service.priceInr)}
                  </div>

                  {/* Actions */}
                  <div className="md:col-span-2 flex items-center md:justify-end gap-4 pt-2 md:pt-0">
                    <Link
                      href={`/salon/services/${service.slug}`}
                      className="text-[11px] uppercase tracking-[0.18em] text-[#5C5052] hover:text-[#1C1518] underline underline-offset-4"
                    >
                      Dossier
                    </Link>
                    <Link
                      href={`/salon/booking?service=${service.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C1518] text-[#F2E7E4] text-[11px] uppercase tracking-[0.18em] hover:bg-[#74531B] transition-colors"
                    >
                      Reserve
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Fine Print Footnote */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#5C5052]">
          <p>
            All colour services include a complimentary 48-hour patch test upon request. GST inclusive.
          </p>
          <p className="uppercase tracking-[0.16em] text-[11px]">
            14/B Gulmohar Court · Sample District
          </p>
        </div>
      </div>
    </section>
  );
}
