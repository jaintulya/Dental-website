'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const HOSTEL_LINKS = [
  { label: 'Overview', href: '/hostel-pg' },
  { label: 'Rooms & Rent', href: '/hostel-pg/rooms' },
  { label: 'Food & Amenities', href: '/hostel-pg/amenities' },
  { label: 'College Distances', href: '/hostel-pg/location' },
  { label: 'Schedule Visit', href: '/hostel-pg/visit' },
];

export function HostelShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    HOSTEL_DATA.whatsappNumber,
    'Hello Aura Living, I want to check bed availability and schedule a free visit.',
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAF8] text-[#1E242B] selection:bg-[#0F766E] selection:text-white">
      {/* Zero-Brokerage Utility Bar */}
      <div className="bg-[#0F766E] px-4 py-2 text-center text-xs font-semibold text-white">
        Starting ₹10,500/month · Zero Brokerage · 3 Homely Meals Included ·
        Vastrapur, Ahmedabad
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#1E242B]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/hostel-pg" className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <Home size={19} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-hostel-display)] text-xl font-bold leading-none tracking-tight text-[#1E242B]">
                {HOSTEL_DATA.brand}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-wider text-[#D97706] uppercase">
                Student Hostel &amp; Pro PG · Vastrapur
              </span>
            </div>
          </Link>

          <nav
            aria-label="Hostel PG navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {HOSTEL_LINKS.map((item) => {
              const active =
                item.href === '/hostel-pg'
                  ? pathname === '/hostel-pg'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition ${
                    active
                      ? 'text-[#0F766E] underline underline-offset-8'
                      : 'text-[#5A6572] hover:text-[#1E242B]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={HOSTEL_DATA.phoneHref}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-xl border border-[#1E242B]/15 px-3.5 py-2 text-xs font-semibold text-[#1E242B] transition hover:border-[#0F766E] hover:text-[#0F766E] xl:inline-flex"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{HOSTEL_DATA.phoneDisplay}</span>
            </a>
            <Link
              href="/hostel-pg/visit"
              className="hidden min-h-[42px] items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-bold tracking-wide text-white transition hover:bg-[#115E59] sm:inline-flex"
            >
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Schedule Free Visit</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle accommodation navigation"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E242B]/15 text-[#1E242B] lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#1E242B]/10 bg-[#F1F4F3] px-4 py-4 lg:hidden">
            <nav className="grid gap-1">
              {HOSTEL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#1E242B]/10 px-2 text-sm font-semibold text-[#1E242B]"
                >
                  <span>{link.label}</span>
                  <span className="text-[#0F766E]">→</span>
                </Link>
              ))}
              <Link
                href="/hostel-pg/visit"
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F766E] text-xs font-bold tracking-wider text-white uppercase"
              >
                Schedule Free Visit
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      {/* Footer with NAP */}
      <footer className="border-t border-[#1E242B]/10 bg-[#1E242B] py-14 pb-28 text-slate-300 md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-white">
                {HOSTEL_DATA.brand} · Vastrapur
              </p>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
                Direct Owner Managed · Zero Brokerage
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/85">
                Bright, study-friendly student hostel and working-professional
                PG minutes from Gujarat University, IIM-A, and Metro links —
                built for parents&apos; peace of mind.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#D97706]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Warden</span>
                </a>
                <a
                  href={HOSTEL_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#F59E0B]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold tracking-[0.16em] text-[#F59E0B] uppercase">
                Residency Guide
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {HOSTEL_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-bold tracking-[0.16em] text-[#F59E0B] uppercase">
                Property Location
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <span>{HOSTEL_DATA.address}</span>
              </p>
              <p className="mt-3 text-xs text-slate-400">{HOSTEL_DATA.hours}</p>
              <p className="mt-3 text-sm font-bold text-white">
                <a href={HOSTEL_DATA.phoneHref} className="hover:text-[#F59E0B]">
                  {HOSTEL_DATA.phoneDisplay}
                </a>
              </p>
              <p className="mt-1 text-xs text-slate-400">
                <a href={`mailto:${HOSTEL_DATA.email}`} className="hover:text-white">
                  {HOSTEL_DATA.email}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <span>
              © 2026 {HOSTEL_DATA.brand} · Direct Owner Managed Student Housing
            </span>
            <span>Biometric Security · 24×7 Resident Warden</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#1E242B]/12 bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={HOSTEL_DATA.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0F766E]/30 bg-[#FAFAF8] text-xs font-bold tracking-wider text-[#1E242B] uppercase"
          >
            <Phone size={15} className="text-[#0F766E]" aria-hidden="true" />
            <span>Call Warden</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F766E] text-xs font-bold tracking-wider text-white uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
