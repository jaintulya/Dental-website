import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_DATA } from '@/data/salon';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Book Chair | Aura Beauty Atelier',
  description:
    'Reserve a hair couture, bridal trial, or skin ritual sitting at Aura Beauty Atelier on Sindhu Bhavan Road.',
};

export default function SalonBookingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C6B4E] uppercase">
            04 / Chair Concierge
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-salon-serif)] text-5xl text-[#23171B] sm:text-6xl">
            Reserve Your Sitting
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#23171B]/75">
            Share your treatment interest, stylist preference, and desired time
            of day. Our atelier concierge responds promptly on WhatsApp or
            telephone.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#23171B]/12 pt-6 text-sm text-[#23171B]/80">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#9C6B4E]" />
              <span>{SALON_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-[#9C6B4E]" />
              <span>{SALON_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SALON_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#23171B]/25 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#23171B] uppercase"
            >
              <Phone size={14} />
              <span>{SALON_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                SALON_DATA.whatsappNumber,
                'Hello Aura Beauty Atelier, I want to book an appointment.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#23171B] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#9C6B4E]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#23171B]/12 bg-white p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={SALON_DATA.brand}
            whatsappNumber={SALON_DATA.whatsappNumber}
            submitLabel="Confirm Chair Request"
            selectLabel="Service / Ritual"
            options={SALON_DATA.services.map((s) => ({
              label: `${s.title} (${s.duration} · ₹${s.priceInr.toLocaleString('en-IN')})`,
              value: s.title,
            }))}
            secondaryFieldLabel="Preferred Stylist & Slot"
            secondaryFieldPlaceholder="e.g. Zoya Merchant · Friday 2 PM"
            theme="light"
            buttonClassName="bg-[#23171B] text-[#FAF6F2] hover:bg-[#9C6B4E] rounded-full uppercase tracking-[0.14em] text-xs font-semibold"
          />
        </div>
      </div>
    </div>
  );
}
