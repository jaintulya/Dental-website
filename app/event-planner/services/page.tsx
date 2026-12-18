import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { EVENT_PLANNER_DATA } from '@/data/event-planner';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export const metadata: Metadata = {
  title: 'Event & Wedding Services | Utsav Events & Weddings, Bhopal',
  description:
    'Haldi & Mehendi styling, Sangeet production, architectural wedding mandaps, destination weddings, and corporate galas across Bhopal & Madhya Pradesh.',
};

export default function EventServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#C59B43]/35 pb-8">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C2332] uppercase">
          01 / Celebration Verticals
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-events-display)] text-[clamp(2rem,4vw,3.25rem)] leading-tight text-[#231B17]">
          Wedding Decor, Planning &amp; Corporate Production
        </h1>
        <p className="mt-3 max-w-[62ch] text-base text-[#73645A]">
          Every vertical is produced in-house by our Bhopal carpentry, floral,
          and lighting crew with transparent starting prices and itemised
          proposals.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {EVENT_PLANNER_DATA.services.map((service, index) => (
          <article
            key={service.slug}
            className="grid overflow-hidden border border-[#C59B43]/35 bg-white lg:grid-cols-12"
          >
            <div
              className={`relative aspect-[16/10] bg-[#F3ECE1] lg:col-span-5 lg:aspect-auto ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 94vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C59B43]/25 pb-3">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8C2332] uppercase">
                    {service.category} · {service.guestRange}
                  </span>
                  <span className="font-[family-name:var(--font-events-display)] text-xl tabular-nums text-[#8C2332]">
                    From ₹{service.startingPriceInr.toLocaleString('en-IN')}
                  </span>
                </div>

                <h2 className="mt-4 font-[family-name:var(--font-events-display)] text-2xl text-[#231B17] sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#73645A]">
                  {service.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#231B17]/85"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-[#8C2332]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#C59B43]/25 pt-5">
                <a
                  href={buildWhatsAppLink(
                    EVENT_PLANNER_DATA.whatsappNumber,
                    `Hello Utsav Events, I would like a detailed quote for ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#8C2332] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FCF9F4] uppercase transition hover:bg-[#231B17]"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Quote</span>
                </a>
                <Link
                  href="/event-planner/contact"
                  className="inline-flex min-h-[44px] items-center border border-[#C59B43]/50 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#231B17] uppercase transition hover:border-[#8C2332] hover:text-[#8C2332]"
                >
                  Check Date Availability
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
