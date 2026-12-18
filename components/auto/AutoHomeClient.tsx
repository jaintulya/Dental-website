'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { AUTO_DATA, type VehicleClassKey } from '@/data/car-detailing';
import { BeforeAfterCompare } from '@/components/shared/BeforeAfterCompare';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const GALLERY_BUILDS = [
  {
    src: '/assets/car-detailing/hero.jpg',
    alt: 'Black sports coupe finished with full-body TPU PPF under studio LED lights',
    carModel: 'BMW M340i · Black Sapphire',
    spec: '190μm Optical TPU PPF · 7-Yr E-Warranty',
  },
  {
    src: '/assets/car-detailing/ppf-apply.jpg',
    alt: 'Technician applying plotter-cut paint protection film in dust-free bay',
    carModel: 'Mercedes-Benz GLC 300',
    spec: 'Plotter-Cut Wrapped Edges · IR Cured',
  },
  {
    src: '/assets/car-detailing/paint-after.jpg',
    alt: 'Mirror gloss black hood after two-stage swirl correction and 9H ceramic',
    carModel: 'Audi Q5 · Mythos Black',
    spec: '2-Stage Correction + 9H Ceramic Armor',
  },
  {
    src: '/assets/car-detailing/paint-before.jpg',
    alt: 'Close-up inspection of clearcoat swirl marks prior to ultrasonic paint correction',
    carModel: 'Pre-Bay Paint Audit',
    spec: 'Ultrasonic Micron Mapping · Scangrip CRI+',
  },
];

const OWNER_REVIEWS = [
  {
    owner: 'Harshvardhan S.',
    vehicle: 'BMW X5 · Full-Body 190μm TPU PPF',
    quote:
      'Every edge on the bonnet and fenders is tucked cleanly — zero visible seams even on white paint. Digital E-warranty card was registered at handover.',
  },
  {
    owner: 'Kunal & Priya Desai',
    vehicle: 'Toyota Fortuner Legender · 9H Ceramic',
    quote:
      'Our black Fortuner had heavy dealership wash swirls on delivery day. After their 2-stage correction and IR-baked ceramic, water sheets off effortlessly.',
  },
  {
    owner: 'Siddharth M.',
    vehicle: 'Skoda Octavia vRS · Cabin & Paint Refresh',
    quote:
      'Finally a detailing bay in Ahmedabad that keeps Nappa leather factory-matte instead of spraying greasy dashboard polish. Super punctual handover.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

export function AutoHomeClient() {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassKey>('sedan');

  const activeVehicleLabel =
    AUTO_DATA.vehicleClasses.find((v) => v.key === vehicleClass)?.label ||
    'Executive Sedan';

  const instantQuoteHref = buildWhatsAppLink(
    AUTO_DATA.whatsappNumber,
    `Hello ${AUTO_DATA.brand}, I want an instant PPF / 9H Ceramic quote for my ${activeVehicleLabel}.`,
  );

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${AUTO_DATA.brand}, ${AUTO_DATA.address}`,
  )}`;

  return (
    <div className="bg-[#111214] text-[#F4F4F2]">
      {/* 1. High-Gloss Studio Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#111214]">
        <div className="relative min-h-[82svh] w-full">
          <Image
            src="/assets/car-detailing/hero.jpg"
            alt="Black sports coupe inside Aura Auto Studio dust-controlled LED bay on S.G. Highway"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111214] via-[#111214]/80 to-[#111214]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111214] via-transparent to-transparent" />

          <div className="relative z-10 mx-auto flex min-h-[82svh] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded border border-[#D4A138]/40 bg-[#1B1D21]/85 px-3 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#D4A138] uppercase backdrop-blur-sm">
                <MapPin size={12} aria-hidden="true" />
                <span>
                  {AUTO_DATA.neighborhood}, {AUTO_DATA.city} · Dust-Free IR Bays
                </span>
              </p>

              <h1 className="mt-5 font-[family-name:var(--font-auto-display)] text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.04] font-bold tracking-tight text-white uppercase">
                Optical TPU PPF &amp; 9H Ceramic{' '}
                <span className="text-[#D92B2B]">built for Indian highways.</span>
              </h1>

              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#F4F4F2]/80 sm:text-lg">
                Plotter-cut 190-micron self-healing film, ultrasonic clearcoat
                swirl correction, and factory-matte cabin restoration — starting
                from{' '}
                <strong className="font-semibold text-white">₹7,500</strong>{' '}
                with digital E-Warranty.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#quote"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded bg-[#D92B2B] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-white hover:text-[#111214]"
                >
                  <span>Get Instant Car Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={instantQuoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#111214]"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp Bay Desk</span>
                </a>
                <a
                  href={AUTO_DATA.phoneHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded border border-white/20 px-4 py-3 text-sm font-semibold text-[#F4F4F2] transition hover:border-white"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{AUTO_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & E-Warranty Bar */}
      <section className="border-b border-white/10 bg-[#1B1D21]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Star, value: '4.9 ★', label: '280+ Google Reviews' },
            { icon: ShieldCheck, value: '7-Year', label: 'Non-Yellowing E-Warranty' },
            { icon: Layers, value: '190 μm', label: 'Optical Self-Healing TPU' },
            { icon: Sparkles, value: 'IR Cured', label: 'Dust-Controlled Studio Bays' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3">
                <Icon
                  size={18}
                  className="mt-1 shrink-0 text-[#D4A138]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-[family-name:var(--font-auto-display)] text-xl font-bold text-white sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#9CA3AF]">{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Services & Packages with Interactive Hatchback / Sedan / SUV / Luxury Toggle */}
      <section id="packages" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div {...fadeUp} className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#D4A138] uppercase">
              Transparent Studio Tariff
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-[clamp(1.9rem,3.6vw,3rem)] leading-tight font-bold text-white uppercase">
              Select your vehicle class for exact ₹ pricing.
            </h2>
          </div>

          {/* Interactive Vehicle Class Toggle */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-white/10 bg-[#1B1D21] p-1.5"
            role="tablist"
            aria-label="Select vehicle class for pricing"
          >
            {AUTO_DATA.vehicleClasses.map((vc) => {
              const active = vehicleClass === vc.key;
              return (
                <button
                  key={vc.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setVehicleClass(vc.key)}
                  className={`min-h-[40px] rounded px-3.5 py-2 text-xs font-bold tracking-wider uppercase transition ${
                    active
                      ? 'bg-[#D92B2B] text-white shadow-sm'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {vc.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {AUTO_DATA.packages.map((pkg) => {
            const price = pkg.pricing[vehicleClass];
            const pkgWaHref = buildWhatsAppLink(
              AUTO_DATA.whatsappNumber,
              `Hello ${AUTO_DATA.brand}, I want to book "${pkg.name}" for my ${activeVehicleLabel} (Listed ₹${price.toLocaleString('en-IN')}).`,
            );

            return (
              <motion.article
                key={pkg.id}
                {...fadeUp}
                className={`relative flex flex-col rounded-xl border p-6 transition hover:-translate-y-1 ${
                  pkg.popular
                    ? 'border-[#D92B2B] bg-[#1B1D21] shadow-lg shadow-[#D92B2B]/10'
                    : 'border-white/10 bg-[#1B1D21]/80'
                }`}
              >
                {pkg.popular ? (
                  <span className="absolute -top-3 right-5 rounded bg-[#D92B2B] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-white uppercase">
                    Most Booked
                  </span>
                ) : null}

                {/* Micron & Warranty Spec Pills */}
                <div className="flex flex-wrap gap-2">
                  <span className="rounded border border-[#D4A138]/35 bg-[#D4A138]/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#D4A138] uppercase">
                    {pkg.warrantyNote}
                  </span>
                  <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#9CA3AF] uppercase">
                    {pkg.cureTime}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-auto-display)] text-2xl font-bold text-white uppercase">
                  {pkg.name}
                </h3>

                <div className="my-5 border-y border-white/10 py-4">
                  <span className="block text-[10px] font-bold tracking-[0.16em] text-[#9CA3AF] uppercase">
                    Starting from · {activeVehicleLabel}
                  </span>
                  <p className="mt-1 font-[family-name:var(--font-auto-display)] text-4xl font-bold text-white tabular-nums">
                    ₹{price.toLocaleString('en-IN')}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#9CA3AF]">
                  {pkg.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs text-[#F4F4F2]/90">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check
                        size={14}
                        className="mt-0.5 shrink-0 text-[#D92B2B]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href={pkgWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded text-xs font-bold tracking-wider uppercase transition ${
                      pkg.popular
                        ? 'bg-[#D92B2B] text-white hover:bg-white hover:text-[#111214]'
                        : 'border border-white/20 bg-white/5 text-white hover:bg-[#D92B2B] hover:border-[#D92B2B]'
                    }`}
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>Book for {activeVehicleLabel}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Core Services Strip */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {AUTO_DATA.services.map((srv) => (
            <div
              key={srv.id}
              className="rounded-xl border border-white/10 bg-[#1B1D21]/50 p-5"
            >
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#D4A138] uppercase">
                {srv.subtitle}
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-auto-display)] text-lg font-bold text-white uppercase">
                {srv.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                {srv.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {srv.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-[#F4F4F2]/80"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Before & After Paint Correction + Car-Model Tagged Gallery */}
      <section className="border-y border-white/10 bg-[#1B1D21] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div {...fadeUp} className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.2em] text-[#D4A138] uppercase">
                Swirl &amp; Clearcoat Leveling
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-[clamp(1.85rem,3.4vw,2.85rem)] leading-tight font-bold text-white uppercase">
                Drag to inspect 2-stage paint correction.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                Zero silicone fillers. Every panel is ultrasonic-measured and
                inspected under Scangrip CRI+ daylight lamps before locking the
                gloss with 9H ceramic or 190-micron TPU film.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/car-detailing/gallery"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#D92B2B] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white hover:text-[#111214]"
                >
                  <span>Full Bay Gallery</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  href="/car-detailing/services"
                  className="inline-flex min-h-[44px] items-center rounded border border-white/20 px-4 py-2.5 text-xs font-semibold text-white uppercase transition hover:border-white"
                >
                  Technical Specs
                </Link>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-white/15">
                <BeforeAfterCompare
                  beforeImage="/assets/car-detailing/paint-before.jpg"
                  afterImage="/assets/car-detailing/paint-after.jpg"
                  beforeAlt="Clearcoat swirl marks and spider-webbing prior to correction"
                  afterAlt="Mirror-gloss corrected clearcoat finished with 9H ceramic coating"
                  beforeLabel="SWIRLED CLEARCOAT"
                  afterLabel="9H CERAMIC FINISH"
                  accentColor="#D92B2B"
                />
              </div>
            </motion.div>
          </div>

          {/* Car-Model Tagged Gallery */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_BUILDS.map((item) => (
              <motion.figure
                key={item.src}
                {...fadeUp}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#111214]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-[family-name:var(--font-auto-display)] text-sm font-bold text-white uppercase">
                    {item.carModel}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#D4A138]">
                    {item.spec}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 4-Step Studio Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#D4A138] uppercase">
            Studio Workflow
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-[clamp(1.8rem,3.2vw,2.75rem)] font-bold text-white uppercase">
            Precision bay protocol from intake to IR handover.
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUTO_DATA.processSteps.map((step) => (
            <motion.div
              key={step.step}
              {...fadeUp}
              className="rounded-xl border border-white/10 bg-[#1B1D21] p-5"
            >
              <span className="font-[family-name:var(--font-auto-display)] text-3xl font-bold text-[#D92B2B]">
                {step.step}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-auto-display)] text-lg font-bold text-white uppercase">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                {step.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Owner Testimonials (Car-Model Tagged) */}
      <section className="border-y border-white/10 bg-[#1B1D21] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#D4A138] uppercase">
                Owner Reviews
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-[clamp(1.8rem,3.2vw,2.75rem)] font-bold text-white uppercase">
                Trusted by Ahmedabad enthusiasts.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#111214] px-4 py-2 text-xs font-bold text-white">
              <Star size={14} className="fill-[#D4A138] text-[#D4A138]" aria-hidden="true" />
              <span>4.9 ★ · 280+ Verified Bay Handovers</span>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {OWNER_REVIEWS.map((rev) => (
              <motion.blockquote
                key={rev.owner}
                {...fadeUp}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111214] p-6"
              >
                <div>
                  <span className="inline-block rounded border border-[#D4A138]/35 bg-[#D4A138]/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#D4A138] uppercase">
                    {rev.vehicle}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F4F2]/90">
                    “{rev.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-white/10 pt-3 text-xs font-bold text-white">
                  {rev.owner}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quick Quote Form + Studio Location */}
      <section id="quote" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div {...fadeUp} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D4A138] uppercase">
              Visit S.G. Highway Studio
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-[clamp(1.85rem,3.4vw,2.85rem)] leading-tight font-bold text-white uppercase">
              Book a free paint thickness &amp; lighting inspection.
            </h2>
            <p className="mt-3 max-w-[55ch] text-base leading-relaxed text-[#9CA3AF]">
              Drive in for a complimentary 15-minute ultrasonic clearcoat audit
              before deciding between 9H Ceramic and Full-Body TPU PPF.
            </p>

            <div className="mt-7 space-y-3 rounded-xl border border-white/10 bg-[#1B1D21] p-5 text-sm">
              <p className="flex items-start gap-2.5 text-white">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#D92B2B]"
                  aria-hidden="true"
                />
                <span>{AUTO_DATA.address}</span>
              </p>
              <p className="flex items-start gap-2.5 text-[#9CA3AF]">
                <Clock
                  size={17}
                  className="mt-0.5 shrink-0 text-[#D4A138]"
                  aria-hidden="true"
                />
                <span>{AUTO_DATA.hours}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[#D4A138]/40 px-4 py-2 text-xs font-bold text-[#D4A138] uppercase transition hover:bg-[#D4A138] hover:text-[#111214]"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a
                  href={AUTO_DATA.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-white/20 px-4 py-2 text-xs font-bold text-white uppercase"
                >
                  <Phone size={13} aria-hidden="true" />
                  <span>{AUTO_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-[#1B1D21] p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-auto-display)] text-2xl font-bold text-white uppercase">
                Instant Bay Quote
              </h3>
              <p className="mt-1 mb-6 text-sm text-[#9CA3AF]">
                Share your car model &amp; preferred package for exact bay availability.
              </p>

              <ShowcaseEnquiryForm
                theme="dark"
                businessName={AUTO_DATA.brand}
                whatsappNumber={AUTO_DATA.whatsappNumber}
                selectLabel="Select Protection Package"
                options={AUTO_DATA.packages.map((p) => ({
                  label: `${p.name} (From ₹${p.pricing.hatchback.toLocaleString('en-IN')})`,
                  value: p.name,
                }))}
                secondaryFieldLabel="Car model, colour & preferred bay date"
                secondaryFieldPlaceholder="e.g. Black Hyundai Creta · This Friday"
                submitLabel="Get Instant Studio Quote"
                buttonClassName="bg-[#D92B2B] text-white hover:bg-white hover:text-[#111214]"
                successHeadline="Studio quote request ready"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
