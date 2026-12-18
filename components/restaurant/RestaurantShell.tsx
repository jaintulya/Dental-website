'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const RESTAURANT_LINKS = [
  { label: 'Home', href: '/restaurant' },
  { label: 'Menu', href: '/restaurant/menu' },
  { label: 'Our Story', href: '/restaurant/story' },
  { label: 'Gallery', href: '/restaurant/gallery' },
  { label: 'Reservations', href: '/restaurant/reservations' },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sindhu+Bhavan+Road+Bodakdev+Ahmedabad';

export function RestaurantShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    RESTAURANT_DATA.whatsappNumber,
    'Hello Aura Kitchen & Courtyard, I would like to reserve a table.',
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF6EE] text-[#231914] selection:bg-[#B84326] selection:text-[#FAF6EE]">
      {/* Hours & Location Utility Strip */}
      <div className="border-b border-[#231914]/10 bg-[#F0E8DA] text-[#6B5B51]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5 font-medium">
            <Clock size={13} className="shrink-0 text-[#B84326]" aria-hidden="true" />
            <span>{RESTAURANT_DATA.hours}</span>
          </p>
          <div className="hidden items-center gap-4 sm:flex">
            <span className="inline-flex items-center gap-1.5 text-[#3F5E45] font-semibold">
              <span
                className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border border-[#3F5E45]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#3F5E45]" />
              </span>
              100% Vegetarian &amp; Jain Kitchen
            </span>
            <a
              href={RESTAURANT_DATA.phoneHref}
              className="font-semibold text-[#231914] hover:text-[#B84326]"
            >
              {RESTAURANT_DATA.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-[#231914]/12 bg-[#FAF6EE]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/restaurant" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B84326]/35 bg-[#F0E8DA] text-[#B84326]">
              <UtensilsCrossed size={17} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-restaurant-serif)] text-xl leading-none text-[#231914] sm:text-2xl">
                Aura Kitchen
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold tracking-[0.18em] text-[#6B5B51] uppercase">
                &amp; Courtyard · Bodakdev
              </span>
            </div>
          </Link>

          <nav
            aria-label="Restaurant navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {RESTAURANT_LINKS.map((item) => {
              const active =
                item.href === '/restaurant'
                  ? pathname === '/restaurant'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold tracking-wide transition ${
                    active
                      ? 'text-[#B84326] underline decoration-[#B84326]/60 underline-offset-8'
                      : 'text-[#6B5B51] hover:text-[#231914]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/restaurant/reservations"
              className="hidden min-h-[42px] items-center rounded-full bg-[#B84326] px-5 py-2 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:bg-[#9A351C] sm:inline-flex"
            >
              Reserve a Table
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle restaurant menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#231914]/20 text-[#231914] md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#231914]/12 bg-[#F0E8DA] px-4 py-4 md:hidden">
            <nav className="grid gap-1" aria-label="Mobile restaurant navigation">
              {RESTAURANT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#231914]/10 px-2 font-[family-name:var(--font-restaurant-serif)] text-xl text-[#231914]"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#B84326]">→</span>
                </Link>
              ))}
              <Link
                href="/restaurant/reservations"
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-[46px] items-center justify-center rounded-full bg-[#B84326] px-5 py-2.5 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase"
              >
                Reserve a Table
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      {/* Footer with NAP */}
      <footer className="border-t border-[#231914]/15 bg-[#231914] py-14 pb-24 text-[#F0E8DA]/80 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-restaurant-serif)] text-3xl text-[#FAF6EE]">
                {RESTAURANT_DATA.brand}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F0E8DA]/75">
                Wood-fired modern Gujarati &amp; seasonal Indian dining with
                heirloom millets, slow copper-kettle dals, and a lantern-lit
                mango courtyard off Sindhu Bhavan, Bodakdev.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F0E8DA]/25 px-4 py-2 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:border-[#FAF6EE]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{RESTAURANT_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B84326] px-5 py-2 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:bg-[#9A351C]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Host</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#F0E8DA] uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {RESTAURANT_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#F0E8DA] uppercase">
                Visit &amp; Hours
              </h2>
              <address className="mt-4 space-y-3 text-sm not-italic">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#B84326]"
                    aria-hidden="true"
                  />
                  <span>{RESTAURANT_DATA.address}</span>
                </p>
                <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F0E8DA]/75">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-[#B84326]"
                    aria-hidden="true"
                  />
                  <span>{RESTAURANT_DATA.hours}</span>
                </p>
                <p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase underline underline-offset-4 hover:text-[#B84326]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#F0E8DA]/15 pt-6 text-xs text-[#F0E8DA]/60 sm:flex-row">
            <span>
              © 2026 {RESTAURANT_DATA.brand} · {RESTAURANT_DATA.city}
            </span>
            <a
              href={`mailto:${RESTAURANT_DATA.email}`}
              className="hover:text-[#FAF6EE]"
            >
              {RESTAURANT_DATA.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#231914]/15 bg-[#FAF6EE]/98 px-3 py-2.5 shadow-[0_-6px_20px_rgba(35,25,20,0.08)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={RESTAURANT_DATA.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#231914]/25 bg-[#F0E8DA] px-4 py-2 text-xs font-bold tracking-wider text-[#231914] uppercase"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Desk</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3F5E45] px-4 py-2 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp Book</span>
          </a>
        </div>
      </div>
    </div>
  );
}
