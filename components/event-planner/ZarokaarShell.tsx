'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import { Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { ZAROKAAR_BRAND } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const LEFT_NAV = [
  { href: '/event-planner/portfolio', label: 'Portfolio' },
  { href: '/event-planner/services', label: 'Services' },
] as const;

const RIGHT_NAV = [
  { href: '/event-planner/packages', label: 'Packages' },
  { href: '/event-planner/contact', label: 'Consultation' },
] as const;

const ALL_NAV = [...LEFT_NAV, ...RIGHT_NAV];

export function ZarokaarShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    ZAROKAAR_BRAND.whatsappNumber,
    'Namaste Velvet Marigold, I would like to inquire about date availability for an upcoming celebration in Ahmedabad.'
  );

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF7F0] text-[#1F1315] antialiased selection:bg-[#D4A84F] selection:text-[#220C10]">
        {/* Split-Centre Editorial Couture Header */}
        <header className="sticky top-0 z-50 border-b border-[#D4A84F]/25 bg-[#220C10]/95 backdrop-blur-md">
          <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-10">
            {/* Left Desktop Links */}
            <nav
              aria-label="Primary Left Navigation"
              className="hidden items-center gap-8 md:flex"
            >
              {LEFT_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F] ${
                      active
                        ? 'text-[#D4A84F]'
                        : 'text-[#FAF3E8] hover:text-[#D4A84F]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute right-0 bottom-0 left-0 h-[1px] bg-[#D4A84F]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Left Monogram Badge */}
            <div className="flex items-center md:hidden">
              <span className="inline-flex h-9 w-9 items-center justify-center border border-[#D4A84F]/50 font-[family-name:var(--font-events-display)] text-xs tracking-[0.14em] text-[#D4A84F]">
                {ZAROKAAR_BRAND.monogram}
              </span>
            </div>

            {/* Centered Wordmark — Links strictly to /event-planner */}
            <Link
              href="/event-planner"
              onClick={() => setMobileOpen(false)}
              className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
            >
              <span className="font-[family-name:var(--font-events-display)] text-xl tracking-[0.26em] text-[#FAF3E8] transition-colors group-hover:text-[#D4A84F] sm:text-2xl">
                {ZAROKAAR_BRAND.shortName}
              </span>
              <span className="mt-0.5 text-[9px] font-medium tracking-[0.32em] text-[#D7C3C6] uppercase">
                CELEBRATIONS · AHMEDABAD
              </span>
            </Link>

            {/* Right Desktop Links */}
            <nav
              aria-label="Primary Right Navigation"
              className="hidden items-center justify-end gap-8 md:flex"
            >
              {RIGHT_NAV.map((item) => {
                const active = isActive(item.href);
                const isConsult = item.href === '/event-planner/contact';
                if (isConsult) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex min-h-[40px] items-center border border-[#D4A84F] bg-[#D4A84F] px-5 py-2 text-[11px] font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8] hover:border-[#FAF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3E8]"
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F] ${
                      active
                        ? 'text-[#D4A84F]'
                        : 'text-[#FAF3E8] hover:text-[#D4A84F]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute right-0 bottom-0 left-0 h-[1px] bg-[#D4A84F]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Drawer Trigger */}
            <div className="flex justify-end md:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="zarokaar-mobile-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#D4A84F]/40 text-[#FAF3E8] transition hover:border-[#D4A84F] hover:text-[#D4A84F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div
              id="zarokaar-mobile-drawer"
              className="border-t border-[#D4A84F]/25 bg-[#220C10] px-6 py-6 md:hidden"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#D4A84F]/15">
                {ALL_NAV.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`py-4 text-xs font-semibold tracking-[0.24em] uppercase ${
                        active ? 'text-[#D4A84F]' : 'text-[#FAF3E8]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-5 flex flex-col gap-3 border-t border-[#D4A84F]/20 pt-5">
                <a
                  href={ZAROKAAR_BRAND.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#D4A84F]/50 px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FAF3E8] uppercase"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{ZAROKAAR_BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#D4A84F] px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#220C10] uppercase"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Atelier</span>
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="pb-16 md:pb-0">{children}</main>

        {/* Royal Burgundy Couture Footer */}
        <footer className="border-t border-[#D4A84F]/30 bg-[#220C10] text-[#D7C3C6]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Brand Colophon */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-[#D4A84F]/60 font-[family-name:var(--font-events-display)] text-sm tracking-[0.16em] text-[#D4A84F]">
                    {ZAROKAAR_BRAND.monogram}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-events-display)] text-xl tracking-[0.2em] text-[#FAF3E8]">
                      {ZAROKAAR_BRAND.name}
                    </p>
                    <p className="text-[10px] font-medium tracking-[0.24em] text-[#D4A84F] uppercase">
                      {ZAROKAAR_BRAND.tagline}
                    </p>
                  </div>
                </div>
                <p className="mt-6 max-w-[44ch] text-sm leading-[1.75] text-[#D7C3C6]">
                  An architectural wedding and heritage production house in Shamla Hills,
                  accepting 14 private commissions each season across Bhopal, Indore,
                  Maheshwar, and Rajasthan.
                </p>
                <p className="mt-5 text-[11px] font-semibold tracking-[0.2em] text-[#D4A84F] uppercase">
                  {ZAROKAAR_BRAND.seasonDocket}
                </p>
              </div>

              {/* Navigation */}
              <div className="lg:col-span-3">
                <h2 className="text-[11px] font-semibold tracking-[0.24em] text-[#D4A84F] uppercase">
                  The Atelier
                </h2>
                <ul className="mt-5 space-y-3 text-sm">
                  <li>
                    <Link
                      href="/event-planner"
                      className="text-[#FAF3E8] transition hover:text-[#D4A84F]"
                    >
                      Atelier Home
                    </Link>
                  </li>
                  {ALL_NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-[#FAF3E8] transition hover:text-[#D4A84F]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Studio Coordinates */}
              <div className="lg:col-span-4">
                <h2 className="text-[11px] font-semibold tracking-[0.24em] text-[#D4A84F] uppercase">
                  Shamla Hills Studio
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm text-[#FAF3E8]">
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
                </ul>
                <div className="mt-6">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4A84F] bg-[#D4A84F] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#220C10] uppercase transition hover:bg-[#FAF3E8] hover:border-[#FAF3E8]"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>WhatsApp Private Desk</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#D4A84F]/20 pt-8 text-xs text-[#D7C3C6] sm:flex-row sm:items-center">
              <p>
                © {ZAROKAAR_BRAND.copyrightYear} {ZAROKAAR_BRAND.name}. All rights reserved.
              </p>
              <p className="tracking-[0.16em] uppercase">
                {ZAROKAAR_BRAND.studioHours}
              </p>
            </div>
          </div>
        </footer>

        {/* Mobile Sticky Action Bar */}
        <div className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-2 border-t border-[#D4A84F]/40 bg-[#220C10] md:hidden">
          <a
            href={ZAROKAAR_BRAND.phoneHref}
            className="flex min-h-[52px] items-center justify-center gap-2 border-r border-[#D4A84F]/25 text-xs font-semibold tracking-[0.16em] text-[#FAF3E8] uppercase"
          >
            <Phone size={15} className="text-[#D4A84F]" aria-hidden="true" />
            <span>Call Atelier</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[52px] items-center justify-center gap-2 bg-[#D4A84F] text-xs font-semibold tracking-[0.16em] text-[#220C10] uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
