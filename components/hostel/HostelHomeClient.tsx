'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  Fingerprint,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Utensils,
  Wifi,
} from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

const GALLERY_PHOTOS = [
  {
    src: '/assets/hostel-pg/hero.jpg',
    alt: 'Sunlit twin-sharing hostel room with individual desks',
    caption: 'Twin Sharing Balcony Room · Dual Study Zones',
  },
  {
    src: '/assets/hostel-pg/single-studio.jpg',
    alt: 'Private single study room with desk and en-suite bathroom',
    caption: 'Single Private Studio · Dedicated LAN & Desk',
  },
  {
    src: '/assets/hostel-pg/twin-room.jpg',
    alt: 'Spacious triple-sharing student residence room',
    caption: 'Triple Value Room · Grounded Single Beds (No Bunks)',
  },
  {
    src: '/assets/hostel-pg/dining-lounge.jpg',
    alt: 'Clean common dining room and coworking study lounge',
    caption: 'In-House Dining Hall & Quiet Study Lounge',
  },
];

const TESTIMONIALS = [
  {
    name: 'Mrs. Kavita Joshi',
    role: 'Parent of 2nd-Year B.Tech Student (LDCE)',
    quote:
      'Visiting Aura Living gave us complete peace of mind. The biometric gate, warden desk, and clean in-house kitchen felt far safer than typical broker-run PGs.',
  },
  {
    name: 'Pranav Kulkarni',
    role: 'MBA Candidate · Twin Sharing Resident',
    quote:
      'Zero brokerage, 1-month transparent deposit, and genuinely reliable 300 Mbps Wi-Fi during exam weeks. The separate study desks make sharing effortless.',
  },
  {
    name: 'Ritika Sharma',
    role: 'Software Analyst (SG Highway) · Single Studio',
    quote:
      'Homely tiffins and late-shift biometric entry work smoothly for working professionals. My electricity sub-meter bill is always shown transparently.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
};

export function HostelHomeClient() {
  const [selectedDay, setSelectedDay] = useState(
    HOSTEL_DATA.weeklyMealSample[0].day,
  );

  const activeMeal =
    HOSTEL_DATA.weeklyMealSample.find((m) => m.day === selectedDay) ??
    HOSTEL_DATA.weeklyMealSample[0];

  const whatsappHref = buildWhatsAppLink(
    HOSTEL_DATA.whatsappNumber,
    'Hello Aura Living, I want to check bed availability and schedule a free room visit.',
  );

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${HOSTEL_DATA.brand} ${HOSTEL_DATA.address}`,
  )}`;

  return (
    <div className="bg-[#FAFAF8] text-[#1E242B]">
      {/* 1. Bright Sunlit Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-18">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F766E]/10 px-3.5 py-1 text-xs font-bold text-[#0F766E]">
                <MapPin size={13} aria-hidden="true" />
                <span>Near Vastrapur Lake &amp; Gujarat University</span>
              </span>
              <span className="inline-flex items-center rounded-full bg-[#D97706]/12 px-3 py-1 text-xs font-bold text-[#B45309]">
                Zero Brokerage
              </span>
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-hostel-display)] text-[clamp(2.15rem,4.3vw,3.4rem)] font-bold leading-[1.12] tracking-tight text-[#1E242B]">
              Clean, Safe Student Hostel &amp; PG Starting{' '}
              <span className="text-[#0F766E]">₹10,500/mo</span>.
            </h1>

            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#5A6572] sm:text-[17px]">
              Sunlit single, twin, and triple rooms with 3 fresh homely veg
              meals daily, 300 Mbps fiber Wi-Fi, biometric entry, and a 1-month
              refundable deposit — direct from the owner.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#schedule-visit"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#115E59]"
              >
                Schedule Free Visit
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#1E242B]/15 bg-white px-5 py-3 text-sm font-bold text-[#1E242B] transition hover:border-[#0F766E] hover:text-[#0F766E]"
              >
                <MessageCircle size={16} className="text-[#0F766E]" aria-hidden="true" />
                <span>WhatsApp Availability</span>
              </a>
              <a
                href={HOSTEL_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-bold text-[#5A6572] hover:text-[#1E242B]"
              >
                <Phone size={15} aria-hidden="true" />
                <span>{HOSTEL_DATA.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#1E242B]/10 bg-[#F1F4F3] shadow-sm">
              <Image
                src="/assets/hostel-pg/hero.jpg"
                alt="Bright sunlit twin sharing room at Aura Living Vastrapur"
                fill
                priority
                sizes="(max-width: 1024px) 94vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5A6572]">
              <span>Parents &amp; Students Welcome · Visits 10 AM – 7:30 PM</span>
              <span className="text-[#0F766E]">14 Beds Open for Current Term</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust & Safety Bar */}
      <section className="border-y border-[#1E242B]/10 bg-[#F1F4F3]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-4 py-6 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="flex items-start gap-2.5">
            <Star size={18} className="mt-0.5 shrink-0 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#1E242B]">4.8 ★ Google</p>
              <p className="text-xs text-[#5A6572]">280+ parent &amp; student reviews</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Fingerprint size={18} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#1E242B]">Biometric Gate</p>
              <p className="text-xs text-[#5A6572]">24×7 resident warden desk</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Camera size={18} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#1E242B]">24×7 CCTV</p>
              <p className="text-xs text-[#5A6572]">All corridors &amp; entrances</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Wifi size={18} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#1E242B]">300 Mbps Fiber</p>
              <p className="text-xs text-[#5A6572]">Dual-band mesh on every floor</p>
            </div>
          </div>
          <div className="col-span-2 flex items-start gap-2.5 lg:col-span-1">
            <Utensils size={18} className="mt-0.5 shrink-0 text-[#D97706]" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#1E242B]">3 Homely Meals</p>
              <p className="text-xs text-[#5A6572]">In-house fresh veg kitchen</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Room Types & Zero-Surprise Rent Cards */}
      <section
        id="rooms"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <motion.div
          {...fadeUp}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#D97706] uppercase">
              Zero-Surprise Monthly Tariffs
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-hostel-display)] text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-[#1E242B]">
              Rooms &amp; Transparent Rent
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-[#5A6572]">
              Every room includes 3 daily meals, Wi-Fi, laundry machines, and
              housekeeping. Refundable security deposit is strictly 1 month&apos;s
              rent.
            </p>
          </div>
          <Link
            href="/hostel-pg/rooms"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F766E] hover:text-[#D97706]"
          >
            <span>Compare All Rooms</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {HOSTEL_DATA.rooms.map((room) => (
            <motion.article
              key={room.slug}
              {...fadeUp}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1E242B]/10 bg-white transition hover:-translate-y-0.5 hover:border-[#0F766E]/40"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#F1F4F3]">
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, 31vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F766E] shadow-xs">
                    {room.bedsAvailable} Beds Left
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold text-[#5A6572]">
                    {room.floorSizeSqFt} · {room.sharing}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-hostel-display)] text-xl font-bold text-[#1E242B]">
                    {room.name}
                  </h3>

                  {/* Zero-surprise rent + deposit breakdown */}
                  <div className="mt-4 rounded-xl bg-[#F1F4F3] p-3.5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-semibold text-[#5A6572]">
                        Monthly Rent
                      </span>
                      <span className="font-[family-name:var(--font-hostel-display)] text-2xl font-bold tabular-nums text-[#0F766E]">
                        ₹{room.monthlyRentInr.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-[#5A6572]">
                          /mo
                        </span>
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between border-t border-[#1E242B]/10 pt-1.5 text-xs text-[#5A6572]">
                      <span>Refundable Deposit (1 mo)</span>
                      <span className="font-bold tabular-nums text-[#1E242B]">
                        ₹{room.securityDepositInr.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#D97706]">
                    Ideal for: {room.idealFor}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#1E242B]/85">
                    {room.roomSpecs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-t border-[#1E242B]/10 p-5">
                <Link
                  href={`/hostel-pg/rooms/${room.slug}`}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-[#1E242B]/15 text-xs font-bold text-[#1E242B] transition hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  Room Specs
                </Link>
                <a
                  href={buildWhatsAppLink(
                    HOSTEL_DATA.whatsappNumber,
                    `Hello Aura Living, I want to check availability for ${room.name} (₹${room.monthlyRentInr.toLocaleString('en-IN')}/mo).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F766E] text-xs font-bold text-white transition hover:bg-[#115E59]"
                >
                  Hold a Bed
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 4. All-Inclusive Amenities + Tabbed Weekly Food Menu + 24x7 Security */}
      <section className="border-y border-[#1E242B]/10 bg-[#F1F4F3] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Tabbed Weekly Food Menu */}
            <motion.div {...fadeUp} className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.18em] text-[#D97706] uppercase">
                Fresh In-House Vegetarian Kitchen
              </p>
              <h2 className="mt-1.5 font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#1E242B] sm:text-3xl">
                Sample Weekly Homely Food Menu
              </h2>
              <p className="mt-2 text-sm text-[#5A6572]">
                Cooked fresh daily in our sanitized kitchen — never outsourced
                to industrial caterers. Morning tiffin packing available for
                college &amp; office hours.
              </p>

              {/* Day Tabs */}
              <div
                role="tablist"
                aria-label="Weekly food menu by day"
                className="mt-6 flex flex-wrap gap-2"
              >
                {HOSTEL_DATA.weeklyMealSample.map((item) => {
                  const active = item.day === selectedDay;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedDay(item.day)}
                      className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        active
                          ? 'bg-[#0F766E] text-white'
                          : 'border border-[#1E242B]/12 bg-white text-[#5A6572] hover:border-[#0F766E] hover:text-[#1E242B]'
                      }`}
                    >
                      {item.day}
                    </button>
                  );
                })}
              </div>

              {/* Active Day Meals */}
              <div className="mt-4 grid gap-3 rounded-2xl border border-[#1E242B]/10 bg-white p-5 sm:grid-cols-3">
                <div className="rounded-xl bg-[#FAFAF8] p-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#D97706] uppercase">
                    Breakfast · 7:30–9:30 AM
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#1E242B]">
                    {activeMeal.breakfast}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAF8] p-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#0F766E] uppercase">
                    Lunch / Tiffin · 12:30–2:30 PM
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#1E242B]">
                    {activeMeal.lunch}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAF8] p-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#0F766E] uppercase">
                    Dinner · 8:00–9:45 PM
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#1E242B]">
                    {activeMeal.dinner}
                  </p>
                </div>
              </div>

              {/* All-Inclusive Checklist */}
              <div className="mt-6 rounded-2xl border border-[#1E242B]/10 bg-white p-5">
                <h3 className="font-[family-name:var(--font-hostel-display)] text-base font-bold text-[#1E242B]">
                  Included in Your Monthly Rent
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {HOSTEL_DATA.includedInRent.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#5A6572]"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-[#0F766E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right: 24x7 Security & Parent Reassurance */}
            <motion.div {...fadeUp} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#1E242B]/10 bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#0F766E]">
                  <ShieldCheck size={20} aria-hidden="true" />
                  <p className="text-xs font-bold tracking-[0.16em] uppercase">
                    24×7 Security &amp; House Standards
                  </p>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-hostel-display)] text-xl font-bold text-[#1E242B]">
                  Built for Student Focus &amp; Parent Peace of Mind
                </h3>

                <div className="mt-5 space-y-4">
                  {HOSTEL_DATA.safetyRules.map((rule) => (
                    <div
                      key={rule.title}
                      className="rounded-xl bg-[#F1F4F3] p-4"
                    >
                      <h4 className="text-sm font-bold text-[#1E242B]">
                        {rule.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A6572]">
                        {rule.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href="/hostel-pg/amenities"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0F766E] uppercase hover:text-[#D97706]"
                >
                  <span>Full 7-Day Menu &amp; House Rules</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Property Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-[#D97706] uppercase">
            Real Property Photos
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-hostel-display)] text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-[#1E242B]">
            Bright Rooms, Study Desks &amp; Dining Hall
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {GALLERY_PHOTOS.map((photo) => (
            <motion.figure
              key={photo.src}
              {...fadeUp}
              className="group overflow-hidden rounded-2xl border border-[#1E242B]/10 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F1F4F3]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 94vw, 46vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-xs font-bold text-[#5A6572]">
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* 6. Resident & Parent Testimonials */}
      <section className="border-y border-[#1E242B]/10 bg-[#F1F4F3] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#D97706] uppercase">
              Verified Reviews
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-hostel-display)] text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-[#1E242B]">
              What Residents &amp; Parents Say
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <motion.blockquote
                key={item.name}
                {...fadeUp}
                className="flex flex-col justify-between rounded-2xl border border-[#1E242B]/10 bg-white p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#D97706]" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} className="fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#1E242B]/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#1E242B]/10 pt-4">
                  <p className="text-sm font-bold text-[#1E242B]">{item.name}</p>
                  <p className="text-xs text-[#5A6572]">{item.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Neighborhood Proximity Pills + Location & Schedule Visit Form */}
      <section
        id="schedule-visit"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        {/* Landmark Proximity Chips */}
        <motion.div {...fadeUp} className="mb-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#0F766E] uppercase">
                Prime Vastrapur Connectivity
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#1E242B] sm:text-3xl">
                Minutes From Colleges, Metro &amp; IT Hubs
              </h2>
            </div>
            <Link
              href="/hostel-pg/location"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] uppercase hover:text-[#D97706]"
            >
              <span>All Commute Times</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HOSTEL_DATA.nearbyLandmarks.map((lm) => (
              <div
                key={lm.place}
                className="flex items-start gap-3 rounded-xl border border-[#1E242B]/10 bg-white p-4"
              >
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-[#0F766E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-[#1E242B]">{lm.place}</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#D97706]">
                    {lm.dist}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A6572]">{lm.note}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visit Booking Form + Location Card */}
        <div className="grid gap-10 rounded-3xl border border-[#1E242B]/10 bg-[#F1F4F3] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <motion.div {...fadeUp} className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] text-[#D97706] uppercase">
              Walkthrough &amp; Meal Tasting
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#1E242B] sm:text-3xl">
              Schedule a Free Room Visit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6572]">
              Tour the rooms, meet the resident warden, and check our dining
              hall in person — parents and students are welcome daily with zero
              obligation.
            </p>

            <div className="mt-6 space-y-4 border-t border-[#1E242B]/10 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#1E242B]">Address</p>
                  <p className="text-[#5A6572]">{HOSTEL_DATA.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#1E242B]">Visiting Hours</p>
                  <p className="text-[#5A6572]">{HOSTEL_DATA.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1E242B]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#1E242B] transition hover:border-[#0F766E] hover:text-[#0F766E]"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={HOSTEL_DATA.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#115E59]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{HOSTEL_DATA.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-[#1E242B]/10 bg-white p-6 sm:p-7 lg:col-span-7"
          >
            <ShowcaseEnquiryForm
              businessName={HOSTEL_DATA.brand}
              whatsappNumber={HOSTEL_DATA.whatsappNumber}
              submitLabel="Book Free Property Visit"
              selectLabel="Preferred Room Occupancy"
              options={HOSTEL_DATA.rooms.map((r) => ({
                label: `${r.name} — ₹${r.monthlyRentInr.toLocaleString('en-IN')}/mo`,
                value: r.name,
              }))}
              secondaryFieldLabel="Move-in Month & Visit Day"
              secondaryFieldPlaceholder="e.g. Joining July · Visiting this Sunday 11 AM"
              theme="light"
              buttonClassName="bg-[#0F766E] text-white hover:bg-[#115E59] rounded-xl font-bold"
              successHeadline="Room visit scheduled"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
