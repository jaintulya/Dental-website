import { Suspense } from 'react';
import type { Metadata } from 'next';
import { BookingFlowClient } from '@/components/salon/BookingFlowClient';
import { SALON_DATA } from '@/data/salon';

export const metadata: Metadata = {
  title: 'Reserve a Chair',
  description:
    'Book your haircut, dimensional colour, keratin smoothing, or bridal hair sitting at Kajri Hair House, 14/B Gulmohar Court, Sector B (Sample).',
};

export default function SalonBookingPage() {
  return (
    <div className="bg-[#F2E7E4] text-[#1C1518] pb-24">
      {/* Masthead */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-12 border-b border-[#1C1518]/15">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium mb-3">
            Chair Reservations · {SALON_DATA.neighborhood}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1
              className="lg:col-span-7 text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.04] tracking-[-0.02em] text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              Reserve your <span className="italic font-normal">chair.</span>
            </h1>
            <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#5C5052] max-w-[46ch]">
              Three quiet steps to hold your daylight bay with Zoya Merchant, Tara Sengupta, or
              Devansh Kapoor. Instant docket and WhatsApp confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Step Booking Flow wrapped in Suspense */}
      <section className="max-w-[1380px] mx-auto px-6 lg:px-10 pt-10 md:pt-14">
        <Suspense
          fallback={
            <div className="py-16 text-center text-[13px] uppercase tracking-[0.2em] text-[#5C5052]">
              Loading Reservation Docket…
            </div>
          }
        >
          <BookingFlowClient />
        </Suspense>
      </section>
    </div>
  );
}
