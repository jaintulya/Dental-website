'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flower2, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const SPA_LINKS = [
  { label: 'Sanctuary', href: '/spa' },
  { label: 'Treatments', href: '/spa/treatments' },
  { label: 'Practitioners', href: '/spa/therapists' },
  { label: 'Packages & Vouchers', href: '/spa/packages' },
  { label: 'Book Session', href: '/spa/booking' },
];

export function SpaShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    SPA_DATA.whatsappNumber,
    'Hello Aura Wellness, I would like to book a therapy session.',
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F4EF] text-[#26231F] selection:bg-[#3D5A4C] selection:text-[#F7F4EF]">
      {/* Minimalist Header */}
      <header className="sticky top-0 z-40 border-b border-[#26231F]/10 bg-[#F7F4EF]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/spa" className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3D5A4C] text-[#F7F4EF]">
              <Flower2 size={16} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-spa-serif)] text-xl leading-none tracking-wide text-[#26231F] sm:text-2xl">
                {SPA_DATA.brand}
              </span>
              <span className="mt-0.5 block text-[10px] font-bold tracking-[0.22em] text-[#B87D5B] uppercase">
                Ayurveda &amp; Spa · Ahmedabad
              </span>
            </div>
          </Link>

          <nav
            aria-label="Spa sanctuary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {SPA_LINKS.map((item) => {
              const active =
                item.href === '/spa'
                  ? pathname === '/spa'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-bold tracking-[0.14em] uppercase transition ${
                    active
                      ? 'text-[#3D5A4C] underline underline-offset-8'
                      : 'text-[#6E675E] hover:text-[#26231F]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SPA_DATA.phoneHref}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#26231F]/15 px-3.5 py-2 text-xs font-bold text-[#26231F] transition hover:border-[#3D5A4C] hover:text-[#3D5A4C] xl:inline-flex"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{SPA_DATA.phoneDisplay}</span>
            </a>
            <Link
              href="/spa/booking"
              className="hidden min-h-[40px] items-center rounded-full bg-[#3D5A4C] px-5 py-2 text-xs font-bold tracking-[0.14em] text-[#F7F4EF] uppercase transition hover:bg-[#2F463B] sm:inline-flex"
            >
              Book a Session
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle spa navigation"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#26231F]/15 text-[#26231F] lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#26231F]/10 bg-[#EFECE6] px-4 py-4 lg:hidden">
            <nav className="grid gap-1">
              {SPA_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#26231F]/10 px-2 font-[family-name:var(--font-spa-serif)] text-lg text-[#26231F]"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#B87D5B]">→</span>
                </Link>
              ))}
              <Link
                href="/spa/booking"
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-[#3D5A4C] text-xs font-bold tracking-[0.14em] text-[#F7F4EF] uppercase"
              >
                Book a Session
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      {/* Footer with NAP */}
      <footer className="border-t border-[#26231F]/10 bg-[#26231F] py-14 pb-28 text-[#EFECE6]/80 md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-spa-serif)] text-3xl text-[#F7F4EF]">
                {SPA_DATA.brand}
              </p>
              <p className="mt-1 text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
                {SPA_DATA.neighborhood} · {SPA_DATA.city}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EFECE6]/75">
                Unhurried Ayurvedic bodywork, deep myofascial release, and
                botanical facials in quiet, freshly sanitized private suites.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3D5A4C] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#F7F4EF] uppercase transition hover:bg-[#B87D5B]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href={SPA_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EFECE6]/25 px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#F7F4EF] uppercase transition hover:border-[#B87D5B]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
                Sanctuary Links
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SPA_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[#EFECE6]/80 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#B87D5B] uppercase">
                Location &amp; Timings
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#EFECE6]/85">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-[#B87D5B]"
                  aria-hidden="true"
                />
                <span>{SPA_DATA.address}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#EFECE6]/70">
                {SPA_DATA.hours}
              </p>
              <p className="mt-3 text-sm font-bold text-[#F7F4EF]">
                <a href={SPA_DATA.phoneHref} className="hover:text-[#B87D5B]">
                  {SPA_DATA.phoneDisplay}
                </a>
              </p>
              <p className="mt-1 text-xs text-[#EFECE6]/65">
                <a href={`mailto:${SPA_DATA.email}`} className="hover:text-white">
                  {SPA_DATA.email}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#EFECE6]/55 sm:flex-row">
            <span>
              © 2026 {SPA_DATA.brand} · {SPA_DATA.city}
            </span>
            <span>By appointment · Quiet digital-free wellness sanctuary</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#26231F]/12 bg-[#F7F4EF]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={SPA_DATA.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#3D5A4C]/30 bg-white text-xs font-bold tracking-wider text-[#26231F] uppercase"
          >
            <Phone size={15} className="text-[#3D5A4C]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3D5A4C] text-xs font-bold tracking-wider text-[#F7F4EF] uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
