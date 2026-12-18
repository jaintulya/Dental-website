import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Gift } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';

export const metadata: Metadata = {
  title: 'Retreat Packages & Vouchers | Aura Wellness',
  description:
    'Half-day sanctuary packages and gift vouchers for restorative wellness in Ahmedabad.',
};

const SUITE_INCLUSIONS = [
  'Private attached cedar steam & warm rainforest rain shower',
  'Warm organic cotton robes, fresh bath linens & sandalwood foot soak',
  'Zero clock-watching — buffered 30-minute turnaround between guests',
  'Custom digital & linen-paper physical gift vouchers available',
];

export default function SpaPackagesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#243428]/15 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#9E6B43] uppercase">
            <Gift size={13} />
            <span>03 / Curated Retreats</span>
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-spa-serif)] text-5xl text-[#243428]">
            Half-Day Suites &amp; Gift Cards
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#243428]/75">
            Combine restorative Ayurvedic bodywork, botanical skin therapy, and
            quiet private steeping suites without checking into an outstation
            resort.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#243428]/12 bg-[#D8DDD1] lg:col-span-6">
          <Image
            src="/assets/spa/couples-sanctuary.jpg"
            alt="Quiet couples sanctuary suite with dual treatment tables in daylight"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {SPA_DATA.retreatPackages.map((pkg) => (
          <div
            key={pkg.name}
            className="flex flex-col justify-between rounded-2xl border border-[#243428]/15 bg-white p-8"
          >
            <div>
              <h2 className="font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
                {pkg.name}
              </h2>
              <p className="mt-4 font-[family-name:var(--font-spa-serif)] text-4xl text-[#9E6B43]">
                ₹{pkg.priceInr.toLocaleString('en-IN')}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#243428]/75">
                {pkg.includes}
              </p>
            </div>
            <Link
              href="/spa/booking"
              className="mt-8 flex min-h-[44px] items-center justify-center rounded-full bg-[#243428] text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#9E6B43]"
            >
              Reserve Retreat
            </Link>
          </div>
        ))}
      </div>

      <section className="mt-16 rounded-2xl border border-[#243428]/12 bg-white p-8 sm:p-10">
        <h2 className="font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
          Included Inside Every Private Suite Booking
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SUITE_INCLUSIONS.map((item) => (
            <p key={item} className="flex items-start gap-2.5 text-sm text-[#243428]/80">
              <Check size={16} className="mt-0.5 shrink-0 text-[#9E6B43]" />
              <span>{item}</span>
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
