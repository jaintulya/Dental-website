import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AUTO_DATA } from '@/data/car-detailing';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Book Studio Bay | Aura Auto Studio',
  description:
    'Reserve a multi-day bay for optical PPF, 9H ceramic coating, or paint correction in Ahmedabad.',
};

export default function AutoBookingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.2em] text-[#E12D39] uppercase">
            04 / Bay Scheduling
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-auto-display)] text-4xl font-bold text-white uppercase sm:text-5xl">
            Schedule Studio Drop-Off
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Let us know your vehicle model, delivery condition, and target film
            or ceramic protection scope.
          </p>

          <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm text-neutral-300">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#E12D39]" />
              <span>{AUTO_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-[#E12D39]" />
              <span>{AUTO_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={AUTO_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-5 py-2.5 text-xs font-bold text-white uppercase"
            >
              <Phone size={14} />
              <span>{AUTO_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                AUTO_DATA.whatsappNumber,
                'Hello Aura Auto Studio, please share PPF/Ceramic slots for my vehicle.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#E12D39] px-5 py-2.5 text-xs font-bold text-white uppercase hover:bg-white hover:text-[#07080B]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Bay Lead</span>
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-[#12141B] p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={AUTO_DATA.brand}
            whatsappNumber={AUTO_DATA.whatsappNumber}
            submitLabel="Confirm Bay Request"
            selectLabel="Select Protection Tier"
            options={AUTO_DATA.packages.map((p) => ({
              label: p.name,
              value: p.name,
            }))}
            secondaryFieldLabel="Vehicle Model & Delivery Week"
            secondaryFieldPlaceholder="e.g. Dark Grey SUV · New showroom delivery Friday"
            theme="dark"
            buttonClassName="bg-[#E12D39] text-white hover:bg-white hover:text-[#07080B] font-bold uppercase tracking-wider text-xs"
          />
        </div>
      </div>
    </div>
  );
}
