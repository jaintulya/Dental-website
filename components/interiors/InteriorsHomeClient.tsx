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
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { INTERIORS_DATA } from '@/data/interiors';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

const PORTFOLIO_FILTERS = [
  'All',
  'Residential',
  'Commercial',
  'Hospitality',
] as const;

const TURNKEY_PACKAGES = [
  {
    name: 'Modular Kitchen & Utility',
    startingPrice: 'Starting from ₹2.8 Lakhs',
    timeline: '45 Days Delivery',
    specs: [
      'IS:710 BWP Marine-Grade Plywood carcass',
      'Hettich / Blum soft-close channels & hinges',
      'Quartz or Leathered Granite countertop',
      'Factory-finished edge-banding & 10-yr warranty',
    ],
  },
  {
    name: '2 BHK Essential Turnkey',
    startingPrice: 'Starting from ₹14.5 Lakhs',
    timeline: '90 Days Handover',
    specs: [
      'Complete modular kitchen + 2 floor-to-ceiling wardrobes',
      'BWP 710 Ply with Matte Laminate or Fluted Veneer',
      'Gypsum false ceiling & warm 3000K architectural lighting',
      'TV console, foyer shoe unit & full Royale Matte painting',
    ],
  },
  {
    name: '3 BHK Signature Turnkey',
    startingPrice: 'Starting from ₹22.0 Lakhs',
    timeline: '4 Months Handover',
    specs: [
      'Natural Burma Teak veneer & hand-trowelled limewash walls',
      'Blum Tandembox kitchen + 3 bespoke bedrooms & puja niche',
      'Hettich architectural hardware & concealed profile lights',
      'Dedicated site engineer + weekly WhatsApp photo digests',
    ],
  },
  {
    name: '4/5 BHK Villa & Bungalow',
    startingPrice: 'Starting from ₹38.0 Lakhs',
    timeline: '5–7 Months Handover',
    specs: [
      'Civil re-planning, honed travertine & Italian stone cladding',
      'Custom solid-timber furniture, brass inlays & home automation',
      'Complete HVAC, acoustic ceilings & landscape deck styling',
      'Itemized fixed-price BOQ with zero dealer kickbacks',
    ],
  },
];

const FOUR_STEP_PROCESS = [
  {
    step: '01',
    title: 'Brief & Laser Measure',
    duration: 'Weeks 1–2',
    detail:
      'On-site measurement, sunlight path audit, and transparent turnkey budget alignment.',
  },
  {
    step: '02',
    title: 'Material Tray & 3D Views',
    duration: 'Weeks 3–5',
    detail:
      'Inspect physical limewash, teak, travertine, and Hettich hardware trays alongside photoreal 3D renders.',
  },
  {
    step: '03',
    title: 'Fixed-Price BOQ & GFC',
    duration: 'Weeks 6–8',
    detail:
      'Lock an itemized Bill of Quantities and good-for-construction electrical, plumbing, and joinery drawings.',
  },
  {
    step: '04',
    title: 'Site Craft & Handover',
    duration: 'Months 3–6',
    detail:
      'Supervised civil & factory millwork installation, snag closure, and 10-year warranty certificate.',
  },
];

const CLIENT_REVIEWS = [
  {
    name: 'Nidhi & Harshvardhan Jadeja',
    context: '5,400 sq.ft. Bungalow · Ambli',
    quote:
      'Not a single rupee over our locked BOQ. Their travertine and Burma teak execution stayed cool through peak May heat in Ahmedabad.',
  },
  {
    name: 'Pranav & Kavita Chokshi',
    context: '4 BHK Sky Loft · Sindhu Bhavan Road',
    quote:
      'We loved being able to touch actual veneer, stone, and Hettich hardware samples at their Thaltej studio before approving a single drawing.',
  },
  {
    name: 'Sonal & Manish Trivedi',
    context: '3 BHK Turnkey · Thaltej',
    quote:
      'Weekly WhatsApp progress updates meant we never had to chase carpenters. Delivered on day 118 with zero pending snags.',
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Hebatpur+Thaltej+Road+Ahmedabad';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

export function InteriorsHomeClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PORTFOLIO_FILTERS)[number]>('All');
  const [activeSwatchId, setActiveSwatchId] = useState(
    INTERIORS_DATA.materials[0].id,
  );

  const activeSwatch =
    INTERIORS_DATA.materials.find((m) => m.id === activeSwatchId) ||
    INTERIORS_DATA.materials[0];

  const filteredProjects =
    selectedCategory === 'All'
      ? INTERIORS_DATA.projects
      : INTERIORS_DATA.projects.filter((p) => p.category === selectedCategory);

  const whatsappHref = buildWhatsAppLink(
    INTERIORS_DATA.whatsappNumber,
    'Hello Aura Interiors, I want to share my floor plan and get a free turnkey estimate.',
  );

  return (
    <div className="bg-[#F4EFEA] text-[#1F1B18]">
      {/* 1. SPLIT EDITORIAL HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 border border-[#A65338]/35 bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#A65338] uppercase">
              <span>Thaltej, Ahmedabad · Turnkey Interior Studio</span>
            </p>

            <h1 className="mt-5 font-[family-name:var(--font-interiors-serif)] text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.06] tracking-tight text-[#1F1B18]">
              Calm, tactile homes built in{' '}
              <span className="text-[#A65338]">stone, timber &amp; light.</span>
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#6B625A] sm:text-lg">
              Fixed-price turnkey interiors for 2/3/4 BHK homes, villas, and
              boutique offices across Ahmedabad — crafted with IS:710 BWP
              plywood, Hettich/Blum hardware, and natural limewash finishes.
            </p>

            <p className="mt-4 text-sm font-semibold text-[#1F1B18]">
              Modular Kitchens starting from ₹2.8L · Full Home Turnkey from
              ₹14.5L
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#estimate"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#A65338] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAF8F5] uppercase transition hover:bg-[#8B432B]"
              >
                <span>Get Free Design Estimate</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#5C6B5B] bg-[#5C6B5B]/10 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#5C6B5B] uppercase transition hover:bg-[#5C6B5B] hover:text-[#FAF8F5]"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Floor Plan</span>
              </a>
              <a
                href={INTERIORS_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#1F1B18]/20 bg-[#FAF8F5] px-4 py-3 text-xs font-semibold tracking-wider text-[#1F1B18] uppercase hover:border-[#1F1B18]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="border border-[#1F1B18]/12 bg-[#FAF8F5] p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/assets/interior-design/hero.jpg"
                  alt="Sunlit minimalist living room crafted in honed limestone and warm Burma teak"
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 py-1 text-xs text-[#6B625A]">
                <span className="font-semibold text-[#1F1B18]">
                  House of Filtered Light · Ambli, 5,400 sq.ft.
                </span>
                <span>Lime Plaster · Honed Travertine · Burma Teak</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="border-y border-[#1F1B18]/12 bg-[#FAF8F5]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="flex items-center gap-1.5 font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18] tabular-nums">
              <span>4.9</span>
              <Star
                size={17}
                className="fill-[#A65338] text-[#A65338]"
                aria-hidden="true"
              />
            </p>
            <p className="mt-1 text-xs font-medium text-[#6B625A]">
              From 180+ Google Reviews
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18]">
              10-Year
            </p>
            <p className="mt-1 text-xs font-medium text-[#6B625A]">
              Ply &amp; Hardware Warranty
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18]">
              Fixed BOQ
            </p>
            <p className="mt-1 text-xs font-medium text-[#6B625A]">
              Zero hidden escalations
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-interiors-serif)] text-3xl text-[#5C6B5B]">
              120+ Homes
            </p>
            <p className="mt-1 text-xs font-medium text-[#6B625A]">
              Delivered across Ahmedabad
            </p>
          </div>
        </div>
      </section>

      {/* 3. TACTILE MATERIAL SWATCH STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
                Tactile Material Library
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#1F1B18]">
                Honest materials that age gracefully
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#6B625A]">
              Tap any swatch below to inspect origin, climate performance, and
              recommended room applications.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {INTERIORS_DATA.materials.map((mat) => {
                const isSelected = mat.id === activeSwatch.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveSwatchId(mat.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between border p-4 text-left transition ${
                      isSelected
                        ? 'border-[#A65338] bg-[#FAF8F5] shadow-sm'
                        : 'border-[#1F1B18]/12 bg-[#FAF8F5]/65 hover:border-[#1F1B18]/35'
                    }`}
                  >
                    <span
                      className="block h-16 w-full border border-[#1F1B18]/15"
                      style={{ backgroundColor: mat.swatchHex }}
                      aria-hidden="true"
                    />
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-[#1F1B18]">
                        {mat.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#6B625A]">
                        {mat.origin}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="border border-[#1F1B18]/12 bg-[#FAF8F5] p-6 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  className="h-9 w-9 shrink-0 border border-[#1F1B18]/20"
                  style={{ backgroundColor: activeSwatch.swatchHex }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#A65338] uppercase">
                    Selected Swatch Spec
                  </p>
                  <h3 className="font-[family-name:var(--font-interiors-serif)] text-2xl text-[#1F1B18]">
                    {activeSwatch.name}
                  </h3>
                </div>
              </div>
              <dl className="mt-5 space-y-3 border-t border-[#1F1B18]/10 pt-4 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-[#6B625A] uppercase">
                    Finish &amp; Feel
                  </dt>
                  <dd className="mt-0.5 text-[#1F1B18]">{activeSwatch.finish}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-[#6B625A] uppercase">
                    Best Applied In
                  </dt>
                  <dd className="mt-0.5 text-[#1F1B18]">
                    {activeSwatch.bestApplied}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-[#6B625A] uppercase">
                    Care &amp; Longevity
                  </dt>
                  <dd className="mt-0.5 text-[#6B625A]">
                    {activeSwatch.careNote}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. TURNKEY PACKAGES WITH TRANSPARENT ₹ PRICING & HARDWARE SPECS */}
      <section className="border-y border-[#1F1B18]/12 bg-[#FAF8F5] py-16 lg:py-22">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
                Transparent Turnkey Packages
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#1F1B18]">
                Clear starting prices &amp; hardware specs
              </h2>
              <p className="mt-2 max-w-[60ch] text-base text-[#6B625A]">
                Every quote lists exact board grade (IS:710 BWP Marine Ply),
                hardware brand (Hettich / Blum), and finish thickness upfront.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 border border-[#5C6B5B]/35 bg-[#5C6B5B]/10 px-3.5 py-2 text-xs font-semibold text-[#5C6B5B]">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>10-Year Written Warranty</span>
            </span>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TURNKEY_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="flex flex-col justify-between border border-[#1F1B18]/12 bg-[#F4EFEA] p-6"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5C6B5B] uppercase">
                    {pkg.timeline}
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-interiors-serif)] text-2xl text-[#1F1B18]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-[#A65338] tabular-nums">
                    {pkg.startingPrice}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#1F1B18]/10 pt-4 text-xs leading-relaxed text-[#1F1B18]">
                    {pkg.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-[#A65338]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#estimate"
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center border border-[#1F1B18] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#1F1B18] uppercase transition hover:bg-[#1F1B18] hover:text-[#FAF8F5]"
                >
                  Request BOQ Estimate
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. FILTERABLE PORTFOLIO GALLERY WITH MAGAZINE SPEC FOOTNOTES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <motion.div {...fadeUp}>
          <div className="flex flex-col justify-between gap-6 border-b border-[#1F1B18]/12 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
                Completed Works
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#1F1B18]">
                Selected Portfolio
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter interior projects by category"
              className="flex flex-wrap gap-2"
            >
              {PORTFOLIO_FILTERS.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition ${
                    selectedCategory === cat
                      ? 'border-[#1F1B18] bg-[#1F1B18] text-[#FAF8F5]'
                      : 'border-[#1F1B18]/20 bg-[#FAF8F5] text-[#6B625A] hover:border-[#A65338] hover:text-[#1F1B18]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
                className="group border border-[#1F1B18]/12 bg-[#FAF8F5] transition hover:border-[#A65338]"
              >
                <Link
                  href={`/interior-design/projects/${project.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-[#E7E0D7]"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, 46vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#A65338] uppercase">
                    <span>
                      {project.category} · {project.location}
                    </span>
                    <span className="tabular-nums">{project.areaSqFt}</span>
                  </div>

                  <Link href={`/interior-design/projects/${project.slug}`}>
                    <h3 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18] transition group-hover:text-[#A65338]">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-[#6B625A]">
                    {project.brief}
                  </p>

                  {/* Magazine Spec Footnote */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1F1B18]/12 pt-3 text-xs text-[#6B625A]">
                    <span className="truncate">
                      <strong className="font-semibold text-[#1F1B18]">
                        Materials:
                      </strong>{' '}
                      {project.materialsUsed.join(' · ')}
                    </span>
                    <Link
                      href={`/interior-design/projects/${project.slug}`}
                      className="shrink-0 font-semibold text-[#A65338] hover:underline"
                    >
                      Case study →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 6. 4-STEP PROCESS RAIL */}
      <section className="border-y border-[#1F1B18]/12 bg-[#FAF8F5] py-16">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
                Predictable Delivery
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#1F1B18]">
                4-Step Turnkey Process
              </h2>
            </div>
            <Link
              href="/interior-design/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A65338] hover:underline"
            >
              <span>See detailed milestones</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEP_PROCESS.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-[#A65338] bg-[#F4EFEA] p-5"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-[family-name:var(--font-interiors-serif)] text-4xl text-[#A65338] tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-[#5C6B5B] uppercase">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-interiors-serif)] text-2xl text-[#1F1B18]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B625A]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
            Homeowner Reviews
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(1.9rem,3.2vw,2.75rem)] leading-tight text-[#1F1B18]">
            Spaces lived in &amp; loved across Ahmedabad
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((rev) => (
              <blockquote
                key={rev.name}
                className="flex flex-col justify-between border border-[#1F1B18]/12 bg-[#FAF8F5] p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#A65338]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-[#A65338]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#1F1B18]">
                    “{rev.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#1F1B18]/10 pt-3">
                  <p className="text-sm font-semibold text-[#1F1B18]">
                    {rev.name}
                  </p>
                  <p className="text-xs text-[#6B625A]">{rev.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 8. FREE ESTIMATE FORM + EXPERIENCE CENTRE LOCATION */}
      <section
        id="estimate"
        className="border-t border-[#1F1B18]/12 bg-[#FAF8F5] py-16 lg:py-22"
      >
        <motion.div
          {...fadeUp}
          className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
              Experience Centre &amp; Estimates
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2rem,3.5vw,3rem)] leading-tight text-[#1F1B18]">
              Get a transparent turnkey estimate for your floor plan
            </h2>
            <p className="mt-3 max-w-[50ch] text-base text-[#6B625A]">
              Visit our Thaltej material studio to compare veneers, stones, and
              hardware in natural daylight, or WhatsApp your PDF floor plan for
              a 48-hour preliminary budget.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#1F1B18]/12 pt-6 text-sm text-[#1F1B18]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#A65338]"
                  aria-hidden="true"
                />
                <span>{INTERIORS_DATA.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock
                  size={17}
                  className="mt-0.5 shrink-0 text-[#A65338]"
                  aria-hidden="true"
                />
                <span>{INTERIORS_DATA.hours}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={INTERIORS_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#1F1B18]/25 bg-[#F4EFEA] px-4 py-2 text-xs font-semibold tracking-wider text-[#1F1B18] uppercase hover:border-[#1F1B18]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{INTERIORS_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#5C6B5B]/40 bg-[#5C6B5B]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#5C6B5B] uppercase hover:bg-[#5C6B5B] hover:text-[#FAF8F5]"
                >
                  <span>Google Maps</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[#1F1B18]/12 bg-[#F4EFEA] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18]">
              Request Free Design Estimate
            </h3>
            <p className="mt-1 mb-6 text-sm text-[#6B625A]">
              Share your property type and carpet area for a quick WhatsApp
              cost range and studio appointment.
            </p>
            <ShowcaseEnquiryForm
              businessName={INTERIORS_DATA.brand}
              whatsappNumber={INTERIORS_DATA.whatsappNumber}
              submitLabel="Get Free Design Estimate"
              selectLabel="Select Turnkey Scope"
              options={[
                {
                  label: 'Modular Kitchen & Utility (from ₹2.8L)',
                  value: 'Modular Kitchen & Utility',
                },
                {
                  label: '2 BHK Essential Turnkey (from ₹14.5L)',
                  value: '2 BHK Essential Turnkey',
                },
                {
                  label: '3 BHK Signature Turnkey (from ₹22L)',
                  value: '3 BHK Signature Turnkey',
                },
                {
                  label: '4/5 BHK Villa & Bungalow (from ₹38L)',
                  value: '4/5 BHK Villa & Bungalow',
                },
                {
                  label: 'Commercial / Boutique Office',
                  value: 'Commercial / Boutique Office',
                },
              ]}
              secondaryFieldLabel="Locality, Carpet Area & Possession Date"
              secondaryFieldPlaceholder="e.g. Thaltej · 2,400 sq.ft. · Possession in 2 months"
              theme="light"
              buttonClassName="bg-[#A65338] text-[#FAF8F5] hover:bg-[#8B432B] uppercase tracking-[0.14em] text-xs font-semibold rounded-none"
              successHeadline="Estimate request noted"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
