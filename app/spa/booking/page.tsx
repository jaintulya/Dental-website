import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Book Sanctuary Ritual | Aura Wellness',
  description:
    'Reserve your Ayurvedic abhyanga, bodywork, or botanical facial sitting off Science City Road.',
};

export default function SpaBookingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9E6B43] uppercase">
            04 / Quiet Concierge
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-spa-serif)] text-5xl text-[#243428]">
            Reserve Your Sitting
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#243428]/75">
            Share your preferred ritual and pressure preference so our room is
            warmed and scented before you arrive.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#243428]/12 pt-6 text-sm text-[#243428]/80">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#9E6B43]" />
              <span>{SPA_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-[#9E6B43]" />
              <span>{SPA_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SPA_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#243428]/25 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#243428] uppercase"
            >
              <Phone size={14} />
              <span>{SPA_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                SPA_DATA.whatsappNumber,
                'Hello Aura Wellness, I want to reserve a spa ritual.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#243428] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#9E6B43]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-[#243428]/12 bg-white p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={SPA_DATA.brand}
            whatsappNumber={SPA_DATA.whatsappNumber}
            submitLabel="Request Therapy Sitting"
            selectLabel="Select Ritual"
            options={SPA_DATA.treatments.map((t) => ({
              label: `${t.title} (from ₹${t.durations[0].priceInr.toLocaleString('en-IN')})`,
              value: t.title,
            }))}
            secondaryFieldLabel="Therapist & Time Preference"
            secondaryFieldPlaceholder="e.g. Afternoon 3:00 PM · Medium firm"
            theme="light"
            buttonClassName="bg-[#243428] text-white hover:bg-[#9E6B43] rounded-full uppercase tracking-[0.14em] text-xs font-semibold"
          />
        </div>
      </div>
    </div>
  );
}
