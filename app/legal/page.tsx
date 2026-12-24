import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { AGENCY_BRAND } from '@/data/ecosystem';

export const metadata: Metadata = {
  title: 'Sample Data Notice & Privacy — Website Portfolio',
  description:
    'Portfolio disclaimer for fictional sample businesses, RERA/medical/exam illustrations, DPDP Act 2023 privacy summary, and terms of use.',
  alternates: {
    canonical: '/legal',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] px-5 py-14 text-[#111110] sm:px-8 lg:px-12">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#111110] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Website Portfolio</span>
        </Link>

        <header className="mt-8 border-b border-[#111110]/12 pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#5E5C57] uppercase">
            Legal &amp; Disclosure · Updated December 2026
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-showcase-serif)] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.02em]">
            Sample Data Notice, Privacy &amp; Terms
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#4B4A46]">
            Plain-English transparency covering how this portfolio works and what
            is replaced when a client launches a live production website.
          </p>
        </header>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-[#2B2A27]">
          <section>
            <h2 className="text-lg font-bold text-[#111110]">
              1. Fictional Sample Brands &amp; Illustrative Data
            </h2>
            <p className="mt-2.5">
              All 12 standalone websites displayed in this showcase
              (<code>/dentist</code> through <code>/event-planner</code>) are
              design demonstrations built with <strong>fictional brand names</strong>,
              illustrative addresses, placeholder phone numbers
              (<code>+91 98000 00101</code>–<code>00112</code>), sample{' '}
              <code>.sample.in</code> email addresses, and sample pricing, menus,
              schedules, RERA identifiers, clinical procedures, and academic rank
              tables.
            </p>
            <p className="mt-2.5">
              Any resemblance to real-world businesses, practitioners, properties,
              or individuals is purely coincidental. Nothing shown inside the
              sample websites constitutes medical advice, financial/loan advice,
              legal title verification, RERA solicitation, or guaranteed academic
              outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111110]">
              2. Privacy Notice (India DPDP Act 2023)
            </h2>
            <ul className="mt-2.5 list-disc space-y-2 pl-5">
              <li>
                <strong>No tracking cookies or ad pixels:</strong> This portfolio
                does not set advertising cookies, third-party remarketing pixels,
                or sell visitor data.
              </li>
              <li>
                <strong>Frontend-only sample forms:</strong> Interactive booking,
                calculator, and reservation forms inside the 12 sample websites
                run locally in your browser and never store personal data in a
                database. When you tap a WhatsApp button, you voluntarily open{' '}
                <code>wa.me</code> with a pre-filled message under your control.
              </li>
              <li>
                <strong>Enquiry API minimization:</strong> The showcase API
                endpoint validates inputs server-side, applies request limiting,
                and masks contact numbers in logs without storing submissions in a
                persistent database.
              </li>
              <li>
                <strong>Client production launches:</strong> Real client websites
                built from this portfolio receive a dedicated Privacy Policy,
                explicit consent checkboxes for enquiry forms, verified business
                registration/licensing disclosures (e.g., GSTIN, FSSAI, RERA,
                DCI/NMC/AYUSH compliance), and a named grievance contact.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#111110]">
              3. Terms &amp; Intellectual Property
            </h2>
            <p className="mt-2.5">
              Layouts, frontend code, copywriting, and custom-generated visual
              assets in this portfolio are presented solely to evaluate website
              design quality. Do not reuse or redistribute these layouts or
              fictional brand identities without written permission.
            </p>
          </section>

          <section className="border-t border-[#111110]/12 pt-8">
            <h2 className="text-lg font-bold text-[#111110]">
              4. Contact &amp; Grievance Desk
            </h2>
            <p className="mt-2 text-[#4B4A46]">
              For takedown requests, correction notices, or website enquiries:
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href={AGENCY_BRAND.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#111110]/20 bg-white px-4 py-2 text-xs font-semibold text-[#111110] hover:border-[#111110]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{AGENCY_BRAND.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${AGENCY_BRAND.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#111110]/20 bg-white px-4 py-2 text-xs font-semibold text-[#111110] hover:border-[#111110]"
              >
                <Mail size={14} aria-hidden="true" />
                <span>{AGENCY_BRAND.email}</span>
              </a>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
