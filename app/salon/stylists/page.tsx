import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Sparkles, Sun } from 'lucide-react';
import { SALON_DATA } from '@/data/salon';

export const metadata: Metadata = {
  title: 'Our Stylists | Aura Beauty Atelier',
  description:
    'Meet our colour directors, bridal makeup artists, and holistic skin specialists on Sindhu Bhavan Road.',
};

const ATELIER_STANDARDS = [
  {
    title: 'North-Facing Daylight Mirrors',
    detail:
      'Zero harsh warm orange bulb tricks — hair dimensional colour and bridal foundations are matched in true diffused daylight.',
  },
  {
    title: 'Ammonia-Free Botanical Colour',
    detail:
      'Low-odor glosses, bond-multiplying treatments, and botanical scalp balms protect Indian hair lipid barrier over long wear.',
  },
  {
    title: 'Hospital-Grade Brush & Comb Hygiene',
    detail:
      'Every facial stainless instrument and styling comb runs through autoclave/UV sanitization before each client chair sitting.',
  },
];

export default function SalonStylistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#23171B]/15 pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C6B4E] uppercase">
            02 / Creative Artists
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-salon-serif)] text-5xl text-[#23171B] sm:text-6xl">
            The Atelier Specialists
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#23171B]/75">
            Every chair appointment opens with a quiet 15-minute texture, scalp,
            or skin-barrier diagnostic before mixing formulas or lifting scissors.
          </p>
        </div>
        <Link
          href="/salon/booking"
          className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[#23171B] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#9C6B4E]"
        >
          <Sparkles size={13} />
          <span>Request Consultation</span>
        </Link>
      </div>

      {/* Specialists Grid */}
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {SALON_DATA.stylists.map((stylist) => (
          <article key={stylist.id} className="group flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-[#23171B]/12 bg-[#EFE5DC]">
              <Image
                src={stylist.image}
                alt={stylist.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 30vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-salon-serif)] text-3xl text-[#23171B]">
              {stylist.name}
            </h2>
            <p className="text-xs font-bold tracking-[0.16em] text-[#9C6B4E] uppercase">
              {stylist.title}
            </p>
            <p className="mt-1 text-xs text-[#23171B]/65">
              {stylist.specialty} · {stylist.experience}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#23171B]/75">
              {stylist.bio}
            </p>
            <Link
              href="/salon/booking"
              className="mt-5 inline-flex min-h-[42px] w-fit items-center rounded-full border border-[#23171B]/25 px-5 py-2 text-xs font-semibold tracking-wider text-[#23171B] uppercase hover:bg-[#23171B] hover:text-white"
            >
              Book With {stylist.name.split(' ')[0]}
            </Link>
          </article>
        ))}
      </div>

      {/* Craft Standards & Bridal Suite */}
      <section className="mt-20 grid gap-10 border-t border-[#23171B]/15 pt-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#9C6B4E] uppercase">
            <Sun size={14} />
            <span>Studio Chair Philosophy</span>
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-salon-serif)] text-4xl text-[#23171B] sm:text-5xl">
            Why our chairs never rush your timing.
          </h2>
          <div className="mt-8 space-y-4">
            {ATELIER_STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#23171B]/12 bg-white p-5"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-[#23171B]">
                  <Check size={15} className="text-[#9C6B4E]" />
                  <span>{item.title}</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#23171B]/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#23171B]/12 bg-[#EFE5DC]">
            <Image
              src="/assets/salon/hair-atelier.jpg"
              alt="Sunlit limestone styling suite with fluted wood chairs"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <div className="mt-5 rounded-xl bg-[#EFE5DC] p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-[#9C6B4E] uppercase">
              Private Bridal Morning Suite
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#23171B]/80">
              Brides reserving weekend sittings receive private courtyard-facing
              suite access, herbal refreshments for accompanying family, and a
              full dupatta & jewellery pinning trial two weeks ahead.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
