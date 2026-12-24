import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel-pg';
import { SafetyAndCampusLedger } from '@/components/hostel-pg/SafetyAndCampusLedger';

export const metadata: Metadata = {
  title: 'Sector C Location, Campus Distances & Safety',
  description:
    'Sample commute times from Kamra 22 in Sector C, Sample District to nearby engineering campuses, tech parks, study hubs, and District General Hospital.',
};

export default function HostelLocationPage() {
  return (
    <div className="bg-[#F4F1EA]">
      <section className="border-b border-[#DED8CC] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
            <MapPin size={14} aria-hidden="true" />
            Old Mill Lane, Sector C · Sample District 462022
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#171A19]">
            Connected to Campuses, Tech Parks &amp; Coaching Hubs
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525856] sm:text-base">
            Located on a wide, well-lit residential lane in Sector C with direct
            e-rickshaw and city bus connectivity, medical clinics, stationery shops, and ATMs within
            250 meters.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/hostel-pg/visit"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0C6158] px-5 text-sm font-bold text-white transition-colors hover:bg-[#094D46]"
            >
              <span>Book an In-Person Visit</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <a
              href={HOSTEL_DATA.brand.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DED8CC] bg-[#F4F1EA] px-5 text-sm font-bold text-[#171A19] transition-colors hover:border-[#0C6158] hover:text-[#0C6158] tabular-nums"
            >
              <Phone size={15} className="text-[#0C6158]" aria-hidden="true" />
              <span>Call for Directions: {HOSTEL_DATA.brand.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <SafetyAndCampusLedger showCampusLedger showTeam />
    </div>
  );
}
