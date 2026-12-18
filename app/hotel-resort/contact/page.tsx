import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { HOTEL_DATA } from '@/data/hotel';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Reserve Your Stay | Aura Retreat',
  description:
    'Check villa availability, transfers, and private buyout options at Aura Retreat.',
};

export default function HotelContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B89352] uppercase">
            04 / Reservations Desk
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hotel-serif)] text-5xl text-[#1B362D]">
            Plan Your Stay
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#1B362D]/75">
            Confirm room categories, weekend dates, and pickup preferences.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#1B362D]/15 pt-6 text-sm text-[#1B362D]/80">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#B89352]" />
              <span>{HOTEL_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-[#B89352]" />
              <span>{HOTEL_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={HOTEL_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1B362D]/25 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#1B362D] uppercase"
            >
              <Phone size={14} />
              <span>{HOTEL_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                HOTEL_DATA.whatsappNumber,
                'Hello Aura Retreat, I want to check weekend villa dates.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B362D] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#B89352]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1B362D]/15 bg-white p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={HOTEL_DATA.brand}
            whatsappNumber={HOTEL_DATA.whatsappNumber}
            submitLabel="Request Stay Availability"
            selectLabel="Preferred Suite"
            options={HOTEL_DATA.suites.map((s) => ({
              label: `${s.name} (₹${s.nightlyRateInr.toLocaleString('en-IN')}/night)`,
              value: s.name,
            }))}
            secondaryFieldLabel="Dates & Number of Guests"
            secondaryFieldPlaceholder="e.g. Saturday check-in · 2 Adults"
            theme="light"
            buttonClassName="bg-[#1B362D] text-white hover:bg-[#B89352] rounded-full uppercase tracking-[0.14em] text-xs font-bold"
          />
        </div>
      </div>
    </div>
  );
}
