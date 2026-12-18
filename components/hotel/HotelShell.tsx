'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Compass,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { HOTEL_DATA } from '@/data/hotel';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const HOTEL_LINKS = [
  { label: 'Sanctuary', href: '/hotel-resort' },
  { label: 'Villas & Suites', href: '/hotel-resort/rooms' },
  { label: 'Experiences', href: '/hotel-resort/experiences' },
  { label: 'Dining', href: '/hotel-resort/dining' },
  { label: 'Reserve', href: '/hotel-resort/contact' },
];

export function HotelShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    HOTEL_DATA.whatsappNumber,
    'Hello Aura Retreat, I would like to check direct-booking villa availability and rates.',
  );

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${HOTEL_DATA.brand}, ${HOTEL_DATA.address}`,
  )}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FBF8F3] text-[#162629] selection:bg-[#0F5C5C] selection:text-[#FBF8F3]">
      <header className="sticky top-0 z-40 border-b border-[#162629]/10 bg-[#FBF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/hotel-resort" className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F5C5C] text-[#FBF8F3]">
              <Compass size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-hotel-serif)] text-2xl leading-none tracking-tight text-[#162629]">
                {HOTEL_DATA.brand}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.22em] text-[#C88A3B] uppercase">
                Nal Sarovar · Ahmedabad
              </span>
            </div>
          </Link>

          <nav
            aria-label="Resort navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {HOTEL_LINKS.map((item) => {
              const active =
                item.href === '/hotel-resort'
                  ? pathname === '/hotel-resort'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    active
                      ? 'text-[#0F5C5C] underline decoration-[#C88A3B] decoration-2 underline-offset-8'
                      : 'text-[#5C6B6E] hover:text-[#162629]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={HOTEL_DATA.phoneHref}
              className="hidden min-h-[42px] items-center gap-1.5 rounded-full border border-[#162629]/15 px-4 py-2 text-xs font-semibold text-[#162629] transition hover:border-[#0F5C5C] hover:text-[#0F5C5C] xl:inline-flex"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{HOTEL_DATA.phoneDisplay}</span>
            </a>
            <Link
              href="/hotel-resort/contact"
              className="hidden min-h-[42px] items-center rounded-full bg-[#0F5C5C] px-5 py-2 text-xs font-semibold tracking-wider text-[#FBF8F3] uppercase transition hover:bg-[#162629] sm:inline-flex"
            >
              Reserve Direct
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle resort menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#162629]/20 text-[#162629] lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#162629]/10 bg-[#F2ECE1] px-4 py-4 lg:hidden">
            <nav className="grid gap-1" aria-label="Mobile resort navigation">
              {HOTEL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[46px] items-center justify-between border-b border-[#162629]/10 px-2 font-[family-name:var(--font-hotel-serif)] text-xl text-[#162629]"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#C88A3B]">→</span>
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex gap-2.5">
              <a
                href={HOTEL_DATA.phoneHref}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#162629]/20 bg-[#FBF8F3] text-xs font-semibold text-[#162629]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call Desk</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0F5C5C] text-xs font-semibold text-[#FBF8F3]"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-[#162629]/12 bg-[#162629] py-14 pb-28 text-[#FBF8F3]/80 md:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-hotel-serif)] text-3xl text-[#FBF8F3]">
                {HOTEL_DATA.brand}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FBF8F3]/75">
                Eighteen secluded stone pavilions and plunge pool villas bordering
                Gujarat’s peaceful birding wetlands, 55 minutes west of Ahmedabad.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C88A3B] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#FBF8F3] hover:text-[#162629]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href={HOTEL_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-white"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{HOTEL_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
                Sanctuary
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {HOTEL_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[#FBF8F3]/80 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#C88A3B] uppercase">
                Location & Hours
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-[#C88A3B]"
                  aria-hidden="true"
                />
                <span>{HOTEL_DATA.address}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#FBF8F3]/70">
                {HOTEL_DATA.hours}
              </p>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C88A3B] underline underline-offset-4 hover:text-white"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/12 pt-6 text-xs text-[#FBF8F3]/60 sm:flex-row">
            <span>
              © 2026 {HOTEL_DATA.brand} · {HOTEL_DATA.neighborhood}, {HOTEL_DATA.city}
            </span>
            <a href={`mailto:${HOTEL_DATA.email}`} className="hover:text-white">
              {HOTEL_DATA.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#162629]/15 bg-[#FBF8F3]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={HOTEL_DATA.phoneHref}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#162629]/20 bg-white text-xs font-bold tracking-wide text-[#162629] uppercase"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Desk</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0F5C5C] text-xs font-bold tracking-wide text-[#FBF8F3] uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
