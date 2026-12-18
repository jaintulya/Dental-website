'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { SALON_DATA } from '@/data/salon';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';
import { SALON_MAPS_URL } from './SalonShell';

const SERVICE_CATEGORIES = [
  'All',
  'Hair Couture',
  'Bridal Atelier',
  'Skin Rituals',
  'Nails & Brow',
] as const;

const PRODUCT_PARTNERS = [
  'Olaplex Bond Care',
  'Kérastase Paris',
  "L'Oréal Professionnel",
  'Dermalogica Pro',
];

const BRIDAL_PACKAGES = [
  {
    name: 'Contemporary Bridal Sitting',
    price: 'Starting from ₹24,500',
    duration: '180 min · Includes private look trial',
    inclusions: [
      'Skin-first luminous HD / airbrush base built for humid venues',
      'Bespoke chignon or soft waves with fresh floral & jewel setting',
      'Saree / lehenga dupatta draping inside our private bridal suite',
    ],
  },
  {
    name: 'Pre-Bridal Radiance Ritual',
    price: 'Starting from ₹14,900',
    duration: '3 visits · 2 weeks prior',
    inclusions: [
      'Porcelain barrier & buccal sculpting facial for glass-skin glow',
      'Signature French gloss + Olaplex deep bond repair treatment',
      'Atelier builder gel manicure & brow architecture',
    ],
  },
];

const SALON_REVIEWS = [
  ...SALON_DATA.reviews,
  {
    id: 'r3',
    name: 'Meghna K. · Regular Guest',
    service: 'Porcelain Barrier Facial & Head Spa',
    quote:
      'Quiet sunlit rooms, genuine Kérastase and Dermalogica products opened at the chair, and zero hurried assembly-line feeling.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

export function SalonHomeClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof SERVICE_CATEGORIES)[number]>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SALON_DATA.services
      : SALON_DATA.services.filter((s) => s.category === selectedCategory);

  const whatsappHref = buildWhatsAppLink(
    SALON_DATA.whatsappNumber,
    'Hello Aura Beauty Atelier, I would like to book an appointment at Sindhu Bhavan Road.',
  );

  return (
    <div>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="border-b border-[#1F1B18]/10 bg-[#FAF7F2] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#8E4A49] uppercase">
              <Sparkles size={13} aria-hidden="true" />
              <span>Sindhu Bhavan Road, Ahmedabad</span>
            </p>

            <h1
              className="mt-4 font-[family-name:var(--font-salon-serif)] font-normal tracking-tight text-[#1F1B18]"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
                lineHeight: 1.04,
              }}
            >
              Unhurried hair couture &{' '}
              <span className="italic text-[#8E4A49]">luminous</span> skin
              craft.
            </h1>

            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#6E655E] sm:text-lg">
              {SALON_DATA.hero.subcopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#book-chair"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#8E4A49] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#733A39]"
              >
                <span>Book Appointment</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a
                href={SALON_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1B18]/20 bg-white px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#1F1B18] uppercase transition hover:border-[#8E4A49] hover:text-[#8E4A49]"
              >
                <Phone size={14} className="text-[#8E4A49]" aria-hidden="true" />
                <span>Call {SALON_DATA.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B8935E]/50 bg-[#EFE9DF] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#1F1B18] uppercase transition hover:bg-[#1F1B18] hover:text-white"
              >
                <MessageCircle
                  size={14}
                  className="text-[#8E4A49]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-6">
            <div className="relative border border-[#B8935E]/40 bg-[#EFE9DF] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/15]">
                <Image
                  src={SALON_DATA.hero.image}
                  alt={SALON_DATA.hero.imageAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 94vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 bg-[#FAF7F2] px-4 py-3">
                <div>
                  <p className="font-[family-name:var(--font-salon-serif)] text-lg font-medium text-[#1F1B18]">
                    4.9 ★ from 410+ Google Reviews
                  </p>
                  <p className="text-xs text-[#6E655E]">
                    Private sunlit chairs · Tue–Sun, 10 AM – 8:30 PM
                  </p>
                </div>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8E4A49] uppercase">
                  By Appointment
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust & Product Pedigree Bar */}
      <section className="border-b border-[#1F1B18]/10 bg-[#EFE9DF]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8E4A49] uppercase">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>100% Authentic Salon-Grade Formulations</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {PRODUCT_PARTNERS.map((brand) => (
              <span
                key={brand}
                className="font-[family-name:var(--font-salon-serif)] text-lg font-medium text-[#1F1B18]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Tabbed Print-Style Service Menu & Rate Card */}
      <section id="menu" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8E4A49] uppercase">
                Service Menu & Rate Card
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-salon-serif)] font-normal text-[#1F1B18]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
              >
                Transparent rituals,{' '}
                <span className="italic text-[#8E4A49]">honest</span> pricing
              </h2>
            </div>
            <Link
              href="/salon/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#8E4A49] uppercase underline underline-offset-4 hover:text-[#1F1B18]"
            >
              <span>Full Service Details</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter salon services"
            className="mt-7 flex flex-wrap gap-2 border-b border-[#1F1B18]/10 pb-5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition ${
                    active
                      ? 'bg-[#8E4A49] text-white'
                      : 'border border-[#1F1B18]/15 bg-white text-[#6E655E] hover:border-[#8E4A49] hover:text-[#1F1B18]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Print-Style Two-Column Rate Card */}
          <div className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {filteredServices.map((service) => (
              <motion.article
                key={service.slug}
                {...fadeUp}
                className="group border-b border-[#1F1B18]/15 py-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <Link
                    href={`/salon/services/${service.slug}`}
                    className="font-[family-name:var(--font-salon-serif)] text-2xl font-medium text-[#1F1B18] transition group-hover:text-[#8E4A49]"
                  >
                    {service.title}
                  </Link>
                  <span className="shrink-0 text-sm font-semibold text-[#8E4A49] tabular-nums">
                    Starting from ₹{service.priceInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-3 text-[11px] font-medium tracking-[0.14em] text-[#B8935E] uppercase">
                  <span>{service.category}</span>
                  <span>·</span>
                  <span>{service.duration}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E655E]">
                  {service.summary}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-[#6E655E]">
                    Ideal for: {service.recommendedFor}
                  </span>
                  <Link
                    href={`/salon/services/${service.slug}`}
                    className="shrink-0 font-semibold text-[#1F1B18] underline underline-offset-4 hover:text-[#8E4A49]"
                  >
                    Ritual steps →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Lookbook Gallery */}
      <section className="border-y border-[#1F1B18]/10 bg-[#EFE9DF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8E4A49] uppercase">
                Atelier Lookbook
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-salon-serif)] font-normal text-[#1F1B18]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
              >
                Recent colour, bridal &{' '}
                <span className="italic text-[#8E4A49]">sanctuary</span> frames
              </h2>
            </div>
            <Link
              href="/salon/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#8E4A49] uppercase underline underline-offset-4 hover:text-[#1F1B18]"
            >
              <span>Explore Lookbook</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SALON_DATA.lookbook.map((item) => (
              <motion.figure
                key={item.id}
                {...fadeUp}
                className="overflow-hidden border border-[#1F1B18]/10 bg-[#FAF7F2]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8E4A49] uppercase">
                    {item.category}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-salon-serif)] text-xl font-medium text-[#1F1B18]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E655E]">
                    {item.note}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bridal & Signature Packages */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8E4A49] uppercase">
              Bridal & Signature Suites
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-salon-serif)] font-normal text-[#1F1B18]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Calm ceremony mornings in our{' '}
              <span className="italic text-[#8E4A49]">private</span> bridal
              suite
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {BRIDAL_PACKAGES.map((pkg) => (
              <motion.article
                key={pkg.name}
                {...fadeUp}
                className="flex flex-col justify-between border border-[#B8935E]/40 bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1F1B18]/10 pb-4">
                    <h3 className="font-[family-name:var(--font-salon-serif)] text-3xl font-medium text-[#1F1B18]">
                      {pkg.name}
                    </h3>
                    <span className="text-sm font-semibold text-[#8E4A49] tabular-nums">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-medium tracking-[0.14em] text-[#B8935E] uppercase">
                    {pkg.duration}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#6E655E]">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E4A49]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4">
                  <a
                    href="#book-chair"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F1B18] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#8E4A49]"
                  >
                    <span>Enquire Bridal Dates</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Client Testimonials */}
      <section className="border-y border-[#1F1B18]/10 bg-[#EFE9DF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8E4A49] uppercase">
              Guest Impressions
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-salon-serif)] font-normal text-[#1F1B18]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.08 }}
            >
              Loved by brides & regulars across Ahmedabad
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SALON_REVIEWS.map((review) => (
              <motion.blockquote
                key={review.id}
                {...fadeUp}
                className="flex flex-col justify-between border border-[#1F1B18]/10 bg-[#FAF7F2] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#B8935E]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-salon-serif)] text-xl italic leading-relaxed text-[#1F1B18]">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#1F1B18]/10 pt-3 text-xs">
                  <p className="font-semibold text-[#1F1B18]">{review.name}</p>
                  <p className="text-[#8E4A49]">{review.service}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Location, Hours & Appointment Form */}
      <section id="book-chair" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8E4A49] uppercase">
              Reserve Your Chair
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-salon-serif)] font-normal text-[#1F1B18]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.08 }}
            >
              Visit our Sindhu Bhavan{' '}
              <span className="italic text-[#8E4A49]">sanctuary</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6E655E]">
              Share your preferred ritual and date. Our front desk confirms
              stylist availability over WhatsApp within 15 minutes.
            </p>

            <div className="mt-7 space-y-4 border border-[#1F1B18]/12 bg-[#EFE9DF]/70 p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#8E4A49]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#6E655E] uppercase">
                    Atelier Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                    {SALON_DATA.address}
                  </p>
                  <a
                    href={SALON_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs font-semibold text-[#8E4A49] underline underline-offset-4"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#1F1B18]/10 pt-4">
                <Clock
                  size={18}
                  className="mt-0.5 shrink-0 text-[#8E4A49]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#6E655E] uppercase">
                    Salon Hours
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1F1B18]">
                    {SALON_DATA.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#1F1B18]/10 pt-4">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-[#8E4A49]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#6E655E] uppercase">
                    Direct Concierge
                  </p>
                  <a
                    href={SALON_DATA.phoneHref}
                    className="mt-1 block text-sm font-semibold text-[#1F1B18] hover:text-[#8E4A49]"
                  >
                    {SALON_DATA.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="border border-[#1F1B18]/12 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <ShowcaseEnquiryForm
              businessName={SALON_DATA.brand}
              whatsappNumber={SALON_DATA.whatsappNumber}
              submitLabel="Request Appointment"
              selectLabel="Select Ritual or Service"
              options={SALON_DATA.services.map((s) => ({
                label: `${s.title} (Starting ₹${s.priceInr.toLocaleString('en-IN')})`,
                value: s.title,
              }))}
              secondaryFieldLabel="Preferred Date & Time"
              secondaryFieldPlaceholder="e.g. Saturday 2:00 PM with Ananya"
              theme="light"
              buttonClassName="bg-[#8E4A49] text-white hover:bg-[#733A39] rounded-full uppercase tracking-[0.14em] text-xs font-semibold"
              successHeadline="Appointment request received"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
