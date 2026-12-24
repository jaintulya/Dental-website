import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_SERVICES } from '@/data/interior-design';
import { MaterialExplorer } from '@/components/interior-design/MaterialExplorer';

export const metadata: Metadata = {
  title: 'Scope & Turnkey Services',
  description:
    'Spatial architecture, fixed-BOQ turnkey residential interiors, bespoke Burma teak joinery, and mineral material curation (Sample Demo).',
};

export default function InteriorDesignServicesPage() {
  return (
    <div className="bg-[#E6DFD3] text-[#1E1B18]">
      <section className="border-b border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            03 · Architectural Scope
          </p>
          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-interior-display)] text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[1.03] text-[#1E1B18]">
            Turnkey rigor &amp; bespoke joinery.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-[#5A534C]">
            Every commission is governed by a line-item Bill of Quantities before site work begins.
            Choose full-scope turnkey execution, workshop-built timber joinery, or architectural
            material &amp; lighting curation.
          </p>
        </div>
      </section>

      <section className="border-b border-[#1E1B18]/15 px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px] space-y-10">
          {STUDIO_SERVICES.map((service) => (
            <div
              key={service.indexNo}
              className="grid gap-8 border border-[#1E1B18]/15 bg-[#F0EBE1] p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A3923]">
                  Scope {service.indexNo}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-interior-display)] text-[36px] leading-[1.08] text-[#1E1B18]">
                  {service.title}
                </h2>
                <p className="mt-2 text-[14px] font-medium text-[#5A534C]">{service.subtitle}</p>

                <dl className="mt-6 space-y-3 border-t border-[#1E1B18]/15 pt-5 text-[13px]">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5A534C]">
                      Indicative Structure
                    </dt>
                    <dd className="mt-0.5 tabular-nums font-semibold text-[#8A3923]">
                      {service.feeStructure}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5A534C]">
                      Typical Duration
                    </dt>
                    <dd className="mt-0.5 tabular-nums font-medium text-[#1E1B18]">
                      {service.typicalTimeline}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col justify-between lg:col-span-7 lg:border-l lg:border-[#1E1B18]/15 lg:pl-10">
                <div>
                  <p className="text-[15px] leading-[1.75] text-[#5A534C]">{service.description}</p>
                  <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5A534C]">
                    Key Deliverables
                  </p>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-[#1E1B18]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8A3923]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#1E1B18]/15 pt-5">
                  <Link
                    href="/interior-design/contact"
                    className="inline-flex min-h-[44px] items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-[#8A3923] transition-colors hover:text-[#1E1B18]"
                  >
                    <span>Estimate This Scope</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            Material Specimen Table
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-interior-display)] text-[clamp(2.2rem,3.4vw,3.2rem)] leading-[1.08] text-[#1E1B18]">
            Core Sample District surface allowances.
          </h2>
          <div className="mt-8">
            <MaterialExplorer />
          </div>
        </div>
      </section>
    </div>
  );
}
