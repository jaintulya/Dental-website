import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react';
import {
  PROPERTIES,
  getPropertyBySlug,
  VERANDAH_PLINTH,
} from '@/data/real-estate';
import { PropertyGalleryLightbox } from '@/components/real-estate/PropertyGalleryLightbox';
import { EmiCalculator } from '@/components/real-estate/EmiCalculator';
import { SiteVisitForm } from '@/components/real-estate/SiteVisitForm';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    return { title: 'Mandate Not Found' };
  }
  return {
    title: `${property.title} — ${property.neighborhood}`,
    description: `${property.priceDisplay} · ${property.plotOrCarpet} · ${property.subtitle}. Represented by ${VERANDAH_PLINTH.name}.`,
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const keySpecs = [
    { label: 'Guide Price', value: property.priceDisplay },
    { label: 'Rate / sq.ft.', value: property.pricePerSqFt },
    { label: 'Plot / Carpet Area', value: property.plotOrCarpet },
    { label: 'Configuration', value: property.configuration },
    { label: 'Orientation', value: property.facing },
    { label: 'Possession', value: property.possession },
    { label: 'Tenure', value: property.tenure },
    { label: 'MP RERA ID', value: property.reraId },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#111615]">
      {/* Top Breadcrumb & Mandate Header */}
      <section className="border-b border-[#D9D9D4]">
        <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D4] px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
          <Link
            href="/real-estate/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#505957] transition-colors hover:text-[#183A2C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to All Mandates
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
                <span className="border border-[#183A2C] px-2.5 py-0.5 tabular-nums">
                  {property.mandateCode}
                </span>
                <span>{property.type}</span>
                <span className="text-[#505957]">·</span>
                <span className="text-[#505957]">{property.microLocation}</span>
              </div>
              <h1
                className="mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#111615] sm:text-5xl"
                style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
              >
                {property.title}
              </h1>
              <p className="mt-3 max-w-[60ch] text-base text-[#505957]">
                {property.subtitle}
              </p>
            </div>

            <div className="border-t border-[#D9D9D4] pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                Asking Guide Price
              </p>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-[#111615] sm:text-4xl">
                {property.priceDisplay}
              </p>
              <p className="mt-1 text-xs tabular-nums text-[#505957]">
                {property.pricePerSqFt} · {property.areaDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Photo Gallery with Interactive Lightbox */}
      <section className="border-b border-[#D9D9D4] py-8 lg:py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <PropertyGalleryLightbox
            images={property.gallery}
            title={property.title}
          />
        </div>
      </section>

      {/* Dossier Body + Sticky Site Visit Form */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 8 Columns: Specs, Prose, Floors, Diligence, EMI */}
            <div className="space-y-12 lg:col-span-8">
              {/* Hairline Specification Ledger */}
              <div>
                <h2
                  className="text-2xl font-normal text-[#111615]"
                  style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
                >
                  Mandate Specification Ledger
                </h2>
                <dl className="mt-5 grid grid-cols-1 divide-y divide-[#D9D9D4] border border-[#D9D9D4] sm:grid-cols-2 sm:divide-y-0">
                  {keySpecs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className={`p-4 sm:border-b sm:border-[#D9D9D4] ${
                        idx % 2 === 1 ? 'sm:border-l' : ''
                      }`}
                    >
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium tabular-nums text-[#111615]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Architectural Overview */}
              <div>
                <h2
                  className="text-2xl font-normal text-[#111615]"
                  style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
                >
                  Architectural Overview &amp; Material Notes
                </h2>
                <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#505957]">
                  {property.summary}
                </p>
                <ul className="mt-5 space-y-3 border-t border-[#D9D9D4] pt-5">
                  {property.architecturalNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#111615]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#183A2C]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Floor-by-Floor Spatial Breakdown */}
              <div>
                <h2
                  className="text-2xl font-normal text-[#111615]"
                  style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
                >
                  Spatial &amp; Level Breakdown
                </h2>
                <div className="mt-5 divide-y divide-[#D9D9D4] border border-[#D9D9D4]">
                  {property.floorBreakdown.map((floor) => (
                    <div
                      key={floor.level}
                      className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#183A2C] sm:col-span-4">
                        {floor.level}
                      </p>
                      <p className="text-sm leading-relaxed text-[#505957] sm:col-span-8">
                        {floor.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legal & Title Verification Desk */}
              <div className="border border-[#D9D9D4] bg-[#FFFFFF] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Legal &amp; Title Desk — Advocate Pradeep Dubey
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#111615]">
                  {property.dueDiligence.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#183A2C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Home Loan EMI Calculator */}
              <EmiCalculator
                propertyPriceInr={property.priceInr}
                propertyTitle={property.title}
              />
            </div>

            {/* Right 4 Columns: Sticky Private Site Visit Form */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <SiteVisitForm
                  propertyTitle={property.title}
                  mandateCode={property.mandateCode}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
