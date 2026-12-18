'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { EVENT_PLANNER_DATA } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const EVENTS_LINKS = [
  { label: 'Home', href: '/event-planner' },
  { label: 'Services', href: '/event-planner/services' },
  { label: 'Portfolio', href: '/event-planner/portfolio' },
  { label: 'Packages', href: '/event-planner/packages' },
  { label: 'Contact', href: '/event-planner/contact' },
];

export function EventsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    EVENT_PLANNER_DATA.whatsappNumber,
    'Hello Utsav Events & Weddings, I would like to discuss planning and decor for our upcoming celebration.',
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FCF9F4] text-[#231B17] selection:bg-[#8C2332] selection:text-[#FCF9F4]">
      {/* Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#C59B43]/30 bg-[#FCF9F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/event-planner" className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C59B43]/60 bg-[#8C2332] text-[#FCF9F4]">
              <Sparkles size={16} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-events-display)] text-xl leading-none text-[#231B17] sm:text-2xl">
                {EVENT_PLANNER_DATA.shortBrand}
              </span>
              <span className="mt-1 block text-[9.5px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
                Weddings &amp; Decor · Bhopal
              </span>
            </div>
          </Link>

          <nav
            aria-label="Event planner navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {EVENTS_LINKS.map((item) => {
              const active =
                item.href === '/event-planner'
                  ? pathname === '/event-planner'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    active
                      ? 'text-[#8C2332] underline decoration-[#C59B43] underline-offset-8'
                      : 'text-[#73645A] hover:text-[#231B17]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={EVENT_PLANNER_DATA.phoneHref}
              className="hidden min-h-[40px] items-center gap-1.5 border border-[#C59B43]/45 px-3.5 py-2 text-xs font-semibold text-[#231B17] transition hover:border-[#8C2332] hover:text-[#8C2332] xl:inline-flex"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{EVENT_PLANNER_DATA.phoneDisplay}</span>
            </a>
            <Link
              href="/event-planner/contact"
              className="hidden min-h-[42px] items-center bg-[#8C2332] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase transition hover:bg-[#6F1B27] sm:inline-flex"
            >
              Plan Your Event
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle event navigation"
              className="flex h-11 w-11 items-center justify-center border border-[#C59B43]/50 text-[#231B17] lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#C59B43]/25 bg-[#F3ECE1] px-4 py-4 lg:hidden">
            <nav className="grid gap-1">
              {EVENTS_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#C59B43]/20 px-2 font-[family-name:var(--font-events-display)] text-lg text-[#231B17]"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#8C2332]">→</span>
                </Link>
              ))}
              <Link
                href="/event-planner/contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-[44px] items-center justify-center bg-[#8C2332] text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase"
              >
                Plan Your Event
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      {/* Footer with NAP */}
      <footer className="border-t border-[#C59B43]/35 bg-[#231B17] py-14 pb-28 text-[#F3ECE1]/80 md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-events-display)] text-3xl text-[#FCF9F4]">
                {EVENT_PLANNER_DATA.brand}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#C59B43] uppercase">
                {EVENT_PLANNER_DATA.locality} · MP &amp; Destination Weddings
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F3ECE1]/75">
                Architectural wedding mandaps, floral design, Sangeet
                production, and corporate galas — crafted with in-house
                production and transparent budgets.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#8C2332] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase transition hover:bg-[#C59B43] hover:text-[#231B17]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Planner</span>
                </a>
                <a
                  href={EVENT_PLANNER_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#C59B43]/50 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase transition hover:border-[#C59B43] hover:text-[#C59B43]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>Call Studio</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B43] uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {EVENTS_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[#F3ECE1]/80 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B43] uppercase">
                Design Studio &amp; Hours
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#F3ECE1]/85">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-[#C59B43]"
                  aria-hidden="true"
                />
                <span>{EVENT_PLANNER_DATA.address}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#F3ECE1]/70">
                {EVENT_PLANNER_DATA.hours}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#FCF9F4]">
                <a
                  href={EVENT_PLANNER_DATA.phoneHref}
                  className="hover:text-[#C59B43]"
                >
                  {EVENT_PLANNER_DATA.phoneDisplay}
                </a>
              </p>
              <p className="mt-1 text-xs text-[#F3ECE1]/65">
                <a
                  href={`mailto:${EVENT_PLANNER_DATA.email}`}
                  className="hover:text-white"
                >
                  {EVENT_PLANNER_DATA.email}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#C59B43]/20 pt-6 text-xs text-[#F3ECE1]/55 sm:flex-row">
            <span>
              © 2026 {EVENT_PLANNER_DATA.brand} · Arera Colony, Bhopal
            </span>
            <span>In-House Floral &amp; Decor Production · MP &amp; Rajasthan</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#C59B43]/35 bg-[#FCF9F4]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={EVENT_PLANNER_DATA.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 border border-[#8C2332]/40 bg-white text-xs font-semibold tracking-wider text-[#231B17] uppercase"
          >
            <Phone size={15} className="text-[#8C2332]" aria-hidden="true" />
            <span>Call Studio</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 bg-[#8C2332] text-xs font-semibold tracking-wider text-[#FCF9F4] uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
