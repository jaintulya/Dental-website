import type { Metadata } from 'next';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Reservations | Aura Kitchen & Courtyard',
  description:
    'Request an evening courtyard table, chef’s fire counter seat, or private glasshouse pavilion dinner in Bodakdev.',
};

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sindhu+Bhavan+Road+Bodakdev+Ahmedabad';

export default function RestaurantReservationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
            04 / Host Desk
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#231914]">
            Book a Courtyard Table
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B5B51]">
            Lunch and dinner reservations for parties of 2 to 14 guests, with
            dedicated Jain dietary preparation available upon advance note.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#231914]/15 pt-6 text-sm text-[#231914]">
            <div className="flex items-start gap-3">
              <MapPin
                size={17}
                className="mt-0.5 shrink-0 text-[#B84326]"
                aria-hidden="true"
              />
              <span>{RESTAURANT_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                size={17}
                className="mt-0.5 shrink-0 text-[#B84326]"
                aria-hidden="true"
              />
              <span>{RESTAURANT_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={RESTAURANT_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#231914]/25 px-5 py-2.5 text-xs font-bold tracking-wider text-[#231914] uppercase hover:bg-[#F0E8DA]"
            >
              <Phone size={14} aria-hidden="true" />
              <span>{RESTAURANT_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                RESTAURANT_DATA.whatsappNumber,
                'Hello Aura Kitchen, I would like to reserve dinner seating.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3F5E45] px-5 py-2.5 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:bg-[#314B36]"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#231914]/20 px-4 py-2.5 text-xs font-bold tracking-wider text-[#6B5B51] uppercase hover:text-[#231914]"
            >
              <span>Maps</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#231914]/15 bg-[#F0E8DA]/75 p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={RESTAURANT_DATA.brand}
            whatsappNumber={RESTAURANT_DATA.whatsappNumber}
            submitLabel="Request Table Reservation"
            selectLabel="Preferred Dining Zone"
            options={RESTAURANT_DATA.seatingZones.map((z) => ({
              label: `${z.name} — ${z.capacity}`,
              value: z.name,
            }))}
            secondaryFieldLabel="Guests, Date & Time"
            secondaryFieldPlaceholder="e.g. 6 Guests · Sunday 8:00 PM · Courtyard"
            theme="light"
            buttonClassName="bg-[#B84326] text-[#FAF6EE] hover:bg-[#9A351C] rounded-full uppercase tracking-wider text-xs font-bold"
          />
        </div>
      </div>
    </div>
  );
}
