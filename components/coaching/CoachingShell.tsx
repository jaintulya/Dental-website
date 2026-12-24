'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const NAV_LINKS = [
  { href: '/coaching/courses', label: 'Courses' },
  { href: '/coaching/results', label: 'Results' },
  { href: '/coaching/faculty', label: 'Faculty' },
  { href: '/coaching/admissions', label: 'Admissions' },
  { href: '/coaching/contact', label: 'Contact' },
] as const;

export function CoachingShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    COACHING_DATA.brand.whatsappNumber,
    'Hello Rankhaus Academy, I would like the 2026–27 fee schedule & scholarship test details.',
  );

  const isActive = (href: string) => {
    if (href === '/coaching') return pathname === '/coaching';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col pb-16 lg:pb-0">
        {/* Tier 1: Compact Academic Broadsheet Utility Strip */}
        <div className="border-b border-[#1E3350] bg-[#0B192C] text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-[11px] font-medium tracking-[0.11em] sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 font-[family-name:var(--font-coach-mono)]">
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#C23424]"
                aria-hidden="true"
              />
              <span>{COACHING_DATA.brand.announcementBar}</span>
            </div>
            <div className="hidden items-center gap-5 font-[family-name:var(--font-coach-mono)] text-[#CBD5E1] md:flex">
              <span>{COACHING_DATA.brand.satSchedule}</span>
              <a
                href={COACHING_DATA.brand.phoneHref}
                className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#CBD5E1]"
              >
                <Phone size={12} aria-hidden="true" />
                <span className="tabular-nums">
                  {COACHING_DATA.brand.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Tier 2: Crisp White/Chalk Editorial Masthead */}
        <header className="sticky top-0 z-40 border-b border-[#0B192C]/15 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <Link
              href="/coaching"
              className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123F7A]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0B192C] bg-[#0B192C] font-[family-name:var(--font-coach-mono)] text-sm font-semibold tracking-tight text-white transition-colors group-hover:border-[#123F7A] group-hover:bg-[#123F7A]">
                {COACHING_DATA.brand.monogram}
              </span>
              <span className="flex flex-col">
                <span className="font-[family-name:var(--font-coach-display)] text-base leading-tight font-bold tracking-[-0.02em] text-[#0B192C] sm:text-[17px]">
                  {COACHING_DATA.brand.name}
                </span>
                <span className="font-[family-name:var(--font-coach-mono)] text-[10px] tracking-[0.12em] text-[#445368] uppercase">
                  AHMEDABAD · JEE · NEET · OLYMPIAD
                </span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              aria-label="Primary Academic Navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'text-[#123F7A]'
                        : 'text-[#445368] hover:text-[#0B192C]'
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <span
                        className="absolute inset-x-3.5 -bottom-[17px] h-[2.5px] bg-[#123F7A]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <Link
                href="/coaching/admissions#scholarship-form"
                className="hidden min-h-[42px] items-center gap-1.5 border border-[#C23424] bg-[#C23424] px-4 py-2 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#A6281A] sm:inline-flex"
              >
                <span>Book Scholarship Test</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="coaching-mobile-menu"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#0B192C]/20 bg-[#F5F7FA] text-[#0B192C] lg:hidden"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen ? (
            <div
              id="coaching-mobile-menu"
              className="border-t border-[#0B192C]/15 bg-white px-4 py-4 lg:hidden"
            >
              <nav
                aria-label="Mobile Academic Navigation"
                className="flex flex-col divide-y divide-[#0B192C]/10"
              >
                <Link
                  href="/coaching"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 text-sm font-semibold ${
                    pathname === '/coaching'
                      ? 'text-[#123F7A]'
                      : 'text-[#0B192C]'
                  }`}
                >
                  Overview (Broadsheet Home)
                </Link>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3 text-sm font-semibold ${
                      isActive(item.href)
                        ? 'text-[#123F7A]'
                        : 'text-[#0B192C]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <Link
                  href="/coaching/admissions#scholarship-form"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#C23424] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase"
                >
                  <span>Book Scholarship Test</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#123F7A] bg-white px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#123F7A] uppercase"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Admissions</span>
                </a>
              </div>
            </div>
          ) : null}
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Broadsheet Institutional Footer */}
        <footer className="mt-16 border-t-2 border-[#0B192C] bg-[#0B192C] text-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Link
                  href="/coaching"
                  className="inline-flex items-center gap-3"
                >
                  <span className="flex h-10 w-10 items-center justify-center border border-white/30 bg-[#123F7A] font-[family-name:var(--font-coach-mono)] text-sm font-semibold text-white">
                    {COACHING_DATA.brand.monogram}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-coach-display)] text-lg font-bold tracking-[-0.02em] text-white">
                      {COACHING_DATA.brand.name}
                    </p>
                    <p className="font-[family-name:var(--font-coach-mono)] text-[11px] tracking-[0.1em] text-[#B8C7DC] uppercase">
                      {COACHING_DATA.brand.tagline}
                    </p>
                  </div>
                </Link>
                <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#CBD5E1]">
                  Strictly capped 36-student classroom cohorts in Kota led by
                  IIT, ISI, and MD department heads. Transparent printed annual
                  fees, same-day HOD doubt desks, and weekly CBT/OMR forensics.
                </p>
                <div className="mt-5 space-y-2 text-xs text-[#CBD5E1]">
                  <p className="flex items-start gap-2">
                    <MapPin
                      size={14}
                      className="mt-0.5 shrink-0 text-[#B8C7DC]"
                      aria-hidden="true"
                    />
                    <span>{COACHING_DATA.brand.address}</span>
                  </p>
                  <p className="flex items-center gap-2 font-[family-name:var(--font-coach-mono)] tabular-nums">
                    <Phone
                      size={14}
                      className="shrink-0 text-[#B8C7DC]"
                      aria-hidden="true"
                    />
                    <a
                      href={COACHING_DATA.brand.phoneHref}
                      className="hover:text-white hover:underline"
                    >
                      {COACHING_DATA.brand.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 font-[family-name:var(--font-coach-mono)]">
                    <Mail
                      size={14}
                      className="shrink-0 text-[#B8C7DC]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${COACHING_DATA.brand.email}`}
                      className="hover:text-white hover:underline"
                    >
                      {COACHING_DATA.brand.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                <div>
                  <h2 className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#B8C7DC] uppercase">
                    Academic Tracks
                  </h2>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-[#CBD5E1]">
                    {COACHING_DATA.courses.slice(0, 4).map((course) => (
                      <li key={course.slug}>
                        <Link
                          href={`/coaching/courses/${course.slug}`}
                          className="transition-colors hover:text-white hover:underline"
                        >
                          {course.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#B8C7DC] uppercase">
                    Institute Index
                  </h2>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-[#CBD5E1]">
                    <li>
                      <Link
                        href="/coaching"
                        className="transition-colors hover:text-white hover:underline"
                      >
                        Broadsheet Home
                      </Link>
                    </li>
                    {NAV_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="transition-colors hover:text-white hover:underline"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <h2 className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#B8C7DC] uppercase">
                    S96-SAT Desk
                  </h2>
                  <p className="mt-3.5 text-xs leading-relaxed text-[#CBD5E1]">
                    {COACHING_DATA.brand.deskHours}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link
                      href="/coaching/admissions#scholarship-form"
                      className="inline-flex min-h-[40px] items-center justify-center bg-[#C23424] px-3.5 py-2 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#A6281A]"
                    >
                      Register for S96-SAT
                    </Link>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <MessageCircle size={13} aria-hidden="true" />
                      <span>WhatsApp Brochure</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 font-[family-name:var(--font-coach-mono)] text-[11px] text-[#B8C7DC] sm:flex-row sm:items-center">
              <p>
                © 2026 {COACHING_DATA.brand.name}, Kota. All rights reserved.
              </p>
              <p>
                SAMPLE ACADEMIC LEDGER · BATCH CAP 36 · INDRAPRASTHA INDUSTRIAL
                AREA, KOTA
              </p>
            </div>
          </div>
        </footer>

        {/* Mobile Sticky Action Bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#0B192C]/20 bg-white lg:hidden">
          <a
            href={COACHING_DATA.brand.phoneHref}
            className="flex min-h-[52px] items-center justify-center gap-1.5 border-r border-[#0B192C]/15 text-xs font-bold text-[#0B192C]"
          >
            <Phone size={14} aria-hidden="true" />
            <span>Call Desk</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[52px] items-center justify-center gap-1.5 border-r border-[#0B192C]/15 text-xs font-bold text-[#123F7A]"
          >
            <MessageCircle size={14} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/coaching/admissions#scholarship-form"
            className="flex min-h-[52px] items-center justify-center bg-[#C23424] text-xs font-bold text-white"
          >
            S96-SAT Test
          </Link>
        </div>
      </div>
    </MotionConfig>
  );
}
