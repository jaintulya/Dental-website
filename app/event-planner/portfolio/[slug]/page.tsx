import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Flower2,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { CELEBRATION_MONOGRAPHS } from '@/data/event-planner';

export function generateStaticParams() {
  return CELEBRATION_MONOGRAPHS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = CELEBRATION_MONOGRAPHS.find((p) => p.slug === slug);
  if (!item) {
    return {
      title: 'Monograph Not Found',
    };
  }
  return {
    title: item.title,
    description: `${item.venue}, ${item.city} (${item.guestCount}). ${item.scope}`,
  };
}

export default async function CelebrationCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CELEBRATION_MONOGRAPHS.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  const related = CELEBRATION_MONOGRAPHS.filter((p) => p.slug !== item.slug).slice(
    0,
    2
  );

  return (
    <div className="bg-[#FBF7F0]">
      {/* Dark Royal Burgundy Dossier Header */}
      <section className="border-b border-[#D4A84F]/25 bg-[#220C10] py-14 text-[#FAF3E8] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/event-planner/portfolio"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#D4A84F] uppercase transition hover:text-[#FAF3E8]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Celebration Monographs</span>
          </Link>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D4A84F] uppercase">
                Case Study · {item.category}
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-events-display)] text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.06] text-[#FAF3E8]">
                {item.title}
              </h1>
              <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.78] text-[#D7C3C6] sm:text-[16px]">
                {item.editorialLead}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 border-t border-[#D4A84F]/25 pt-5 text-sm lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <dt className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#D4A84F] uppercase">
                  <MapPin size={12} aria-hidden="true" />
                  Venue
                </dt>
                <dd className="mt-1 font-medium text-[#FAF3E8]">
                  {item.venue}, {item.city}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#D4A84F] uppercase">
                  <Users size={12} aria-hidden="true" />
                  Guests
                </dt>
                <dd className="mt-1 font-medium tabular-nums text-[#FAF3E8]">
                  {item.guestCount}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#D4A84F] uppercase">
                  <Calendar size={12} aria-hidden="true" />
                  Season
                </dt>
                <dd className="mt-1 font-medium text-[#FAF3E8]">{item.season}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#D4A84F] uppercase">
                  Investment
                </dt>
                <dd className="mt-1 font-medium tabular-nums text-[#FAF3E8]">
                  {item.investmentRange}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Main Silk Ivory Dossier Body */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        {/* Hero Plate */}
        <figure>
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#7A2032]/20 bg-[#F2EAE0]">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              preload
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E4A4E]">
            <span>Hosts: {item.coupleOrHost}</span>
            <span>Scope: {item.scope}</span>
          </figcaption>
        </figure>

        {/* Floral & Lighting Specification Strip */}
        <section className="mt-12 grid gap-6 border-y border-[#7A2032]/20 py-8 md:grid-cols-2">
          <div className="flex items-start gap-4">
            <Flower2
              size={20}
              className="mt-1 shrink-0 text-[#7A2032]"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#7A2032] uppercase">
                Botanical &amp; Floral Specification
              </h2>
              <p className="mt-2 text-sm leading-[1.7] text-[#1F1315]">
                {item.floralSpec}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Sparkles
              size={20}
              className="mt-1 shrink-0 text-[#7A2032]"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#7A2032] uppercase">
                Lighting &amp; Acoustic Direction
              </h2>
              <p className="mt-2 text-sm leading-[1.7] text-[#1F1315]">
                {item.lightingSpec}
              </p>
            </div>
          </div>
        </section>

        {/* Palette & Multi-Event Itinerary */}
        <section className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Palette */}
          <div className="border border-[#7A2032]/20 bg-[#F2EAE0] p-6 sm:p-8 lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2032] uppercase">
              Material &amp; Colour Palette
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-2xl text-[#1F1315]">
              Design Direction
            </h2>
            <ul className="mt-6 space-y-4">
              {item.designPalette.map((swatch) => (
                <li
                  key={swatch.name}
                  className="flex items-center gap-4 border-b border-[#7A2032]/15 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <span
                    className="h-11 w-11 shrink-0 border border-[#1F1315]/20"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1F1315]">
                      {swatch.name}{' '}
                      <span className="text-xs font-normal text-[#5E4A4E]">
                        ({swatch.hex})
                      </span>
                    </p>
                    <p className="text-xs text-[#5E4A4E]">{swatch.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Multi-Event Itinerary */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2032] uppercase">
              Multi-Event Run-of-Show
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-2xl text-[#1F1315] sm:text-3xl">
              Production Itinerary
            </h2>

            <ol className="mt-6 divide-y divide-[#7A2032]/20 border-y border-[#7A2032]/20">
              {item.itinerary.map((stage) => (
                <li key={stage.day} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#7A2032] uppercase">
                      {stage.day}
                    </p>
                    <span className="text-xs font-medium tabular-nums text-[#5E4A4E]">
                      {stage.timing}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-events-display)] text-xl text-[#1F1315]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.7] text-[#5E4A4E]">
                    {stage.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Deliverables + Commission CTA */}
        <section className="mt-14 border border-[#D4A84F]/40 bg-[#220C10] p-7 text-[#FAF3E8] sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4A84F] uppercase">
                In-House Deliverables
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-2xl text-[#FAF3E8] sm:text-3xl">
                Built &amp; Managed On Ground by Zarokaar
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-[1.65] text-[#D7C3C6]">
                {item.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D4A84F]"
                      aria-hidden="true"
                    />
                    <span className="text-[#FAF3E8]">{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#D4A84F]/25 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-sm leading-[1.75] text-[#D7C3C6]">
                Envisioning a celebration at {item.venue} or a comparable heritage
                estate? Share your tentative dates and our directors will prepare a
                bespoke spatial proposal.
              </p>
              <div className="mt-6">
                <Link
                  href={`/event-planner/contact?celebration=${encodeURIComponent(
                    item.title
                  )}`}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#D4A84F] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8]"
                >
                  <span>Commission Similar Production</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related Monographs */}
        <section className="mt-16 border-t border-[#7A2032]/20 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-[family-name:var(--font-events-display)] text-2xl text-[#1F1315]">
              Further Monographs
            </h2>
            <Link
              href="/event-planner/portfolio"
              className="text-xs font-semibold tracking-[0.18em] text-[#7A2032] uppercase hover:text-[#1F1315]"
            >
              View All →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/event-planner/portfolio/${rel.slug}`}
                className="group flex flex-col border border-[#7A2032]/20 bg-[#F2EAE0] p-6 transition hover:border-[#7A2032]"
              >
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7A2032] uppercase">
                  {rel.category} · {rel.venue}, {rel.city}
                </span>
                <span className="mt-2 font-[family-name:var(--font-events-display)] text-xl text-[#1F1315] transition group-hover:text-[#7A2032]">
                  {rel.title}
                </span>
                <span className="mt-2 text-xs tabular-nums text-[#5E4A4E]">
                  {rel.guestCount} · {rel.investmentRange}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
