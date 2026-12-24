import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { galleryPlates, restaurantInfo } from '@/data/restaurant';
import { ClipReveal } from '@/components/restaurant/ClipReveal';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photographs of the twelve-foot babul wood hearth, sandstone courtyard, brass handi service, and evening atmosphere at Koyla 09, Sample District.',
};

export default function RestaurantGalleryPage() {
  return (
    <div className="bg-[#110D0B] py-16 text-[#F5EDE0] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <header className="mb-14 max-w-3xl border-b border-[#F5EDE0]/12 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E89B2D]">
            Visual Archive · {restaurantInfo.neighborhood}
          </p>
          <h1
            className="mt-4 font-[family-name:var(--font-rest-display)] leading-[1.04] tracking-tight text-[#F5EDE0]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}
          >
            Light, Ember &amp; Sandstone
          </h1>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#C4B39D]">
            A quiet look inside our C-Scheme courtyard, the evening wood-fire counter, and the
            hammered brass service that defines dinner at Koyla 09.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {galleryPlates.map((plate, index) => {
            const colSpan =
              plate.span === 'wide'
                ? 'md:col-span-7'
                : plate.span === 'tall'
                  ? 'md:col-span-5'
                  : 'md:col-span-6';
            const aspect =
              plate.span === 'tall' ? 'aspect-[4/5]' : 'aspect-[16/10]';

            return (
              <figure
                key={plate.id}
                className={`overflow-hidden rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410] ${colSpan}`}
              >
                <ClipReveal
                  delay={index * 0.06}
                  className={`relative w-full overflow-hidden ${aspect}`}
                >
                  <Image
                    src={plate.image}
                    alt={plate.imageAlt}
                    fill
                    preload={index === 0}
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </ClipReveal>
                <figcaption className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E89B2D]">
                      {plate.chapter}
                    </p>
                    <h2 className="mt-1 font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0]">
                      {plate.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#C4B39D]">{plate.caption}</p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/restaurant/reservations"
            className="inline-flex items-center gap-2 rounded-full bg-[#E89B2D] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#110D0B] transition-colors hover:bg-[#ECA948]"
          >
            <span>Reserve Your Table</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
