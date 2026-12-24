import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { TARMAC_BRAND } from '@/data/car-detailing';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { BayBookingForm } from '@/components/car-detailing/BayBookingForm';

export const metadata: Metadata = {
  title: 'Book Bay 04',
  description:
    'Reserve a paint inspection, 2-Stage Paint Correction, 9H Ceramic Shield, or 200 µm PPF slot at Micron Lab, Gomti Nagar Extension, Sample District.',
};

function BookingFormFallback() {
  return (
    <div className="rounded-2xl border border-white/15 bg-[#13161C] p-8 font-[family-name:var(--font-auto-mono)] text-xs text-[#9DA4B0]">
      Initializing Bay 04 intake ledger...
    </div>
  );
}

export default function CarDetailingBookingPage() {
  const directWhatsApp = buildWhatsAppLink(
    TARMAC_BRAND.whatsappNumber,
    'Hi Micron Lab, I want to check Bay 04 availability for a paint inspection (Sample Demo).'
  );

  return (
    <div className="bg-[#090A0D] pt-10 pb-20 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.22em] uppercase text-[#F05252]">
            Bay 04 Scheduling Desk
          </p>
          <h1
            className="mt-3 font-[family-name:var(--font-auto-display)] font-bold tracking-[-0.02em] uppercase text-[#F4F5F7]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.85rem)', lineHeight: 0.98 }}
          >
            Reserve Your Enclosed Bay Slot
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9DA4B0]">
            Complete the intake form below to generate an instant Bay 04 job card and pre-filled
            WhatsApp confirmation with Bay Operations Manager Pratik Srivastava.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense fallback={<BookingFormFallback />}>
              <BayBookingForm />
            </Suspense>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-white/12 bg-[#13161C] p-6">
              <p className="font-[family-name:var(--font-auto-mono)] text-[11px] font-medium tracking-[0.2em] uppercase text-[#F05252]">
                Bay Coordinates
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-lg font-bold uppercase text-[#F4F5F7]">
                {TARMAC_BRAND.name}
              </h2>

              <div className="mt-4 space-y-3.5 text-sm text-[#9DA4B0]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F05252]" />
                  <span>{TARMAC_BRAND.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F05252]" />
                  <span>{TARMAC_BRAND.hours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F05252]" />
                  <a
                    href={TARMAC_BRAND.phoneHref}
                    className="font-[family-name:var(--font-auto-mono)] text-[#F4F5F7] hover:text-[#F05252]"
                  >
                    {TARMAC_BRAND.phoneDisplay}
                  </a>
                </p>
              </div>

              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#090A0D] px-5 py-3 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F5F7] transition-colors hover:border-[#F05252]/60"
              >
                <MessageCircle className="h-4 w-4 text-[#F05252]" />
                <span>Direct WhatsApp Desk</span>
              </a>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#13161C] p-6">
              <p className="flex items-center gap-2 font-[family-name:var(--font-auto-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#F05252]">
                <ShieldCheck className="h-4 w-4" />
                <span>What Happens at Intake</span>
              </p>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#9DA4B0]">
                <li>1. 20-minute ultrasonic paint thickness audit (42 points).</li>
                <li>2. Scangrip CRI+ LED defect walkaround with Armaan Siddiqui.</li>
                <li>3. Written bay schedule &amp; fixed ₹ quote before work begins.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
