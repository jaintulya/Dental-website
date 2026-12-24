import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, MessageCircle } from 'lucide-react';
import { RIVERHOUSE_DATA } from '@/data/hotel-resort';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ClipPlate } from '@/components/hotel-resort/ClipPlate';

export const metadata: Metadata = {
  title: 'Bundela Dining & Lantern Hearth',
  description:
    'Clay-hearth Bundela suppers, dusk riverfront tea, and slow morning breakfasts curated by Executive Chef Maitreyi Joshi at Kothi 11, Sample Town.',
};

export default function HotelDiningPage() {
  const privateDinnerHref = buildWhatsAppLink(
    RIVERHOUSE_DATA.whatsappNumber,
    `Namaste ${RIVERHOUSE_DATA.brand}, I would like to arrange a private riverside dinner or share dietary preferences with Executive Chef Maitreyi Joshi.`,
  );

  return (
    <div className="bg-[#0B1A1E] pt-16 pb-24 md:pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="grid gap-10 border-b border-[#F3ECE1]/14 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D49542] uppercase">
              Culinary Hearth · Executive Chef Maitreyi Joshi
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-hotel-display)] text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.08] tracking-[0.04em] text-[#F3ECE1]">
              Bundelkhand Kitchens Over Tamarind Embers
            </h1>
            <p className="mt-4 max-w-[56ch] font-[family-name:var(--font-hotel-serif)] text-xl italic leading-relaxed text-[#B7C3C2]">
              Stone-milled millets, wood-roasted orchard produce, wild mahua reductions, and
              earthen-handi suppers served beneath brass lanterns along the Sarang River.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ClipPlate className="rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={RIVERHOUSE_DATA.diningImage}
                  alt={RIVERHOUSE_DATA.diningAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </ClipPlate>
          </div>
        </header>

        <section className="mt-14 grid gap-6 lg:grid-cols-3">
          {RIVERHOUSE_DATA.diningRituals.map((ritual) => (
            <article
              key={ritual.id}
              className="flex flex-col justify-between rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-6 sm:p-8"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D49542] uppercase tabular-nums">
                  {ritual.serviceWindow}
                </p>
                <p className="mt-1 text-xs tracking-[0.14em] text-[#B7C3C2] uppercase">
                  {ritual.venue}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.03em] text-[#F3ECE1]">
                  {ritual.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#B7C3C2]">{ritual.summary}</p>
              </div>

              <div className="mt-6 border-t border-[#F3ECE1]/12 pt-5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49542] uppercase">
                  Seasonal Plates
                </p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {ritual.highlights.map((dish) => (
                    <li key={dish} className="flex items-start gap-2.5">
                      <Flame
                        size={14}
                        className="mt-1 shrink-0 text-[#D49542]"
                        aria-hidden="true"
                      />
                      <span className="text-[#B7C3C2]">{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D49542] uppercase">
                Private Ghat Table
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1] sm:text-3xl">
                Bespoke Lantern Suppers & Sattvik Menus
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#B7C3C2]">
                Whether marking an anniversary on our lower Sarang River stone ghat or requesting
                strictly vegetarian, Jain, or allergen-aware courses, Executive Chef Maitreyi Joshi
                curates every menu with 24 hours notice.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={privateDinnerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D49542] px-6 text-xs font-bold tracking-[0.14em] text-[#0B1A1E] uppercase transition-colors hover:bg-[#E1A658] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE1]"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Arrange Private Table</span>
              </a>
              <Link
                href="/hotel-resort/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F3ECE1]/25 bg-[#0B1A1E] px-6 text-xs font-semibold tracking-[0.14em] text-[#F3ECE1] uppercase transition-colors hover:border-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
              >
                <span>Reserve Your Stay</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
