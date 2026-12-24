import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { SALON_DATA, formatInr } from '@/data/salon';

export function generateStaticParams() {
  return SALON_DATA.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SALON_DATA.services.find((s) => s.slug === slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function SalonServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SALON_DATA.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const leadStylist = SALON_DATA.stylists.find((st) => st.id === service.leadStylistId);
  const relatedServices = SALON_DATA.services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 2);

  return (
    <div className="bg-[#F2E7E4] text-[#1C1518] pb-20">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#1C1518]/14 bg-[#FAF5F3]/50">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 h-12 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#5C5052]">
          <Link
            href="/salon/services"
            className="inline-flex items-center gap-2 text-[#1C1518] hover:text-[#74531B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Service Menu
          </Link>
          <span>
            Ritual {service.code} · {service.category}
          </span>
        </div>
      </div>

      {/* Main Dossier Spread */}
      <section className="max-w-[1380px] mx-auto px-6 lg:px-10 pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Plate (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF5F3] border border-[#1C1518]/15">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C5052]">
              Ritual Dossier {service.code} — {SALON_DATA.brand}
            </p>
          </div>

          {/* Service Details (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 pb-8 border-b border-[#1C1518]/15">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium">
                {service.category}
              </p>
              <h1
                className="text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.015em] text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                {service.title}
              </h1>
              <p className="text-[16px] leading-[1.7] text-[#5C5052] max-w-[58ch]">
                {service.summary}
              </p>

              {/* Tariff & Duration Strip */}
              <div className="flex flex-wrap items-center gap-6 pt-3">
                <div className="px-4 py-2.5 bg-[#FAF5F3] border border-[#1C1518]/15">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5C5052]">
                    Tariff (GST Inclusive)
                  </span>
                  <span className="text-[22px] font-medium tabular-nums text-[#1C1518]">
                    {formatInr(service.priceInr)}
                  </span>
                </div>
                <div className="px-4 py-2.5 bg-[#FAF5F3] border border-[#1C1518]/15">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5C5052]">
                    Chair Duration
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[18px] tabular-nums text-[#1C1518]">
                    <Clock className="w-4 h-4 text-[#74531B]" />
                    {service.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Ritual Sequence */}
            <div className="space-y-4">
              <h2 className="text-[11px] uppercase tracking-[0.22em] text-[#74531B] font-medium">
                Inside the Appointment
              </h2>
              <ol className="divide-y divide-[#1C1518]/12 border-y border-[#1C1518]/14">
                {service.ritualSteps.map((stepText, idx) => (
                  <li key={stepText} className="py-4 flex items-start gap-4">
                    <span className="text-[12px] tabular-nums tracking-[0.18em] text-[#74531B] font-medium pt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] leading-[1.6] text-[#1C1518]">{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Recommended For + Lead Director */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#FAF5F3]/65 border border-[#1C1518]/14 p-6">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Recommended For
                </p>
                <p className="text-[14px] leading-[1.6] text-[#1C1518]">
                  {service.recommendedFor}
                </p>
              </div>
              {leadStylist && (
                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium">
                    Lead Director
                  </p>
                  <p className="text-[15px] font-medium text-[#1C1518]">{leadStylist.name}</p>
                  <p className="text-[13px] text-[#5C5052]">{leadStylist.title}</p>
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/salon/booking?service=${service.slug}${leadStylist ? `&stylist=${leadStylist.id}` : ''}`}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors"
              >
                Reserve This Ritual
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/salon/stylists"
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#1C1518] text-[#1C1518] text-[12px] uppercase tracking-[0.18em] font-medium hover:bg-[#1C1518] hover:text-[#F2E7E4] transition-colors"
              >
                Meet the Directors
              </Link>
            </div>
          </div>
        </div>

        {/* Related Rituals */}
        {relatedServices.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#1C1518]/15 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#74531B] font-medium">
              More in {service.category}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/salon/services/${rel.slug}`}
                  className="group p-6 bg-[#FAF5F3]/55 border border-[#1C1518]/14 hover:border-[#74531B] transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] tabular-nums tracking-[0.18em] text-[#74531B]">
                      {rel.code} · {rel.duration}
                    </span>
                    <h3
                      className="text-[22px] text-[#1C1518] group-hover:text-[#74531B] transition-colors"
                      style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
                    >
                      {rel.title}
                    </h3>
                  </div>
                  <span className="text-[17px] font-medium tabular-nums text-[#1C1518] shrink-0">
                    {formatInr(rel.priceInr)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
