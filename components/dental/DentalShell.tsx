'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { siteConfig } from '@/data/site';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const DENTAL_NAV = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Before & After', href: '#results' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Clinic', href: '#clinic' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export const DENTAL_ADDRESS =
  '204 Titanium Heights, Satellite Road, Satellite, Ahmedabad 380015';

export function DentalShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.whatsappMessage,
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FBF9F5] font-[family-name:var(--font-dental-body)] text-[#182625] selection:bg-[#0F6B5E] selection:text-white">
        {/* Utility Strip */}
        <div className="border-b border-[#182625]/10 bg-[#F2EFE8] text-xs text-[#5A6B68]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#182625]">
                <MapPin
                  size={13}
                  className="text-[#0F6B5E]"
                  aria-hidden="true"
                />
                <span>Satellite, Ahmedabad</span>
              </span>
              <span className="hidden items-center gap-1.5 sm:inline-flex">
                <Clock
                  size={13}
                  className="text-[#0F6B5E]"
                  aria-hidden="true"
                />
                <span>{siteConfig.clinic.hoursShort}</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden items-center gap-1.5 text-[#0F6B5E] md:inline-flex">
                <ShieldCheck size={13} aria-hidden="true" />
                <span className="font-medium">
                  Class-B Autoclave Sterilised
                </span>
              </span>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-semibold text-[#182625] transition hover:text-[#0F6B5E]"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Clean Clinical Navbar */}
        <header className="sticky top-0 z-40 border-b border-[#182625]/10 bg-[#FBF9F5]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href="/dentist" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F6B5E] font-[family-name:var(--font-dental-display)] text-lg font-semibold text-white">
                {siteConfig.clinic.shortMark}
              </span>
              <div>
                <span className="block font-[family-name:var(--font-dental-display)] text-lg font-semibold leading-tight tracking-tight text-[#182625]">
                  {siteConfig.clinic.name}
                </span>
                <span className="block text-[11px] font-medium text-[#5A6B68]">
                  Family & Cosmetic Dentistry
                </span>
              </div>
            </Link>

            <nav
              aria-label="Dental primary navigation"
              className="hidden items-center gap-6 lg:flex"
            >
              {DENTAL_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[#5A6B68] transition hover:text-[#0F6B5E]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[42px] items-center gap-1.5 rounded-lg border border-[#182625]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#182625] transition hover:border-[#0F6B5E] hover:text-[#0F6B5E] sm:inline-flex"
              >
                <MessageCircle
                  size={15}
                  className="text-[#0F6B5E]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
              <a
                href="#book"
                className="hidden min-h-[42px] items-center rounded-lg bg-[#0F6B5E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0B554A] sm:inline-flex"
              >
                Book Check-up
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#182625]/15 bg-white text-[#182625] lg:hidden"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {mobileOpen ? (
            <div className="border-t border-[#182625]/10 bg-[#F2EFE8] px-4 py-4 lg:hidden">
              <nav
                aria-label="Dental mobile navigation"
                className="flex flex-col gap-1"
              >
                {DENTAL_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between border-b border-[#182625]/10 px-2 text-sm font-medium text-[#182625]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[#0F6B5E]">→</span>
                  </a>
                ))}
                <a
                  href="#book"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex min-h-[46px] items-center justify-center rounded-lg bg-[#0F6B5E] px-4 text-sm font-semibold text-white"
                >
                  Book Free Check-up
                </a>
              </nav>
            </div>
          ) : null}
        </header>

        <main>{children}</main>

        {/* Footer with NAP */}
        <footer className="border-t border-[#182625]/10 bg-[#182625] py-14 pb-28 text-[#D8DFDD] md:pb-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F6B5E] font-[family-name:var(--font-dental-display)] text-lg font-semibold text-white">
                    {siteConfig.clinic.shortMark}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-dental-display)] text-xl font-semibold text-white">
                      {siteConfig.clinic.name}
                    </p>
                    <p className="text-xs text-[#9FB0AC]">
                      {siteConfig.clinic.established}
                    </p>
                  </div>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B9C7C4]">
                  Gentle, painless family and cosmetic dentistry in Satellite,
                  Ahmedabad. Transparent written treatment plans and hospital-grade
                  Class-B autoclave sterilisation.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#C97A5B] hover:text-[#F6D5C7]"
                  >
                    <Phone size={14} aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F6B5E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#138172]"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-3">
                <h2 className="font-[family-name:var(--font-dental-display)] text-xs font-semibold tracking-[0.14em] text-[#C97A5B] uppercase">
                  Quick Links
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {DENTAL_NAV.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-[#C8D4D1] transition hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4">
                <h2 className="font-[family-name:var(--font-dental-display)] text-xs font-semibold tracking-[0.14em] text-[#C97A5B] uppercase">
                  Clinic Address & Hours
                </h2>
                <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#D8DFDD]">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#C97A5B]"
                    aria-hidden="true"
                  />
                  <span>{DENTAL_ADDRESS}</span>
                </p>
                <p className="mt-3 flex items-start gap-2.5 text-sm text-[#B9C7C4]">
                  <Clock
                    size={16}
                    className="mt-0.5 shrink-0 text-[#C97A5B]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.clinic.hoursDetail}</span>
                </p>
                <a
                  href={siteConfig.clinic.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-semibold text-[#C97A5B] underline underline-offset-4 hover:text-white"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#9FB0AC] sm:flex-row">
              <span>
                © 2026 {siteConfig.clinic.name} · Satellite, Ahmedabad
              </span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-white"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </footer>

        {/* Sticky Mobile Call / WhatsApp Bar */}
        <div className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#182625]/15 bg-[#FBF9F5]/95 p-2.5 backdrop-blur-md md:hidden">
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#182625]/20 bg-white px-4 text-sm font-semibold text-[#182625]"
            >
              <Phone size={16} className="text-[#0F6B5E]" aria-hidden="true" />
              <span>Call Clinic</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0F6B5E] px-4 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
