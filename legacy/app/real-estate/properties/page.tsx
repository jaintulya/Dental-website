import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PropertyFilterCatalog } from '@/components/real-estate/PropertyFilterCatalog';
import { VERANDAH_PLINTH } from '@/data/real-estate';

export const metadata: Metadata = {
  title: 'Properties & Active Mandates',
  description:
    'Filter RERA-verified Sample District bungalows, courtyard villas, penthouses, and residential plots across Napier Town, Civil Lines, Vijay Nagar, and Tilhari.',
};

function CatalogFallback() {
  return (
    <div className="border border-[#D9D9D4] bg-[#F3F3F0] p-8 text-sm text-[#505957]">
      Loading active Sample District mandates…
    </div>
  );
}

export default function RealEstatePropertiesPage() {
  return (
    <div className="bg-[#FFFFFF] text-[#111615]">
      <section className="border-b border-[#D9D9D4]">
        <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D4] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A2C]">
            Active Mandate Archive · {VERANDAH_PLINTH.reraRegistration}
          </p>
          <h1
            className="mt-3 max-w-[20ch] text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-[#111615] sm:text-5xl"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Curated Sample District Properties
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#505957]">
            Every mandate listed below has completed a 30-year chain-of-title inspection and
            independent measurement audit prior to publication.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Suspense fallback={<CatalogFallback />}>
            <PropertyFilterCatalog />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
