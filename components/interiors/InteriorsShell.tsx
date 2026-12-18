'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { INTERIORS_DATA } from '@/data/interiors';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

const INT_LINKS = [
  { label: 'Studio', href: '/interior-design' },
  { label: 'Portfolio', href: '/interior-design/projects' },
  { label: 'Services', href: '/interior-design/services' },
  { label: 'Process', href: '/interior-design/process' },
  { label: 'Free Estimate', href: '/interior-design/contact' },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Hebatpur+Thaltej+Road+Ahmedabad';

export function InteriorsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    INTERIORS_DATA.whatsappNumber,
    'Hello Aura Interiors, I would like to share my floor plan for a free design estimate.',
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F4EFEA] text-[#1F1B18] selection:bg-[#A65338] selection:text-[#FAF8F5]">
      {/* Studio Header */}
      <header className="sticky top-0 z-40 border-b border-[#1F1B18]/12 bg-[#F4EFEA]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/interior-design" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-[#1F1B18]/80 bg-[#FAF8F5] text-[#A65338]">
              <Compass size={17} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-[family-name:var(--font-interiors-serif)] text-2xl leading-none tracking-wide text-[#1F1B18]">
                Aura Interiors
              </span>
              <span className="mt-0.5 block text-[11px] font-medium tracking-[0.2em] text-[#6B625A] uppercase">
                Turnkey Architecture · Thaltej
              </span>
            </div>
          </Link>

          <nav
            aria-label="Interior design navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {INT_LINKS.map((item) => {
              const active =
                item.href === '/interior-design'
                  ? pathname === '/interior-design'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium tracking-wide transition ${
                    active
                      ? 'text-[#A65338] underline decoration-[#A65338]/70 underline-offset-8'
                      : 'text-[#6B625A] hover:text-[#1F1B18]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/interior-design/contact"
              className="hidden min-h-[42px] items-center bg-[#A65338] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#FAF8F5] uppercase transition hover:bg-[#8B432B] sm:inline-flex"
            >
              Get Free Estimate
            </Link>
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label="Toggle studio menu"
              className="flex h-11 w-11 items-center justify-center border border-[#1F1B18]/25 text-[#1F1B18] md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[#1F1B18]/12 bg-[#FAF8F5] px-4 py-4 md:hidden">
            <nav
              className="grid gap-1"
              aria-label="Mobile interior design navigation"
            >
              {INT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#1F1B18]/10 px-2 font-[family-name:var(--font-interiors-serif)] text-2xl text-[#1F1B18]"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#A65338]">→</span>
                </Link>
              ))}
              <Link
                href="/interior-design/contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-[46px] items-center justify-center bg-[#A65338] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FAF8F5] uppercase"
              >
                Get Free Estimate
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      {/* Footer with NAP */}
      <footer className="border-t border-[#1F1B18]/15 bg-[#1F1B18] py-14 pb-24 text-[#F4EFEA]/80 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-[family-name:var(--font-interiors-serif)] text-4xl text-[#FAF8F5]">
                Stone, Timber &amp; Light.
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F4EFEA]/75">
                Fixed-price turnkey interior architecture, BWP-grade modular
                kitchens, and custom millwork from our Thaltej experience
                centre.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={INTERIORS_DATA.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#F4EFEA]/25 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#FAF8F5] uppercase transition hover:border-[#FAF8F5]"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{INTERIORS_DATA.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#A65338] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#FAF8F5] uppercase transition hover:bg-[#8B432B]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Floor Plan</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-[#F4EFEA] uppercase">
                Studio Index
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {INT_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-[#F4EFEA] uppercase">
                Experience Centre
              </h2>
              <address className="mt-4 space-y-3 text-sm not-italic">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#A65338]"
                    aria-hidden="true"
                  />
                  <span>{INTERIORS_DATA.address}</span>
                </p>
                <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F4EFEA]/70">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-[#A65338]"
                    aria-hidden="true"
                  />
                  <span>{INTERIORS_DATA.hours}</span>
                </p>
                <p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#FAF8F5] uppercase underline underline-offset-4 hover:text-[#A65338]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#F4EFEA]/60 sm:flex-row">
            <span>
              © 2026 {INTERIORS_DATA.brand} · {INTERIORS_DATA.neighborhood},{' '}
              {INTERIORS_DATA.city}
            </span>
            <a
              href={`mailto:${INTERIORS_DATA.email}`}
              className="hover:text-[#FAF8F5]"
            >
              {INTERIORS_DATA.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call / WhatsApp Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#1F1B18]/15 bg-[#FAF8F5]/98 px-3 py-2.5 shadow-[0_-6px_20px_rgba(31,27,24,0.08)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={INTERIORS_DATA.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 border border-[#1F1B18]/25 bg-[#F4EFEA] px-4 py-2 text-xs font-semibold tracking-wider text-[#1F1B18] uppercase"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Studio</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 bg-[#5C6B5B] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF8F5] uppercase"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp Plan</span>
          </a>
        </div>
      </div>
    </div>
  );
}
