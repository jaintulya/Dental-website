'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Users,
} from 'lucide-react';
import {
  EVENT_PLANNER_DATA,
  type PortfolioItem,
} from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

type PortfolioFilter =
  | 'All'
  | 'Weddings'
  | 'Sangeet & Haldi'
  | 'Corporate'
  | 'Intimate & Dining';

const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'All',
  'Weddings',
  'Sangeet & Haldi',
  'Corporate',
  'Intimate & Dining',
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export function EventsHomeClient() {
  const [portfolioFilter, setPortfolioFilter] =
    useState<PortfolioFilter>('All');

  const filteredPortfolio: PortfolioItem[] =
    portfolioFilter === 'All'
      ? EVENT_PLANNER_DATA.portfolio
      : EVENT_PLANNER_DATA.portfolio.filter(
          (item) => item.category === portfolioFilter,
        );

  const whatsappHref = buildWhatsAppLink(
    EVENT_PLANNER_DATA.whatsappNumber,
    'Hello Utsav Events & Weddings, I would like a custom quote and date availability check for our upcoming event.',
  );

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    EVENT_PLANNER_DATA.mapsQuery,
  )}`;

  return (
    <div className="bg-[#FCF9F4] text-[#231B17]">
      {/* 1. Full-Bleed Indian Wedding Hero */}
      <section className="relative isolate overflow-hidden bg-[#231B17]">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/event-planner/hero.jpg"
            alt="Grand Indian wedding floral decor and warm lighting by Utsav Events Bhopal"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A120E]/90 via-[#1A120E]/68 to-[#1A120E]/35" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl border-l-2 border-[#C59B43] pl-5 sm:pl-7"
          >
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#E6C97E] uppercase">
              Arera Colony, Bhopal · MP &amp; Destination Weddings
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-events-display)] text-[clamp(2.2rem,5vw,3.9rem)] leading-[1.12] text-[#FCF9F4]">
              Timeless Indian Weddings &amp; Celebrations, Crafted In-House.
            </h1>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#F3ECE1]/90 sm:text-[17px]">
              From sunlit marigold Haldis and concert-grade Sangeets to
              architectural floral mandaps and corporate galas — transparent
              packages starting from{' '}
              <strong className="font-semibold text-[#E6C97E]">₹85,000</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#event-enquiry"
                className="inline-flex min-h-[48px] items-center justify-center bg-[#8C2332] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#FCF9F4] uppercase transition hover:bg-[#C59B43] hover:text-[#231B17]"
              >
                Plan Your Event
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#C59B43]/70 bg-[#231B17]/60 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase backdrop-blur-xs transition hover:bg-[#FCF9F4] hover:text-[#231B17]"
              >
                <MessageCircle size={15} className="text-[#E6C97E]" aria-hidden="true" />
                <span>WhatsApp Quote</span>
              </a>
              <a
                href={EVENT_PLANNER_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-xs font-semibold tracking-wider text-[#F3ECE1] hover:text-[#E6C97E]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{EVENT_PLANNER_DATA.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust & Track Record Bar */}
      <section className="border-b border-[#C59B43]/30 bg-[#F3ECE1]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 md:grid-cols-4 lg:px-8">
          {EVENT_PLANNER_DATA.trustMetrics.map((metric) => (
            <div
              key={metric.label}
              className="border-l border-[#C59B43]/50 pl-4"
            >
              <p className="font-[family-name:var(--font-events-display)] text-2xl text-[#8C2332] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#73645A]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Event Services & Transparent Starting Prices */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          {...fadeUp}
          className="flex flex-col justify-between gap-4 border-b border-[#C59B43]/30 pb-7 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
              Celebration Verticals
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#231B17]">
              Weddings, Decor &amp; Corporate Galas
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-[#73645A]">
              Designed and fabricated in-house at our Bhopal workshop — so every
              florist stem, drape, and lighting truss matches your approved 3D
              render.
            </p>
          </div>
          <Link
            href="/event-planner/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#8C2332] uppercase hover:text-[#231B17]"
          >
            <span>Explore All Services</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {EVENT_PLANNER_DATA.services.map((service) => (
            <motion.article
              key={service.slug}
              {...fadeUp}
              className="group flex flex-col justify-between border border-[#C59B43]/30 bg-white transition hover:-translate-y-0.5 hover:border-[#8C2332]/50"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F3ECE1]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-[#FCF9F4]/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#8C2332] uppercase">
                    {service.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#C59B43]/25 pb-3">
                    <span className="text-[11px] font-semibold tracking-wider text-[#73645A] uppercase">
                      Starting from
                    </span>
                    <span className="font-[family-name:var(--font-events-display)] text-2xl tabular-nums text-[#8C2332]">
                      ₹{service.startingPriceInr.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-events-display)] text-xl leading-snug text-[#231B17]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#73645A]">
                    {service.summary}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#231B17]">
                    Typical scale: {service.guestRange}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#C59B43]/25 px-6 py-4">
                <a
                  href={buildWhatsAppLink(
                    EVENT_PLANNER_DATA.whatsappNumber,
                    `Hello Utsav Events, I would like a custom quote for ${service.title} (starting ₹${service.startingPriceInr.toLocaleString('en-IN')}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#8C2332] uppercase transition hover:text-[#231B17]"
                >
                  <span>Request Custom Quote</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 4. Transparent Starting Packages */}
      <section className="border-y border-[#C59B43]/30 bg-[#F3ECE1] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
                Clear Investment Ranges
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#231B17]">
                Signature Starting Packages
              </h2>
              <p className="mt-2 max-w-[60ch] text-base text-[#73645A]">
                Every celebration is tailored to your venue and guest list. Use
                these starting tiers as a realistic planning benchmark.
              </p>
            </div>
            <Link
              href="/event-planner/packages"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#8C2332] uppercase hover:text-[#231B17]"
            >
              <span>Full Package Breakdown &amp; FAQs</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {EVENT_PLANNER_DATA.packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                {...fadeUp}
                className={`flex flex-col justify-between border p-7 ${
                  pkg.popular
                    ? 'border-[#8C2332] bg-[#231B17] text-[#FCF9F4]'
                    : 'border-[#C59B43]/40 bg-[#FCF9F4] text-[#231B17]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
                        pkg.popular ? 'text-[#E6C97E]' : 'text-[#8C2332]'
                      }`}
                    >
                      {pkg.tier}
                    </span>
                    {pkg.popular ? (
                      <span className="border border-[#C59B43]/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#E6C97E] uppercase">
                        Popular
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-events-display)] text-2xl">
                    {pkg.name}
                  </h3>

                  <div className="mt-4 border-y border-[#C59B43]/30 py-4">
                    <p
                      className={`text-[11px] font-semibold tracking-wider uppercase ${
                        pkg.popular ? 'text-[#F3ECE1]/70' : 'text-[#73645A]'
                      }`}
                    >
                      Starting from
                    </p>
                    <p
                      className={`mt-1 font-[family-name:var(--font-events-display)] text-3xl tabular-nums ${
                        pkg.popular ? 'text-[#E6C97E]' : 'text-[#8C2332]'
                      }`}
                    >
                      ₹{pkg.startingPriceInr.toLocaleString('en-IN')}
                    </p>
                    <p
                      className={`mt-1.5 text-xs ${
                        pkg.popular ? 'text-[#F3ECE1]/75' : 'text-[#73645A]'
                      }`}
                    >
                      {pkg.idealFor}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={15}
                          className={`mt-0.5 shrink-0 ${
                            pkg.popular ? 'text-[#C59B43]' : 'text-[#8C2332]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            pkg.popular
                              ? 'text-[#F3ECE1]/90'
                              : 'text-[#231B17]/85'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppLink(
                    EVENT_PLANNER_DATA.whatsappNumber,
                    `Hello Utsav Events, I would like to discuss the ${pkg.name} package (starting ₹${pkg.startingPriceInr.toLocaleString('en-IN')}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 flex min-h-[46px] items-center justify-center text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    pkg.popular
                      ? 'bg-[#C59B43] text-[#231B17] hover:bg-[#FCF9F4]'
                      : 'bg-[#8C2332] text-[#FCF9F4] hover:bg-[#231B17]'
                  }`}
                >
                  Build Custom Estimate
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Filterable Celebration Portfolio (Venue + City + Guest Count) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          {...fadeUp}
          className="flex flex-col justify-between gap-6 border-b border-[#C59B43]/30 pb-7 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
              Real Celebrations Delivered
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#231B17]">
              Celebration Portfolio
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter celebration portfolio"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_FILTERS.map((tab) => {
              const active = portfolioFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPortfolioFilter(tab)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                    active
                      ? 'bg-[#8C2332] text-[#FCF9F4]'
                      : 'border border-[#C59B43]/40 bg-white text-[#73645A] hover:border-[#8C2332] hover:text-[#231B17]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredPortfolio.map((item) => (
            <motion.figure
              key={item.id}
              {...fadeUp}
              className="group overflow-hidden border border-[#C59B43]/30 bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3ECE1]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#C59B43]/25 pb-3 text-[11px] font-semibold text-[#8C2332]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} aria-hidden="true" />
                    <span>
                      {item.venue}, {item.city}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#73645A]">
                    <Users size={12} aria-hidden="true" />
                    <span>{item.guestCount}</span>
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-events-display)] text-lg leading-snug text-[#231B17]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#73645A]">
                  {item.scope}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/event-planner/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#8C2332] uppercase hover:text-[#231B17]"
          >
            <span>View Full Portfolio Archive</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. 4-Step Planning Journey */}
      <section className="border-y border-[#C59B43]/30 bg-[#F3ECE1] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
              How We Work
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#231B17]">
              Our 4-Step Planning Journey
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_PLANNER_DATA.planningSteps.map((step) => (
              <motion.div
                key={step.step}
                {...fadeUp}
                className="border border-[#C59B43]/35 bg-[#FCF9F4] p-6"
              >
                <span className="font-[family-name:var(--font-events-display)] text-3xl text-[#C59B43]">
                  {step.step}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-events-display)] text-xl text-[#231B17]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#73645A]">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Couple & Corporate Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
            Client Stories
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#231B17]">
            Words From Families &amp; Hosts
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {EVENT_PLANNER_DATA.testimonials.map((item) => (
            <motion.blockquote
              key={item.name}
              {...fadeUp}
              className="flex flex-col justify-between border border-[#C59B43]/30 bg-white p-6"
            >
              <div>
                <div className="flex gap-1 text-[#C59B43]" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className="fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#231B17]/85">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-[#C59B43]/25 pt-4">
                <p className="text-sm font-semibold text-[#231B17]">
                  {item.name}
                </p>
                <p className="text-xs text-[#8C2332]">{item.eventType}</p>
                <p className="text-xs text-[#73645A]">{item.venue}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* 8. Studio Location, Hours & Event Qualification Enquiry Form */}
      <section
        id="event-enquiry"
        className="border-t border-[#C59B43]/30 bg-[#F3ECE1] py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
              Check Date Availability
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(1.85rem,3.4vw,2.6rem)] leading-tight text-[#231B17]">
              Meet Our Planners in Arera Colony
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#73645A]">
              Share your event type, tentative dates, and guest count. We&apos;ll
              reply with date availability, venue ideas, and a realistic budget
              range within 2 hours.
            </p>

            <div className="mt-7 space-y-4 border-t border-[#C59B43]/30 pt-6 text-sm text-[#231B17]">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#8C2332]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Design Studio</p>
                  <p className="text-[#73645A]">{EVENT_PLANNER_DATA.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-[#8C2332]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Studio Hours</p>
                  <p className="text-[#73645A]">{EVENT_PLANNER_DATA.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={17} className="mt-0.5 shrink-0 text-[#8C2332]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Service Coverage</p>
                  <p className="text-[#73645A]">{EVENT_PLANNER_DATA.serviceArea}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#8C2332]/35 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#231B17] uppercase transition hover:border-[#8C2332] hover:text-[#8C2332]"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={EVENT_PLANNER_DATA.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#8C2332] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FCF9F4] uppercase transition hover:bg-[#231B17]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{EVENT_PLANNER_DATA.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="border border-[#C59B43]/40 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <ShowcaseEnquiryForm
              businessName={EVENT_PLANNER_DATA.brand}
              whatsappNumber={EVENT_PLANNER_DATA.whatsappNumber}
              submitLabel="Check Date & Request Quote"
              selectLabel="Event Type / Package"
              options={[
                ...EVENT_PLANNER_DATA.services.map((s) => ({
                  label: `${s.title} (from ₹${s.startingPriceInr.toLocaleString('en-IN')})`,
                  value: s.title,
                })),
                ...EVENT_PLANNER_DATA.packages.map((p) => ({
                  label: `${p.name} (from ₹${p.startingPriceInr.toLocaleString('en-IN')})`,
                  value: p.name,
                })),
              ]}
              secondaryFieldLabel="Event Dates, City & Approx. Guest Count"
              secondaryFieldPlaceholder="e.g. 18–19 Nov · Bhopal · ~350 guests"
              theme="light"
              buttonClassName="bg-[#8C2332] text-[#FCF9F4] hover:bg-[#6F1B27] rounded-none uppercase tracking-[0.14em] text-xs font-semibold"
              successHeadline="Event enquiry received"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
