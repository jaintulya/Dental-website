import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Schedule Property Visit | Aura Living',
  description:
    'Book an in-person visit with family or request a live room walkthrough over WhatsApp video.',
};

export default function HostelVisitPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold tracking-[0.2em] text-[#E36414] uppercase">
            04 / Warden & Inspection Desk
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-4xl font-bold text-[#0F4C5C] sm:text-5xl">
            Schedule Room Walkthrough
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Outstation families welcome daily between 10 AM and 7:30 PM, or
            book a live WhatsApp video walkthrough before traveling to
            Ahmedabad.
          </p>

          <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#E36414]" />
              <span>{HOSTEL_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-[#E36414]" />
              <span>{HOSTEL_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={HOSTEL_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#0F4C5C] uppercase"
            >
              <Phone size={14} />
              <span>{HOSTEL_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                HOSTEL_DATA.whatsappNumber,
                'Hello Aura Living, I want to arrange a room tour in Vastrapur.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E36414] px-5 py-2.5 text-xs font-bold text-white uppercase hover:bg-[#0F4C5C]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Tour</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={HOSTEL_DATA.brand}
            whatsappNumber={HOSTEL_DATA.whatsappNumber}
            submitLabel="Request Tour Appointment"
            selectLabel="Select Bed Preference"
            options={HOSTEL_DATA.rooms.map((r) => ({
              label: `${r.name} (₹${r.monthlyRentInr.toLocaleString('en-IN')}/mo)`,
              value: r.name,
            }))}
            secondaryFieldLabel="Visit Date & In-person / Video Tour"
            secondaryFieldPlaceholder="e.g. Tomorrow 4 PM · Parents & Student visit"
            theme="light"
            buttonClassName="bg-[#E36414] text-white hover:bg-[#0F4C5C] rounded-xl uppercase tracking-wider text-xs font-bold"
          />
        </div>
      </div>
    </div>
  );
}
