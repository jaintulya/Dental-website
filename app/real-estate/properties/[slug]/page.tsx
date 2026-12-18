import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react';
import { REALTY_DATA } from '@/data/real-estate';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return REALTY_DATA.listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = REALTY_DATA.listings.find((l) => l.slug === slug);
  if (!item) return { title: 'Property Not Found' };
  return {
    title: `${item.title} | Aura Realty`,
    description: item.summary,
  };
}

export default async function RealEstatePropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = REALTY_DATA.listings.find((l) => l.slug === slug);
  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/real-estate/properties"
        className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#1B4332] uppercase hover:underline"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>All Properties</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#B08D57] uppercase">
            <span>{listing.type}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <MapPin size={12} aria-hidden="true" />
              {listing.neighborhood}, Ahmedabad
            </span>
          </div>
          <h1 className="mt-3 font-[family-name:var(--font-realty-serif)] text-4xl text-[#181D1C] sm:text-5xl">
            {listing.title}
          </h1>
          <p className="mt-2 text-lg font-bold text-[#1B4332] tabular-nums">
            {listing.priceDisplay} · {listing.config}
          </p>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-xl border border-[#181D1C]/12 bg-[#ECE8DF]">
            <Image
              src={listing.image}
              alt={listing.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#181D1C]/12 bg-white p-5 sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5A6360] uppercase">
                Carpet Area
              </p>
              <p className="mt-1 font-bold text-[#181D1C] tabular-nums">
                {listing.carpetSqFt}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5A6360] uppercase">
                Super Built-Up
              </p>
              <p className="mt-1 font-bold text-[#181D1C] tabular-nums">
                {listing.superBuiltUpSqFt}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5A6360] uppercase">
                Orientation
              </p>
              <p className="mt-1 font-bold text-[#181D1C]">{listing.facing}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5A6360] uppercase">
                Status
              </p>
              <p className="mt-1 font-bold text-[#1B4332]">
                {listing.possession}
              </p>
            </div>
          </div>

          <p className="mt-8 text-base leading-relaxed text-[#5A6360]">
            {listing.summary}
          </p>

          <h2 className="mt-10 font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C]">
            Architectural Specifications &amp; Highlights
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#181D1C]">
            {listing.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-[#1B4332]"
                  aria-hidden="true"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C]">
            Floorplate Breakdown
          </h2>
          <div className="mt-4 divide-y divide-[#181D1C]/12 border-y border-[#181D1C]/12">
            {listing.floorBreakdown.map((fb) => (
              <div key={fb.level} className="py-4">
                <p className="text-xs font-bold tracking-wider text-[#B08D57] uppercase">
                  {fb.level}
                </p>
                <p className="mt-1 text-sm text-[#181D1C]">{fb.spaces}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-xl border border-[#181D1C]/12 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold tracking-wider text-[#B08D57] uppercase">
              Arrange Inspection
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C]">
              Schedule Private Viewing
            </h2>
            <p className="mt-2 text-sm text-[#5A6360]">
              Request the complete floor-plan dossier or confirm a physical /
              video tour.
            </p>

            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={REALTY_DATA.brand}
                whatsappNumber={REALTY_DATA.whatsappNumber}
                submitLabel="Request Viewing & Dossier"
                selectLabel="Property Mandate"
                defaultOption={listing.title}
                options={REALTY_DATA.listings.map((l) => ({
                  label: `${l.title} (${l.neighborhood})`,
                  value: l.title,
                }))}
                secondaryFieldLabel="Preferred Date & NRI / Local"
                secondaryFieldPlaceholder="e.g. Weekend afternoon · Local site tour"
                theme="light"
                buttonClassName="bg-[#1B4332] text-white hover:bg-[#143326] uppercase tracking-wider text-xs font-bold"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
