import type { Metadata } from 'next';
import { LookbookGalleryClient } from '@/components/salon/LookbookGalleryClient';

export const metadata: Metadata = {
  title: 'Editorial Lookbook',
  description:
    'Curated photography plates of dimensional espresso balayage, dry-sculpted hair movement, couture bridal chignons, and the Gulmohar Court studio.',
};

export default function SalonGalleryPage() {
  return (
    <div className="bg-[#F2E7E4] text-[#1C1518] pb-20">
      {/* Masthead */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-14 border-b border-[#1C1518]/15">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium mb-3">
            Archive · Plates 01 — 05
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1
              className="lg:col-span-7 text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              The Atelier <span className="italic font-normal">Lookbook.</span>
            </h1>
            <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#5C5052] max-w-[46ch]">
              Photographed in natural north-facing daylight at 14/B Gulmohar Court—real colour depth,
              unretouched cuticle lustre, and wearable bridal structure.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Plates */}
      <section className="max-w-[1380px] mx-auto px-6 lg:px-10 pt-10 md:pt-14">
        <LookbookGalleryClient />
      </section>
    </div>
  );
}
