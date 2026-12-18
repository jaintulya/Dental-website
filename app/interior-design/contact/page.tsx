import type { Metadata } from 'next';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { INTERIORS_DATA } from '@/data/interiors';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Free Design Estimate | Aura Interiors',
  description:
    'Book an architectural consultation or request a fixed-price turnkey BOQ estimate at Travertine House in Thaltej, Ahmedabad.',
};

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Hebatpur+Thaltej+Road+Ahmedabad';

export default function InteriorContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
            04 / Studio Desk
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#1F1B18]">
            Begin a Conversation
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B625A]">
            Share floor plans, site stage, and target timeline for an initial
            studio meeting at Thaltej or via video call.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#1F1B18]/12 pt-6 text-sm text-[#1F1B18]">
            <div className="flex items-start gap-3">
              <MapPin
                size={17}
                className="mt-0.5 shrink-0 text-[#A65338]"
                aria-hidden="true"
              />
              <span>{INTERIORS_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                size={17}
                className="mt-0.5 shrink-0 text-[#A65338]"
                aria-hidden="true"
              />
              <span>{INTERIORS_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={INTERIORS_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#1F1B18]/25 bg-[#FAF8F5] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#1F1B18] uppercase hover:border-[#1F1B18]"
            >
              <Phone size={14} aria-hidden="true" />
              <span>{INTERIORS_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                INTERIORS_DATA.whatsappNumber,
                'Hello Aura Interiors, I want to discuss an interior design brief.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#5C6B5B] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF8F5] uppercase transition hover:bg-[#495648]"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#1F1B18]/15 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#6B625A] uppercase hover:text-[#1F1B18]"
            >
              <span>Maps</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="border border-[#1F1B18]/12 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={INTERIORS_DATA.brand}
            whatsappNumber={INTERIORS_DATA.whatsappNumber}
            submitLabel="Send Design Brief"
            selectLabel="Engagement Model"
            options={[
              {
                label: 'Turnkey Interior Execution (from ₹14.5L)',
                value: 'Turnkey Execution',
              },
              {
                label: 'Modular Kitchen & Utility (from ₹2.8L)',
                value: 'Modular Kitchen',
              },
              {
                label: 'Interior Architecture & GFC Drawings',
                value: 'Architecture Drawings',
              },
              {
                label: 'Hospitality / Studio Commission',
                value: 'Hospitality Commission',
              },
            ]}
            secondaryFieldLabel="Property Location & Approximate Area"
            secondaryFieldPlaceholder="e.g. Ambli Road · 4,200 sq.ft. bare shell"
            theme="light"
            buttonClassName="bg-[#A65338] text-[#FAF8F5] hover:bg-[#8B432B] uppercase tracking-[0.14em] text-xs font-semibold rounded-none"
          />
        </div>
      </div>
    </div>
  );
}
