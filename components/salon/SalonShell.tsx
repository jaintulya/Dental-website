'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import {
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { SALON_DATA } from '@/data/salon';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const LEFT_LINKS = [
  { label: 'Atelier', href: '/salon' },
  { label: 'Service Menu', href: '/salon/services' },
  { label: 'Lookbook', href: '/salon/gallery' },
];

const RIGHT_LINKS = [
  { label: 'Stylists', href: '/salon/stylists' },
  { label: 'Book Chair', href: '/salon/booking' },
];

export const SALON_MAPS_URL =
  'https://maps.google.com/?q=Sindhu+Bhavan+Road+Bodakdev+Ahmedabad';

export function SalonShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    SALON_DATA.whatsappNumber,
    'Hello Aura Beauty Atelier, I would like to book a salon appointment.',
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAF7F2] font-[family-name:var(--font-salon-body)] text-[#1F1B18] selection:bg-[#8E4A49] selection:text-white">
        {/* Editorial Split Header */}
        <header className="sticky top-0 z-40 border-b border-[#1F1B18]/10 bg-[#FAF7F2]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:grid lg:grid-cols-12 lg:px-8">
            <nav
              aria-label="Salon left navigation"
              className="hidden items-center gap-6 lg:col-span-4 lg:flex"
            >
              {LEFT_LINKS.map((item) => {
                const active =
                  item.href === '/salon'
                    ? pathname === '/salon'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-xs font-medium tracking-[0.16em] uppercase transition ${
                      active
                        ? 'text-[#8E4A49] underline underline-offset-8'
                        : 'text-[#6E655E] hover:text-[#1F1B18]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="min-w-0 lg:col-span-4 lg:text-center">
              <Link href="/salon" className="inline-block max-w-full">
                <span className="block truncate font-[family-name:var(--font-salon-serif)] text-2xl font-medium tracking-wide text-[#1F1B18] sm:text-3xl">
                  {SALON_DATA.brand}
                </span>
                <span className="block truncate text-[10px] font-medium tracking-[0.26em] text-[#8E4A49] uppercase">
                  {SALON_DATA.neighborhood} · {SALON_DATA.city}
                </span>
              </Link>
            </div>

            <div className="flex items-center justify-end gap-4 lg:col-span-4">
              <nav
                aria-label="Salon right navigation"
                className="hidden items-center gap-6 lg:flex"
              >
                {RIGHT_LINKS.map((item) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`text-xs font-medium tracking-[0.16em] uppercase transition ${
                        active
                          ? 'text-[#8E4A49] underline underline-offset-8'
                          : 'text-[#6E655E] hover:text-[#1F1B18]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <Link
                href="/salon/booking"
                className="hidden min-h-[42px] items-center gap-1.5 rounded-full bg-[#8E4A49] px-5 py-2 text-xs font-medium tracking-[0.14em] text-white uppercase transition hover:bg-[#733A39] sm:inline-flex"
              >
                <Sparkles size={12} aria-hidden="true" />
                <span>Book</span>
              </Link>

              <button
                type="button"
                onClick={() => setOpen((p) => !p)}
                aria-expanded={open}
                aria-label={open ? 'Close salon menu' : 'Open salon menu'}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1F1B18]/20 text-[#1F1B18] lg:hidden"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {open ? (
            <div className="border-t border-[#1F1B18]/10 bg-[#EFE9DF] px-4 py-4 lg:hidden">
              <nav aria-label="Mobile salon menu" className="grid gap-1">
                {[...LEFT_LINKS, ...RIGHT_LINKS].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center justify-between border-b border-[#1F1B18]/10 px-2 font-[family-name:var(--font-salon-serif)] text-xl text-[#1F1B18]"
                  >
                    <span>{link.label}</span>
                    <span className="text-sm text-[#8E4A49]">→</span>
                  </Link>
                ))}
              </nav>
            </div>
          ) : null}
        </header>

        <main>{children}</main>

        {/* Editorial Footer with NAP */}
        <footer className="border-t border-[#1F1B18]/12 bg-[#1F1B18] py-14 pb-28 text-[#EFE9DF] md:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-[family-name:var(--font-salon-serif)] text-4xl italic text-[#B8935E]">
                  Unhurried Beauty.
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#EFE9DF]/75">
                  A sunlit private beauty sanctuary on Sindhu Bhavan Road crafted
                  for considered hair colour, bridal poise, and barrier skin
                  rituals.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SALON_DATA.phoneHref}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium tracking-[0.12em] text-white uppercase transition hover:border-[#B8935E] hover:text-[#B8935E]"
                  >
                    <Phone size={13} aria-hidden="true" />
                    <span>{SALON_DATA.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#8E4A49] px-5 py-2 text-xs font-medium tracking-[0.14em] text-white uppercase transition hover:bg-[#A65857]"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-3">
                <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#B8935E] uppercase">
                  Atelier Index
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#EFE9DF]/80">
                  {[...LEFT_LINKS, ...RIGHT_LINKS].map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-[#B8935E]">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4">
                <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#B8935E] uppercase">
                  Visit & Hours
                </h2>
                <p className="mt-4 flex items-start gap-2.5 text-sm text-[#EFE9DF]/85">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#B8935E]"
                    aria-hidden="true"
                  />
                  <span>{SALON_DATA.address}</span>
                </p>
                <p className="mt-3 flex items-start gap-2.5 text-xs text-[#EFE9DF]/70">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-[#B8935E]"
                    aria-hidden="true"
                  />
                  <span>{SALON_DATA.hours}</span>
                </p>
                <a
                  href={SALON_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-medium tracking-wider text-[#B8935E] uppercase underline underline-offset-4 hover:text-white"
                >
                  Open Google Maps →
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#EFE9DF]/60 sm:flex-row">
              <span>© 2026 {SALON_DATA.brand} · Hair, Skin & Bridal</span>
              <a
                href={`mailto:${SALON_DATA.email}`}
                className="hover:text-[#B8935E]"
              >
                {SALON_DATA.email}
              </a>
            </div>
          </div>
        </footer>

        {/* Sticky Mobile Call / WhatsApp Bar */}
        <div className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#1F1B18]/12 bg-[#FAF7F2]/95 p-2.5 backdrop-blur-md md:hidden">
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
            <a
              href={SALON_DATA.phoneHref}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#1F1B18]/20 bg-white px-4 text-xs font-semibold tracking-wider text-[#1F1B18] uppercase"
            >
              <Phone size={15} className="text-[#8E4A49]" aria-hidden="true" />
              <span>Call Atelier</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#8E4A49] px-4 text-xs font-semibold tracking-wider text-white uppercase"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
