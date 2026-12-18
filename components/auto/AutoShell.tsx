'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Car,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { AUTO_DATA } from '@/data/car-detailing';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const AUTO_LINKS = [
  { label: 'Studio Bay', href: '/car-detailing' },
  { label: 'Services', href: '/car-detailing/services' },
  { label: 'PPF & Packages', href: '/car-detailing/packages' },
  { label: 'Before & After', href: '/car-detailing/gallery' },
  { label: 'Book Bay', href: '/car-detailing/booking' },
];

export function AutoShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    AUTO_DATA.whatsappNumber,
    'Hello Aura Auto Studio, I would like an instant PPF / 9H Ceramic quote for my car.',
  );

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${AUTO_DATA.brand}, ${AUTO_DATA.address}`,
  )}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#111214] text-[#F4F4F2] selection:bg-[#D92B2B] selection:text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111214]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/car-detailing" className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#D92B2B]/50 bg-[#1B1D21] text-[#D92B2B]">
              <Car size={19} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-auto-display)] text-xl leading-none font-bold tracking-wider text-white uppercase">
                {AUTO_DATA.brand}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D92B2B]" />
                {AUTO_DATA.neighborhood} · {AUTO_DATA.city}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Car detailing navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {AUTO_LINKS.map((item) => {
              const active =
                item.href === '/car-detailing'
                  ? pathname === '/car-detailing'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    active
                      ? 'text-[#D92B2B] underline decoration-[#D4A138] decoration-2 underline-offset-8'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={AUTO_DATA.phoneHref}
              className="hidden min-h-[42px] items-center gap-1.5 rounded border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F4F4F2] transition hover:border-white xl:inline-flex"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{AUTO_DATA.phoneDisplay}</span>
            </a>
            <Link
              href="/car-detailing/booking"
              className="hidden min-h-[42px] items-center rounded bg-[#D92B2B] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white hover:text-[#111214] sm:inline-flex"
            >
              Get Car Quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle studio menu"
              className="flex h-11 w-11 items-center justify-center rounded border border-white/20 text-white lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-white/10 bg-[#1B1D21] px-4 py-4 lg:hidden">
            <nav className="grid gap-1" aria-label="Mobile studio navigation">
              {AUTO_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[46px] items-center justify-between border-b border-white/10 px-2 text-xs font-semibold tracking-wider text-white uppercase"
                >
                  <span>{link.label}</span>
                  <span className="text-[#D92B2B]">→</span>
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex gap-2.5">
              <a
                href={AUTO_DATA.phoneHref}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded border border-white/20 bg-[#111214] text-xs font-bold text-white uppercase"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call Bay</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded bg-[#D92B2B] text-xs font-bold text-white uppercase"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 bg-[#0B0C0E] py-14 pb-28 text-[#9CA3AF] md:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-auto-display)] text-3xl font-bold tracking-wider text-white uppercase">
                {AUTO_DATA.brand}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed">
                Dust-controlled 190-micron optical TPU paint protection,
                ultrasonic clearcoat correction, and 9H ceramic IR-cured bays on
                S.G. Highway, Ahmedabad.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={AUTO_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/20 px-4 py-2 text-xs font-semibold text-white uppercase transition hover:border-white"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{AUTO_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#D92B2B] px-4 py-2 text-xs font-bold text-white uppercase transition hover:bg-white hover:text-[#111214]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#D4A138] uppercase">
                Studio Bays
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {AUTO_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#D4A138] uppercase">
                Studio Location
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#F4F4F2]/90">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-[#D92B2B]"
                  aria-hidden="true"
                />
                <span>{AUTO_DATA.address}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed">{AUTO_DATA.hours}</p>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A138] underline underline-offset-4 hover:text-white"
              >
                <span>Open Studio in Google Maps</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row">
            <span>
              © 2026 {AUTO_DATA.brand} · {AUTO_DATA.neighborhood},{' '}
              {AUTO_DATA.city}
            </span>
            <a href={`mailto:${AUTO_DATA.email}`} className="hover:text-white">
              {AUTO_DATA.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#111214]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={AUTO_DATA.phoneHref}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded border border-white/20 bg-[#1B1D21] text-xs font-bold tracking-wide text-white uppercase"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Studio</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded bg-[#D92B2B] text-xs font-bold tracking-wide text-white uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp Quote</span>
          </a>
        </div>
      </div>
    </div>
  );
}
