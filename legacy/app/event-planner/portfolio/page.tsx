import type { Metadata } from 'next';
import { PortfolioArchive } from '@/components/event-planner/PortfolioArchive';
import { ZAROKAAR_BRAND } from '@/data/event-planner';

export const metadata: Metadata = {
  title: 'Celebration Monographs',
  description:
    'Selected heritage weddings, Sangeet gala productions, intimate Chanderi tablescapes, and executive corporate banquets produced by Zarokaar Celebrations, Bhopal.',
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#FBF7F0]">
      {/* Royal Burgundy Header Band */}
      <section className="border-b border-[#D4A84F]/25 bg-[#220C10] py-16 text-[#FAF3E8] sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D4A84F] uppercase">
            {ZAROKAAR_BRAND.seasonDocket}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-events-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.06] text-[#FAF3E8]">
            Celebration Monographs
          </h1>
          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.78] text-[#D7C3C6]">
            Each commission is documented with its host heritage property, guest
            scale, floral and lighting specification, and multi-event run-of-show.
          </p>
        </div>
      </section>

      {/* Filterable Archive */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <PortfolioArchive />
      </section>
    </div>
  );
}
