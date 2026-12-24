'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ZAROKAAR_BRAND } from '@/data/event-planner';

export function TwilightCurtainHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const curtainInset = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-5rem)] w-full flex-col justify-end overflow-hidden bg-[#220C10] text-[#FAF3E8]"
    >
      {/* Full-Bleed Twilight Palace Photograph with Scroll-Linked Curtain Framing */}
      <motion.div
        style={{
          inset: curtainInset,
        }}
        initial={{ clipPath: 'inset(6% 6% 6% 6%)', opacity: 0.7 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div style={{ scale: imageScale }} className="relative h-full w-full">
          <Image
            src="/assets/event-planner/hero.jpg"
            alt="Candlelit heritage palace courtyard in Bhopal styled by Zarokaar Celebrations for an evening wedding ceremony"
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Deep Royal Burgundy Twilight Veil for Crystal-Clear Contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#220C10] via-[#220C10]/68 to-[#220C10]/38"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#220C10]/85 via-[#220C10]/35 to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      {/* Architectural Hairline Frame */}
      <div
        className="pointer-events-none absolute inset-4 border border-[#D4A84F]/25 sm:inset-8"
        aria-hidden="true"
      />

      {/* Hero Editorial Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-16 sm:px-10 lg:px-14 lg:pb-20"
      >
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#D4A84F] uppercase"
          >
            <span className="h-[1px] w-8 bg-[#D4A84F]" aria-hidden="true" />
            <span>{ZAROKAAR_BRAND.seasonDocket}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-[family-name:var(--font-events-display)] text-[clamp(2.8rem,6vw,5.4rem)] leading-[1.03] tracking-[-0.015em] text-[#FAF3E8]"
          >
            Heritage Weddings,
            <br />
            Composed Like Architecture.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-[56ch] text-[15px] leading-[1.78] text-[#D7C3C6] sm:text-[17px]"
          >
            From our Shamla Hills atelier in Bhopal, Zarokaar Celebrations designs,
            fabricates, and show-calls multi-day palace weddings, theatrical Sangeet
            nights, and black-tie executive galas across Central India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <Link
              href="/event-planner/contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#D4A84F] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3E8]"
            >
              <span>Request Private Consultation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <a
              href="#monographs"
              className="inline-flex min-h-[52px] items-center gap-2.5 border border-[#D4A84F]/55 bg-[#220C10]/60 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FAF3E8] uppercase backdrop-blur-sm transition hover:border-[#D4A84F] hover:text-[#D4A84F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
            >
              <span>Explore Monographs</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Bottom Architectural Colophon Strip */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4A84F]/25 pt-5 text-[11px] tracking-[0.2em] text-[#D7C3C6] uppercase">
          <span>Shamla Hills Heritage Enclave · Bhopal</span>
          <span>Bhopal · Indore · Maheshwar · Udaipur</span>
        </div>
      </motion.div>
    </section>
  );
}
