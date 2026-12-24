import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  ADVISORY_TEAM,
  DILIGENCE_PILLARS,
  VERANDAH_PLINTH,
} from '@/data/real-estate';

export const metadata: Metadata = {
  title: 'Advisory Practice & Title Desk',
  description:
    'Meet Managing Partner Siddharth Bajpai, Senior Residential Advisor Nandini Tiwari, and Legal & Title Desk Advocate Pradeep Dubey at Plinth 08, Sample District.',
};

export default function RealEstateAboutPage() {
  return (
    <div className="bg-[#FFFFFF] text-[#111615]">
      <section className="border-b border-[#D9D9D4]">
        <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D4] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A2C]">
            The Practice · {VERANDAH_PLINTH.address}
          </p>
          <h1
            className="mt-3 max-w-[20ch] text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-[#111615] sm:text-5xl"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Architectural judgment paired with revenue-law rigor.
          </h1>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#505957]">
            Plinth 08 was founded in Napier Town to serve Sample District families
            and returning NRIs who prefer quiet, verified transactions over portal noise. We
            represent a deliberately limited ledger of residential mandates at any given time so
            that every title chain, municipal sanction, and site inspection is handled directly by
            our partners.
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="border-b border-[#D9D9D4] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A2C]">
            01 / Leadership &amp; Title Desk
          </p>
          <h2
            className="mt-2 text-3xl font-normal text-[#111615] sm:text-4xl"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Advisory Partners
          </h2>

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#D9D9D4] border border-[#D9D9D4] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ADVISORY_TEAM.map((member) => (
              <div key={member.name} className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
                    {member.role}
                  </p>
                  <h3
                    className="mt-2 text-2xl font-medium text-[#111615]"
                    style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
                  >
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#505957]">
                    {member.credential}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#505957]">
                    {member.bio}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#D9D9D4] pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#111615]">
                  Focus: <span className="font-normal text-[#505957]">{member.focus}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Standards */}
      <section className="bg-[#F3F3F0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A2C]">
            02 / Pre-Listing Protocol
          </p>
          <h2
            className="mt-2 text-3xl font-normal text-[#111615] sm:text-4xl"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Our Three-Stage Diligence Standard
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DILIGENCE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border border-[#D9D9D4] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#183A2C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">Stage {pillar.index}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#111615]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#505957]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9D9D4] pt-8">
            <p className="text-sm text-[#505957]">
              MP RERA Registration:{' '}
              <strong className="tabular-nums text-[#111615]">
                {VERANDAH_PLINTH.reraRegistration}
              </strong>
            </p>
            <Link
              href="/real-estate/contact"
              className="inline-flex items-center gap-2 bg-[#183A2C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#111615]"
            >
              Meet at Our Napier Town Desk
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
