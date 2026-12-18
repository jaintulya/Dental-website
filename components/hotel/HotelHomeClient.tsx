'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Car,
  Check,
  Clock,
  Coffee,
  ExternalLink,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Plane,
  Sparkles,
  Star,
  Train,
  Users,
} from 'lucide-react';
import { HOTEL_DATA } from '@/data/hotel';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const GALLERY_ITEMS = [
  {
    src: '/assets/hotel-resort/pool-villa.jpg',
    alt: 'Private limestone plunge pool villa surrounded by tropical palms',
    caption: 'Cypress Plunge Pool Villa · Private Heated Court',
  },
  {
    src: '/assets/hotel-resort/lake-suite.jpg',
    alt: 'Sunlit wetlands verandah suite with handcrafted cane lounging',
    caption: 'Wetlands Verandah Suite · Western Sunset Views',
  },
  {
    src: '/assets/hotel-resort/dining-pavilion.jpg',
    alt: 'Open-air stone dining pavilion serving slow-cooked regional meals',
    caption: 'Conservatory Dining Pavilion · Clay-Pot Hearth',
  },
  {
    src: '/assets/hotel-resort/hero.jpg',
    alt: 'Twilight reflection along the resort lap pool bordered by palms',
    caption: 'Sanctuary Lap Pool · Dusk Reflection Deck',
  },
];

const GUEST_REVIEWS = [
  {
    name: 'Meera & Rohan K.',
    stay: 'Cypress Plunge Pool Villa · Anniversary Weekend',
    quote:
      'Booked directly on WhatsApp and received complimentary dawn canoe passes plus courtyard breakfast. Completely silent at night — felt hours away from Ahmedabad.',
  },
  {
    name: 'Dr. Devang Shah',
    stay: 'Wetlands Verandah Suite · Family Stay',
    quote:
      'Spotless rooms, warm unhurried hospitality, and the clay-pot dinner under the stars was unforgettable. Our parents loved the ground-level garden paths.',
  },
  {
    name: 'Ananya Deshmukh',
    stay: 'Courtyard Canopy Suite · Solo Birding Retreat',
    quote:
      'Waking up to flamingoes at 6:15 AM with their local naturalist and returning to warm millet biscuits and Nilgiri tea was the reset I needed.',
  },
];

const DISTANCE_CHIPS = [
  { icon: Plane, label: 'Ahmedabad Airport (AMD)', distance: '72 min drive' },
  { icon: Car, label: 'S.G. Highway / Sanand', distance: '42 min drive' },
  { icon: Train, label: 'Kalupur Railway Station', distance: '68 min drive' },
  { icon: MapPin, label: 'Nal Sarovar Bird Sanctuary', distance: '12 min drive' },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};

export function HotelHomeClient() {
  const [checkIn, setCheckIn] = useState('This Friday');
  const [checkOut, setCheckOut] = useState('Sunday');
  const [guests, setGuests] = useState('2 Adults');

  const quickAvailabilityHref = buildWhatsAppLink(
    HOTEL_DATA.whatsappNumber,
    `Hello ${HOTEL_DATA.brand}, I would like to check direct-booking availability for ${guests} (Check-in: ${checkIn}, Check-out: ${checkOut}).`,
  );

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${HOTEL_DATA.brand}, ${HOTEL_DATA.address}`,
  )}`;

  const lowestRate = Math.min(...HOTEL_DATA.suites.map((s) => s.nightlyRateInr));

  return (
    <div className="bg-[#FBF8F3] text-[#162629]">
      {/* 1. Full-Bleed Hero + Quick Availability Bar */}
      <section className="relative overflow-hidden bg-[#162629]">
        <div className="relative min-h-[84svh] w-full">
          <Image
            src="/assets/hotel-resort/hero.jpg"
            alt="Aura Retreat lap pool and stone pavilions framed by palms at twilight"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#162629] via-[#162629]/55 to-[#162629]/30" />

          <div className="relative z-10 mx-auto flex min-h-[84svh] max-w-7xl flex-col justify-end px-4 pt-20 pb-10 sm:px-6 lg:px-8 lg:pb-14">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#162629]/60 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#F2ECE1] uppercase backdrop-blur-sm">
                <MapPin size={12} className="text-[#C88A3B]" aria-hidden="true" />
                <span>
                  {HOTEL_DATA.neighborhood} · 55 Mins from Ahmedabad
                </span>
              </p>

              <h1 className="mt-5 font-[family-name:var(--font-hotel-serif)] text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[1.06] text-[#FBF8F3]">
                Private plunge pool villas beside the Nal Sarovar wetlands.
              </h1>

              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#FBF8F3]/85 sm:text-lg">
                Eighteen limestone suites and walled pool villas designed for slow
                mornings, guided dawn birding trails, and clay-pot courtyard
                dining — starting from{' '}
                <strong className="font-semibold text-white">
                  ₹{lowestRate.toLocaleString('en-IN')}/night
                </strong>
                .
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#reserve"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C88A3B] px-6 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-[#FBF8F3] hover:text-[#162629]"
                >
                  <span>Reserve Direct</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={quickAvailabilityHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#162629]"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href={HOTEL_DATA.phoneHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-[#FBF8F3] transition hover:border-white"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{HOTEL_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Quick Availability Bar */}
            <div className="mt-10 rounded-2xl border border-white/15 bg-[#FBF8F3] p-4 text-[#162629] shadow-2xl sm:p-5">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-3">
                  <label
                    htmlFor="hotel-checkin"
                    className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#5C6B6E] uppercase"
                  >
                    <Calendar size={12} className="text-[#0F5C5C]" aria-hidden="true" />
                    <span>Check-in</span>
                  </label>
                  <input
                    id="hotel-checkin"
                    type="text"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#162629]/15 bg-white px-3.5 text-sm font-medium text-[#162629] focus:border-[#0F5C5C] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="hotel-checkout"
                    className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#5C6B6E] uppercase"
                  >
                    <Calendar size={12} className="text-[#0F5C5C]" aria-hidden="true" />
                    <span>Check-out</span>
                  </label>
                  <input
                    id="hotel-checkout"
                    type="text"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#162629]/15 bg-white px-3.5 text-sm font-medium text-[#162629] focus:border-[#0F5C5C] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="hotel-guests"
                    className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#5C6B6E] uppercase"
                  >
                    <Users size={12} className="text-[#0F5C5C]" aria-hidden="true" />
                    <span>Guests</span>
                  </label>
                  <select
                    id="hotel-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#162629]/15 bg-white px-3.5 text-sm font-medium text-[#162629] focus:border-[#0F5C5C] focus:outline-none"
                  >
                    <option value="2 Adults">2 Adults</option>
                    <option value="2 Adults + 1 Child">2 Adults + 1 Child</option>
                    <option value="4 Adults (2 Suites)">4 Adults (2 Suites)</option>
                    <option value="Family / Group Retreat">Family / Group Retreat</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <a
                    href={quickAvailabilityHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F5C5C] px-4 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#162629]"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>Check Availability</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Direct-Booking Incentive Ribbon & Trust Bar */}
      <section className="border-b border-[#162629]/10 bg-[#0F5C5C] text-[#FBF8F3]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold tracking-wide sm:text-sm">
            <span className="inline-flex items-center gap-1.5 text-[#F2ECE1]">
              <Sparkles size={15} className="text-[#C88A3B]" aria-hidden="true" />
              Save 15% Direct
            </span>
            <span className="text-white/35">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Coffee size={15} className="text-[#C88A3B]" aria-hidden="true" />
              Complimentary Courtyard Breakfast
            </span>
            <span className="hidden text-white/35 sm:inline">•</span>
            <span className="hidden sm:inline">Free Date Rescheduling (48h)</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold">
            <Star size={14} className="fill-[#C88A3B] text-[#C88A3B]" aria-hidden="true" />
            <span>4.9 ★ from 340+ Google Reviews</span>
          </div>
        </div>
      </section>

      {/* 3. Rooms & Suites */}
      <section id="rooms" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div {...fadeUp} className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
              Villas & Pavilions
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#162629]">
              Restful spaces framed by water & shade.
            </h2>
          </div>
          <Link
            href="/hotel-resort/rooms"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C5C] underline underline-offset-4 hover:text-[#162629]"
          >
            <span>Compare all suites</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {HOTEL_DATA.suites.map((suite, idx) => (
            <motion.article
              key={suite.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#162629]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE1]">
                <Image
                  src={suite.image}
                  alt={suite.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#162629]/80 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#FBF8F3] uppercase backdrop-blur-sm">
                  {suite.tier}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-hotel-serif)] text-2xl leading-snug text-[#162629]">
                    {suite.name}
                  </h3>
                </div>

                {/* Single-row room spec icon bar */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#162629]/10 py-3 text-xs font-medium text-[#5C6B6E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 size={13} className="text-[#0F5C5C]" aria-hidden="true" />
                    {suite.sizeSqFt}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble size={13} className="text-[#0F5C5C]" aria-hidden="true" />
                    King Bed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={13} className="text-[#0F5C5C]" aria-hidden="true" />
                    {suite.maxGuests}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5C6B6E]">
                  {suite.summary}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-[#162629]/85">
                  {suite.inclusions.slice(0, 3).map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check
                        size={14}
                        className="mt-0.5 shrink-0 text-[#0F5C5C]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex items-baseline justify-between border-t border-[#162629]/10 pt-4">
                    <div>
                      <span className="block text-[10px] font-bold tracking-[0.14em] text-[#5C6B6E] uppercase">
                        Starting from
                      </span>
                      <span className="font-[family-name:var(--font-hotel-serif)] text-2xl text-[#162629] tabular-nums">
                        ₹{suite.nightlyRateInr.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#5C6B6E]"> / night</span>
                    </div>

                    <Link
                      href={`/hotel-resort/rooms/${suite.slug}`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#0F5C5C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#162629]"
                    >
                      <span>View Villa</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 4. Curated Experiences & Slow Dining */}
      <section className="border-y border-[#162629]/10 bg-[#F2ECE1] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div {...fadeUp} className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
                Rhythm of the Wetlands
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#162629]">
                Curated experiences from dawn birding to clay-pot dinners.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {HOTEL_DATA.experiences.map((exp) => (
                  <div
                    key={exp.title}
                    className="rounded-xl border border-[#162629]/10 bg-[#FBF8F3] p-5"
                  >
                    <p className="text-[11px] font-bold tracking-[0.16em] text-[#0F5C5C] uppercase">
                      {exp.time}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-hotel-serif)] text-xl text-[#162629]">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C6B6E]">
                      {exp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#162629]/10 bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/assets/hotel-resort/dining-pavilion.jpg"
                    alt="Aura Retreat open-air conservatory dining pavilion"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#C88A3B] uppercase">
                    Conservatory Table
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-hotel-serif)] text-2xl text-[#162629]">
                    Orchard-to-Table Regional Kitchen
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6B6E]">
                    Complimentary artisanal breakfast for direct guests, sunset
                    millet high-tea, and slow sandstone-hearth dinners harvested
                    from our Kesarbaugh kitchen garden.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/hotel-resort/dining"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#162629] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#0F5C5C]"
                    >
                      <span>Explore Dining</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/hotel-resort/experiences"
                      className="inline-flex min-h-[42px] items-center rounded-full border border-[#162629]/20 px-4 py-2 text-xs font-semibold text-[#162629] transition hover:border-[#0F5C5C]"
                    >
                      All Experiences
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Property Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
            Sanctuary Gallery
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#162629]">
            Limestone courtyards, palm shade, and quiet water.
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {GALLERY_ITEMS.map((item) => (
            <motion.figure
              key={item.src}
              {...fadeUp}
              className="group overflow-hidden rounded-2xl border border-[#162629]/10 bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs font-medium text-[#5C6B6E]">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* 6. Guest Reviews */}
      <section className="border-y border-[#162629]/10 bg-[#F2ECE1] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
                Guest Notes
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-[clamp(1.85rem,3.2vw,2.75rem)] text-[#162629]">
                Loved by weekend travellers & families.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#162629]/15 bg-[#FBF8F3] px-4 py-2 text-xs font-bold text-[#162629]">
              <Star size={14} className="fill-[#C88A3B] text-[#C88A3B]" aria-hidden="true" />
              <span>4.9 / 5 Average · 340+ Verified Stays</span>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review) => (
              <motion.blockquote
                key={review.name}
                {...fadeUp}
                className="flex flex-col justify-between rounded-2xl border border-[#162629]/10 bg-[#FBF8F3] p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#C88A3B]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#162629]/90">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#162629]/10 pt-3">
                  <p className="text-sm font-bold text-[#162629]">{review.name}</p>
                  <p className="text-xs text-[#5C6B6E]">{review.stay}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Direct Reservation Form + Location & How to Reach */}
      <section id="reserve" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div {...fadeUp} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
              Location & Direct Booking
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#162629]">
              Plan your wetlands retreat.
            </h2>
            <p className="mt-3 max-w-[55ch] text-base leading-relaxed text-[#5C6B6E]">
              Reserve directly with our Sanand sanctuary desk for 15% lower
              tariffs than OTA portals, complimentary courtyard breakfast, and
              priority plunge-pool villa selection.
            </p>

            {/* How to Reach Distance Chips */}
            <div className="mt-7">
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#162629] uppercase">
                How to Reach
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {DISTANCE_CHIPS.map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <div
                      key={chip.label}
                      className="flex items-center gap-3 rounded-xl border border-[#162629]/10 bg-[#F2ECE1]/70 px-3.5 py-3"
                    >
                      <Icon size={16} className="shrink-0 text-[#0F5C5C]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold text-[#162629]">{chip.label}</p>
                        <p className="text-[11px] text-[#5C6B6E]">{chip.distance}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 space-y-3 rounded-2xl border border-[#162629]/10 bg-white p-5 text-sm">
              <p className="flex items-start gap-2.5 text-[#162629]">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#0F5C5C]" aria-hidden="true" />
                <span>{HOTEL_DATA.address}</span>
              </p>
              <p className="flex items-start gap-2.5 text-[#5C6B6E]">
                <Clock size={17} className="mt-0.5 shrink-0 text-[#0F5C5C]" aria-hidden="true" />
                <span>{HOTEL_DATA.hours}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#0F5C5C]/30 px-4 py-2 text-xs font-semibold text-[#0F5C5C] transition hover:bg-[#0F5C5C] hover:text-white"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a
                  href={HOTEL_DATA.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#162629]/15 px-4 py-2 text-xs font-semibold text-[#162629]"
                >
                  <Phone size={13} aria-hidden="true" />
                  <span>{HOTEL_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-6">
            <div className="rounded-2xl border border-[#162629]/10 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-[family-name:var(--font-hotel-serif)] text-2xl text-[#162629]">
                Direct Reservation Enquiry
              </h3>
              <p className="mt-1 mb-6 text-sm text-[#5C6B6E]">
                Receive instant tariff confirmation & direct-booking savings on WhatsApp.
              </p>

              <ShowcaseEnquiryForm
                businessName={HOTEL_DATA.brand}
                whatsappNumber={HOTEL_DATA.whatsappNumber}
                selectLabel="Preferred Villa / Suite"
                options={HOTEL_DATA.suites.map((s) => ({
                  label: `${s.name} (From ₹${s.nightlyRateInr.toLocaleString('en-IN')}/night)`,
                  value: s.name,
                }))}
                secondaryFieldLabel="Check-in dates & guest count"
                secondaryFieldPlaceholder="e.g. 24–26 Oct, 2 Adults"
                submitLabel="Request Direct Reservation"
                buttonClassName="bg-[#0F5C5C] text-white hover:bg-[#162629]"
                successHeadline="Reservation enquiry ready"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
