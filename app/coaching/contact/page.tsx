import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export const metadata: Metadata = {
  title: 'Academic Counselling Desk | Aura Academy',
  description:
    'Book a student counselling visit and attend a live demo session in Navrangpura, Ahmedabad.',
};

export default function CoachingContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
            05 / Navrangpura Campus
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#0F2447] sm:text-5xl">
            Book Academic Counselling
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Meet our faculty coordinator in Navrangpura with student term
            reports to pick the right foundation or entrance pace.
          </p>

          <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#0D9488]" />
              <span>{COACHING_DATA.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-[#0D9488]" />
              <span>{COACHING_DATA.hours}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={COACHING_DATA.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#0F2447] uppercase"
            >
              <Phone size={14} />
              <span>{COACHING_DATA.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppLink(
                COACHING_DATA.whatsappNumber,
                'Hello Aura Academy, I would like batch schedules & demo class details.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F2447] px-5 py-2.5 text-xs font-bold text-white uppercase hover:bg-[#D97706]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <ShowcaseEnquiryForm
            businessName={COACHING_DATA.brand}
            whatsappNumber={COACHING_DATA.whatsappNumber}
            submitLabel="Request Demo Class"
            selectLabel="Track of Interest"
            options={COACHING_DATA.courses.map((c) => ({
              label: `${c.title} (${c.targetClass})`,
              value: c.title,
            }))}
            secondaryFieldLabel="Student Name, Current Class & Board"
            secondaryFieldPlaceholder="e.g. Entering Class 11 CBSE"
            theme="light"
            buttonClassName="bg-[#0F2447] text-white hover:bg-[#D97706] uppercase tracking-wider text-xs font-bold"
          />
        </div>
      </div>
    </div>
  );
}
