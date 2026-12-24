import type { Metadata } from 'next';
import { Check, MapPin, Phone } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';
import { SpaBookingClientWrapper } from '@/components/spa/SpaBookingClientWrapper';

export const metadata: Metadata = {
  title: 'Reserve a Ritual',
  description:
    'Book a 60, 90, or 120-minute Ayurvedic or thermal bathhouse sitting at Neer & Clay, Plot 08, Forest Park Botanical Lane, Sample District.',
};

export default function SpaBookingPage() {
  return (
    <>
      <section className="bg-[#1B241E] text-[#F3EFE8] py-16 sm:py-22 border-b border-[#F3EFE8]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C98A63]">
            By Appointment Only · Forest Park
          </p>
          <h1 className="font-[family-name:var(--font-spa-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.08] tracking-[0.02em] uppercase text-[#F3EFE8]">
            Reserve Your Sanctuary Sitting
          </h1>
          <p className="font-[family-name:var(--font-spa-serif)] italic text-xl text-[#B9C2BA] max-w-2xl leading-relaxed">
            Compose your preferred ritual, sitting duration, and practitioner below. Sanctuary Hostess Pallavi Das confirms every room personally via WhatsApp or telephone.
          </p>
        </div>
      </section>

      <section className="bg-[#E7E0D3] text-[#1E2520] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <SpaBookingClientWrapper />
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-2xl border border-[#1E2520]/15 bg-[#F2EDE4] p-7 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                Before You Arrive
              </p>
              <ul className="space-y-3 text-sm text-[#1E2520]">
                {SPA_DATA.etiquetteStandards.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 text-[#8C4A27] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1E2520]/15 bg-[#1B241E] text-[#F3EFE8] p-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C98A63]">
                Forest Park Sanctuary Desk
              </p>
              <p className="flex items-start gap-2.5 text-sm text-[#F3EFE8] leading-relaxed">
                <MapPin className="h-4 w-4 text-[#C98A63] shrink-0 mt-1" aria-hidden="true" />
                <span>{SPA_DATA.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-[#B9C2BA]">
                <Phone className="h-4 w-4 text-[#C98A63] shrink-0" aria-hidden="true" />
                <a href={SPA_DATA.phoneHref} className="text-[#F3EFE8] hover:text-[#C98A63]">
                  {SPA_DATA.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#B9C2BA] pt-2 border-t border-[#F3EFE8]/12">
                {SPA_DATA.hours} · {SPA_DATA.lastSitting}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
