'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpenCheck,
  ExternalLink,
  GraduationCap,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const COACH_LINKS = [
  { label: 'Home', href: '/coaching' },
  { label: 'Courses', href: '/coaching/courses' },
  { label: 'Faculty', href: '/coaching/faculty' },
  { label: 'Results', href: '/coaching/results' },
  { label: 'Admissions', href: '/coaching/admissions' },
  { label: 'Counselling', href: '/coaching/contact' },
];

export function CoachingShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    COACHING_DATA.whatsappNumber,
    'Hello Aura Academy, please share the latest JEE/NEET/Foundation fee brochure and upcoming batch schedule.',
  );

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${COACHING_DATA.brand}, ${COACHING_DATA.address}`,
  )}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#0F1E36] selection:bg-[#15468A] selection:text-white">
      {/* Top Academic Announcement Ribbon */}
      <div className="bg-[#0F1E36] px-4 py-2 text-center text-xs font-medium text-slate-200">
        <span>
          Navrangpura Campus · New JEE, NEET & Class 9–10 Batches Enrolling —{' '}
        </span>
        <Link
          href="/coaching/admissions"
          className="font-bold text-[#FBBF24] underline underline-offset-4 hover:text-white"
        >
          Book Free Demo Class
        </Link>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/coaching" className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#15468A] text-white">
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-coaching-display)] text-xl leading-none font-bold tracking-tight text-[#0F1E36]">
                {COACHING_DATA.brand}
              </span>
              <span className="mt-0.5 block text-[10px] font-bold tracking-[0.18em] text-[#D97706] uppercase">
                {COACHING_DATA.neighborhood} · {COACHING_DATA.city}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Coaching primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {COACH_LINKS.map((item) => {
              const active =
                item.href === '/coaching'
                  ? pathname === '/coaching'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-bold tracking-wider uppercase transition ${
                    active
                      ? 'text-[#15468A] underline decoration-[#D97706] decoration-2 underline-offset-8'
                      : 'text-[#4A5B73] hover:text-[#0F1E36]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={COACHING_DATA.phoneHref}
              className="hidden min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#0F1E36] transition hover:border-[#15468A] hover:text-[#15468A] xl:inline-flex"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{COACHING_DATA.phoneDisplay}</span>
            </a>
            <Link
              href="/coaching/contact"
              className="hidden min-h-[42px] items-center gap-2 rounded-lg bg-[#15468A] px-4 py-2 text-xs font-bold tracking-wide text-white uppercase shadow-sm transition hover:bg-[#0F1E36] sm:inline-flex"
            >
              <BookOpenCheck size={14} aria-hidden="true" />
              <span>Book Free Demo</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle academy navigation"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0F1E36] lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-4 lg:hidden">
            <nav className="grid gap-1" aria-label="Mobile academy navigation">
              {COACH_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[46px] items-center justify-between border-b border-slate-200 px-2 text-sm font-bold text-[#0F1E36]"
                >
                  <span>{link.label}</span>
                  <span className="text-[#D97706]">→</span>
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex gap-2.5">
              <a
                href={COACHING_DATA.phoneHref}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0F1E36]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call Desk</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#15468A] text-xs font-bold text-white"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-[#0F1E36] py-14 pb-28 text-slate-300 md:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-coaching-display)] text-3xl font-bold text-white">
                {COACHING_DATA.brand}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
                Focused classroom mentorship for JEE, NEET, and Classes 9–10
                Foundation in Navrangpura with capped 36-student batches and
                bi-weekly parent progress reports.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={COACHING_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D97706] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white hover:text-[#0F1E36]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{COACHING_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white/10"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>Fee Brochure</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#FBBF24] uppercase">
                Academics
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {COACH_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#FBBF24] uppercase">
                Navrangpura Centre
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-[#FBBF24]"
                  aria-hidden="true"
                />
                <span>{COACHING_DATA.address}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {COACHING_DATA.hours}
              </p>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FBBF24] underline underline-offset-4 hover:text-white"
              >
                <span>Open Centre in Google Maps</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <span>
              © 2026 {COACHING_DATA.brand} · {COACHING_DATA.neighborhood},{' '}
              {COACHING_DATA.city}
            </span>
            <a href={`mailto:${COACHING_DATA.email}`} className="hover:text-white">
              {COACHING_DATA.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={COACHING_DATA.phoneHref}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-[#F8FAFC] text-xs font-bold tracking-wide text-[#0F1E36] uppercase"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Counsellor</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#15468A] text-xs font-bold tracking-wide text-white uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
