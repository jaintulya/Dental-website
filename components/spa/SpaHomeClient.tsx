'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Droplets,
  Gift,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { SPA_DATA, type SpaTreatment } from '@/data/spa';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

type IntentionFilter = 'All' | 'Relax' | 'Recover' | 'Ayurveda' | 'Couples';

const INTENTION_FILTERS: IntentionFilter[] = [
  'All',
  'Relax',
  'Recover',
  'Ayurveda',
  'Couples',
];

const TREATMENT_META: Record<
  string,
  { intention: IntentionFilter[]; pressure: string; pressureLevel: number }
> = {
  'warm-sesame-abhyanga-ritual': {
    intention: ['Ayurveda', 'Relax'],
    pressure: 'Gentle – Medium',
    pressureLevel: 2,
  },
  'myofascial-neck-shoulder-release': {
    intention: ['Recover'],
    pressure: 'Firm – Deep',
    pressureLevel: 3,
  },
  'saffron-sandalwood-renewal-facial': {
    intention: ['Relax', 'Ayurveda'],
    pressure: 'Light Sculpting',
    pressureLevel: 1,
  },
  'couples-cedar-pavilion-soak': {
    intention: ['Couples', 'Relax'],
    pressure: 'Custom per Guest',
    pressureLevel: 2,
  },
};

const HYGIENE_INCLUSIONS = [
  {
    title: 'Fresh Organic Cotton Linens',
    detail: 'Single-guest high-temp laundered sheets & towels prepared before every sitting.',
  },
  {
    title: 'Private En-Suite Steam & Shower',
    detail: 'Each therapy room includes its own warm herbal steam bay and botanical bath amenities.',
  },
  {
    title: 'Warm Ginger-Tulsi Welcome Tea',
    detail: 'Begin and end your ritual unhurriedly in our quiet courtyard lounge.',
  },
  {
    title: 'Custom Oil Warmth & Pressure',
    detail: 'Certified therapists check oil temperature and stroke depth throughout your session.',
  },
];

const GALLERY_ITEMS = [
  {
    src: '/assets/spa/hero.jpg',
    alt: 'Warm sunlit Ayurvedic spa suite with natural stone vessels',
    caption: 'Quiet Courtyard Suite · Natural Daylight & Limestone',
  },
  {
    src: '/assets/spa/abhyanga-suite.jpg',
    alt: 'Minimalist linen massage suite in tranquil daylight',
    caption: 'Single Bodywork Room · Heated Linen Table',
  },
  {
    src: '/assets/spa/botanical-oils.jpg',
    alt: 'Botanical spa oils, warm folded linen towels, and stone bowl',
    caption: 'Small-Batch Medicated Sesame & Herbal Blends',
  },
  {
    src: '/assets/spa/couples-sanctuary.jpg',
    alt: 'Serene limestone soaking bath & stone wall spa sanctuary',
    caption: 'Private Couples Soaking Pavilion · Science City Road',
  },
];

const TESTIMONIALS = [
  {
    name: 'Meera Parikh',
    ritual: 'Warm Sesame & Bala Abhyanga (75 min)',
    quote:
      'Finally a spa in Ahmedabad that feels genuinely quiet and hygienic rather than flashy. The warm oil abhyanga eased months of poor sleep in a single evening.',
  },
  {
    name: 'Rohan Deshmukh',
    ritual: 'Deep Myofascial Screen & Back Release (90 min)',
    quote:
      'My neck and upper back were locked from long flights and desk hours. Tara worked patiently through every knot without bruising — I walked out breathing freely.',
  },
  {
    name: 'Ananya & Siddharth Shah',
    ritual: 'Private Two-Hour Sanctuary Suite',
    quote:
      'Booked the couples suite for our anniversary. Spotless stone bath, fresh mogra aroma, zero rush after the massage, and warm herbal tea in complete privacy.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export function SpaHomeClient() {
  const [activeFilter, setActiveFilter] = useState<IntentionFilter>('All');

  const filteredTreatments: SpaTreatment[] =
    activeFilter === 'All'
      ? SPA_DATA.treatments
      : SPA_DATA.treatments.filter((t) =>
          TREATMENT_META[t.slug]?.intention.includes(activeFilter),
        );

  const whatsappHref = buildWhatsAppLink(
    SPA_DATA.whatsappNumber,
    'Hello Aura Wellness, I would like to book a spa session and check available slots.',
  );

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SPA_DATA.brand} ${SPA_DATA.address}`,
  )}`;

  return (
    <div className="bg-[#F7F4EF] text-[#26231F]">
      {/* 1. Serene Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#3D5A4C]/20 bg-[#EFECE6] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#3D5A4C] uppercase">
              <MapPin size={12} aria-hidden="true" />
              <span>Science City–Bodakdev · Ahmedabad</span>
            </p>

            <h1 className="mt-5 font-[family-name:var(--font-spa-serif)] text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.12] tracking-tight text-[#26231F]">
              Unhurried Ayurvedic Bodywork &amp; Botanical Rest.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#6E675E] sm:text-[17px]">
              Step into whisper-quiet, digital-free suites for warm medicated
              oil abhyanga, deep myofascial tension release, and gentle bronze
              kansa facials — starting from{' '}
              <strong className="font-bold text-[#26231F]">₹3,800</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#book-session"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#3D5A4C] px-7 py-3 text-xs font-bold tracking-[0.14em] text-[#F7F4EF] uppercase transition hover:bg-[#2E453A]"
              >
                Book a Session
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#26231F]/20 bg-white px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#26231F] uppercase transition hover:border-[#3D5A4C] hover:text-[#3D5A4C]"
              >
                <MessageCircle size={15} className="text-[#3D5A4C]" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
              <a
                href={SPA_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-xs font-bold tracking-wider text-[#6E675E] uppercase transition hover:text-[#26231F]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{SPA_DATA.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#26231F]/10 bg-[#EFECE6]">
              <Image
                src="/assets/spa/hero.jpg"
                alt="Sunlit Ayurvedic spa sanctuary suite at Aura Wellness Ahmedabad"
                fill
                priority
                sizes="(max-width: 1024px) 94vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E675E]">
              <span>Open Daily · 9:30 AM – 9:00 PM</span>
              <span>Private En-Suite Steam &amp; Shower Rooms</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust & Hygiene Bar */}
      <section className="border-y border-[#26231F]/10 bg-[#EFECE6]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3">
            <Star size={18} className="mt-0.5 shrink-0 fill-[#B87D5B] text-[#B87D5B]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#26231F]">4.9 ★ Google Rated</p>
              <p className="text-xs text-[#6E675E]">340+ verified guest reviews</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#3D5A4C]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#26231F]">100% Sanitized Linens</p>
              <p className="text-xs text-[#6E675E]">Fresh organic cotton per guest</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Droplets size={18} className="mt-0.5 shrink-0 text-[#3D5A4C]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#26231F]">Cold-Pressed Oils</p>
              <p className="text-xs text-[#6E675E]">Zero synthetic fragrances</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles size={18} className="mt-0.5 shrink-0 text-[#B87D5B]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#26231F]">Certified Therapists</p>
              <p className="text-xs text-[#6E675E]">Led by Vaidya Lekha Menon</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filterable Printed-Brochure Therapy Menu */}
      <section
        id="therapy-menu"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <motion.div
          {...fadeUp}
          className="flex flex-col justify-between gap-6 border-b border-[#26231F]/12 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
              Sanctuary Menu &amp; Tariffs
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#26231F]">
              Printed Therapy Brochure
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-[#6E675E]">
              Transparent inclusive pricing with duration options, herbal oil
              blends, and pressure guidance.
            </p>
          </div>

          {/* Intention Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter therapies by intention"
            className="flex flex-wrap gap-2"
          >
            {INTENTION_FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase transition ${
                    selected
                      ? 'bg-[#3D5A4C] text-[#F7F4EF]'
                      : 'border border-[#26231F]/15 bg-white text-[#6E675E] hover:border-[#3D5A4C] hover:text-[#26231F]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Printed-brochure hairline rows */}
        <div className="mt-6 divide-y divide-[#26231F]/12 border-b border-[#26231F]/12">
          {filteredTreatments.map((t) => {
            const meta = TREATMENT_META[t.slug] ?? {
              intention: ['Relax'],
              pressure: 'Medium',
              pressureLevel: 2,
            };
            return (
              <motion.article
                key={t.slug}
                {...fadeUp}
                className="grid gap-6 py-8 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[11px] font-bold tracking-[0.16em] text-[#B87D5B] uppercase">
                      {t.category}
                    </span>
                    <span className="text-[#26231F]/25">·</span>
                    <span className="text-xs text-[#6E675E]">
                      Best for {t.moodTag}
                    </span>
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-spa-serif)] text-2xl text-[#26231F] sm:text-[1.75rem]">
                    <Link
                      href={`/spa/treatments/${t.slug}`}
                      className="transition hover:text-[#3D5A4C]"
                    >
                      {t.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#6E675E] sm:text-base">
                    {t.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#6E675E]">
                    <span>
                      <strong className="font-bold text-[#26231F]">Blend:</strong>{' '}
                      {t.botanicalBlend}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE6] px-3 py-1 font-bold text-[#26231F]">
                      <span>Pressure: {meta.pressure}</span>
                      <span className="inline-flex gap-0.5" aria-hidden="true">
                        {[1, 2, 3].map((dot) => (
                          <span
                            key={dot}
                            className={`h-1.5 w-1.5 rounded-full ${
                              dot <= meta.pressureLevel
                                ? 'bg-[#3D5A4C]'
                                : 'bg-[#26231F]/20'
                            }`}
                          />
                        ))}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 md:col-span-5 md:items-end md:text-right">
                  <div className="w-full space-y-2 rounded-xl border border-[#26231F]/10 bg-white p-4 md:max-w-xs">
                    {t.durations.map((d) => (
                      <div
                        key={d.mins}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="flex items-center gap-1.5 text-[#6E675E]">
                          <Clock size={13} aria-hidden="true" />
                          <span>{d.mins} minutes</span>
                        </span>
                        <span className="font-bold tabular-nums text-[#26231F]">
                          ₹{d.priceInr.toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 md:justify-end">
                    <Link
                      href={`/spa/treatments/${t.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-bold tracking-[0.12em] text-[#3D5A4C] uppercase hover:text-[#B87D5B]"
                    >
                      <span>Ritual Details</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                    <a
                      href={buildWhatsAppLink(
                        SPA_DATA.whatsappNumber,
                        `Hello Aura Wellness, I would like to book ${t.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center rounded-full border border-[#3D5A4C] px-4 py-1.5 text-xs font-bold tracking-[0.12em] text-[#3D5A4C] uppercase transition hover:bg-[#3D5A4C] hover:text-[#F7F4EF]"
                    >
                      Reserve
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            href="/spa/treatments"
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#3D5A4C] uppercase hover:text-[#B87D5B]"
          >
            <span>View Full Therapy Guide &amp; Etiquette</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 4. "What's Included" Hygiene & Comfort Strip */}
      <section className="border-y border-[#26231F]/10 bg-[#EFECE6] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#3D5A4C] uppercase">
              Included With Every Sitting
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-2xl text-[#26231F] sm:text-3xl">
              Hygiene, Privacy &amp; Quiet Comfort
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HYGIENE_INCLUSIONS.map((item) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                className="border-t border-[#26231F]/15 pt-4"
              >
                <h3 className="text-sm font-bold text-[#26231F]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6E675E]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sanctuary Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
            Inside the Sanctuary
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#26231F]">
            Calm Stone Suites &amp; Botanical Preparation
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {GALLERY_ITEMS.map((item) => (
            <motion.figure
              key={item.src}
              {...fadeUp}
              className="group overflow-hidden rounded-2xl border border-[#26231F]/10 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFECE6]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 94vw, 46vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-xs font-bold tracking-wide text-[#6E675E]">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* 6. Gift Vouchers & Half-Day Retreat Packages */}
      <section className="border-y border-[#26231F]/10 bg-[#EFECE6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
                Curated Retreats &amp; Gifting
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#26231F]">
                Packages &amp; Gift Vouchers
              </h2>
            </div>
            <Link
              href="/spa/packages"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#3D5A4C] uppercase hover:text-[#B87D5B]"
            >
              <span>All Packages</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SPA_DATA.retreatPackages.map((pkg) => (
              <motion.div
                key={pkg.name}
                {...fadeUp}
                className="flex flex-col justify-between rounded-2xl border border-[#26231F]/10 bg-[#F7F4EF] p-6 transition hover:-translate-y-0.5 hover:border-[#3D5A4C]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFECE6] text-[#3D5A4C]">
                      <Gift size={16} aria-hidden="true" />
                    </span>
                    <span className="font-[family-name:var(--font-spa-serif)] text-2xl tabular-nums text-[#26231F]">
                      ₹{pkg.priceInr.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-spa-serif)] text-xl text-[#26231F]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E675E]">
                    {pkg.includes}
                  </p>
                </div>

                <a
                  href={buildWhatsAppLink(
                    SPA_DATA.whatsappNumber,
                    `Hello Aura Wellness, I would like to enquire about ${pkg.name} (₹${pkg.priceInr.toLocaleString('en-IN')}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#3D5A4C] px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#3D5A4C] uppercase transition hover:bg-[#3D5A4C] hover:text-[#F7F4EF]"
                >
                  Request via WhatsApp
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Guest Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
            Guest Notes
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#26231F]">
            Trusted by Ahmedabad Regulars
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <motion.blockquote
              key={item.name}
              {...fadeUp}
              className="flex flex-col justify-between rounded-2xl border border-[#26231F]/10 bg-white p-6"
            >
              <div>
                <div className="flex gap-1 text-[#B87D5B]" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className="fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#26231F]/85">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-[#26231F]/10 pt-4">
                <p className="text-sm font-bold text-[#26231F]">{item.name}</p>
                <p className="text-xs text-[#6E675E]">{item.ritual}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* 8. Location, Timings & Appointment Form */}
      <section
        id="book-session"
        className="border-t border-[#26231F]/10 bg-[#EFECE6] py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
              Reserve Your Quiet Hour
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-[clamp(1.85rem,3.4vw,2.6rem)] leading-tight text-[#26231F]">
              Visit Aura Wellness in Bodakdev
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6E675E]">
              Share your preferred therapy, date, and pressure comfort. Our
              concierge will confirm your suite within 15 minutes during studio
              hours.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#26231F]/12 pt-6 text-sm text-[#26231F]">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#3D5A4C]" aria-hidden="true" />
                <div>
                  <p className="font-bold">Sanctuary Address</p>
                  <p className="text-[#6E675E]">{SPA_DATA.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-[#3D5A4C]" aria-hidden="true" />
                <div>
                  <p className="font-bold">Opening Hours</p>
                  <p className="text-[#6E675E]">{SPA_DATA.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#26231F]/20 bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-[#26231F] uppercase transition hover:border-[#3D5A4C] hover:text-[#3D5A4C]"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={SPA_DATA.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3D5A4C] px-5 py-2.5 text-xs font-bold tracking-wider text-[#F7F4EF] uppercase transition hover:bg-[#2E453A]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{SPA_DATA.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-[#26231F]/10 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <ShowcaseEnquiryForm
              businessName={SPA_DATA.brand}
              whatsappNumber={SPA_DATA.whatsappNumber}
              submitLabel="Request Therapy Session"
              selectLabel="Select Therapy or Package"
              options={[
                ...SPA_DATA.treatments.map((t) => ({
                  label: `${t.title} (from ₹${t.durations[0].priceInr.toLocaleString('en-IN')})`,
                  value: t.title,
                })),
                ...SPA_DATA.retreatPackages.map((p) => ({
                  label: `${p.name} (₹${p.priceInr.toLocaleString('en-IN')})`,
                  value: p.name,
                })),
              ]}
              secondaryFieldLabel="Preferred Day, Time & Pressure"
              secondaryFieldPlaceholder="e.g. Saturday 4:00 PM · Medium pressure"
              theme="light"
              buttonClassName="bg-[#3D5A4C] text-[#F7F4EF] hover:bg-[#2E453A] rounded-full uppercase tracking-[0.14em] text-xs font-bold"
              successHeadline="Session request noted"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
