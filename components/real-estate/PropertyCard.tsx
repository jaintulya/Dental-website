'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { PropertyListing } from '@/data/real-estate';

interface PropertyCardProps {
  property: PropertyListing;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <article className="group flex flex-col border border-[#D9D9D4] bg-[#FFFFFF] transition-colors hover:border-[#111615]">
      <Link
        href={`/real-estate/properties/${property.slug}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183A2C]"
      >
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between border-b border-[#D9D9D4] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#505957]">
          <span className="tabular-nums text-[#111615]">{property.mandateCode}</span>
          <span>{property.type}</span>
          <span>{property.neighborhood}</span>
        </div>

        {/* Scroll-Triggered Clip-Path Image Mask Reveal */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F3F0]">
          <motion.div
            initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.7 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: Math.min(index * 0.06, 0.24),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative h-full w-full"
          >
            <Image
              src={property.heroImage.src}
              alt={property.heroImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        {/* Architectural Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3
                className="text-xl font-medium leading-snug text-[#111615] transition-colors group-hover:text-[#183A2C] sm:text-2xl"
                style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
              >
                {property.title}
              </h3>
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 text-[#505957] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#183A2C]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#505957]">
              {property.subtitle}
            </p>
          </div>

          {/* Hairline Financial & Spec Matrix */}
          <div className="mt-5 border-t border-[#D9D9D4] pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#505957]">
                  Guide Price
                </p>
                <p className="mt-0.5 text-lg font-semibold tabular-nums text-[#111615]">
                  {property.priceDisplay}
                </p>
              </div>
              <div className="border-l border-[#D9D9D4] pl-4">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#505957]">
                  Area · Config
                </p>
                <p className="mt-0.5 text-sm font-medium tabular-nums text-[#111615]">
                  {property.areaDisplay}
                </p>
                <p className="text-xs text-[#505957]">{property.configuration}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#D9D9D4] pt-3 text-[11px] text-[#505957]">
              <span className="tabular-nums">RERA: {property.reraId}</span>
              <span className="font-semibold uppercase tracking-[0.12em] text-[#183A2C]">
                View Dossier
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
