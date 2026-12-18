import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | Aura Interiors',
  description:
    'Interior architecture, turnkey site execution, and bespoke millwork scopes in Ahmedabad.',
};

const SCOPES = [
  {
    name: 'Interior Architecture & Drawings',
    priceBand: 'Starting from ₹180 / sq.ft.',
    ideal:
      'Clients with trusted family contractors wanting master design control.',
    items: [
      'Laser measure & spatial demolition/partition layouts',
      'Detailed lighting, HVAC & electrical GFC sheets',
      'Bespoke furniture, stone & millwork working drawings',
      'Milestone site quality reviews',
    ],
  },
  {
    name: 'End-to-End Turnkey Execution',
    priceBand: 'Starting from ₹14.5 Lakhs (2 BHK)',
    ideal:
      'Busy families & NRIs wanting single-point budget, schedule & finish ownership.',
    items: [
      'Complete design documentation + itemized fixed-price BOQ',
      'IS:710 BWP Marine Ply, Hettich/Blum hardware & 10-year warranty',
      'Weekly site progress photo digests on WhatsApp',
      'Final styling, linen & hardware snag closure',
    ],
  },
];

export default function InteriorServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-[#1F1B18]/15 pb-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
          02 / Engagement Models
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#1F1B18]">
          How We Engage
        </h1>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {SCOPES.map((s) => (
          <div
            key={s.name}
            className="flex flex-col justify-between border border-[#1F1B18]/12 bg-[#FAF8F5] p-8"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#5C6B5B] uppercase">
                {s.priceBand}
              </p>
              <h2 className="mt-1.5 font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18]">
                {s.name}
              </h2>
              <p className="mt-2 text-sm text-[#A65338]">{s.ideal}</p>
              <ul className="mt-6 space-y-3 border-t border-[#1F1B18]/10 pt-5 text-sm text-[#1F1B18]">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-[#A65338]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/interior-design/contact"
              className="mt-8 inline-flex min-h-[46px] items-center justify-center bg-[#A65338] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF8F5] uppercase transition hover:bg-[#8B432B]"
            >
              Enquire About This Scope
            </Link>
          </div>
        ))}
      </div>

      {/* Turnkey vs Advisory Comparison */}
      <section className="mt-16 border-t border-[#1F1B18]/15 pt-14">
        <h2 className="font-[family-name:var(--font-interiors-serif)] text-4xl text-[#1F1B18]">
          Choosing Your Engagement Format
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              q: 'Typical Site Timelines',
              a: 'Complete GFC architecture drawings take 6–8 weeks; full site craft execution averages 3–6 months depending on bare-shell vs civil scope.',
            },
            {
              q: 'Material Vendor Independence',
              a: 'Stone slabs, timber veneers, and lighting fixtures are shortlisted with transparent vendor quotes rather than hidden dealer kickbacks.',
            },
            {
              q: 'Warranty & Aftercare',
              a: 'All BWP plywood carcasses and Hettich/Blum hardware carry a written 10-year functional warranty with dedicated post-handover support.',
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="border border-[#1F1B18]/12 bg-[#FAF8F5] p-6"
            >
              <h3 className="font-semibold text-[#1F1B18]">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B625A]">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
