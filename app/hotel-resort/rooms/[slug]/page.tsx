import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { HOTEL_DATA } from '@/data/hotel';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return HOTEL_DATA.suites.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const suite = HOTEL_DATA.suites.find((s) => s.slug === slug);
  if (!suite) return { title: 'Suite Not Found' };
  return {
    title: `${suite.name} | Aura Retreat`,
    description: suite.summary,
  };
}

export default async function HotelRoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const suite = HOTEL_DATA.suites.find((s) => s.slug === slug);
  if (!suite) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/hotel-resort/rooms"
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#B89352] uppercase hover:underline"
      >
        <ArrowLeft size={14} />
        <span>All Pavilions & Suites</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#B89352] uppercase">
            {suite.tier} · {suite.sizeSqFt} · {suite.maxGuests}
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-5xl text-[#1B362D]">
            {suite.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-[#1B362D]">
            From ₹{suite.nightlyRateInr.toLocaleString('en-IN')} / night
          </p>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-[#1B362D]/15">
            <Image
              src={suite.image}
              alt={suite.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#1B362D]/80">
            {suite.summary}
          </p>

          <h2 className="mt-8 font-[family-name:var(--font-hotel-serif)] text-3xl text-[#1B362D]">
            Stay Inclusions
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#1B362D]">
            {suite.inclusions.map((inc) => (
              <li key={inc} className="flex items-start gap-2.5">
                <Check size={16} className="mt-0.5 shrink-0 text-[#B89352]" />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#1B362D]/15 bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B89352] uppercase">
              Availability Enquiry
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-3xl text-[#1B362D]">
              Reserve {suite.name}
            </h2>
            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={HOTEL_DATA.brand}
                whatsappNumber={HOTEL_DATA.whatsappNumber}
                submitLabel="Check Suite Dates"
                selectLabel="Suite Category"
                defaultOption={suite.name}
                options={HOTEL_DATA.suites.map((s) => ({
                  label: `${s.name} (₹${s.nightlyRateInr.toLocaleString('en-IN')}/night)`,
                  value: s.name,
                }))}
                secondaryFieldLabel="Check-in Date & Nights"
                secondaryFieldPlaceholder="e.g. Dec 22 · 2 Nights · 2 Guests"
                theme="light"
                buttonClassName="bg-[#1B362D] text-white hover:bg-[#B89352] rounded-full uppercase tracking-[0.14em] text-xs font-bold"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
