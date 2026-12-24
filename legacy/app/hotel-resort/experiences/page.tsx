import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { RIVERHOUSE_DATA } from '@/data/hotel-resort';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { ClipPlate } from '@/components/hotel-resort/ClipPlate';

export const metadata: Metadata = {
  title: 'Riverhouse Experiences & Sarang River Trails',
  description:
    'Dawn Sarang River kayaking, 17th-century cenotaph walks, dusk ghat tea, and lantern courtyard suppers guided by Chief Naturalist Harshvardhan Singh (Sample Demo).',
};

export default function HotelExperiencesPage() {
  const curateHref = buildWhatsAppLink(
    RIVERHOUSE_DATA.whatsappNumber,
    `Namaste ${RIVERHOUSE_DATA.brand}, I would like to schedule Dawn Kayaking or a private Cenotaph Walk with Chief Naturalist Harshvardhan Singh.`,
  );

  return (
    <div className="bg-[#0B1A1E] pt-16 pb-24 md:pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="grid gap-10 border-b border-[#F3ECE1]/14 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D49542] uppercase">
              River Rituals · Chief Naturalist Harshvardhan Singh
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-hotel-display)] text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.08] tracking-[0.04em] text-[#F3ECE1]">
              Quiet Encounters With River & Stone
            </h1>
            <p className="mt-4 max-w-[56ch] font-[family-name:var(--font-hotel-serif)] text-xl italic leading-relaxed text-[#B7C3C2]">
              Every expedition from Kothi 11 is timed to Sample Town’s quietest hours—paddling the
              Sarang River before sunrise and walking the cenotaphs before day visitors arrive.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ClipPlate className="rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={RIVERHOUSE_DATA.experiencesImage}
                  alt={RIVERHOUSE_DATA.experiencesAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </ClipPlate>
          </div>
        </header>

        <section className="mt-14 divide-y divide-[#F3ECE1]/14 border-b border-[#F3ECE1]/14">
          {RIVERHOUSE_DATA.chronology.map((exp) => (
            <article key={exp.id} className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D49542] uppercase tabular-nums">
                  {exp.order} · {exp.time}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1] sm:text-3xl">
                  {exp.title}
                </h2>
                <p className="mt-2 font-[family-name:var(--font-hotel-serif)] text-base italic text-[#B7C3C2]">
                  {exp.host}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="max-w-[56ch] text-[15px] leading-[1.8] text-[#B7C3C2]">
                  {exp.detail}
                </p>
                <p className="mt-3 text-xs font-medium text-[#D49542]">{exp.inclusionNote}</p>
              </div>

              <div className="flex flex-col gap-2 text-xs text-[#B7C3C2] lg:col-span-3 lg:items-end lg:text-right">
                <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] text-[#F3ECE1] uppercase">
                  <MapPin size={14} className="text-[#D49542]" aria-hidden="true" />
                  <span>{exp.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tracking-[0.12em] uppercase tabular-nums">
                  <Clock size={14} className="text-[#D49542]" aria-hidden="true" />
                  <span>{exp.duration}</span>
                </span>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-2xl border border-[#F3ECE1]/14 bg-[#12262B] p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D49542] uppercase">
                Custom Bundelkhand Itineraries
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-hotel-display)] text-2xl tracking-[0.04em] text-[#F3ECE1] sm:text-3xl">
                Extending to Datia Palace or Khajuraho?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#B7C3C2]">
                Our estate desk coordinates chauffeured day journeys to Datia’s seven-storey Bir
                Singh Palace, Sample Town Wildlife Sanctuary birding trails, and direct onward transfers
                to Khajuraho Airport or Panna.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={curateHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D49542] px-6 text-xs font-bold tracking-[0.14em] text-[#0B1A1E] uppercase transition-colors hover:bg-[#E1A658] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE1]"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Curate With Naturalist</span>
              </a>
              <Link
                href="/hotel-resort/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F3ECE1]/25 bg-[#0B1A1E] px-6 text-xs font-semibold tracking-[0.14em] text-[#F3ECE1] uppercase transition-colors hover:border-[#D49542] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49542]"
              >
                <span>Plan Your Dates</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
