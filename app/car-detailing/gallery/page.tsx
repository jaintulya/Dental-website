import type { Metadata } from 'next';
import { PaintComparator } from '@/components/car-detailing/PaintComparator';
import { GalleryShowcase } from '@/components/car-detailing/GalleryShowcase';

export const metadata: Metadata = {
  title: 'Gallery & Bay Dossiers',
  description:
    'Inspect before-and-after paint correction proof and completed PPF & ceramic vehicle dossiers from Micron Lab, Sample District.',
};

export default function CarDetailingGalleryPage() {
  return (
    <div className="bg-[#090A0D] pt-10 pb-20 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.22em] uppercase text-[#F05252]">
            Bay 04 · Visual Telemetry
          </p>
          <h1
            className="mt-3 font-[family-name:var(--font-auto-display)] font-bold tracking-[-0.02em] uppercase text-[#F4F5F7]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.85rem)', lineHeight: 0.98 }}
          >
            Optical Proof &amp; Completed Bay Logs
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9DA4B0]">
            Unretouched clearcoat comparisons shot under CRI 96+ LED inspection lighting, followed
            by recent PPF, paint correction, and 9H ceramic commissions (Sample Demo).
          </p>
        </div>

        {/* Interactive Paint Correction Comparator Spotlight */}
        <section className="mt-10">
          <PaintComparator />
        </section>

        {/* Filterable Bay Dossiers */}
        <section className="mt-16 border-t border-white/10 pt-14">
          <div className="mb-6">
            <p className="font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.2em] uppercase text-[#F05252]">
              Filter by Discipline
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-2xl font-bold uppercase text-[#F4F5F7] sm:text-3xl">
              Recent Sample District Vehicle Commissions
            </h2>
          </div>

          <GalleryShowcase />
        </section>
      </div>
    </div>
  );
}
