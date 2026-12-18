'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Trees,
  Users,
  Wifi,
} from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

const MENU_TABS = [
  'All',
  'Small Plates',
  'Fire & Clay Oven',
  'Mains & Breads',
  'Zero-Proof Bar',
] as const;

const SPECIALTY_ITEMS = [
  'Heirloom Millet Handvo',
  '12-Hour Copper Kettle Dal',
  'Coal-Charred Lotus Stem',
  'Smoked Kokum Botanicals',
  'Dedicated Jain Copper Pass',
  'Wood-Fired Jowar Rotla',
  'Mango-Tree Courtyard Seating',
];

const GALLERY_ITEMS = [
  {
    src: '/assets/restaurant/courtyard.jpg',
    title: 'Mango-Tree Evening Courtyard',
    caption: 'Lantern-lit open-air seating for 2 to 8 guests.',
    alt: 'Amber lantern-lit outdoor courtyard dining tables at Aura Kitchen',
  },
  {
    src: '/assets/restaurant/dish-thali.jpg',
    title: 'Copper Kettle & Stoneware',
    caption: 'Twelve-hour urud dal and blistered millet handvo.',
    alt: 'Copper bowl of slow-simmered dal and heirloom millet handvo',
  },
  {
    src: '/assets/restaurant/hero.jpg',
    title: 'Open-Fire Small Plates',
    caption: 'Finished tableside with saffron butter and wild herbs.',
    alt: 'Plated modern Indian small plates with saffron emulsion',
  },
  {
    src: '/assets/restaurant/chef.jpg',
    title: 'Live Hearth & Herb Pass',
    caption: 'Watch flatbreads blister over glowing charcoal embers.',
    alt: 'Chef Kabir Suri finishing a dish at the open kitchen pass',
  },
];

const GUEST_REVIEWS = [
  {
    name: 'Meera & Devang Patel',
    context: 'Anniversary Dinner · Courtyard',
    quote:
      'Finally a fine-dining courtyard off Sindhu Bhavan where the food feels rooted and unhurried. The millet handvo and 12-hour copper dal were unforgettable.',
  },
  {
    name: 'Roshni Shah',
    context: 'Family Dinner (8 Guests) · Jain Menu',
    quote:
      'My parents strictly follow Jain dining and were genuinely impressed by the separate copper-vessel prep. Warm service without rushing our table.',
  },
  {
    name: 'Siddharth Mehta',
    context: 'Weekend Lunch · Fire Counter',
    quote:
      'Sitting at the fire counter watching the jowar rotlas come off the hearth was a treat. Zero-proof kokum tonic pairs brilliantly with the smoky starters.',
  },
];

const PRACTICALITY_CHIPS = [
  { icon: Car, label: 'Complimentary Valet' },
  { icon: Trees, label: 'Outdoor Courtyard' },
  { icon: ShieldCheck, label: 'Dedicated Jain Pass' },
  { icon: Users, label: 'Group Tables (up to 14)' },
  { icon: Wifi, label: 'Guest Wi-Fi' },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sindhu+Bhavan+Road+Bodakdev+Ahmedabad';

function VegIndicator({ label = 'Vegetarian' }: { label?: string }) {
  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border-[1.5px] border-[#3F5E45] bg-[#FAF6EE]"
    >
      <span className="h-2 w-2 rounded-full bg-[#3F5E45]" />
    </span>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

export function RestaurantHomeClient() {
  const [activeTab, setActiveTab] =
    useState<(typeof MENU_TABS)[number]>('All');

  const filteredDishes =
    activeTab === 'All'
      ? RESTAURANT_DATA.dishes
      : RESTAURANT_DATA.dishes.filter((d) => d.course === activeTab);

  const whatsappHref = buildWhatsAppLink(
    RESTAURANT_DATA.whatsappNumber,
    'Hello Aura Kitchen & Courtyard, I would like to reserve a table.',
  );

  return (
    <div className="bg-[#FAF6EE] text-[#231914]">
      {/* Scoped keyframes for 1 gentle specialties marquee */}
      <style>{`
        @keyframes restaurantMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .restaurant-marquee-track {
          display: flex;
          width: max-content;
          animation: restaurantMarquee 36s linear infinite;
        }
        .restaurant-marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .restaurant-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* 1. EDITORIAL FOOD HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#B84326]/25 bg-[#F0E8DA] px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-[#B84326] uppercase">
              <Flame size={14} aria-hidden="true" />
              <span>{RESTAURANT_DATA.hero.eyebrow}</span>
            </p>

            <h1 className="mt-5 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.08] tracking-tight text-[#231914]">
              {RESTAURANT_DATA.hero.titleLine1}{' '}
              <span className="text-[#B84326]">
                {RESTAURANT_DATA.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#6B5B51] sm:text-lg">
              {RESTAURANT_DATA.hero.subcopy}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[#231914]">
              <span>Small Plates starting from ₹360</span>
              <span className="text-[#B84326]" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#3F5E45]">
                <VegIndicator />
                100% Vegetarian &amp; Jain Friendly
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#reserve"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B84326] px-7 py-3 text-sm font-bold tracking-wide text-[#FAF6EE] transition hover:bg-[#9A351C]"
              >
                <span>Reserve a Table</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#menu"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#231914]/25 bg-[#FAF6EE] px-6 py-3 text-sm font-bold text-[#231914] transition hover:bg-[#F0E8DA]"
              >
                View Menu &amp; Prices
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#3F5E45]/30 bg-[#3F5E45]/10 px-5 py-3 text-sm font-bold text-[#3F5E45] transition hover:bg-[#3F5E45] hover:text-[#FAF6EE]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#231914]/15 bg-[#F0E8DA] p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={RESTAURANT_DATA.hero.image}
                  alt={RESTAURANT_DATA.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-xs text-[#6B5B51]">
                <span className="font-semibold text-[#231914]">
                  19 Mango Grove Lane, Off Sindhu Bhavan
                </span>
                <span>Open Daily · Lunch &amp; Dinner</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST & GOOGLE REVIEWS BAR */}
      <section className="border-y border-[#231914]/12 bg-[#F0E8DA]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="flex items-center gap-1.5 font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914] tabular-nums">
              <span>4.8</span>
              <Star
                size={18}
                className="fill-[#B84326] text-[#B84326]"
                aria-hidden="true"
              />
            </p>
            <p className="mt-1 text-xs font-semibold text-[#6B5B51]">
              From 420+ Google Reviews
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914]">
              100% Pure Veg
            </p>
            <p className="mt-1 text-xs font-semibold text-[#6B5B51]">
              Dedicated Jain copper-vessel pass
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914] tabular-nums">
              44 Covers
            </p>
            <p className="mt-1 text-xs font-semibold text-[#6B5B51]">
              Mango courtyard &amp; glass pavilion
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914] tabular-nums">
              ₹1,600 for Two
            </p>
            <p className="mt-1 text-xs font-semibold text-[#6B5B51]">
              Avg. dinner · Complimentary valet
            </p>
          </div>
        </div>
      </section>

      {/* 3. GENTLE SPECIALTIES MARQUEE */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-[#231914]/12 bg-[#231914] py-3 text-[#FAF6EE]"
      >
        <div className="restaurant-marquee-track gap-8">
          {[...SPECIALTY_ITEMS, ...SPECIALTY_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 text-xs font-semibold tracking-[0.2em] uppercase"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B84326]" />
            </span>
          ))}
        </div>
      </div>

      {/* 4. TABBED PRINTED-STYLE MENU */}
      <section
        id="menu"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <motion.div {...fadeUp}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
                Seasonal Dining Card
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#231914]">
                Printed Kitchen Menu
              </h2>
              <p className="mt-2 max-w-[58ch] text-base text-[#6B5B51]">
                Dishes starting from ₹360. Every item is cooked fresh to order
                with heirloom Gujarat grains and regional produce.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-[#231914]/12 bg-[#F0E8DA] px-4 py-2.5 text-xs font-semibold text-[#231914]">
              <VegIndicator label="Vegetarian Dish" />
              <span>Pure Vegetarian · Jain prep marked below</span>
            </div>
          </div>

          {/* Course Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu by course"
            className="mt-8 flex flex-wrap gap-2"
          >
            {MENU_TABS.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                    selected
                      ? 'bg-[#231914] text-[#FAF6EE]'
                      : 'border border-[#231914]/20 bg-[#FAF6EE] text-[#6B5B51] hover:border-[#B84326] hover:text-[#231914]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Double-Rule Tactile Printed Menu Card */}
          <div className="mt-8 rounded-2xl border border-[#231914]/15 bg-[#F0E8DA]/65 p-5 sm:p-8 lg:p-10">
            <div className="border-y-4 border-double border-[#231914]/25 py-6 sm:py-8">
              <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                {filteredDishes.map((dish) => (
                  <article
                    key={dish.slug}
                    className="group border-b border-[#231914]/12 pb-6 last:border-b-0 md:last:border-b"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-1.5">
                          <VegIndicator />
                        </div>
                        <div>
                          <Link
                            href={`/restaurant/menu/${dish.slug}`}
                            className="font-[family-name:var(--font-restaurant-serif)] text-xl leading-snug text-[#231914] transition group-hover:text-[#B84326]"
                          >
                            {dish.name}
                          </Link>
                          <p className="mt-0.5 text-xs font-semibold tracking-wider text-[#B84326] uppercase">
                            {dish.course} · {dish.provenance}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 font-[family-name:var(--font-restaurant-serif)] text-xl text-[#231914] tabular-nums">
                        ₹{dish.priceInr}
                      </span>
                    </div>

                    <p className="mt-2.5 pl-6 text-sm leading-relaxed text-[#6B5B51]">
                      {dish.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pl-6">
                      <div className="flex flex-wrap gap-1.5">
                        {dish.dietaryTags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              tag === 'Jain Friendly'
                                ? 'bg-[#3F5E45]/15 text-[#3F5E45]'
                                : tag === 'Signature'
                                  ? 'bg-[#B84326]/15 text-[#B84326]'
                                  : 'bg-[#231914]/8 text-[#6B5B51]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/restaurant/menu/${dish.slug}`}
                        className="text-xs font-bold text-[#B84326] hover:underline"
                      >
                        Tasting notes →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B5B51]">
              <span>
                All prices in INR · Taxes as applicable · Dedicated Jain
                preparation available on request.
              </span>
              <Link
                href="/restaurant/menu"
                className="inline-flex items-center gap-1.5 font-bold tracking-wider text-[#B84326] uppercase hover:underline"
              >
                <span>Open Full Menu Page</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. KITCHEN & CRAFT STORY */}
      <section className="border-y border-[#231914]/12 bg-[#F0E8DA] py-16 lg:py-22">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-[#231914]/15">
                <Image
                  src="/assets/restaurant/chef.jpg"
                  alt="Head Chef Kabir Suri finishing a seasonal plate over live fire"
                  fill
                  sizes="(max-width: 1024px) 94vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 rounded-xl border border-[#231914]/12 bg-[#FAF6EE] p-4">
                <p className="text-xs font-bold tracking-[0.16em] text-[#B84326] uppercase">
                  Chef Kabir Suri · Head of Kitchen
                </p>
                <p className="mt-1 text-sm text-[#6B5B51]">
                  Cold-milled Charotar grains, A2 Gir cow bilona ghee, and live
                  charcoal embers — cooked without shortcuts.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
                Kitchen &amp; Craft
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#231914]">
                Unhurried fire, heirloom grain &amp; courtyard hospitality
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {RESTAURANT_DATA.storyChapters.map((chap) => (
                  <div
                    key={chap.step}
                    className="rounded-xl border border-[#231914]/12 bg-[#FAF6EE] p-5"
                  >
                    <span className="text-xs font-bold tracking-[0.16em] text-[#B84326] tabular-nums uppercase">
                      Chapter {chap.step}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-restaurant-serif)] text-xl text-[#231914]">
                      {chap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B5B51]">
                      {chap.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/restaurant/story"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#B84326] hover:underline"
                >
                  <span>Read our ingredient provenance ledger</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6. ATMOSPHERE & FOOD GALLERY + SEATING ZONES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <motion.div {...fadeUp}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
                Atmosphere &amp; Plating
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#231914]">
                Inside the Mango Courtyard
              </h2>
            </div>
            <Link
              href="/restaurant/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B84326] hover:underline"
            >
              <span>Full Gallery</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-[#231914]/12 bg-[#F0E8DA]/60"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="p-4">
                  <h3 className="font-[family-name:var(--font-restaurant-serif)] text-lg text-[#231914]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B5B51]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Seating Zones */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {RESTAURANT_DATA.seatingZones.map((zone) => (
              <div
                key={zone.id}
                className="rounded-xl border border-[#231914]/12 bg-[#F0E8DA]/55 p-5"
              >
                <p className="text-xs font-bold tracking-wider text-[#3F5E45] uppercase">
                  {zone.capacity}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-restaurant-serif)] text-xl text-[#231914]">
                  {zone.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#6B5B51]">{zone.vibe}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7. GUEST REVIEWS */}
      <section className="border-y border-[#231914]/12 bg-[#F0E8DA] py-16">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
            Guest Notes
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(1.9rem,3.2vw,2.75rem)] leading-tight text-[#231914]">
            Loved by Bodakdev &amp; Ahmedabad diners
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((rev) => (
              <blockquote
                key={rev.name}
                className="flex flex-col justify-between rounded-2xl border border-[#231914]/12 bg-[#FAF6EE] p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#B84326]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-[#B84326]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#231914]">
                    “{rev.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#231914]/10 pt-3">
                  <p className="text-sm font-bold text-[#231914]">{rev.name}</p>
                  <p className="text-xs text-[#6B5B51]">{rev.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 8. LOCATION, PRACTICALITY CHIPS & RESERVATION FORM */}
      <section
        id="reserve"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
      >
        <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
              Table Reservations &amp; Directions
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#231914]">
              Reserve your evening under the lanterns
            </h2>
            <p className="mt-3 max-w-[52ch] text-base text-[#6B5B51]">
              Book a 2-top by the fire counter, a family courtyard table, or our
              acoustic glass pavilion for milestone dinners up to 14 guests.
            </p>

            {/* Practicality Chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {PRACTICALITY_CHIPS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#231914]/15 bg-[#F0E8DA] px-3.5 py-1.5 text-xs font-semibold text-[#231914]"
                >
                  <Icon size={13} className="text-[#3F5E45]" aria-hidden="true" />
                  <span>{label}</span>
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-4 border-t border-[#231914]/12 pt-6 text-sm text-[#231914]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#B84326]"
                  aria-hidden="true"
                />
                <span>{RESTAURANT_DATA.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock
                  size={17}
                  className="mt-0.5 shrink-0 text-[#B84326]"
                  aria-hidden="true"
                />
                <span>{RESTAURANT_DATA.hours}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={RESTAURANT_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#231914]/25 px-4 py-2 text-xs font-bold tracking-wider text-[#231914] uppercase hover:bg-[#F0E8DA]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{RESTAURANT_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#3F5E45]/35 bg-[#3F5E45]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#3F5E45] uppercase hover:bg-[#3F5E45] hover:text-[#FAF6EE]"
                >
                  <span>Google Maps</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#231914]/15 bg-[#F0E8DA]/75 p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914]">
              Request a Table
            </h3>
            <p className="mt-1 mb-6 text-sm text-[#6B5B51]">
              Instant confirmation via WhatsApp host desk or callback within 15
              minutes.
            </p>
            <ShowcaseEnquiryForm
              businessName={RESTAURANT_DATA.brand}
              whatsappNumber={RESTAURANT_DATA.whatsappNumber}
              submitLabel="Request Table Reservation"
              selectLabel="Preferred Seating Zone"
              options={RESTAURANT_DATA.seatingZones.map((z) => ({
                label: `${z.name} (${z.capacity})`,
                value: z.name,
              }))}
              secondaryFieldLabel="Guests, Date & Time (note Jain prep if needed)"
              secondaryFieldPlaceholder="e.g. 4 Guests · Saturday 8:00 PM · 2 Jain meals"
              theme="light"
              buttonClassName="bg-[#B84326] text-[#FAF6EE] hover:bg-[#9A351C] rounded-full uppercase tracking-wider text-xs font-bold"
              successHeadline="Table request ready"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
