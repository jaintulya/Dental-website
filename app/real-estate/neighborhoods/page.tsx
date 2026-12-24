import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { NEIGHBORHOODS, PROPERTIES } from '@/data/real-estate';

export const metadata: Metadata = {
  title: 'Sample District Neighborhood Index',
  description:
    'Micro-market residential intelligence for Napier Town, Civil Lines, Vijay Nagar, and Tilhari — average ₹/sq.ft. pricing, typologies, green cover, and livability specs.',
};

export default function RealEstateNeighborhoodsPage() {
  return (
    <div className="bg-[#FFFFFF] text-[#111615]">
      <section className="border-b border-[#D9D9D4]">
        <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D4] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A2C]">
            Micro-Market Dossier · Sample District
          </p>
          <h1
            className="mt-3 max-w-[20ch] text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-[#111615] sm:text-5xl"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Neighborhood Index
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#505957]">
            A factual comparative index of Sample District’s four established residential enclaves —
            covering prevailing ₹/sq.ft. transaction bands, prevailing architecture, and
            everyday livability.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] space-y-8 px-4 sm:px-6 lg:px-10">
          {NEIGHBORHOODS.map((n, index) => {
            const count = PROPERTIES.filter((p) => p.neighborhood === n.name).length;
            return (
              <article
                key={n.slug}
                className="border border-[#D9D9D4] bg-[#FFFFFF]"
              >
                <div className="grid grid-cols-1 divide-y divide-[#D9D9D4] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                  {/* Left Identity Column */}
                  <div className="bg-[#F3F3F0] p-6 sm:p-8 lg:col-span-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
                      0{index + 1} · {n.zone}
                    </p>
                    <h2
                      className="mt-2 text-3xl font-normal text-[#111615]"
                      style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
                    >
                      {n.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#505957]">
                      {n.overview}
                    </p>
                    <Link
                      href={`/real-estate/properties?neighborhood=${encodeURIComponent(n.name)}`}
                      className="mt-6 inline-flex items-center gap-2 border border-[#111615] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111615] transition-colors hover:border-[#183A2C] hover:bg-[#183A2C] hover:text-[#FFFFFF]"
                    >
                      View {count} Active {count === 1 ? 'Mandate' : 'Mandates'}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Right Structured Metrics Grid */}
                  <div className="grid grid-cols-1 divide-y divide-[#D9D9D4] sm:grid-cols-2 sm:divide-y-0 lg:col-span-8">
                    <div className="border-b border-[#D9D9D4] p-6 sm:border-r">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                        Average Transaction Band
                      </p>
                      <p className="mt-1.5 text-xl font-semibold tabular-nums text-[#111615]">
                        {n.avgPricePerSqFt} <span className="text-xs font-normal text-[#505957]">/ sq.ft.</span>
                      </p>
                      <p className="mt-1 text-xs font-semibold tabular-nums text-[#183A2C]">
                        Annualized Trend: {n.priceTrend}
                      </p>
                    </div>

                    <div className="border-b border-[#D9D9D4] p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                        Livability &amp; Canopy Index
                      </p>
                      <p className="mt-1.5 text-xl font-semibold tabular-nums text-[#111615]">
                        {n.livabilityIndex}
                      </p>
                      <p className="mt-1 text-xs text-[#505957]">{n.greenCover}</p>
                    </div>

                    <div className="p-6 sm:border-r sm:border-[#D9D9D4]">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                        Primary Typologies &amp; Connectivity
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-[#111615]">
                        {n.typologies}
                      </p>
                      <p className="mt-1 text-xs text-[#505957]">{n.connectivity}</p>
                    </div>

                    <div className="p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                        Key Civic &amp; Social Anchors
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-[#111615]">
                        {n.landmarks.map((landmark) => (
                          <li key={landmark} className="flex items-center gap-2">
                            <span className="h-1 w-1 bg-[#183A2C]" aria-hidden="true" />
                            <span>{landmark}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
