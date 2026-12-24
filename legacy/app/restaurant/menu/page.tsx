import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { restaurantInfo } from '@/data/restaurant';
import { MenuLedger } from '@/components/restaurant/MenuLedger';

export const metadata: Metadata = {
  title: 'Seasonal Menu',
  description:
    'Explore wood-fired small plates, brass handi mains, regional breads & ferments, seven-course tasting menus, and zero-proof elixirs at Koyla 09.',
};

export default function RestaurantMenuPage() {
  return (
    <div className="bg-[#110D0B] py-16 text-[#F5EDE0] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <header className="mb-14 max-w-3xl border-b border-[#F5EDE0]/12 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E89B2D]">
            {restaurantInfo.editionStrip}
          </p>
          <h1
            className="mt-4 font-[family-name:var(--font-rest-display)] leading-[1.04] tracking-tight text-[#F5EDE0]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}
          >
            The Seasonal Hearth Menu
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#C4B39D]">
            Cooked exclusively over seasoned babul and khejri embers. All prices are in Indian
            Rupees (₹) and exclude applicable taxes. Please inform your host of Jain or allergen
            preferences when reserving.
          </p>
        </header>

        <MenuLedger initialCategory="all" showAllOption={true} />

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E89B2D]/30 bg-[#1B1410] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E89B2D]">
              Tasting Seatings · {restaurantInfo.tastingSeatings}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0] sm:text-3xl">
              Planning the Seven-Course Hearth Tasting?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#C4B39D]">
              Both our omnivore and Desert Harvest vegetarian tasting menus are served for the
              whole table at 19:00 and 21:30.
            </p>
          </div>
          <Link
            href="/restaurant/reservations"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E89B2D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#110D0B] transition-colors hover:bg-[#ECA948]"
          >
            <span>Reserve Tasting Table</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
