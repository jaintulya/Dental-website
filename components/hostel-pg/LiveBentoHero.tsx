'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Fingerprint,
  MapPin,
  ShieldCheck,
  Utensils,
  Wifi,
} from 'lucide-react';
import { formatInr, HOSTEL_DATA, type WingKey } from '@/data/hostel-pg';

export function LiveBentoHero() {
  const [selectedWing, setSelectedWing] = useState<WingKey>('boys');
  const heroPhotoRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroPhotoRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const wing = HOSTEL_DATA.wings[selectedWing];

  return (
    <section className="border-b border-[#DED8CC] bg-[#F4F1EA] pb-12 pt-7 sm:pb-16 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 12-Column Live Operational Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT 7 COLS: Monumental Syne Headline + Sunlit Twin Room Photo */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DED8CC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171A19]">
                <MapPin size={14} className="shrink-0 text-[#0C6158]" aria-hidden="true" />
                <span>Old Mill Lane, Sector C · Near Sample Engineering Campus</span>
              </div>

              <h1 className="mt-4 font-[family-name:var(--font-hostel-display)] text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.03] font-extrabold tracking-[-0.03em] text-[#171A19]">
                Sunlit student rooms,{' '}
                <span className="text-[#0C6158]">parent-verified</span> safety.
              </h1>

              <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#525856] sm:text-base">
                Managed separate Boys &amp; Girls residences built for quiet study, 4 fresh
                home-style meals daily, 200 Mbps fiber, and direct resident warden accountability —
                with zero brokerage.
              </p>
            </div>

            {/* Sunlit Hero Photo with Scroll-Linked Parallax */}
            <div
              ref={heroPhotoRef}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DED8CC] bg-white"
            >
              <motion.div style={{ y: imageY }} className="relative h-[108%] w-full -top-[4%]">
                <Image
                  src={HOSTEL_DATA.brand.heroImage}
                  alt={HOSTEL_DATA.brand.heroImageAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 94vw, 56vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171A19]/80 via-[#171A19]/30 to-transparent p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white">
                  <span>Sunlit Twin Sharing · Courtyard-Facing Study Desks</span>
                  <span className="rounded-full bg-[#0C6158] px-2.5 py-1 text-[11px] font-bold text-white">
                    Real Residence View
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: 3 Stacked Live Civic-Clarity Bento Tiles */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* BENTO TILE 1: Live Wing Availability Toggle */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#DED8CC] bg-white p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#0C6158] uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#0C6158]" aria-hidden="true" />
                    Live Wing Availability
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#9A4A06]">
                    2026 Semester Open
                  </span>
                </div>

                {/* Boys / Girls Wing Toggle */}
                <div
                  role="tablist"
                  aria-label="Select hostel wing"
                  className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F1EA] p-1"
                >
                  {(['boys', 'girls'] as const).map((key) => {
                    const item = HOSTEL_DATA.wings[key];
                    const active = selectedWing === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedWing(key)}
                        className={`min-h-[44px] rounded-lg px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] ${
                          active
                            ? 'bg-[#0C6158] text-white shadow-xs'
                            : 'text-[#171A19] hover:bg-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <p className="font-[family-name:var(--font-hostel-display)] text-xl font-bold tracking-[-0.02em] text-[#171A19] tabular-nums">
                    {wing.headlineOpen}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#525856]">
                    {wing.blockName} · {wing.tripleOpen} Triple beds also available
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#EAE5DA] pt-3 text-xs font-semibold text-[#171A19]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#0C6158]" aria-hidden="true" />
                  24×7 Resident Warden
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Fingerprint size={14} className="text-[#0C6158]" aria-hidden="true" />
                  Biometric Entry
                </span>
                <span className="w-full text-[11px] font-medium text-[#525856]">
                  {wing.wardenTitle}: <strong className="text-[#171A19]">{wing.wardenName}</strong>
                </span>
              </div>
            </div>

            {/* BENTO TILE 2: Tonight's Fresh Home-Style Mess Menu */}
            <div className="rounded-2xl border border-[#DED8CC] bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#0C6158] uppercase">
                  <Utensils size={14} aria-hidden="true" />
                  {HOSTEL_DATA.tonightDinner.label}
                </span>
                <span className="text-xs font-semibold text-[#525856] tabular-nums">
                  {HOSTEL_DATA.tonightDinner.servingWindow}
                </span>
              </div>

              <p className="mt-2.5 font-[family-name:var(--font-hostel-display)] text-base leading-snug font-bold text-[#171A19]">
                {HOSTEL_DATA.tonightDinner.dishes}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#9A4A06]">
                  <CheckCircle2 size={13} aria-hidden="true" />4 Meals Daily Included
                </span>
                <Link
                  href="/hostel-pg/amenities#mess-menu"
                  className="text-xs font-bold text-[#0C6158] underline-offset-4 hover:underline"
                >
                  7-Day Mess Chart →
                </Link>
              </div>
            </div>

            {/* BENTO TILE 3: All-Inclusive Monthly Rent Strip + CTA */}
            <div className="rounded-2xl border border-[#0C6158] bg-[#0C6158] p-5 text-white">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#E6F2F0] uppercase">
                    All-Inclusive Monthly Rent
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-hostel-display)] text-2xl font-extrabold tracking-[-0.02em] text-white tabular-nums">
                    From {formatInr(HOSTEL_DATA.brand.startingRentInr)}{' '}
                    <span className="text-sm font-semibold text-[#E6F2F0]">/ mo</span>
                  </p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#0C6158]">
                  Zero Brokerage
                </span>
              </div>

              <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#E6F2F0]">
                <Wifi size={14} className="shrink-0" aria-hidden="true" />
                <span>200 Mbps Fiber + 4 Meals + Twice-Weekly Laundry Included</span>
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/hostel-pg/visit"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-4 text-sm font-bold text-[#0C6158] transition-colors hover:bg-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C6158]"
                >
                  <span>Schedule Parent Visit</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/hostel-pg/rooms"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/40 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C6158]"
                >
                  Fee Calculator
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
