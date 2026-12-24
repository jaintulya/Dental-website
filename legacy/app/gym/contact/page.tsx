import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { ContactFormClient } from '@/components/gym/ContactFormClient';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export const metadata: Metadata = {
  title: 'Contact & Free Assessment',
  description:
    'Book your free 45-minute 1-on-1 strength assessment at Loha 14 Barbell Club, Foundry Lane, Sector C (Sample).',
};

export default function GymContactPage() {
  const whatsappUrl = buildWhatsAppLink(
    GYM_DATA.whatsappNumber,
    'Hi Loha 14 Barbell Club, I would like to book a Free Strength Assessment at Foundry Lane, Sector C (Sample).'
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <header className="border-b border-[#F4F3EE]/14 pb-10">
        <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
          {'06 // BAY 14 FLOOR DESK'}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.92] tracking-[0.02em] text-[#F4F3EE] uppercase">
          CLAIM YOUR FREE ASSESSMENT
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#9EA3AE] sm:text-[16px]">
          Walk the calibrated floor, test the racks, and review your training goals with our coaches
          before committing to any membership tier.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-5 border border-[#F4F3EE]/14 bg-[#141518] p-6">
            <div className="flex items-start gap-3">
              <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#FF521B]" />
              <div>
                <p className="font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase">
                  WAREHOUSE ADDRESS
                </p>
                <p className="mt-1 text-sm font-medium text-[#F4F3EE]">{GYM_DATA.address}</p>
                <p className="mt-0.5 font-[family-name:var(--font-gym-mono)] text-xs text-[#9EA3AE]">
                  {GYM_DATA.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#F4F3EE]/10 pt-4">
              <Clock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#FF521B]" />
              <div>
                <p className="font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase">
                  OPERATING HOURS
                </p>
                <p className="mt-1 text-sm text-[#F4F3EE]">{GYM_DATA.hoursShort}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#F4F3EE]/10 pt-4">
              <Phone size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#FF521B]" />
              <div>
                <p className="font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase">
                  FLOOR DESK PHONE
                </p>
                <a
                  href={GYM_DATA.phoneHref}
                  className="mt-1 block font-[family-name:var(--font-gym-mono)] text-sm text-[#F4F3EE] hover:text-[#FF521B]"
                >
                  {GYM_DATA.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#F4F3EE]/10 pt-4">
              <Mail size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#FF521B]" />
              <div>
                <p className="font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase">
                  EMAIL
                </p>
                <a
                  href={`mailto:${GYM_DATA.email}`}
                  className="mt-1 block font-[family-name:var(--font-gym-mono)] text-xs text-[#F4F3EE] hover:text-[#FF521B]"
                >
                  {GYM_DATA.email}
                </a>
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[50px] w-full items-center justify-center gap-2 border border-[#FF521B] bg-[#09090B] px-5 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] text-[#FF521B] uppercase transition-colors hover:bg-[#FF521B] hover:text-[#09090B]"
          >
            <span>Direct WhatsApp Floor Desk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="border border-[#F4F3EE]/14 bg-[#141518] p-8 font-[family-name:var(--font-gym-mono)] text-xs text-[#9EA3AE] uppercase">
                Loading assessment desk...
              </div>
            }
          >
            <ContactFormClient />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
