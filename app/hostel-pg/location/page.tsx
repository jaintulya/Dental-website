import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Bus, MapPin, ShieldCheck } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel';

export const metadata: Metadata = {
  title: 'Location & Campus Distances | Aura Living',
  description:
    'Commute distances from Aura Living Vastrapur to IIM-A, Gujarat University, LD Engineering, Metro & IT parks.',
};

const NEIGHBORHOOD_COMFORT = [
  {
    icon: Bus,
    title: 'Direct Campus & Metro Access',
    detail:
      'Auto stands, morning BRTS lanes, and cycle routes connect directly to IIM-A, CEPT, Gujarat University, and Commerce Six Roads Metro.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Pharmacies & Well-Lit Lanes',
    detail:
      'Positioned along a populated residential lane beside Vastrapur Lake Park with Apollo Pharmacy and grocery marts 4 minutes away.',
  },
];

export default function HostelLocationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-slate-200 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[#E36414] uppercase">
            03 / Campus &amp; Office Connectivity
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-4xl font-bold text-[#0F4C5C] sm:text-5xl">
            Vastrapur Transit &amp; Landmark Map
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {HOSTEL_DATA.address}. Safe walking access to libraries, coaching
            hubs, pharmacies, and Metro lines without crossing outer highways.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-6">
          <Image
            src="/assets/hostel-pg/dining-lounge.jpg"
            alt="Sunlit shared student study lounge and dining space at Aura Living"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {HOSTEL_DATA.nearbyLandmarks.map((lm) => (
          <div
            key={lm.place}
            className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div>
              <p className="flex items-center gap-2 font-bold text-[#0F4C5C]">
                <MapPin size={16} className="shrink-0 text-[#E36414]" />
                <span>{lm.place}</span>
              </p>
              <p className="mt-1 text-xs text-slate-600">{lm.note}</p>
            </div>
            <span className="shrink-0 rounded-full bg-[#EEF5F6] px-3 py-1 text-xs font-bold text-[#0F4C5C]">
              {lm.dist}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {NEIGHBORHOOD_COMFORT.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-[#EEF5F6] p-6"
            >
              <p className="flex items-center gap-2 font-bold text-[#0F4C5C]">
                <Icon size={17} className="text-[#E36414]" />
                <span>{item.title}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/hostel-pg/visit"
          className="inline-flex min-h-[46px] items-center rounded-xl bg-[#0F4C5C] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#E36414]"
        >
          Book Physical Tour
        </Link>
        <a
          href="https://maps.google.com/?q=Vastrapur+Lake+Ahmedabad"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center rounded-xl border border-teal-900/25 px-6 py-3 text-xs font-bold tracking-wider text-[#0F4C5C] uppercase"
        >
          Open in Google Maps ↗
        </a>
      </div>
    </div>
  );
}
