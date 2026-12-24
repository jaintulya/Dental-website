import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';
import { TherapyMenuSection } from '@/components/spa/TherapyMenuSection';

export const metadata: Metadata = {
  title: 'Ritual Menu & Tariffs',
  description:
    'Explore 60, 90, and 120-minute Ayurvedic and thermal bathhouse rituals at Neer & Clay, Banyan Lane, Sector F (Sample).',
};

export default function SpaTreatmentsPage() {
  return (
    <>
      <section className="bg-[#1B241E] text-[#F3EFE8] py-16 sm:py-24 border-b border-[#F3EFE8]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C98A63]">
              {SPA_DATA.tagline}
            </p>
            <h1 className="font-[family-name:var(--font-spa-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.08] tracking-[0.02em] uppercase text-[#F3EFE8]">
              The Printed Ritual Menu
            </h1>
            <p className="font-[family-name:var(--font-spa-serif)] italic text-xl text-[#B9C2BA] max-w-2xl leading-relaxed">
              Every therapy is prepared fresh with single-guest warmed brass oil vessels, acoustic stillness, and unbilled courtyard tea after your sitting.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/spa/packages"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C98A63] hover:text-[#F3EFE8] transition-colors"
            >
              <span>Explore Half-Day Retreats</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <TherapyMenuSection compactHeader />
    </>
  );
}
