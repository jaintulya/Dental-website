'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { REALTY_DATA } from '@/data/real-estate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const REALTY_LINKS = [
  { label: 'Overview', href: '/real-estate' },
  { label: 'Properties', href: '/real-estate/properties' },
  { label: 'Neighborhoods', href: '/real-estate/neighborhoods' },
  { label: 'Advisory', href: '/real-estate/about' },
  { label: 'Book Visit', href: '/real-estate/contact' },
];

const RERA_ID = 'AG/GJ/AHMEDABAD/00481';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ambli+Bopal+Road+Ahmedabad';

export function RealtyShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    REALTY_DATA.whatsappNumber,
    'Hello Aura Realty, I would like property dossiers and floor plans for West Ahmedabad.',
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F5F0] text-[#181D1C] selection:bg-[#1B4332] selection:text-white">
      {/* Top RERA & Hours Utility Strip */}
      <div className="border-b border-[#181D1C]/10 bg-[#1B4332] text-[#F7F5F0]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 font-medium">
            <ShieldCheck
              size={14}
              className="shrink-0 text-[#B08D57]"
              aria-hidden="true"
            />
            <span>GUJRERA Registered · {RERA_ID}</span>
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <span className="text-[#F7F5F0]/80">{REALTY_DATA.hours}</span>
            <a
              href={REALTY_DATA.phoneHref}
              className="font-semibold text-white hover:text-[#B08D57]"
            >
              {REALTY_DATA.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-[#181D1C]/10 bg-[#F7F5F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/real-estate" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded border border-[#1B4332]/25 bg-[#1B4332] text-[#B08D57]">
              <Building2 size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-realty-serif)] text-xl leading-none text-[#181D1C] sm:text-2xl">
                Aura Realty
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold tracking-[0.18em] text-[#5A6360] uppercase">
                West Ahmedabad Mandates
              </span>
            </div>
          </Link>

          <nav
            aria-label="Real Estate navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {REALTY_LINKS.map((item) => {
              const active =
                item.href === '/real-estate'
                  ? pathname === '/real-estate'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold tracking-wide transition ${
                    active
                      ? 'text-[#1B4332] underline decoration-[#B08D57] underline-offset-8'
                      : 'text-[#5A6360] hover:text-[#181D1C]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/real-estate/contact"
              className="hidden min-h-[42px] items-center rounded bg-[#1B4332] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#143326] sm:inline-flex"
            >
              Book Site Visit
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle realty navigation"
              className="flex h-11 w-11 items-center justify-center rounded border border-[#181D1C]/20 text-[#181D1C] md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#181D1C]/10 bg-white px-4 py-4 md:hidden">
            <nav className="grid gap-1" aria-label="Mobile realty navigation">
              {REALTY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#181D1C]/10 px-2 text-base font-semibold text-[#181D1C]"
                >
                  <span>{link.label}</span>
                  <span className="text-[#B08D57]">→</span>
                </Link>
              ))}
              <Link
                href="/real-estate/contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-[46px] items-center justify-center rounded bg-[#1B4332] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase"
              >
                Book Site Visit
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      {/* Footer with NAP + RERA */}
      <footer className="border-t border-[#181D1C]/12 bg-[#181D1C] py-14 pb-24 text-[#F7F5F0]/80 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-realty-serif)] text-3xl text-white">
                Aura Realty Advisory
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F7F5F0]/75">
                RERA-registered buyer representation for gated villas and sky
                residences across Ambli–Bopal, Sindhu Bhavan Road, Thaltej, and
                Science City.
              </p>
              <p className="mt-3 text-xs font-semibold tracking-wider text-[#B08D57] uppercase">
                GUJRERA Reg: {RERA_ID}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={REALTY_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#B08D57]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{REALTY_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#1B4332] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#B08D57]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Advisor</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#B08D57] uppercase">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {REALTY_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#B08D57] uppercase">
                Private Gallery &amp; Office
              </h2>
              <address className="mt-4 space-y-3 text-sm not-italic">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#B08D57]"
                    aria-hidden="true"
                  />
                  <span>{REALTY_DATA.address}</span>
                </p>
                <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F7F5F0]/70">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-[#B08D57]"
                    aria-hidden="true"
                  />
                  <span>{REALTY_DATA.hours}</span>
                </p>
                <p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-white uppercase underline underline-offset-4 hover:text-[#B08D57]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#F7F5F0]/60 sm:flex-row">
            <span>
              © 2026 {REALTY_DATA.brand} · {REALTY_DATA.neighborhood},{' '}
              {REALTY_DATA.city}
            </span>
            <a
              href={`mailto:${REALTY_DATA.email}`}
              className="hover:text-[#B08D57]"
            >
              {REALTY_DATA.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#181D1C]/15 bg-[#F7F5F0]/98 px-3 py-2.5 shadow-[0_-6px_20px_rgba(24,29,28,0.08)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={REALTY_DATA.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded border border-[#181D1C]/25 bg-white px-4 py-2 text-xs font-bold tracking-wider text-[#181D1C] uppercase"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Advisor</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#1B4332] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp Brochure</span>
          </a>
        </div>
      </div>
    </div>
  );
}
