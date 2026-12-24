import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SALON_DATA } from '@/data/salon';
import { ServiceMenuSection } from '@/components/salon/ServiceMenuSection';

export const metadata: Metadata = {
  title: 'Service Tariff & Rituals',
  description:
    'Explore architectural cuts, dimensional espresso balayage, botanical keratin rituals, and couture bridal hair at Kajri Hair House, Sample District.',
};

export default function SalonServicesPage() {
  return (
    <div className="bg-[#F2E7E4] text-[#1C1518]">
      {/* Page Masthead */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-14 border-b border-[#1C1518]/15">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium mb-3">
            Kajri Hair House · Complete Print Tariff
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1
              className="lg:col-span-7 text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              Crafted for movement, <span className="italic font-normal">priced with clarity.</span>
            </h1>
            <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#5C5052] max-w-[46ch]">
              Every tariff at 14/B Gulmohar Court includes a 15-minute daylight diagnostic, bond-safe
              formulations, and a tailored home-care blueprint.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Print Menu */}
      <ServiceMenuSection />

      {/* Atelier Consultation & Patch-Test Protocol */}
      <section className="py-16 md:py-24 bg-[#FAF5F3]/65 border-t border-[#1C1518]/14">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="space-y-2.5 border-t border-[#1C1518]/16 pt-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium">
                Protocol 01
              </p>
              <h2
                className="text-[24px] text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                Daylight Diagnostic
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#5C5052]">
                Before scissors or lightener touch your hair, your director assesses whorl pattern,
                previous henna/colour history, and undertone in north-facing light.
              </p>
            </div>

            <div className="space-y-2.5 border-t border-[#1C1518]/16 pt-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium">
                Protocol 02
              </p>
              <h2
                className="text-[24px] text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                48-Hour Colour Patch Test
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#5C5052]">
                First-time colour guests and sensitive scalps are invited for a complimentary 10-minute
                patch test at least 48 hours ahead of their colour sitting.
              </p>
            </div>

            <div className="space-y-2.5 border-t border-[#1C1518]/16 pt-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium">
                Protocol 03
              </p>
              <h2
                className="text-[24px] text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                Quiet Chair Option
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#5C5052]">
                Prefer silence with a warm herbal infusion? Simply note “Quiet Chair” in your booking
                details and your director will keep conversation to the diagnostic only.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#1C1518]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[14px] text-[#5C5052]">
              Unsure which colour or smoothing ritual fits your texture? Call{' '}
              <a href={SALON_DATA.phoneHref} className="text-[#74531B] underline underline-offset-4">
                {SALON_DATA.phoneDisplay}
              </a>
              .
            </p>
            <Link
              href="/salon/booking"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors w-fit"
            >
              Reserve a Chair
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
