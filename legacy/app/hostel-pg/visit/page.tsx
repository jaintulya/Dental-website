import type { Metadata } from 'next';
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel-pg';
import { VisitBookingFormWithParams } from '@/components/hostel-pg/VisitBookingFormWithParams';

export const metadata: Metadata = {
  title: 'Book Parent or Student Visit',
  description:
    'Schedule an in-person walkthrough or live WhatsApp video tour of Kamra 22 in Sector C, Sample District. Meet Resident Warden Mrs. Sunita Chouhan with zero brokerage.',
};

export default function HostelVisitPage() {
  return (
    <div className="bg-[#F4F1EA] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Cols: Parent Reassurance & Directions */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
              Direct Management Desk · Zero Brokers
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#171A19]">
              Book Your Residence Tour
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#525856] sm:text-base">
              Parents visiting from outside Sample District can also request a live 10-minute WhatsApp video
              walkthrough of the exact open room, washroom, dining lounge, and biometric gate.
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-[#DED8CC] bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#0C6158]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0C6158] uppercase">Address</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#171A19]">
                    {HOSTEL_DATA.brand.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-[#0C6158]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0C6158] uppercase">Walk-in Hours</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#171A19]">
                    {HOSTEL_DATA.brand.visitingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-[#0C6158]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0C6158] uppercase">Parent Helpline</p>
                  <a
                    href={HOSTEL_DATA.brand.phoneHref}
                    className="mt-0.5 block text-sm font-bold text-[#171A19] hover:text-[#0C6158] tabular-nums"
                  >
                    {HOSTEL_DATA.brand.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#525856]">{HOSTEL_DATA.brand.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#EAE5DA] pt-4">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#0C6158]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[#525856]">
                  Hosted directly by Resident Warden{' '}
                  <strong className="text-[#171A19]">Mrs. Sunita Chouhan</strong> and Facility
                  Manager <strong className="text-[#171A19]">Rohit Malviya</strong>. No token
                  amount is required to visit.
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Visit Booking Form (Suspense-wrapped for useSearchParams) */}
          <div className="lg:col-span-7">
            <VisitBookingFormWithParams />
          </div>
        </div>
      </div>
    </div>
  );
}
