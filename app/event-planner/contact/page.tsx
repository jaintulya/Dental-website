import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ConsultationForm } from '@/components/event-planner/ConsultationForm';
import { TEAM_DIRECTORS, ZAROKAAR_BRAND } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export const metadata: Metadata = {
  title: 'Private Date & Venue Consultation',
  description:
    'Book a private wedding or gala consultation at Zarokaar Celebrations, Atrium 03, Shamla Hills Heritage Enclave, Bhopal.',
};

export default function ContactPage() {
  const directWhatsapp = buildWhatsAppLink(
    ZAROKAAR_BRAND.whatsappNumber,
    'Namaste Zarokaar Celebrations, I would like to schedule a private consultation at your Shamla Hills atelier.'
  );

  return (
    <div className="bg-[#FBF7F0]">
      {/* Royal Burgundy Header */}
      <section className="border-b border-[#D4A84F]/25 bg-[#220C10] py-16 text-[#FAF3E8] sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D4A84F] uppercase">
            {ZAROKAAR_BRAND.seasonDocket}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-events-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.06] text-[#FAF3E8]">
            Private Date &amp; Venue Consultation
          </h1>
          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.78] text-[#D7C3C6]">
            Submit your celebration brief below to check director availability for
            Winter–Spring 2026–27 and arrange a private briefing at our Shamla Hills
            atelier.
          </p>
        </div>
      </section>

      {/* Main Split: Form + Studio Coordinates */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Consultation Form */}
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>

          {/* Studio Coordinates & Directors */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="border border-[#D4A84F]/35 bg-[#220C10] p-7 text-[#FAF3E8] sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4A84F] uppercase">
                Atelier Coordinates
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-events-display)] text-2xl text-[#FAF3E8]">
                {ZAROKAAR_BRAND.name}
              </h2>

              <ul className="mt-6 space-y-4 text-sm text-[#FAF3E8]">
                <li className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#D4A84F]"
                    aria-hidden="true"
                  />
                  <span className="text-[#D7C3C6]">{ZAROKAAR_BRAND.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone
                    size={16}
                    className="shrink-0 text-[#D4A84F]"
                    aria-hidden="true"
                  />
                  <a
                    href={ZAROKAAR_BRAND.phoneHref}
                    className="transition hover:text-[#D4A84F]"
                  >
                    {ZAROKAAR_BRAND.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail
                    size={16}
                    className="shrink-0 text-[#D4A84F]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${ZAROKAAR_BRAND.email}`}
                    className="transition hover:text-[#D4A84F]"
                  >
                    {ZAROKAAR_BRAND.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    size={16}
                    className="mt-0.5 shrink-0 text-[#D4A84F]"
                    aria-hidden="true"
                  />
                  <span className="text-[#D7C3C6]">
                    {ZAROKAAR_BRAND.studioHours}
                  </span>
                </li>
              </ul>

              <div className="mt-7">
                <a
                  href={directWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#D4A84F] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8]"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Direct WhatsApp Desk</span>
                </a>
              </div>
            </div>

            <div className="border border-[#7A2032]/20 bg-[#F2EAE0] p-7">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2032] uppercase">
                Your Consultation Directors
              </p>
              <ul className="mt-5 divide-y divide-[#7A2032]/15">
                {TEAM_DIRECTORS.map((director) => (
                  <li key={director.name} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-[family-name:var(--font-events-display)] text-lg text-[#1F1315]">
                      {director.name}
                    </p>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#7A2032] uppercase">
                      {director.role}
                    </p>
                    <p className="mt-1 text-xs text-[#5E4A4E]">{director.focus}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
