'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import {
  Clock,
  Dumbbell,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { GYM_DATA } from '@/data/gym';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const GYM_LINKS = [
  { label: 'Overview', href: '/gym' },
  { label: 'Programs', href: '/gym/programs' },
  { label: 'Memberships', href: '/gym/memberships' },
  { label: 'Coaches', href: '/gym/trainers' },
  { label: 'Timetable', href: '/gym/schedule' },
  { label: 'Trial Pass', href: '/gym/contact' },
];

export function GymShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    GYM_DATA.whatsappNumber,
    'Hello Aura Iron Club, I want to claim a 1-day free trial session.',
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#111214] font-[family-name:var(--font-gym-body)] text-[#F4F4F0] selection:bg-[#E13022] selection:text-white">
        {/* Direct 1-Day Free Trial Micro-Banner */}
        <div className="border-b border-white/10 bg-[#1B1D21] text-xs text-[#9BA0AA]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
            <span className="font-medium text-[#F4F4F0]">
              <span className="mr-2 inline-block bg-[#E5A93C] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#111214] uppercase">
                Free Trial
              </span>
              1-Day Complimentary Floor & Coach Assessment in Prahlad Nagar
            </span>
            <a
              href={GYM_DATA.phoneHref}
              className="font-semibold text-[#F4F4F0] transition hover:text-[#E5A93C]"
            >
              Call {GYM_DATA.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Sharp Performance Navbar */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111214]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <Link href="/gym" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-[#E13022] text-white">
                <Dumbbell size={20} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <div>
                <span className="block font-[family-name:var(--font-gym-display)] text-2xl leading-none tracking-wider text-[#F4F4F0]">
                  {GYM_DATA.brand.toUpperCase()}
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#9BA0AA] uppercase">
                  {GYM_DATA.city}
                </span>
              </div>
            </Link>

            <nav
              aria-label="Gym primary navigation"
              className="hidden items-center gap-6 lg:flex"
            >
              {GYM_LINKS.map((item) => {
                const active =
                  item.href === '/gym'
                    ? pathname === '/gym'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 text-xs font-bold tracking-[0.14em] uppercase transition ${
                      active
                        ? 'text-[#E13022]'
                        : 'text-[#9BA0AA] hover:text-[#F4F4F0]'
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#E13022]" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[42px] items-center gap-1.5 border border-white/15 bg-[#1B1D21] px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#F4F4F0] uppercase transition hover:border-[#E5A93C] hover:text-[#E5A93C] sm:inline-flex"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/gym/contact"
                className="hidden min-h-[42px] items-center bg-[#E13022] px-5 py-2 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-[#C62619] sm:inline-flex"
              >
                Claim Free Trial
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-[#F4F4F0] lg:hidden"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {mobileOpen ? (
            <div className="border-t border-white/10 bg-[#1B1D21] px-4 py-4 lg:hidden">
              <nav aria-label="Gym mobile navigation" className="grid gap-1">
                {GYM_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between border-b border-white/10 px-2 text-sm font-bold tracking-wider uppercase ${
                        active ? 'text-[#E13022]' : 'text-[#F4F4F0]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[#E5A93C]">→</span>
                    </Link>
                  );
                })}
                <Link
                  href="/gym/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex min-h-[46px] items-center justify-center bg-[#E13022] px-4 text-xs font-bold tracking-[0.14em] text-white uppercase"
                >
                  Claim Free Trial Session
                </Link>
              </nav>
            </div>
          ) : null}
        </header>

        <main>{children}</main>

        {/* Footer with NAP */}
        <footer className="border-t border-white/10 bg-[#0B0C0E] py-14 pb-28 text-[#9BA0AA] md:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-[family-name:var(--font-gym-display)] text-4xl tracking-wider text-[#F4F4F0]">
                  {GYM_DATA.brand.toUpperCase()}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed">
                  Dedicated strength & metabolic performance club in Prahlad
                  Nagar, Ahmedabad. Calibrated racks, 45m turf lane, cold plunge
                  recovery, and zero lock-in contracts.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={GYM_DATA.phoneHref}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-white/20 px-4 py-2 text-xs font-bold tracking-wider text-[#F4F4F0] uppercase transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                  >
                    <Phone size={14} aria-hidden="true" />
                    <span>{GYM_DATA.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#E13022] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#C62619]"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-3">
                <h2 className="text-xs font-bold tracking-[0.18em] text-[#E5A93C] uppercase">
                  Navigate
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {GYM_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="transition hover:text-[#F4F4F0]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4">
                <h2 className="text-xs font-bold tracking-[0.18em] text-[#E5A93C] uppercase">
                  Location & Hours
                </h2>
                <p className="mt-4 flex items-start gap-2.5 text-sm text-[#F4F4F0]">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#E13022]"
                    aria-hidden="true"
                  />
                  <span>{GYM_DATA.address}</span>
                </p>
                <p className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-[#9BA0AA]">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-[#E5A93C]"
                    aria-hidden="true"
                  />
                  <span>{GYM_DATA.hours}</span>
                </p>
                <a
                  href={GYM_DATA.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-bold tracking-wider text-[#E5A93C] uppercase underline underline-offset-4 hover:text-white"
                >
                  Open Google Maps →
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#9BA0AA] sm:flex-row">
              <span>
                © 2026 {GYM_DATA.brand} · Strength, Conditioning & Recovery
              </span>
              <a
                href={`mailto:${GYM_DATA.email}`}
                className="hover:text-[#F4F4F0]"
              >
                {GYM_DATA.email}
              </a>
            </div>
          </div>
        </footer>

        {/* Sticky Mobile Call / WhatsApp Bar */}
        <div className="fixed right-0 bottom-0 left-0 z-50 border-t border-white/15 bg-[#111214]/95 p-2.5 backdrop-blur-md md:hidden">
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
            <a
              href={GYM_DATA.phoneHref}
              className="flex min-h-[46px] items-center justify-center gap-2 border border-white/25 bg-[#1B1D21] px-4 text-xs font-bold tracking-wider text-[#F4F4F0] uppercase"
            >
              <Phone size={15} className="text-[#E5A93C]" aria-hidden="true" />
              <span>Call Club</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-center gap-2 bg-[#E13022] px-4 text-xs font-bold tracking-wider text-white uppercase"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Trial</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
