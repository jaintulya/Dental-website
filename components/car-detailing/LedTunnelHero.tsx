'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { HERO_TELEMETRY, TARMAC_BRAND } from '@/data/car-detailing';

export function LedTunnelHero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      ref={stageRef}
      className="relative overflow-hidden bg-[#090A0D] pt-10 pb-14 md:pt-28 md:pb-20"
    >
      {/* Subtle Oversized 91 Architectural Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-6 flex justify-center overflow-hidden md:top-10"
      >
        <span className="font-[family-name:var(--font-auto-display)] text-[14rem] font-bold leading-none tracking-[-0.06em] text-white/[0.035] sm:text-[20rem] lg:text-[26rem]">
          {TARMAC_BRAND.monogram}
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Centered Motorsport Header Lockup */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2.5 font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.22em] uppercase text-[#F05252]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F05252]" aria-hidden="true" />
            <span>{TARMAC_BRAND.shortLocation}</span>
          </p>

          <h1
            className="mt-4 font-[family-name:var(--font-auto-display)] font-bold tracking-[-0.025em] uppercase text-[#F4F5F7]"
            style={{
              fontSize: 'clamp(2.6rem, 6vw, 5.2rem)',
              lineHeight: 0.96,
            }}
          >
            Precision Paint Correction &amp; Self-Healing PPF Lab
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#9DA4B0] sm:text-lg">
            Ultrasonic clearcoat telemetry, computer plotter-cut aliphatic TPU film, and
            infrared-cured 9H SiO2 coatings engineered inside Lucknow&apos;s enclosed ISO-7 light
            tunnel.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/car-detailing/booking"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C82323] px-6 py-3.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#b01e1e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252]"
            >
              <span>Book Paint Inspection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#configurator"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#13161C] px-6 py-3.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F5F7] transition-colors hover:border-white/30 hover:bg-[#191D25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#F05252]" />
              <span>Configure Package</span>
            </a>
          </div>
        </div>

        {/* Wide-Framed LED Light-Tunnel Supercar Stage */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#13161C] shadow-[0_28px_80px_rgba(0,0,0,0.75)] md:mt-12">
          {/* Top Bay Telemetry Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#13161C]/95 px-4 py-2.5 font-[family-name:var(--font-auto-mono)] text-[11px] text-[#9DA4B0] sm:px-6">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F05252]" aria-hidden="true" />
              <span>BAY 04 · LED TUNNEL LIVE STAGE</span>
            </span>
            <span className="hidden sm:inline">CRI 96+ · 5600K INSPECTION ARRAY</span>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090A0D]">
            <motion.div
              style={{ scale: imageScale, y: imageY }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/assets/car-detailing/led-tunnel-hero.jpg"
                alt="Performance coupe staged under overhead LED light tunnel inside Tarmac 91 Detailing Bay"
                fill
                preload
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Subtle edge vignette to anchor frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0D]/70 via-transparent to-[#090A0D]/20"
            />
          </div>

          {/* Bottom Telemetry HUD Strip */}
          <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 bg-[#13161C] lg:grid-cols-4 lg:divide-y-0">
            {HERO_TELEMETRY.map((item) => (
              <div key={item.label} className="px-4 py-4 sm:px-6 sm:py-5">
                <p className="font-[family-name:var(--font-auto-mono)] text-lg font-semibold tabular-nums text-[#F4F5F7] sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-1 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.12em] uppercase text-[#F05252]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-[#9DA4B0]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
