'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Clock,
  Dumbbell,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

type BillingCycle = 'monthly' | 'quarterly' | 'annual';

const AMENITIES_CHECKLIST = [
  '12 Calibrated Olympic Power Racks',
  '45-Meter Sled & Turf Conditioning Lane',
  'InBody 270 Segmental Body Scan',
  'Cold Plunge & Infrared Sauna Suite',
  'Private Showers, Chilled Towels & Lockers',
  'Dedicated Basement Car & Two-Wheeler Parking',
];

const FACILITY_GALLERY = [
  {
    src: '/assets/gym/facility.jpg',
    alt: 'Main calibrated iron strength floor at Aura Iron Club',
    caption: '8,500 sq.ft. Calibrated Strength Floor',
  },
  {
    src: '/assets/gym/program-strength.jpg',
    alt: 'Small-group barbell strength coaching on steel racks',
    caption: 'Capped 10-Lifter Coached Sessions',
  },
  {
    src: '/assets/gym/trainer-lead.jpg',
    alt: 'Head strength coach guiding barbell mechanics',
    caption: '1-on-1 Technique & Load Oversight',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

export function GymHomeClient() {
  const [billing, setBilling] = useState<BillingCycle>('quarterly');

  const whatsappHref = buildWhatsAppLink(
    GYM_DATA.whatsappNumber,
    'Hello Aura Iron Club, I want to claim my 1-day free trial session in Prahlad Nagar.',
  );

  const perMonthEquivalent = (
    pricing: { monthly: number; quarterly: number; annual: number },
    cycle: BillingCycle,
  ) => {
    if (cycle === 'monthly') return pricing.monthly;
    if (cycle === 'quarterly') return Math.round(pricing.quarterly / 3);
    return Math.round(pricing.annual / 12);
  };

  return (
    <div>
      <style>{`
        @keyframes gym-marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .gym-marquee-track {
          display: flex;
          width: max-content;
          animation: gym-marquee-scroll 30s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .gym-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* 1. Full-Bleed Performance Hero */}
      <section className="relative min-h-[580px] border-b border-white/10 lg:min-h-[660px]">
        <Image
          src={GYM_DATA.hero.image}
          alt={GYM_DATA.hero.imageAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111214]/95 via-[#111214]/82 to-[#111214]/45" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 border border-[#E5A93C]/40 bg-[#1B1D21]/90 px-3 py-1 text-xs font-bold tracking-[0.16em] text-[#E5A93C] uppercase">
              <MapPin size={13} aria-hidden="true" />
              <span>{GYM_DATA.hero.badge}</span>
            </span>

            <h1
              className="mt-5 font-[family-name:var(--font-gym-display)] tracking-wide text-[#F4F4F0] uppercase"
              style={{
                fontSize: 'clamp(2.75rem, 7vw, 5.25rem)',
                lineHeight: 0.96,
              }}
            >
              {GYM_DATA.hero.headlineTop}{' '}
              <span className="text-[#E13022]">
                {GYM_DATA.hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#D3D6DC] sm:text-lg">
              {GYM_DATA.hero.subcopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#trial-form"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#E13022] px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-[#C62619]"
              >
                <span>{GYM_DATA.hero.ctaPrimary}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href={GYM_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 border border-white/25 bg-[#1B1D21]/85 px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#F4F4F0] uppercase transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call {GYM_DATA.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#E5A93C]/40 bg-[#1B1D21]/85 px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#E5A93C] uppercase transition hover:bg-[#E5A93C] hover:text-[#111214]"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust & Stats Bar */}
      <section className="border-b border-white/10 bg-[#1B1D21]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          <div className="px-4 py-5 sm:px-6">
            <p className="font-[family-name:var(--font-gym-display)] text-3xl tracking-wider text-[#E5A93C]">
              4.8 ★
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#9BA0AA]">
              340+ Google Member Reviews
            </p>
          </div>
          <div className="px-4 py-5 sm:px-6">
            <p className="font-[family-name:var(--font-gym-display)] text-3xl tracking-wider text-[#F4F4F0]">
              8,500 SQ.FT.
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#9BA0AA]">
              Calibrated Iron & 45m Turf
            </p>
          </div>
          <div className="border-t border-white/10 px-4 py-5 sm:border-t-0 sm:px-6">
            <p className="font-[family-name:var(--font-gym-display)] text-3xl tracking-wider text-[#F4F4F0]">
              MAX 10
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#9BA0AA]">
              Lifters Per Coached Batch
            </p>
          </div>
          <div className="border-t border-white/10 px-4 py-5 sm:border-t-0 sm:px-6">
            <p className="font-[family-name:var(--font-gym-display)] text-3xl tracking-wider text-[#E13022]">
              ₹3,200/MO
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#9BA0AA]">
              Transparent Plans · No Lock-In
            </p>
          </div>
        </div>
      </section>

      {/* 3. Subtle Discipline Marquee (1 gentle CSS marquee) */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-white/10 bg-[#E13022] py-2.5 text-white"
      >
        <div className="gym-marquee-track">
          {[...GYM_DATA.tickerItems, ...GYM_DATA.tickerItems].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="mx-6 inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 bg-[#E5A93C]" />
              </span>
            ),
          )}
        </div>
      </div>

      {/* 4. Training Programs */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
                Structured Training Tracks
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-gym-display)] tracking-wide text-[#F4F4F0] uppercase"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1 }}
              >
                Programs built for measurable progression
              </h2>
            </div>
            <Link
              href="/gym/programs"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#E5A93C] uppercase hover:text-white"
            >
              <span>All Programs</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {GYM_DATA.programs.map((program) => (
              <motion.article
                key={program.slug}
                {...fadeUp}
                className="group flex flex-col overflow-hidden border border-white/10 bg-[#1B1D21] transition hover:border-[#E13022]/70"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, 48vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#111214]/90 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#E5A93C] uppercase">
                    {program.track}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#9BA0AA]">
                      <span>{program.sessionLength}</span>
                      <span>·</span>
                      <span>{program.weeklyCadence}</span>
                      <span>·</span>
                      <span>{program.level}</span>
                    </div>
                    <h3 className="mt-2.5 font-[family-name:var(--font-gym-display)] text-3xl tracking-wide text-[#F4F4F0]">
                      {program.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA0AA]">
                      {program.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs font-semibold text-[#F4F4F0]">
                      {program.leadCoach}
                    </span>
                    <Link
                      href={`/gym/programs/${program.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#E13022] uppercase hover:text-white"
                    >
                      <span>View Split</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Spec-Sheet Membership Plans */}
      <section
        id="memberships"
        className="scroll-mt-20 border-y border-white/10 bg-[#1B1D21] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
                Transparent Membership Spec-Sheet
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-gym-display)] tracking-wide text-[#F4F4F0] uppercase"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1 }}
              >
                Zero hidden joining fees. Pick your cadence.
              </h2>
            </div>

            {/* Billing Toggle */}
            <div
              role="group"
              aria-label="Membership billing cycle"
              className="inline-flex border border-white/15 bg-[#111214] p-1"
            >
              {(
                [
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'quarterly', label: 'Quarterly' },
                  { id: 'annual', label: 'Annual (Best)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBilling(tab.id)}
                  className={`min-h-[40px] px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition ${
                    billing === tab.id
                      ? 'bg-[#E13022] text-white'
                      : 'text-[#9BA0AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {GYM_DATA.tiers.map((tier) => {
              const total = tier.pricing[billing];
              const perMonth = perMonthEquivalent(tier.pricing, billing);
              return (
                <motion.article
                  key={tier.id}
                  {...fadeUp}
                  className={`flex flex-col justify-between border p-6 sm:p-7 ${
                    tier.popular
                      ? 'border-[#E13022] bg-[#111214]'
                      : 'border-white/12 bg-[#141619]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-gym-display)] text-3xl tracking-wide text-[#F4F4F0]">
                        {tier.name}
                      </h3>
                      {tier.popular ? (
                        <span className="bg-[#E5A93C] px-2.5 py-1 text-[10px] font-bold tracking-widest text-[#111214] uppercase">
                          Most Popular
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-[#9BA0AA]">{tier.tagline}</p>

                    <div className="mt-6 border-y border-white/10 py-5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-[family-name:var(--font-gym-display)] text-5xl tracking-wide text-[#F4F4F0] tabular-nums">
                          ₹{total.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-bold tracking-wider text-[#9BA0AA] uppercase">
                          /{billing}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-[#E5A93C] tabular-nums">
                        Effective ₹{perMonth.toLocaleString('en-IN')} / month
                        {billing !== 'monthly' ? ' · Billed upfront' : ''}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm text-[#D3D6DC]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-[#E13022]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#trial-form"
                    className={`mt-7 flex min-h-[46px] items-center justify-center text-xs font-bold tracking-[0.14em] uppercase transition ${
                      tier.popular
                        ? 'bg-[#E13022] text-white hover:bg-[#C62619]'
                        : 'border border-white/25 text-[#F4F4F0] hover:border-[#E5A93C] hover:text-[#E5A93C]'
                    }`}
                  >
                    {tier.ctaLabel}
                  </a>
                </motion.article>
              );
            })}
          </div>

          {/* Concrete Amenities Checklist */}
          <div className="mt-10 border border-white/10 bg-[#111214] p-6">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E5A93C] uppercase">
              Included Across Every Membership
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {AMENITIES_CHECKLIST.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[#F4F4F0]"
                >
                  <ShieldCheck
                    size={16}
                    className="shrink-0 text-[#E5A93C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Facility Gallery */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
              The Facility
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-gym-display)] tracking-wide text-[#F4F4F0] uppercase"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1 }}
            >
              Built for focus, never waiting for a rack
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {FACILITY_GALLERY.map((photo) => (
              <motion.figure
                key={photo.caption}
                {...fadeUp}
                className="overflow-hidden border border-white/10 bg-[#1B1D21]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 94vw, 31vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-bold tracking-wider text-[#F4F4F0] uppercase">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Coaches & Member Results */}
      <section className="border-y border-white/10 bg-[#1B1D21] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
                Coaching Roster
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-gym-display)] tracking-wide text-[#F4F4F0] uppercase"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1 }}
              >
                Certified coaches on the floor every hour
              </h2>
            </div>
            <Link
              href="/gym/trainers"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#E5A93C] uppercase hover:text-white"
            >
              <span>Meet Full Team</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {GYM_DATA.coaches.map((coach) => (
              <motion.article
                key={coach.id}
                {...fadeUp}
                className="overflow-hidden border border-white/10 bg-[#111214]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={coach.image}
                    alt={coach.imageAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, 31vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold tracking-wider text-[#E5A93C] uppercase">
                    {coach.experience}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-gym-display)] text-2xl tracking-wide text-[#F4F4F0]">
                    {coach.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#E13022]">
                    {coach.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9BA0AA]">
                    {coach.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Member Results / Testimonials */}
          <div className="mt-16">
            <p className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
              Member Results & Reviews
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {GYM_DATA.illustrativeTransformations.map((item) => (
                <motion.blockquote
                  key={item.id}
                  {...fadeUp}
                  className="flex flex-col justify-between border border-white/10 bg-[#111214] p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#E5A93C]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={14}
                          fill="currentColor"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-xs font-bold tracking-wider text-[#E13022] uppercase">
                      {item.focus}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#D3D6DC]">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="mt-5 border-t border-white/10 pt-3 text-xs text-[#9BA0AA]">
                    <span className="font-bold text-[#F4F4F0]">
                      {item.member}
                    </span>{' '}
                    · {item.duration}
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Location, Hours & Free Trial Enquiry Form */}
      <section id="trial-form" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] text-[#E5A93C] uppercase">
              1-Day Free Trial Pass
            </p>
            <h2
              className="mt-2 font-[family-name:var(--font-gym-display)] tracking-wide text-[#F4F4F0] uppercase"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}
            >
              Test the floor before you join
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA0AA]">
              Book a complimentary 60-minute coached session and InBody
              assessment. No pushy sales desk, just real coaching.
            </p>

            <div className="mt-7 space-y-4 border border-white/10 bg-[#1B1D21] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#E13022]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#9BA0AA] uppercase">
                    Club Address
                  </p>
                  <p className="mt-1 text-sm text-[#F4F4F0]">
                    {GYM_DATA.address}
                  </p>
                  <a
                    href={GYM_DATA.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs font-bold tracking-wider text-[#E5A93C] uppercase underline underline-offset-4"
                  >
                    Get Directions on Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <Clock
                  size={18}
                  className="mt-0.5 shrink-0 text-[#E5A93C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#9BA0AA] uppercase">
                    Training Hours
                  </p>
                  <p className="mt-1 text-sm text-[#F4F4F0]">
                    {GYM_DATA.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <Dumbbell
                  size={18}
                  className="mt-0.5 shrink-0 text-[#E13022]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#9BA0AA] uppercase">
                    Direct Desk
                  </p>
                  <a
                    href={GYM_DATA.phoneHref}
                    className="mt-1 block text-sm font-bold text-[#F4F4F0] hover:text-[#E5A93C]"
                  >
                    {GYM_DATA.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="border border-white/12 bg-[#1B1D21] p-6 sm:p-8 lg:col-span-7"
          >
            <ShowcaseEnquiryForm
              businessName={GYM_DATA.brand}
              whatsappNumber={GYM_DATA.whatsappNumber}
              submitLabel="Claim Free Trial Session"
              selectLabel="Goal or Membership Interest"
              options={[
                { label: '1-Day Free Trial + Assessment', value: '1-Day Free Trial + Assessment' },
                { label: 'Open Iron Access (₹3,200/mo)', value: 'Open Iron Access' },
                { label: 'Performance All-Access (₹5,400/mo)', value: 'Performance All-Access' },
                { label: '1-on-1 Executive Coaching', value: '1-on-1 Executive Coaching' },
              ]}
              secondaryFieldLabel="Preferred Workout Slot"
              secondaryFieldPlaceholder="e.g. 6:30 AM or 7:00 PM"
              theme="dark"
              buttonClassName="bg-[#E13022] text-white hover:bg-[#C62619] uppercase tracking-[0.14em] text-xs font-bold rounded-none"
              successHeadline="Your trial pass is reserved"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
