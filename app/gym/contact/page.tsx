import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Claim Trial Pass | Aura Iron Club',
  description:
    'Book a guided movement assessment and trial strength session at Aura Iron Club in Prahlad Nagar, Ahmedabad.',
};

export default function GymContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.22em] text-[#C8F135] uppercase">
            05 / Trial & Club Desk
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-5xl text-white sm:text-7xl">
            BOOK A DAY PASS OR WALKTHROUGH
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Come tour the strength floor, meet your coach, and try one coached
            barbell or turf session before signing up for anything.
          </p>

          <div className="mt-8 space-y-5 border-t border-white/15 pt-7 text-sm text-neutral-300">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#C8F135]" />
              <div>
                <p className="font-semibold text-white">Club Address</p>
                <p className="mt-0.5 text-neutral-400">{GYM_DATA.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-[#C8F135]" />
              <div>
                <p className="font-semibold text-white">Floor Hours</p>
                <p className="mt-0.5 text-neutral-400">{GYM_DATA.hours}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={GYM_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:border-[#C8F135]"
            >
              <Phone size={14} />
              <span>{GYM_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                GYM_DATA.whatsappNumber,
                'Hello Aura Iron Club, I want to book a trial pass at Prahlad Nagar.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#C8F135] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#09090B] uppercase hover:bg-white"
            >
              <MessageCircle size={14} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="border border-white/15 bg-[#141417] p-6 sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={GYM_DATA.brand}
            whatsappNumber={GYM_DATA.whatsappNumber}
            submitLabel="Request Trial Session"
            selectLabel="What would you like to book?"
            options={[
              { label: 'Free Trial Strength Assessment', value: 'Free Trial Assessment' },
              { label: 'Open Iron Access Plan', value: 'Open Iron Access' },
              { label: 'Performance All-Access Plan', value: 'Performance All-Access' },
              { label: '1-on-1 Executive Coaching', value: 'Executive Coaching' },
            ]}
            secondaryFieldLabel="Preferred Day & Time"
            secondaryFieldPlaceholder="e.g. Tomorrow 7:00 AM"
            theme="dark"
            buttonClassName="bg-[#C8F135] text-[#09090B] hover:bg-white font-extrabold uppercase tracking-wider text-xs"
          />
        </div>
      </div>
    </div>
  );
}
