import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { CoachingCounsellingForm } from '@/components/coaching/CoachingCounsellingForm';
import { DocumentaryFrame } from '@/components/coaching/DocumentaryFrame';

export const metadata: Metadata = {
  title: 'Contact & Kota Campus Desk',
  description:
    'Visit Sankhya 96 Institute at Academic Block C-14, Indraprastha Industrial Area, Kota, Rajasthan 324005 or reach the admissions desk at +91 98000 00108.',
};

export default function CoachingContactPage() {
  const whatsappHref = buildWhatsAppLink(
    COACHING_DATA.brand.whatsappNumber,
    'Hello Sankhya 96 Institute, I would like directions to Academic Block C-14, Indraprastha Industrial Area, Kota and details for a campus visit.',
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b-2 border-[#0B192C] pb-6">
        <p className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.14em] text-[#123F7A] uppercase">
          KOTA CAMPUS · ADMISSIONS &amp; PARENT DESK
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coach-display)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0B192C]">
          Visit Academic Block C-14, Kota
        </h1>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#445368] sm:text-base">
          Parents and students are welcome to tour our 36-seat lecture halls,
          CBT testing lab, and silent reading room in Indraprastha Industrial
          Area before taking the S96-SAT scholarship exam.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-[#0B192C]/20 bg-white p-6">
            <h2 className="font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
              Direct Campus Coordinates
            </h2>
            <dl className="mt-5 space-y-4 text-sm text-[#445368]">
              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                    Campus Address
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#0B192C]">
                    {COACHING_DATA.brand.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={17}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                    Admissions Helpline
                  </dt>
                  <dd className="mt-0.5 font-[family-name:var(--font-coach-mono)] font-semibold text-[#0B192C] tabular-nums">
                    <a
                      href={COACHING_DATA.brand.phoneHref}
                      className="hover:text-[#123F7A] hover:underline"
                    >
                      {COACHING_DATA.brand.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                    Official Email
                  </dt>
                  <dd className="mt-0.5 font-[family-name:var(--font-coach-mono)] font-semibold text-[#0B192C]">
                    <a
                      href={`mailto:${COACHING_DATA.brand.email}`}
                      className="hover:text-[#123F7A] hover:underline"
                    >
                      {COACHING_DATA.brand.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  size={17}
                  className="mt-0.5 shrink-0 text-[#123F7A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#445368] uppercase">
                    Desk Hours
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-[#0B192C]">
                    {COACHING_DATA.brand.deskHours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#0B192C]/15 pt-5">
              <a
                href={COACHING_DATA.brand.phoneHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#0B192C] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#123F7A]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call Desk</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-[#123F7A] bg-white px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#123F7A] uppercase transition-colors hover:bg-[#EAF0F8]"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <DocumentaryFrame
            src="/assets/coaching/library-study.jpg"
            alt="Academic Block C-14 reading room and student desk area in Kota"
            caption="ACADEMIC BLOCK C-14 · INDRAPRASTHA INDUSTRIAL AREA"
            indexLabel="KOTA 324005"
            preload
          />
        </div>

        <div className="border-2 border-[#0B192C] bg-white p-6 sm:p-8 lg:col-span-7">
          <CoachingCounsellingForm heading="Schedule a Campus Visit, Demo Class or S96-SAT" />
        </div>
      </div>
    </div>
  );
}
