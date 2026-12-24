import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone, TrainFront } from 'lucide-react';
import { RIVERHOUSE_DATA } from '@/data/hotel-resort';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ContactFormWithParams } from '@/components/hotel-resort/ContactFormWithParams';
import { ReservationInquiryForm } from '@/components/hotel-resort/ReservationInquiryForm';

export const metadata: Metadata = {
  title: 'Reservations & Transfers',
  description:
    'Configure your stay at Kothi 11 (Sample Demo), calculate seasonal pavilion tariffs, and coordinate transfers from Jhansi Junction, Gwalior, or Khajuraho.',
};

export default function HotelContactPage() {
  const whatsappHref = buildWhatsAppLink(
    RIVERHOUSE_DATA.whatsappNumber,
    `Namaste ${RIVERHOUSE_DATA.brand}, I would like to speak with the Sample Town reservations desk regarding an upcoming stay.`,
  );

  return (
    <div className="bg-[#0B1A1E] pt-16 pb-24 md:pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="max-w-3xl border-b border-[#F3ECE1]/14 pb-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D49542] uppercase">
            Reservations & Transfers · {RIVERHOUSE_DATA.coordinates}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-hotel-display)] text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.08] tracking-[0.04em] text-[#F3ECE1]">
            Speak Directly With Our Sample Town Desk
          </h1>
          <p className="mt-4 max-w-[58ch] font-[family-name:var(--font-hotel-serif)] text-xl italic leading-relaxed text-[#B7C3C2]">
            Select your pavilion, nights, and meal plan below to receive a live tariff estimate,
            log an inquiry reference, or message General Manager Devendra Bundela’s desk directly.
          </p>
        </header>

        {/* Interactive Reservation Inquiry Form wrapped in Suspense for useSearchParams */}
        <section className="mt-12">
          <Suspense fallback={<ReservationInquiryForm />}>
            <ContactFormWithParams />
          </Suspense>
        </section>

        {/* Direct Desk Channels & Rail/Air Connections */}
        <section className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-6 sm:p-8 lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D49542] uppercase">
              Direct Channels
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl text-[#F3ECE1]">
              {RIVERHOUSE_DATA.brand}
            </h2>

            <ul className="mt-6 space-y-4 text-sm text-[#B7C3C2]">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#D49542]" aria-hidden="true" />
                <span>{RIVERHOUSE_DATA.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-[#D49542]" aria-hidden="true" />
                <a
                  href={RIVERHOUSE_DATA.phoneHref}
                  className="text-[#F3ECE1] transition-colors hover:text-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
                >
                  {RIVERHOUSE_DATA.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-[#D49542]" aria-hidden="true" />
                <a
                  href={`mailto:${RIVERHOUSE_DATA.email}`}
                  className="text-[#F3ECE1] transition-colors hover:text-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
                >
                  {RIVERHOUSE_DATA.email}
                </a>
              </li>
            </ul>

            <p className="mt-6 border-t border-[#F3ECE1]/12 pt-4 text-xs leading-relaxed text-[#B7C3C2]">
              {RIVERHOUSE_DATA.deskHours}
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D49542] px-6 text-xs font-bold tracking-[0.14em] text-[#0B1A1E] uppercase transition-colors hover:bg-[#E1A658] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE1]"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Reservations Desk</span>
            </a>
          </div>

          <div className="rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-[#F3ECE1]/12 pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D49542] uppercase">
                  Getting Here
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-hotel-display)] text-2xl text-[#F3ECE1]">
                  Rail & Air Connections to Sample Town
                </h2>
              </div>
              <TrainFront size={20} className="shrink-0 text-[#D49542]" aria-hidden="true" />
            </div>

            <div className="mt-6 divide-y divide-[#F3ECE1]/12">
              {RIVERHOUSE_DATA.travelConnections.map((conn) => (
                <div key={conn.hub} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-hotel-display)] text-lg text-[#F3ECE1]">
                      {conn.hub}
                    </h3>
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#D49542] uppercase tabular-nums">
                      {conn.distance} · {conn.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#B7C3C2]">{conn.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
