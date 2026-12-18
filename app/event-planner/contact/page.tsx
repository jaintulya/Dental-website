import type { Metadata } from 'next';
import { Calendar, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EVENT_PLANNER_DATA } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Contact & Date Enquiry | Utsav Events & Weddings, Bhopal',
  description:
    'Visit our Arera Colony design studio in Bhopal or send your wedding/event dates for availability and a custom quote.',
};

export default function EventContactPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    EVENT_PLANNER_DATA.mapsQuery,
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
            04 / Studio Consultation
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(2rem,4vw,3.1rem)] leading-tight text-[#231B17]">
            Plan Your Celebration With Us
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#73645A]">
            Drop by our Arera Colony studio over filter coffee or share your
            event dates below. We confirm availability and realistic budget
            ranges within 2 hours.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#C59B43]/35 pt-6 text-sm text-[#231B17]">
            <div className="flex items-start gap-3">
              <MapPin
                size={17}
                className="mt-0.5 shrink-0 text-[#8C2332]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Bhopal Design Studio</p>
                <p className="text-[#73645A]">{EVENT_PLANNER_DATA.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                size={17}
                className="mt-0.5 shrink-0 text-[#8C2332]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Consultation Hours</p>
                <p className="text-[#73645A]">{EVENT_PLANNER_DATA.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar
                size={17}
                className="mt-0.5 shrink-0 text-[#8C2332]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Regions Served</p>
                <p className="text-[#73645A]">{EVENT_PLANNER_DATA.serviceArea}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#C59B43]/60 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#231B17] uppercase transition hover:border-[#8C2332] hover:text-[#8C2332]"
            >
              <MapPin size={14} aria-hidden="true" />
              <span>Google Maps</span>
            </a>
            <a
              href={EVENT_PLANNER_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#8C2332]/40 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#231B17] uppercase transition hover:bg-[#8C2332] hover:text-white"
            >
              <Phone size={14} aria-hidden="true" />
              <span>{EVENT_PLANNER_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                EVENT_PLANNER_DATA.whatsappNumber,
                'Hello Utsav Events & Weddings, I would like to schedule a consultation.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#8C2332] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FCF9F4] uppercase transition hover:bg-[#231B17]"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div className="border border-[#C59B43]/40 bg-white p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={EVENT_PLANNER_DATA.brand}
            whatsappNumber={EVENT_PLANNER_DATA.whatsappNumber}
            submitLabel="Check Date & Request Quote"
            selectLabel="Event Type / Package"
            options={[
              ...EVENT_PLANNER_DATA.services.map((s) => ({
                label: `${s.title} (from ₹${s.startingPriceInr.toLocaleString('en-IN')})`,
                value: s.title,
              })),
              ...EVENT_PLANNER_DATA.packages.map((p) => ({
                label: `${p.name} (from ₹${p.startingPriceInr.toLocaleString('en-IN')})`,
                value: p.name,
              })),
            ]}
            secondaryFieldLabel="Event Dates, City & Approx. Guest Count"
            secondaryFieldPlaceholder="e.g. 24–25 Nov · Bhopal · ~400 guests"
            theme="light"
            buttonClassName="bg-[#8C2332] text-[#FCF9F4] hover:bg-[#6F1B27] rounded-none uppercase tracking-[0.14em] text-xs font-semibold"
            successHeadline="Event enquiry received"
          />
        </div>
      </div>
    </div>
  );
}
