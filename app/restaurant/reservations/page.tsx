import type { Metadata } from 'next';
import { Clock, MapPin, Phone } from 'lucide-react';
import { diningSpaces, restaurantInfo } from '@/data/restaurant';
import { ReservationForm } from '@/components/restaurant/ReservationForm';

export const metadata: Metadata = {
  title: 'Reservations',
  description:
    'Book a table at Koyla 09 in Sector D (Sample). Evening dinner Tue–Sun, weekend lunch Sat–Sun, and tasting seatings at 19:00 & 21:30.',
};

export default function RestaurantReservationsPage() {
  return (
    <div className="bg-[#110D0B] py-16 text-[#F5EDE0] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Policy, Hours, Location */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E89B2D]">
                Reservations Desk · {restaurantInfo.neighborhood}
              </p>
              <h1
                className="mt-4 font-[family-name:var(--font-rest-display)] leading-[1.05] tracking-tight text-[#F5EDE0]"
                style={{ fontSize: 'clamp(2.4rem, 4.8vw, 3.85rem)' }}
              >
                Reserve Your Table
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#C4B39D]">
                {restaurantInfo.seatingPolicy}
              </p>
            </div>

            <div className="space-y-5 rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410] p-7 text-sm">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B2D]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5EDE0]">
                    Service Hours
                  </h2>
                  <p className="mt-1.5 text-[#C4B39D]">{restaurantInfo.hoursSummary}</p>
                  <p className="mt-1 text-xs text-[#E89B2D]">
                    Tasting Menu Seatings: {restaurantInfo.tastingSeatings}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#F5EDE0]/10 pt-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B2D]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5EDE0]">
                    Address
                  </h2>
                  <p className="mt-1.5 text-[#C4B39D]">{restaurantInfo.address}</p>
                  <p className="mt-1 text-xs text-[#C4B39D]">
                    Valet parking available at the Sawai Ram Singh Marg gate.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#F5EDE0]/10 pt-5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B2D]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5EDE0]">
                    Direct Desk
                  </h2>
                  <p className="mt-1.5">
                    <a
                      href={restaurantInfo.phoneHref}
                      className="font-semibold text-[#E89B2D] hover:underline"
                    >
                      {restaurantInfo.phone}
                    </a>
                  </p>
                  <p className="mt-1 text-xs text-[#C4B39D]">
                    <a
                      href={`mailto:${restaurantInfo.email}`}
                      className="hover:text-[#F5EDE0] hover:underline"
                    >
                      {restaurantInfo.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410]/60 p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E89B2D]">
                Seating Areas
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {diningSpaces.map((space) => (
                  <li key={space.id} className="border-b border-[#F5EDE0]/10 pb-3 last:border-b-0 last:pb-0">
                    <span className="font-semibold text-[#F5EDE0]">{space.name}</span>
                    <span className="block text-xs text-[#C4B39D]">{space.capacity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Reservation Form */}
          <div className="lg:col-span-7">
            <ReservationForm />
          </div>
        </div>
      </div>
    </div>
  );
}
