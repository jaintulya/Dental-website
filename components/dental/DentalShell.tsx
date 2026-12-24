'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import { Calendar, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { dentistClinic } from '@/data/dentist';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { BookingDrawer } from './BookingDrawer';
import { DentalBookingProvider, useDentalBooking } from './DentalBookingContext';

const NAV_ITEMS = [
  { label: 'Overview', href: '/dentist', match: 'exact' as const },
  { label: 'Treatments', href: '/dentist/treatments', match: 'prefix' as const },
  { label: 'Cases', href: '/dentist#cases', match: 'hash' as const },
  { label: 'Doctors', href: '/dentist#doctors', match: 'hash' as const },
  { label: 'Visit', href: '/dentist#visit', match: 'hash' as const },
];

function DentalShellInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { openBooking } = useDentalBooking();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const quickWhatsApp = buildWhatsAppLink(
    dentistClinic.whatsappNumber,
    `Hello ${dentistClinic.brand}, I would like to enquire about an appointment at Navrangpura, Ahmedabad.`,
  );

  function isNavActive(href: string, match: 'exact' | 'prefix' | 'hash') {
    if (match === 'exact') return pathname === href;
    if (match === 'prefix') return pathname.startsWith(href);
    return false;
  }

  return (
    <div className="min-h-screen bg-[#F4F7F5] font-[family-name:var(--font-dental-body)] text-[#0D241E] selection:bg-[#0D241E] selection:text-[#F4F7F5]">
      <a
        href="#dentist-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0D241E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F4F7F5]"
      >
        Skip to main content
      </a>

      {/* Standalone Architectural Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#CCD6D1] bg-[#F4F7F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/dentist"
            className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#135E4B]"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center border border-[#0D241E] bg-[#0D241E] font-[family-name:var(--font-dental-display)] text-sm font-semibold tracking-[-0.03em] text-[#F4F7F5] transition-colors group-hover:border-[#135E4B] group-hover:bg-[#135E4B]"
            >
              {dentistClinic.monogram}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-[family-name:var(--font-dental-display)] text-[17px] font-semibold tracking-[-0.02em] text-[#0D241E]">
                {dentistClinic.brand}
              </span>
              <span className="font-[family-name:var(--font-dental-mono)] text-[10px] uppercase tracking-[0.14em] text-[#425A53]">
                Navrangpura · Ahmedabad
              </span>
            </span>
          </Link>

          <nav
            aria-label="Mint & Enamel primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.href, item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#135E4B] ${
                    active
                      ? 'text-[#135E4B] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-[#135E4B]'
                      : 'text-[#425A53] hover:text-[#0D241E]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={dentistClinic.phoneHref}
              className="hidden items-center gap-1.5 font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#425A53] tabular-nums transition-colors hover:text-[#0D241E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#135E4B] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {dentistClinic.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex min-h-11 items-center gap-2 bg-[#135E4B] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D4738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Chair</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mint-enamel-mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#CCD6D1] bg-[#FFFFFF] text-[#0D241E] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mint-enamel-mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-[#CCD6D1] bg-[#F4F7F5] px-5 py-4 lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.href, item.match);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`block min-h-11 py-2.5 text-base font-medium ${
                        active ? 'text-[#135E4B]' : 'text-[#0D241E]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main id="dentist-main" className="pb-20 md:pb-0">
        {children}
      </main>

      {/* Grounded Footer */}
      <footer className="border-t border-[#CCD6D1] bg-[#E6ECE9] text-[#0D241E]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center bg-[#0D241E] font-[family-name:var(--font-dental-display)] text-xs font-semibold text-[#F4F7F5]"
                >
                  {dentistClinic.monogram}
                </span>
                <p className="font-[family-name:var(--font-dental-display)] text-xl font-medium tracking-[-0.02em]">
                  {dentistClinic.brand}
                </p>
              </div>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-[#425A53]">
                {dentistClinic.tagline} Led by Dr. Nalin Deshmukh (MDS
                Prosthodontics) &amp; Dr. Kavya Deshmukh (MDS Endodontics).
              </p>
              <p className="mt-4 font-[family-name:var(--font-dental-mono)] text-xs uppercase tracking-[0.12em] text-[#425A53]">
                {dentistClinic.fullAddress}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#425A53]">
                Practice
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/dentist"
                    className="text-[#0D241E] hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                  >
                    Overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dentist/treatments"
                    className="text-[#0D241E] hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                  >
                    Treatments &amp; ₹ Ledger
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dentist#cases"
                    className="text-[#0D241E] hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                  >
                    Clinical Cases
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dentist#doctors"
                    className="text-[#0D241E] hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                  >
                    Founding Specialists
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#425A53]">
                Direct Desk
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={dentistClinic.phoneHref}
                    className="font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#0D241E] tabular-nums hover:text-[#135E4B]"
                  >
                    {dentistClinic.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${dentistClinic.email}`}
                    className="text-[#0D241E] hover:text-[#135E4B]"
                  >
                    {dentistClinic.email}
                  </a>
                </li>
                <li>
                  <a
                    href={quickWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#135E4B] hover:underline underline-offset-4"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Appointment Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#CCD6D1] pt-6 font-[family-name:var(--font-dental-mono)] text-[11px] text-[#425A53] sm:flex-row sm:items-center">
            <p>© 2026 {dentistClinic.brand}. All rights reserved.</p>
            <p>Class-B 134°C Sterilization · E-3 Quarter, Bhopal</p>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#CCD6D1] bg-[#F4F7F5]/95 backdrop-blur-md md:hidden">
        <a
          href={dentistClinic.phoneHref}
          className="flex min-h-14 items-center justify-center gap-1.5 border-r border-[#CCD6D1] text-xs font-semibold text-[#0D241E]"
        >
          <Phone className="h-4 w-4 text-[#135E4B]" aria-hidden="true" />
          Call
        </a>
        <a
          href={quickWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center gap-1.5 border-r border-[#CCD6D1] text-xs font-semibold text-[#0D241E]"
        >
          <MessageCircle className="h-4 w-4 text-[#135E4B]" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex min-h-14 items-center justify-center gap-1.5 bg-[#135E4B] text-xs font-semibold text-[#FFFFFF]"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Book Chair
        </button>
      </div>

      <BookingDrawer />
    </div>
  );
}

export function DentalShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <DentalBookingProvider>
        <DentalShellInner>{children}</DentalShellInner>
      </DentalBookingProvider>
    </MotionConfig>
  );
}
