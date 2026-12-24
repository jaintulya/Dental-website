import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { VERANDAH_PLINTH } from '@/data/real-estate';
import { SiteVisitForm } from '@/components/real-estate/SiteVisitForm';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export const metadata: Metadata = {
  title: 'Schedule Private Visit & Advisory Desk',
  description:
    'Visit Plinth 08 at 11, Napier Town Main Road, Sample District 482001 or schedule an accompanied residential site visit.',
};

export default function RealEstateContactPage() {
  const whatsappHref = buildWhatsAppLink(
    VERANDAH_PLINTH.whatsappNumber,
    'Hello Plinth 08, I would like to schedule a consultation at your Napier Town office.'
  );

  return (
    <div className="bg-[#FFFFFF] text-[#111615]">
      <section className="border-b border-[#D9D9D4]">
        <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D4] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A2C]">
            Private Appointments · Sample District
          </p>
          <h1
            className="mt-3 max-w-[20ch] text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-[#111615] sm:text-5xl"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Schedule a Private Visit
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#505957]">
            Whether you are shortlisting a Napier Town bungalow, evaluating a Tilhari plot, or
            commissioning a discreet valuation for a family residence, our partners respond
            personally within one business day.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 5 Columns: Office Ledger */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#D9D9D4] bg-[#F3F3F0] p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
                  Napier Town Advisory Desk
                </p>
                <h2
                  className="mt-2 text-2xl font-normal text-[#111615]"
                  style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
                >
                  {VERANDAH_PLINTH.name}
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#183A2C]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#505957]">
                        Office Address
                      </dt>
                      <dd className="mt-0.5 text-[#111615]">{VERANDAH_PLINTH.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#183A2C]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#505957]">
                        Direct Telephone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={VERANDAH_PLINTH.phoneHref}
                          className="font-medium tabular-nums text-[#111615] hover:text-[#183A2C] hover:underline"
                        >
                          {VERANDAH_PLINTH.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#183A2C]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#505957]">
                        Advisory Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${VERANDAH_PLINTH.email}`}
                          className="font-medium text-[#111615] hover:text-[#183A2C] hover:underline"
                        >
                          {VERANDAH_PLINTH.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#183A2C]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#505957]">
                        Consultation Hours
                      </dt>
                      <dd className="mt-0.5 text-[#111615]">{VERANDAH_PLINTH.officeHours}</dd>
                      <dd className="mt-0.5 text-xs text-[#505957]">
                        {VERANDAH_PLINTH.appointmentNote}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 border-t border-[#D9D9D4] pt-5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#183A2C] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] transition-colors hover:bg-[#111615]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Message Desk on WhatsApp
                  </a>
                </div>
              </div>

              <div className="border border-[#D9D9D4] bg-[#FFFFFF] p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
                  Regulatory Disclosure
                </p>
                <p className="mt-2 text-sm text-[#111615]">
                  MP RERA Brokerage Registration:{' '}
                  <strong className="tabular-nums">{VERANDAH_PLINTH.reraRegistration}</strong>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#505957]">
                  Title verification memos are prepared by our empanelled Legal &amp; Title Desk
                  (Advocate Pradeep Dubey) and shared upon appointment confirmation.
                </p>
              </div>
            </div>

            {/* Right 7 Columns: Site Visit Request Form */}
            <div className="lg:col-span-7">
              <SiteVisitForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
