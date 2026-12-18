import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, FileText, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Buyer Advisory Philosophy | Aura Realty',
  description:
    'Transparent carpet-area verification, RERA document checks, and accompanied private viewings in West Ahmedabad.',
};

const PILLARS = [
  {
    step: '01',
    title: 'True Carpet Area Verification',
    text: 'We break down usable net interior measurements vs super built-up loading so buyers never face surprises after booking.',
  },
  {
    step: '02',
    title: 'Sunlight & Acoustic Audit',
    text: 'We intentionally schedule afternoon and rush-hour inspections so you judge street glare, wind patterns, and traffic noise honestly.',
  },
  {
    step: '03',
    title: 'NRI & Family Conveyancing Support',
    text: 'Clear coordination with independent title legal counsel, RERA milestone documents, and developer escrow schedules.',
  },
];

const DILIGENCE_CHECKLIST = [
  'Registered Sale Deed, Title Search Report & NA/NOC verification packet',
  'Exact RERA Carpet + Exclusive Balcony Sq.Ft. side-by-side floor sheet',
  'Allotted EV-ready parking bay markings on basement engineering drawings',
  'Society maintenance corpus breakdown & developer completion schedule review',
];

export default function RealEstateAboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#181D1C]/12 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>03 / Our Advisory Standard</span>
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-realty-serif)] text-[clamp(2.2rem,4.5vw,3.4rem)] leading-tight text-[#181D1C]">
            Curated representation without high-pressure brokering.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5A6360]">
            Focused exclusively on low-density bungalows, sky residences, and
            architecturally vetted developments across West Ahmedabad.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#181D1C]/12 lg:col-span-6">
          <Image
            src="/assets/real-estate/interior-living.jpg"
            alt="Natural light filled luxury living area overlooking greenery"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Advisory Pillars */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PILLARS.map((p) => (
          <div
            key={p.step}
            className="rounded-xl border border-[#181D1C]/12 bg-white p-7"
          >
            <span className="text-xs font-bold tracking-wider text-[#B08D57] tabular-nums uppercase">
              Standard {p.step}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-2xl text-[#181D1C]">
              {p.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A6360]">
              {p.text}
            </p>
          </div>
        ))}
      </div>

      {/* Buyer Document Diligence Section */}
      <section className="mt-16 rounded-xl border border-[#181D1C]/12 bg-white p-8 sm:p-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="lg:max-w-xl">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#B08D57] uppercase">
              <FileText size={14} aria-hidden="true" />
              <span>Pre-Token Verification Packet</span>
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-realty-serif)] text-3xl text-[#181D1C]">
              What our desk verifies before you pay a booking cheque.
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-[#181D1C]">
              {DILIGENCE_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-[#1B4332]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/real-estate/contact"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded bg-[#1B4332] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#143326]"
          >
            Book Advisory Session →
          </Link>
        </div>
      </section>
    </div>
  );
}
