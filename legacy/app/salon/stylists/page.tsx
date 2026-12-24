import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SALON_DATA } from '@/data/salon';

export const metadata: Metadata = {
  title: 'Senior Stylists & Directors',
  description:
    'Meet Creative Director Zoya Merchant, Senior Colour Director Tara Sengupta, and Editorial Bridal Architect Devansh Kapoor at Kajri Hair House, Sample District.',
};

export default function SalonStylistsPage() {
  return (
    <div className="bg-[#F2E7E4] text-[#1C1518]">
      {/* Masthead */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-14 border-b border-[#1C1518]/15">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium mb-3">
            The Curators · 14/B Gulmohar Court
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1
              className="lg:col-span-7 text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              Three directors, <span className="italic font-normal">one quiet standard.</span>
            </h1>
            <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#5C5052] max-w-[46ch]">
              At Kajri Hair House, you never sit with an unnamed junior rotation. Every guest is
              personally diagnosed and finished by a senior director.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Profiles */}
      <section className="max-w-[1380px] mx-auto px-6 lg:px-10 py-14 md:py-20 divide-y divide-[#1C1518]/15">
        {SALON_DATA.stylists.map((stylist, idx) => (
          <article
            key={stylist.id}
            className="py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Portrait Frame */}
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF5F3] border border-[#1C1518]/15">
                <Image
                  src={stylist.image}
                  alt={stylist.imageAlt}
                  fill
                  preload={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Bio & Booking */}
            <div className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#74531B] font-medium">0{idx + 1} · {stylist.title}</span>
                <span className="text-[#5C5052]">{stylist.experience}</span>
              </div>

              <h2
                className="text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.05] text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                {stylist.name}
              </h2>

              <p className="text-[16px] leading-[1.75] text-[#5C5052] max-w-[56ch]">
                {stylist.bio}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#1C1518]/14 text-[14px]">
                <div className="space-y-1">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#74531B] font-medium">
                    Primary Discipline
                  </dt>
                  <dd className="text-[#1C1518] font-medium">{stylist.specialty}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#74531B] font-medium">
                    Signature Finish
                  </dt>
                  <dd className="text-[#1C1518]">{stylist.signatureWork}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-[13px] text-[#5C5052]">{stylist.availability}</span>
                <Link
                  href={`/salon/booking?stylist=${stylist.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors"
                >
                  Reserve with {stylist.name.split(' ')[0]}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
