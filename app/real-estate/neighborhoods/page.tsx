import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Compass, MapPin } from 'lucide-react';
import { REALTY_DATA } from '@/data/real-estate';

export const metadata: Metadata = {
  title: 'Ahmedabad Neighborhoods | Aura Realty',
  description:
    'Micro-market guide to Ambli–Bopal, Sindhu Bhavan Road, Thaltej, and Science City corridors.',
};

const CORRIDOR_COMPARISON = [
  {
    zone: 'Ambli–Bopal',
    connectivity: 'Direct S.P. Ring Road & S.G. Highway spur',
    educationHealthcare: 'Zydus Hospital · Udgam / Ahmedabad International',
    density: 'Ultra-low density plots & landscaped gated villas',
    buyerFit: 'Business families wanting private grounds & pools',
  },
  {
    zone: 'Sindhu Bhavan Road',
    connectivity: 'Walkable retail spine · 10 min to Corporate Offices',
    educationHealthcare: 'KD Hospital · Boutique IB prep campuses',
    density: 'Signature sky decks & private-lift duplex towers',
    buyerFit: 'NRIs, founders & lock-and-leave luxury apartments',
  },
  {
    zone: 'Thaltej & Shilaj',
    connectivity: 'Metro Blue Line Corridor + Zydus Cross Roads',
    educationHealthcare: 'DPS Bopal · SAL & CIMS Cardiac Center',
    density: 'All-corner 4/5 BHK family residential gardens',
    buyerFit: 'Joint families prioritizing walkability & parks',
  },
  {
    zone: 'Science City Enclave',
    connectivity: 'Wide T.P. avenues linking Sola Overbridge & Vaishnodevi',
    educationHealthcare: 'HCG Cancer Centre · CBSE & Engineering Campuses',
    density: 'Contemporary courtyard twin bungalows',
    buyerFit: 'End-users wanting independent sunlight + appreciation',
  },
];

export default function RealEstateNeighborhoodsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#181D1C]/12 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
            <Compass size={14} aria-hidden="true" />
            <span>02 / Corridor Briefings</span>
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-realty-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#181D1C]">
            West Ahmedabad Corridors
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5A6360]">
            Micro-market comparisons across plot density, carpet pricing bands,
            school proximity, and long-term livability before shortlisting a
            home.
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#181D1C]/12 lg:col-span-6">
          <Image
            src="/assets/real-estate/hero.jpg"
            alt="Residential architecture and twilight sky residences in West Ahmedabad"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Micro-Market Cards */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {REALTY_DATA.neighborhoods.map((n) => (
          <div
            key={n.name}
            className="rounded-xl border border-[#181D1C]/12 bg-white p-7"
          >
            <p className="text-xs font-bold tracking-wider text-[#B08D57] uppercase">
              {n.profile}
            </p>
            <h2 className="mt-2 flex items-center gap-2 font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C]">
              <MapPin size={20} className="shrink-0 text-[#1B4332]" aria-hidden="true" />
              <span>{n.name}</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6360]">
              {n.note}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-[#181D1C]/10 pt-4 text-xs">
              <span className="font-bold text-[#1B4332] tabular-nums">
                {n.avgBand}
              </span>
              <Link
                href="/real-estate/properties"
                className="font-bold text-[#181D1C] hover:text-[#1B4332]"
              >
                See Homes Here →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Buyer Corridor Comparison Matrix */}
      <section className="mt-16 border-t border-[#181D1C]/12 pt-14">
        <h2 className="font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C]">
          Buyer Livability Comparison Matrix
        </h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-[#181D1C]/12 bg-white">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead className="bg-[#1B4332] text-[11px] font-bold tracking-wider text-white uppercase">
              <tr>
                <th className="p-4">Corridor</th>
                <th className="p-4">Road &amp; Metro Links</th>
                <th className="p-4">Schools &amp; Hospitals</th>
                <th className="p-4">Housing Typology</th>
                <th className="p-4">Ideal For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181D1C]/10 text-[#5A6360]">
              {CORRIDOR_COMPARISON.map((row) => (
                <tr key={row.zone}>
                  <td className="p-4 font-bold text-[#181D1C]">{row.zone}</td>
                  <td className="p-4">{row.connectivity}</td>
                  <td className="p-4">{row.educationHealthcare}</td>
                  <td className="p-4">{row.density}</td>
                  <td className="p-4 font-semibold text-[#181D1C]">
                    {row.buyerFit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/real-estate/contact"
            className="inline-flex min-h-[46px] items-center rounded bg-[#1B4332] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#143326]"
          >
            Request Corridor Orientation Tour →
          </Link>
        </div>
      </section>
    </div>
  );
}
