import type { Metadata } from 'next';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { REALTY_DATA } from '@/data/real-estate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Schedule Site Viewing | Aura Realty',
  description:
    'Book a private residence walkthrough in Ambli–Bopal, Sindhu Bhavan Road, or Thaltej.',
};

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ambli+Bopal+Road+Ahmedabad';

export default function RealEstateContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold tracking-[0.2em] text-[#B08D57] uppercase">
            04 / Viewing Desk
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-realty-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#181D1C]">
            Book a Private Viewing
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5A6360]">
            Tell us the configuration and neighborhood you are considering. Our
            advisor coordinates architectural floorplans and site visits.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#181D1C]/12 pt-6 text-sm text-[#181D1C]">
            <div className="flex items-start gap-3">
              <MapPin
                size={17}
                className="mt-0.5 shrink-0 text-[#B08D57]"
                aria-hidden="true"
              />
              <span>{REALTY_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                size={17}
                className="mt-0.5 shrink-0 text-[#B08D57]"
                aria-hidden="true"
              />
              <span>{REALTY_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={REALTY_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#181D1C]/20 bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-[#181D1C] uppercase hover:border-[#1B4332]"
            >
              <Phone size={14} aria-hidden="true" />
              <span>{REALTY_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                REALTY_DATA.whatsappNumber,
                'Hello Aura Realty, I would like to arrange a site visit.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#1B4332] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#143326]"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp Advisor</span>
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[#181D1C]/15 px-4 py-2.5 text-xs font-bold tracking-wider text-[#5A6360] uppercase hover:text-[#181D1C]"
            >
              <span>Maps</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-[#181D1C]/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={REALTY_DATA.brand}
            whatsappNumber={REALTY_DATA.whatsappNumber}
            submitLabel="Request Site Walkthrough"
            selectLabel="Select Residence or Mandate"
            options={REALTY_DATA.listings.map((l) => ({
              label: `${l.title} (${l.priceDisplay})`,
              value: l.title,
            }))}
            secondaryFieldLabel="Budget Range & Viewing Time"
            secondaryFieldPlaceholder="e.g. ₹6–12 Cr · Sunday afternoon"
            theme="light"
            buttonClassName="bg-[#1B4332] text-white hover:bg-[#143326] uppercase tracking-wider text-xs font-bold"
          />
        </div>
      </div>
    </div>
  );
}
