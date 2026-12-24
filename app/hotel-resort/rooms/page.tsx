import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { formatInr, RIVERHOUSE_DATA } from '@/data/hotel-resort';
import { ClipPlate } from '@/components/hotel-resort/ClipPlate';

export const metadata: Metadata = {
  title: 'Nine Pavilions & Suites',
  description:
    'Explore the nine private sandstone pavilions at Kothi 11 on the Sarang River (Sample Demo): Riverfront Pool Villas, Chhatri Jharokha Suites, and Bagh Courtyard Chambers.',
};

export default function HotelRoomsPage() {
  return (
    <div className="bg-[#0B1A1E] pt-16 pb-24 md:pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="max-w-3xl border-b border-[#F3ECE1]/14 pb-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D49542] uppercase">
            Nine Private Pavilions · {RIVERHOUSE_DATA.coordinates}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-hotel-display)] text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.08] tracking-[0.04em] text-[#F3ECE1]">
            Sandstone Sanctuaries Above the Sarang River
          </h1>
          <p className="mt-4 max-w-[58ch] font-[family-name:var(--font-hotel-serif)] text-xl italic leading-relaxed text-[#B7C3C2]">
            Three freestanding plunge-pool villas, three elevated jharokha suites, and three walled
            frangipani courtyard chambers—each sited for dusk stillness and privacy.
          </p>
        </header>

        <div className="mt-14 space-y-16">
          {RIVERHOUSE_DATA.pavilions.map((pavilion, index) => (
            <article
              key={pavilion.slug}
              className="grid overflow-hidden rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] lg:grid-cols-12"
            >
              <ClipPlate className="lg:col-span-6">
                <div className="relative min-h-[290px] h-full lg:min-h-[430px]">
                  <Image
                    src={pavilion.image}
                    alt={pavilion.imageAlt}
                    fill
                    preload={index === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </ClipPlate>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#D49542] uppercase">
                      {pavilion.pavilionRange} · {pavilion.tier}
                    </span>
                    <span className="font-[family-name:var(--font-hotel-display)] text-lg text-[#F3ECE1] tabular-nums">
                      {formatInr(pavilion.nightlyRateInr)}{' '}
                      <span className="font-[family-name:var(--font-hotel-body)] text-xs text-[#B7C3C2]">
                        / night
                      </span>
                    </span>
                  </div>

                  <h2 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1] sm:text-3xl">
                    {pavilion.name}
                  </h2>
                  <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.75] text-[#B7C3C2]">
                    {pavilion.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#F3ECE1]/14 py-4 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="tracking-[0.14em] text-[#B7C3C2] uppercase">Floor Area</dt>
                      <dd className="mt-1 font-semibold text-[#F3ECE1] tabular-nums">
                        {pavilion.sizeSqFt}
                      </dd>
                    </div>
                    <div>
                      <dt className="tracking-[0.14em] text-[#B7C3C2] uppercase">Water Feature</dt>
                      <dd className="mt-1 font-semibold text-[#F3ECE1]">{pavilion.waterFeature}</dd>
                    </div>
                    <div>
                      <dt className="tracking-[0.14em] text-[#B7C3C2] uppercase">River View</dt>
                      <dd className="mt-1 font-semibold text-[#F3ECE1]">{pavilion.riverView}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 grid gap-2 text-sm text-[#B7C3C2] sm:grid-cols-2">
                    {pavilion.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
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

                <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/hotel-resort/rooms/${pavilion.slug}`}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D49542] px-6 text-xs font-bold tracking-[0.14em] text-[#0B1A1E] uppercase transition-colors hover:bg-[#E1A658] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE1]"
                  >
                    <span>Inspect Pavilion</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/hotel-resort/contact?pavilion=${pavilion.slug}`}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-[#F3ECE1]/25 bg-[#0B1A1E] px-6 text-xs font-semibold tracking-[0.14em] text-[#F3ECE1] uppercase transition-colors hover:border-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
                  >
                    Configure Stay
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
