'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { REALTY_DATA } from '@/data/real-estate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

const MARKET_FILTERS = [
  'All',
  'Ambli–Bopal',
  'Sindhu Bhavan Road',
  'Thaltej',
  'Science City',
] as const;

const ADVISORY_PILLARS = [
  {
    code: '01',
    title: 'RERA Carpet Verification',
    feeNote: 'Included in buyer dossier',
    description:
      'Side-by-side audit of net usable RERA carpet area vs super built-up loading before you visit or pay a token.',
  },
  {
    code: '02',
    title: 'Title & Legal Due Diligence',
    feeNote: 'Zero hidden commissions',
    description:
      'Complete NA/NOC checks, RERA escrow schedule review, and developer delivery track record verification.',
  },
  {
    code: '03',
    title: 'Fee Transparency Guarantee',
    feeNote: '0% Buyer Fee on Mandates',
    description:
      'Zero buyer brokerage on direct developer mandates. Standard 1% advisory fee on verified secondary resale homes.',
  },
];

const CONNECTIVITY_PILLS = [
  'S.G. Highway · 4 min',
  'S.P. Ring Road · 6 min',
  'Thaltej Metro · 8 min',
  'Zydus Hospital · 7 min',
  'Ahmedabad Int. School · 6 min',
  'Sindhu Bhavan Retail · 5 min',
];

const GALLERY_PHOTOS = [
  {
    src: '/assets/real-estate/villa-exterior.jpg',
    label: 'Ambli–Bopal · Sandstone Villa Courtyards',
    alt: 'Sunlit contemporary sandstone bungalow villa with shaded verandah',
  },
  {
    src: '/assets/real-estate/hero.jpg',
    label: 'Sindhu Bhavan · Cantilevered Sky Decks',
    alt: 'Architectural twilight sky residence overlooking lap pool',
  },
  {
    src: '/assets/real-estate/interior-living.jpg',
    label: 'Thaltej · Park-Facing All-Corner Living',
    alt: 'Natural light filled limestone living area overlooking greenery',
  },
];

const BUYER_REVIEWS = [
  {
    name: 'Kunal & Priya Desai',
    context: 'Bought 5 BHK Villa · Ambli–Bopal',
    quote:
      'Aura Realty gave us an honest carpet-area sheet and scheduled an afternoon visit so we could see actual west-sun heat. Zero pressure and spotless paperwork.',
  },
  {
    name: 'Dr. Hemant Parikh',
    context: 'NRI Buyer (London) · Sindhu Bhavan Duplex',
    quote:
      'Coordinated video walkthroughs, RERA document verification, and bank disbursement while we were overseas. Easily the most transparent team in Ahmedabad.',
  },
  {
    name: 'Anjali & Vikram Sheth',
    context: 'Bought 4 BHK Residence · Thaltej',
    quote:
      'We received WhatsApp floor plans within minutes and compared three park-facing projects in a single morning. Saved weeks of broker calls.',
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ambli+Bopal+Road+Ahmedabad';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

export function RealtyHomeClient() {
  const [selectedMarket, setSelectedMarket] =
    useState<(typeof MARKET_FILTERS)[number]>('All');

  const filteredListings =
    selectedMarket === 'All'
      ? REALTY_DATA.listings
      : REALTY_DATA.listings.filter((l) => l.neighborhood === selectedMarket);

  const generalWhatsApp = buildWhatsAppLink(
    REALTY_DATA.whatsappNumber,
    'Hello Aura Realty, please share verified floor plans and current price sheets for West Ahmedabad.',
  );

  return (
    <div className="bg-[#F7F5F0] text-[#181D1C]">
      {/* 1. ARCHITECTURAL HERO WITH QUICK-FILTER SUMMARY */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 border border-[#B08D57]/40 bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.16em] text-[#1B4332] uppercase">
              <ShieldCheck size={14} className="text-[#B08D57]" aria-hidden="true" />
              <span>West Ahmedabad · Verified Luxury Mandates</span>
            </p>

            <h1 className="mt-5 font-[family-name:var(--font-realty-serif)] text-[clamp(2.35rem,4.8vw,4rem)] leading-[1.08] text-[#181D1C]">
              Gated villas &amp; sky residences in{' '}
              <span className="text-[#1B4332]">Ambli, SBR &amp; Thaltej.</span>
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#5A6360] sm:text-lg">
              Direct developer mandates and RERA-verified resale homes starting
              from <strong className="text-[#181D1C]">₹4.90 Cr</strong> — with
              exact carpet-area dossiers, sunlight audits, and zero buyer
              brokerage on primary mandates.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#visit"
                className="inline-flex min-h-[48px] items-center gap-2 rounded bg-[#1B4332] px-7 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-[#143326]"
              >
                <span>Book a Site Visit</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded border border-[#1B4332]/30 bg-white px-5 py-3 text-sm font-bold text-[#1B4332] transition hover:bg-[#1B4332] hover:text-white"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp Brochure</span>
              </a>
              <a
                href={REALTY_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded border border-[#181D1C]/20 px-5 py-3 text-sm font-semibold text-[#181D1C] transition hover:bg-white"
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>

            {/* Quick-Filter Summary Strip */}
            <div className="mt-8 border-t border-[#181D1C]/12 pt-5">
              <p className="text-xs font-bold tracking-[0.16em] text-[#5A6360] uppercase">
                Quick-filter active corridors
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MARKET_FILTERS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setSelectedMarket(m);
                      document
                        .getElementById('listings')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`min-h-[38px] rounded border px-3.5 py-1.5 text-xs font-semibold transition ${
                      selectedMarket === m
                        ? 'border-[#1B4332] bg-[#1B4332] text-white'
                        : 'border-[#181D1C]/15 bg-white text-[#181D1C] hover:border-[#B08D57]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-xl border border-[#181D1C]/12 bg-white p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/assets/real-estate/hero.jpg"
                  alt="Architectural twilight sky residence reflecting over lap pool in West Ahmedabad"
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 48vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 rounded bg-[#181D1C]/88 px-3.5 py-2 text-xs text-white backdrop-blur-sm">
                  <p className="font-semibold">Starting from ₹4.90 Cr</p>
                  <p className="text-[11px] text-[#F7F5F0]/75">
                    4 &amp; 5 BHK Residences · Ready &amp; 2027 Handover
                  </p>
                </div>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-xs text-[#5A6360]">
                <span className="font-semibold text-[#181D1C]">
                  Ambli–Bopal · Sindhu Bhavan · Thaltej
                </span>
                <span>0% Buyer Brokerage on Mandates</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST & RERA BAR */}
      <section className="border-y border-[#181D1C]/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="flex items-center gap-1.5 font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C] tabular-nums">
              <span>4.9</span>
              <Star
                size={18}
                className="fill-[#B08D57] text-[#B08D57]"
                aria-hidden="true"
              />
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5A6360]">
              From 210+ Google Reviews
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C]">
              GUJRERA
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5A6360]">
              Registered · AG/GJ/AHMEDABAD/00481
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C] tabular-nums">
              ₹420 Cr+
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5A6360]">
              West Ahmedabad homes advised
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-realty-serif)] text-2xl text-[#1B4332]">
              0% Fee
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5A6360]">
              On direct developer mandates
            </p>
          </div>
        </div>
      </section>

      {/* 3. FILTERABLE FEATURED LISTINGS */}
      <section
        id="listings"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <motion.div {...fadeUp}>
          <div className="flex flex-col justify-between gap-6 border-b border-[#181D1C]/12 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
                Verified Portfolio
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#181D1C]">
                Featured Residences &amp; Villas
              </h2>
              <p className="mt-2 max-w-[58ch] text-base text-[#5A6360]">
                Transparent all-inclusive starting bands with verified RERA
                carpet measurements and instant WhatsApp floor plans.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter listings by corridor"
              className="flex flex-wrap gap-2"
            >
              {MARKET_FILTERS.map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={selectedMarket === m}
                  type="button"
                  onClick={() => setSelectedMarket(m)}
                  className={`min-h-[40px] rounded px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase transition ${
                    selectedMarket === m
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
            {filteredListings.map((item) => {
              const brochureLink = buildWhatsAppLink(
                REALTY_DATA.whatsappNumber,
                `Hello Aura Realty, please share the floor plan & RERA brochure for ${item.title} (${item.neighborhood}, ${item.priceDisplay}).`,
              );

              return (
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
                      sizes="(max-width: 768px) 94vw, 46vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded bg-[#181D1C]/88 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                      {item.possession}
                    </span>
                    <span className="absolute top-3.5 right-3.5 rounded bg-white/95 px-3 py-1 text-xs font-bold text-[#1B4332] tabular-nums shadow-sm">
                      Starting {item.priceDisplay}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#5A6360]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            size={13}
                            className="text-[#B08D57]"
                            aria-hidden="true"
                          />
                          {item.neighborhood}, Ahmedabad
                        </span>
                        <span className="text-[#B08D57] uppercase">
                          {item.type}
                        </span>
                      </div>

                      <Link href={`/real-estate/properties/${item.slug}`}>
                        <h3 className="mt-2 font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C] transition group-hover:text-[#1B4332] sm:text-3xl">
                          {item.title}
                        </h3>
                      </Link>

                      {/* Editorial 1px Hairline Spec Strip */}
                      <div className="mt-4 grid grid-cols-3 divide-x divide-[#181D1C]/15 border-y border-[#181D1C]/15 py-2.5 text-xs">
                        <div className="pr-2">
                          <span className="block text-[10px] font-semibold tracking-wider text-[#5A6360] uppercase">
                            Config
                          </span>
                          <span className="mt-0.5 block font-bold text-[#181D1C]">
                            {item.config.split('·')[0].trim()}
                          </span>
                        </div>
                        <div className="px-2.5">
                          <span className="block text-[10px] font-semibold tracking-wider text-[#5A6360] uppercase">
                            RERA Carpet
                          </span>
                          <span className="mt-0.5 block font-bold text-[#181D1C] tabular-nums">
                            {item.carpetSqFt}
                          </span>
                        </div>
                        <div className="pl-2.5">
                          <span className="block text-[10px] font-semibold tracking-wider text-[#5A6360] uppercase">
                            Orientation
                          </span>
                          <span className="mt-0.5 block truncate font-bold text-[#181D1C]">
                            {item.facing.split('·')[0].trim()}
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#5A6360]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                      <a
                        href={brochureLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#1B4332] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#143326]"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        <span>WhatsApp Brochure</span>
                      </a>
                      <Link
                        href={`/real-estate/properties/${item.slug}`}
                        className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-bold tracking-wider text-[#181D1C] uppercase hover:text-[#1B4332]"
                      >
                        <FileText size={14} className="text-[#B08D57]" aria-hidden="true" />
                        <span>Full Floor Specs →</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 4. ADVISORY SERVICES & FEE TRANSPARENCY */}
      <section className="border-y border-[#181D1C]/10 bg-white py-16 lg:py-22">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
                Advisory &amp; Fee Transparency
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#181D1C]">
                Clear numbers before you sign a cheque
              </h2>
            </div>
            <Link
              href="/real-estate/about"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4332] hover:underline"
            >
              <span>Read our diligence checklist</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {ADVISORY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-xl border border-[#181D1C]/12 bg-[#F7F5F0] p-6"
              >
                <div className="flex items-center justify-between text-xs font-bold uppercase">
                  <span className="tracking-[0.16em] text-[#B08D57] tabular-nums">
                    Standard {pillar.code}
                  </span>
                  <span className="rounded bg-[#1B4332]/10 px-2.5 py-0.5 text-[11px] text-[#1B4332]">
                    {pillar.feeNote}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6360]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. NEIGHBORHOOD GALLERY & MICRO-MARKETS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <motion.div {...fadeUp}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
                West Ahmedabad Corridors
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#181D1C]">
                Neighborhood Gallery &amp; Rate Bands
              </h2>
            </div>
            <Link
              href="/real-estate/neighborhoods"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4332] hover:underline"
            >
              <span>Compare all corridors</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.label}
                className="group overflow-hidden rounded-xl border border-[#181D1C]/12 bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 31vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-semibold text-[#181D1C]">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REALTY_DATA.neighborhoods.map((n) => (
              <div
                key={n.name}
                className="rounded-xl border border-[#181D1C]/12 bg-white p-5"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#B08D57] uppercase">
                  {n.profile}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-realty-serif)] text-xl text-[#181D1C]">
                  {n.name}
                </h3>
                <p className="mt-2 text-xs font-bold text-[#1B4332] tabular-nums">
                  {n.avgBand}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5A6360]">
                  {n.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 6. BUYER TESTIMONIALS */}
      <section className="border-y border-[#181D1C]/10 bg-white py-16">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
            Homeowner Stories
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(1.9rem,3.2vw,2.75rem)] leading-tight text-[#181D1C]">
            Trusted by Ahmedabad &amp; NRI families
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {BUYER_REVIEWS.map((rev) => (
              <blockquote
                key={rev.name}
                className="flex flex-col justify-between rounded-xl border border-[#181D1C]/12 bg-[#F7F5F0] p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#B08D57]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-[#B08D57]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#181D1C]">
                    “{rev.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#181D1C]/10 pt-3">
                  <p className="text-sm font-bold text-[#181D1C]">{rev.name}</p>
                  <p className="text-xs text-[#5A6360]">{rev.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7. SITE VISIT FORM + OFFICE LOCATION & CONNECTIVITY PILLS */}
      <section
        id="visit"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
              Private Gallery &amp; Site Tours
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#181D1C]">
              Schedule an accompanied site walkthrough
            </h2>
            <p className="mt-3 max-w-[52ch] text-base text-[#5A6360]">
              Compare 2 to 3 shortlisted villas or sky residences in one curated
              tour — in person or via live HD video for NRI buyers.
            </p>

            {/* Micro-market Connectivity Pills */}
            <div className="mt-6">
              <p className="text-xs font-bold tracking-wider text-[#5A6360] uppercase">
                Key West Ahmedabad Connectivity
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CONNECTIVITY_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded border border-[#181D1C]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#181D1C]"
                  >
                    <CheckCircle2
                      size={12}
                      className="text-[#1B4332]"
                      aria-hidden="true"
                    />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#181D1C]/12 pt-6 text-sm text-[#181D1C]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#B08D57]"
                  aria-hidden="true"
                />
                <span>{REALTY_DATA.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock
                  size={17}
                  className="mt-0.5 shrink-0 text-[#B08D57]"
                  aria-hidden="true"
                />
                <span>{REALTY_DATA.hours}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={REALTY_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#181D1C]/20 bg-white px-4 py-2 text-xs font-bold tracking-wider text-[#181D1C] uppercase hover:border-[#1B4332]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{REALTY_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#1B4332]/30 bg-[#1B4332]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#1B4332] uppercase hover:bg-[#1B4332] hover:text-white"
                >
                  <span>Google Maps</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#181D1C]/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h3 className="font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C]">
              Book Site Visit or Request Dossier
            </h3>
            <p className="mt-1 mb-6 text-sm text-[#5A6360]">
              Receive RERA carpet sheets and floor plans directly on WhatsApp.
            </p>
            <ShowcaseEnquiryForm
              businessName={REALTY_DATA.brand}
              whatsappNumber={REALTY_DATA.whatsappNumber}
              submitLabel="Request Site Visit & Brochure"
              selectLabel="Select Property or Corridor"
              options={REALTY_DATA.listings.map((l) => ({
                label: `${l.title} (${l.neighborhood} · ${l.priceDisplay})`,
                value: l.title,
              }))}
              secondaryFieldLabel="Preferred Day & Local / NRI Video Tour"
              secondaryFieldPlaceholder="e.g. Sunday 4:00 PM · In-person family visit"
              theme="light"
              buttonClassName="bg-[#1B4332] text-white hover:bg-[#143326] uppercase tracking-wider text-xs font-bold"
              successHeadline="Site visit request noted"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
