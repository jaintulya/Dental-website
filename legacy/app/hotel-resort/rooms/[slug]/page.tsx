import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { formatInr, getPavilionBySlug, RIVERHOUSE_DATA } from '@/data/hotel-resort';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export function generateStaticParams() {
  return RIVERHOUSE_DATA.pavilions.map((pavilion) => ({ slug: pavilion.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pavilion = getPavilionBySlug(slug);
  if (!pavilion) {
    return { title: 'Pavilion Not Found' };
  }
  return {
    title: pavilion.name,
    description: pavilion.summary,
  };
}

export default async function HotelRoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pavilion = getPavilionBySlug(slug);
  if (!pavilion) {
    notFound();
  }

  const otherPavilions = RIVERHOUSE_DATA.pavilions.filter((p) => p.slug !== pavilion.slug);

  const whatsappHref = buildWhatsAppLink(
    RIVERHOUSE_DATA.whatsappNumber,
    `Namaste ${RIVERHOUSE_DATA.brand}, I would like to enquire about the ${pavilion.name} (${formatInr(pavilion.nightlyRateInr)}/night seasonal tariff).`,
  );

  return (
    <div className="bg-[#0B1A1E] pt-16 pb-24 md:pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Link
          href="/hotel-resort/rooms"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#B7C3C2] uppercase transition-colors hover:text-[#F3ECE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
        >
          <ArrowLeft size={14} className="text-[#D49542]" aria-hidden="true" />
          <span>Back to Nine Pavilions</span>
        </Link>

        <header className="mt-4 max-w-4xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D49542] uppercase">
            {pavilion.pavilionRange} · {pavilion.tier}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-hotel-display)] text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.08] tracking-[0.04em] text-[#F3ECE1]">
            {pavilion.name}
          </h1>
          <p className="mt-3 font-[family-name:var(--font-hotel-serif)] text-xl italic leading-relaxed text-[#B7C3C2]">
            {pavilion.tagline}
          </p>
        </header>

        {/* Widescreen Pavilion Photograph */}
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B]">
          <Image
            src={pavilion.image}
            alt={pavilion.imageAlt}
            fill
            preload
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>

        {/* Architectural Spec Ledger */}
        <dl className="mt-8 grid grid-cols-2 divide-y divide-[#F3ECE1]/14 border-y border-[#F3ECE1]/14 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="py-5 sm:px-6 sm:first:pl-0">
            <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#B7C3C2] uppercase">
              Floor Area
            </dt>
            <dd className="mt-1.5 font-[family-name:var(--font-hotel-display)] text-xl text-[#F3ECE1] tabular-nums">
              {pavilion.sizeSqFt}
            </dd>
          </div>
          <div className="py-5 sm:px-6">
            <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#B7C3C2] uppercase">
              Water Feature
            </dt>
            <dd className="mt-1.5 font-[family-name:var(--font-hotel-display)] text-lg text-[#F3ECE1]">
              {pavilion.waterFeature}
            </dd>
          </div>
          <div className="py-5 sm:px-6">
            <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#B7C3C2] uppercase">
              River Orientation
            </dt>
            <dd className="mt-1.5 font-[family-name:var(--font-hotel-display)] text-lg text-[#F3ECE1]">
              {pavilion.riverView}
            </dd>
          </div>
          <div className="py-5 sm:px-6 sm:last:pr-0">
            <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#B7C3C2] uppercase">
              Seasonal Tariff
            </dt>
            <dd className="mt-1.5 font-[family-name:var(--font-hotel-display)] text-xl text-[#D49542] tabular-nums">
              {formatInr(pavilion.nightlyRateInr)}
              <span className="font-[family-name:var(--font-hotel-body)] text-xs text-[#B7C3C2]">
                {' '}
                / night
              </span>
            </dd>
          </div>
        </dl>

        {/* Architectural Story & Direct Reservation Card */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1]">
                Architecture & Materiality
              </h2>
              <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.8] text-[#B7C3C2]">
                {pavilion.architectureNote}
              </p>
            </div>

            <div className="grid gap-8 border-t border-[#F3ECE1]/14 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D49542] uppercase">
                  Stay Inclusions
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#B7C3C2]">
                  {pavilion.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[#D49542]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D49542] uppercase">
                  Pavilion Details
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#B7C3C2]">
                  {pavilion.amenities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[#D49542]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-6 sm:p-8 lg:col-span-5 lg:self-start">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D49542] uppercase">
              Direct Estate Rate
            </p>
            <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
              <span className="font-[family-name:var(--font-hotel-display)] text-4xl text-[#F3ECE1]">
                {formatInr(pavilion.nightlyRateInr)}
              </span>
              <span className="text-sm text-[#B7C3C2]">per night · Breakfast included</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#B7C3C2]">
              Occupancy: {pavilion.maxGuests}. Upgrade to Half Board or All-Inclusive in our live
              tariff configurator and coordinate Jhansi Junction transfers with Devendra Bundela’s
              desk.
            </p>

            <div className="mt-6 grid gap-3">
              <Link
                href={`/hotel-resort/contact?pavilion=${pavilion.slug}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D49542] px-6 text-xs font-bold tracking-[0.14em] text-[#0B1A1E] uppercase transition-colors hover:bg-[#E1A658] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE1]"
              >
                <span>Configure Dates & Reserve</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#F3ECE1]/25 bg-[#0B1A1E] px-6 text-xs font-semibold tracking-[0.14em] text-[#F3ECE1] uppercase transition-colors hover:border-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
              >
                <MessageCircle size={15} className="text-[#D49542]" aria-hidden="true" />
                <span>WhatsApp Reservations</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Other Pavilions */}
        <section className="mt-20 border-t border-[#F3ECE1]/14 pt-14">
          <h2 className="font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1]">
            Other Pavilions at Kothi 11
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherPavilions.map((item) => (
              <Link
                key={item.slug}
                href={`/hotel-resort/rooms/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#F3ECE1]/14 bg-[#12262B] p-6 transition-colors hover:border-[#D49542]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49542] uppercase">
                    {item.pavilionRange} · {item.sizeSqFt}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl text-[#F3ECE1]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#B7C3C2]">{item.summary}</p>
                </div>
                <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D49542] uppercase tabular-nums">
                  <span>From {formatInr(item.nightlyRateInr)} / night</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
