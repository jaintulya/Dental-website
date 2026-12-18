'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { siteConfig, bookingServiceOptions } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { BeforeAfterCompare } from '@/components/shared/BeforeAfterCompare';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';
import { DENTAL_ADDRESS } from './DentalShell';

const TREATMENT_PRICES: Record<string, { price: string; comfort: string }> = {
  whitening: {
    price: 'Starting from ₹4,500',
    comfort: 'Sensitivity-safe gel · 60 min',
  },
  braces: {
    price: 'Starting from ₹28,000',
    comfort: 'Digital 3D preview · EMI available',
  },
  veneers: {
    price: 'Starting from ₹6,500 / tooth',
    comfort: 'Numbed & painless · Mock-up first',
  },
  implant: {
    price: 'Starting from ₹24,000',
    comfort: 'Digital scan · Lifetime warranty',
  },
  rct: {
    price: 'Starting from ₹3,500',
    comfort: 'Single-sitting · Numbing gel first',
  },
  cleaning: {
    price: 'Starting from ₹999',
    comfort: 'Ultrasonic gentle scaling · 45 min',
  },
};

const DOCTOR_PROFILES: Record<
  string,
  { name: string; qualification: string; bio: string }
> = {
  'doctor-1': {
    name: 'Dr. Aarav Mehta',
    qualification: 'MDS Prosthodontics · 15 yrs exp.',
    bio: 'Specialises in natural-looking porcelain veneers, full-mouth rehabilitation, and minimally invasive dental implants.',
  },
  'doctor-2': {
    name: 'Dr. Kavita Shah',
    qualification: 'MDS Orthodontics · 11 yrs exp.',
    bio: 'Certified clear aligner and self-ligating braces specialist focused on comfortable, predictable bite alignment.',
  },
  'doctor-3': {
    name: 'Dr. Ritu Nair',
    qualification: 'MDS Pedodontics · 9 yrs exp.',
    bio: 'Known for calm, fear-free dental visits for children, teenagers, and anxious first-time patients.',
  },
};

const PATIENT_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Snehal Patel',
    treatment: 'Single-Sitting Root Canal',
    quote:
      'I walked in terrified of dental pain, but they applied numbing gel first and checked on me throughout. Truly painless and transparent with the bill.',
  },
  {
    id: 'rev-2',
    name: 'Devika Joshi',
    treatment: 'Clear Aligners & Whitening',
    quote:
      'Dr. Kavita showed me the digital simulation on Day 1 and explained the exact timeline and cost in writing. Zero pushy upselling.',
  },
  {
    id: 'rev-3',
    name: 'Harshvardhan Desai',
    treatment: 'Dental Implant & Crown',
    quote:
      'Spotless operatory, sealed sterilised pouches opened right in front of you, and my implant crown feels completely natural when chewing.',
  },
];

const STERILISATION_ICONS = {
  'shield-check': ShieldCheck,
  'scan-line': ScanLine,
  'heart-handshake': HeartHandshake,
  clock: Clock,
};

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

export function DentalHomeClient() {
  const [activeCaseId, setActiveCaseId] = useState(siteConfig.treatments[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(
    siteConfig.faqSection.items[0].id,
  );

  const activeCase =
    siteConfig.treatments.find((t) => t.id === activeCaseId) ||
    siteConfig.treatments[0];

  const whatsappHref = buildWhatsAppLink(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.whatsappMessage,
  );

  const enquiryOptions = bookingServiceOptions.map((label) => ({
    label,
    value: label,
  }));

  return (
    <div>
      {/* 1. Warm Clinical Hero */}
      <section className="border-b border-[#182625]/10 bg-[#FBF9F5] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F6B5E]/20 bg-[#0F6B5E]/8 px-3.5 py-1.5 text-xs font-semibold text-[#0F6B5E]">
              <Sparkles size={13} aria-hidden="true" />
              <span>Satellite, Ahmedabad · Gentle Family Dentistry</span>
            </div>

            <h1
              className="mt-5 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: 1.08,
              }}
            >
              Gentle, painless dental care for{' '}
              <span className="text-[#0F6B5E]">every smile.</span>
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#5A6B68] sm:text-lg">
              {siteConfig.hero.lead} Written cost estimates before we begin,
              Class-B autoclave sterilisation, and same-day emergency relief.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#0F6B5E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B554A]"
              >
                <Calendar size={16} aria-hidden="true" />
                <span>Book Free Check-up</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#182625]/20 bg-white px-5 py-3 text-sm font-semibold text-[#182625] transition hover:border-[#0F6B5E] hover:text-[#0F6B5E]"
              >
                <Phone size={15} className="text-[#0F6B5E]" aria-hidden="true" />
                <span>Call {siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#0F6B5E]/30 bg-[#F2EFE8] px-5 py-3 text-sm font-semibold text-[#0F6B5E] transition hover:bg-[#0F6B5E] hover:text-white"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#5A6B68]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  size={15}
                  className="text-[#0F6B5E]"
                  aria-hidden="true"
                />
                Free First Consultation & Digital Plan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  size={15}
                  className="text-[#0F6B5E]"
                  aria-hidden="true"
                />
                Next open slot: {siteConfig.clinic.nextOpenSlot}
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#182625]/12 bg-[#F2EFE8] p-2.5 shadow-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src={siteConfig.hero.heroImage}
                  alt={siteConfig.hero.heroImageAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 94vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FBF9F5] px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#182625]">
                    4.9 ★ Google Patient Rating
                  </p>
                  <p className="text-xs text-[#5A6B68]">
                    480+ verified patient reviews in Ahmedabad
                  </p>
                </div>
                <span className="rounded-full bg-[#C97A5B]/15 px-3 py-1 text-xs font-semibold text-[#9A5337]">
                  Est. 2014
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust & Google Reviews Bar */}
      <section className="border-b border-[#182625]/10 bg-[#F2EFE8]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#182625]/10 sm:grid-cols-4">
          <div className="px-4 py-5 sm:px-6">
            <p className="font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#0F6B5E]">
              4.9 ★
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#5A6B68]">
              480+ Google Reviews
            </p>
          </div>
          <div className="px-4 py-5 sm:px-6">
            <p className="font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#182625]">
              15+ Years
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#5A6B68]">
              Clinical Experience
            </p>
          </div>
          <div className="border-t border-[#182625]/10 px-4 py-5 sm:border-t-0 sm:px-6">
            <p className="font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#182625]">
              12,000+
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#5A6B68]">
              Smiles Treated
            </p>
          </div>
          <div className="border-t border-[#182625]/10 px-4 py-5 sm:border-t-0 sm:px-6">
            <p className="font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#C97A5B]">
              Same-Day
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#5A6B68]">
              Emergency Pain Relief
            </p>
          </div>
        </div>
      </section>

      {/* 3. Treatments with Transparent ₹ Pricing & Comfort Badges */}
      <section id="treatments" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
                Transparent Treatments & Pricing
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
              >
                Clear plans, written estimates before we start
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5A6B68]">
              Every treatment includes numbing gel comfort protocol and a clear
              walkthrough of options, visits, and cost.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.treatments.map((item) => {
              const pricing = TREATMENT_PRICES[item.id] || {
                price: 'Starting from ₹1,500',
                comfort: item.meta[2],
              };
              return (
                <motion.article
                  key={item.id}
                  {...fadeUp}
                  className="flex flex-col justify-between rounded-2xl border border-[#182625]/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0F6B5E]/40 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="rounded-md bg-[#F2EFE8] px-2.5 py-1 text-[11px] font-semibold text-[#5A6B68]">
                        {item.meta[0]}
                      </span>
                      <span className="font-[family-name:var(--font-dental-display)] text-sm font-semibold text-[#0F6B5E] tabular-nums">
                        {pricing.price}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-dental-display)] text-xl font-semibold text-[#182625]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A6B68]">
                      {item.whatWeDid}. {item.result}.
                    </p>

                    {/* What to expect comfort badge */}
                    <div className="mt-4 rounded-xl border border-[#0F6B5E]/15 bg-[#FBF9F5] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold tracking-wider text-[#0F6B5E] uppercase">
                        What to expect
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#182625]">
                        {pricing.comfort} · {item.meta[1]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#182625]/8 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCaseId(item.id);
                        document
                          .getElementById('results')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-semibold text-[#0F6B5E] transition hover:underline"
                    >
                      View Before & After
                    </button>
                    <a
                      href="#book"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#182625] transition hover:text-[#0F6B5E]"
                    >
                      <span>Book consult</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Sterilisation & Clinical Standards Strip */}
      <section className="border-y border-[#182625]/10 bg-[#F2EFE8] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
              Hygiene & Comfort Protocol
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)' }}
            >
              Hospital-grade sterilisation, zero clinical rush
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.studioSection.points.map((point) => {
              const Icon = STERILISATION_ICONS[point.icon];
              return (
                <motion.div
                  key={point.num}
                  {...fadeUp}
                  className="rounded-2xl border border-[#182625]/10 bg-[#FBF9F5] p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F6B5E]/10 text-[#0F6B5E]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-dental-display)] text-base font-semibold text-[#182625]">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A6B68]">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Interactive Before & After Results */}
      <section id="results" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
                Clinical Results
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
              >
                Before & after smile transformations
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A6B68]">
              Select a treatment below and drag the slider to compare outcomes.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter before and after cases"
            className="mt-6 flex flex-wrap gap-2"
          >
            {siteConfig.treatments.map((item) => {
              const active = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCaseId(item.id)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0F6B5E] text-white'
                      : 'border border-[#182625]/15 bg-white text-[#5A6B68] hover:border-[#0F6B5E] hover:text-[#182625]'
                  }`}
                >
                  {item.chipLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#182625]/12 bg-[#F2EFE8] p-2 lg:col-span-7">
              <div className="overflow-hidden rounded-xl">
                <BeforeAfterCompare
                  beforeImage={activeCase.beforeImage}
                  afterImage={activeCase.afterImage}
                  beforeAlt={activeCase.beforeAlt}
                  afterAlt={activeCase.afterAlt}
                  accentColor="#0F6B5E"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#182625]/10 bg-white p-6 sm:p-8 lg:col-span-5">
              <span className="inline-block rounded-full bg-[#C97A5B]/15 px-3 py-1 text-xs font-semibold text-[#9A5337]">
                {TREATMENT_PRICES[activeCase.id]?.price || 'Custom Plan'}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#182625]">
                {activeCase.title}
              </h3>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="border-b border-[#182625]/8 pb-3">
                  <dt className="text-xs font-semibold tracking-wider text-[#5A6B68] uppercase">
                    Concern
                  </dt>
                  <dd className="mt-1 font-medium text-[#182625]">
                    {activeCase.problem}
                  </dd>
                </div>
                <div className="border-b border-[#182625]/8 pb-3">
                  <dt className="text-xs font-semibold tracking-wider text-[#5A6B68] uppercase">
                    Treatment Done
                  </dt>
                  <dd className="mt-1 text-[#5A6B68]">
                    {activeCase.whatWeDid}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-[#5A6B68] uppercase">
                    Outcome
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0F6B5E]">
                    {activeCase.result}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeCase.meta.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#F2EFE8] px-2.5 py-1 text-xs font-medium text-[#182625]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#book"
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F6B5E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B554A]"
              >
                <span>Book Consultation for {activeCase.chipLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clinic Gallery & Lead Doctors */}
      <section
        id="doctors"
        className="scroll-mt-20 border-t border-[#182625]/10 bg-[#F2EFE8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
              Specialist Team
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
            >
              Meet the doctors caring for your smile
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {siteConfig.doctorsSection.doctors.map((doc) => {
              const profile = DOCTOR_PROFILES[doc.id];
              return (
                <motion.article
                  key={doc.id}
                  {...fadeUp}
                  className="overflow-hidden rounded-2xl border border-[#182625]/10 bg-[#FBF9F5]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={doc.image}
                      alt={doc.imageAlt}
                      fill
                      sizes="(max-width: 768px) 94vw, 31vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-[#0F6B5E]">
                      {doc.role}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-dental-display)] text-xl font-semibold text-[#182625]">
                      {profile?.name || doc.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#C97A5B]">
                      {profile?.qualification}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A6B68]">
                      {profile?.bio || doc.bio}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Clinic Gallery */}
          <div id="clinic" className="mt-16 scroll-mt-24">
            <motion.div
              {...fadeUp}
              className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
                  Inside the Clinic
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#182625]">
                  Calm waiting lounge & sterilised operatories
                </h3>
              </div>
              <p className="text-sm text-[#5A6B68]">
                Designed to feel quiet and reassuring, never rushed.
              </p>
            </motion.div>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {siteConfig.studioSection.photos.map((photo) => (
                <motion.figure
                  key={photo.id}
                  {...fadeUp}
                  className="overflow-hidden rounded-2xl border border-[#182625]/10 bg-white"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 94vw, 31vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-medium text-[#5A6B68]">
                    {photo.alt}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Patient Testimonials & FAQ */}
      <section id="reviews" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
              Patient Stories
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
            >
              Rated 4.9 ★ by families across Ahmedabad
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PATIENT_REVIEWS.map((review) => (
              <motion.blockquote
                key={review.id}
                {...fadeUp}
                className="flex flex-col justify-between rounded-2xl border border-[#182625]/10 bg-white p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#C97A5B]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#182625]">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#182625]/8 pt-3">
                  <p className="text-sm font-semibold text-[#182625]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#5A6B68]">
                    {review.treatment} · Verified Google Review
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>

          {/* Concise FAQ */}
          <div className="mt-16 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
                Common Questions
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-dental-display)] text-2xl font-semibold text-[#182625]">
                Clear answers, no surprises
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6B68]">
                Have a specific toothache or pricing question? Message our desk
                directly on WhatsApp.
              </p>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {siteConfig.faqSection.items.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl border border-[#182625]/10 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-[#182625]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-[#0F6B5E] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div className="border-t border-[#182625]/8 px-5 py-3.5 text-sm leading-relaxed text-[#5A6B68]">
                        {faq.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Location, Hours & Appointment Enquiry Form */}
      <section
        id="book"
        className="scroll-mt-20 border-t border-[#182625]/10 bg-[#F2EFE8] py-16 sm:py-20"
      >
        <div
          id="location"
          className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
        >
          <motion.div {...fadeUp} className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6B5E] uppercase">
              Visit or Book Online
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-dental-display)] font-semibold tracking-tight text-[#182625]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
            >
              Book your free first check-up
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6B68]">
              {siteConfig.bookingSection.lead}
            </p>

            <div className="mt-7 space-y-4 rounded-2xl border border-[#182625]/10 bg-[#FBF9F5] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#0F6B5E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#5A6B68] uppercase">
                    Clinic Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#182625]">
                    {DENTAL_ADDRESS}
                  </p>
                  <a
                    href={siteConfig.clinic.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs font-semibold text-[#0F6B5E] underline underline-offset-4"
                  >
                    Get Directions on Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#182625]/8 pt-4">
                <Clock
                  size={18}
                  className="mt-0.5 shrink-0 text-[#0F6B5E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#5A6B68] uppercase">
                    Clinic Hours
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#182625]">
                    {siteConfig.clinic.hoursDetail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#182625]/8 pt-4">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-[#0F6B5E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#5A6B68] uppercase">
                    Direct Reception
                  </p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="mt-1 block text-sm font-semibold text-[#182625] hover:text-[#0F6B5E]"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-[#182625]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <ShowcaseEnquiryForm
              businessName={siteConfig.clinic.name}
              whatsappNumber={siteConfig.contact.whatsappNumber}
              submitLabel={siteConfig.bookingSection.submitLabel}
              selectLabel="Treatment or Concern"
              options={enquiryOptions}
              defaultOption="Free check-up"
              secondaryFieldLabel="Preferred Day & Time"
              secondaryFieldPlaceholder="e.g. Tomorrow morning or Saturday 11 AM"
              theme="light"
              buttonClassName="bg-[#0F6B5E] text-white hover:bg-[#0B554A]"
              successHeadline="Appointment request noted"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
