import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { RESTAURANT_DATA } from '@/data/restaurant';

export const metadata: Metadata = {
  title: 'Courtyard Gallery | Aura Kitchen & Courtyard',
  description:
    'Ambience, copper plating, and lantern-lit courtyard tables at Aura Kitchen & Courtyard.',
};

const PHOTOS = [
  {
    src: '/assets/restaurant/courtyard.jpg',
    title: 'Mango-Tree Evening Courtyard',
    note: 'Open-air stone terrace accommodating intimate 2-tops and 8-guest tables under brass lanterns.',
    alt: 'Upscale modern Indian outdoor courtyard restaurant with amber lanterns',
  },
  {
    src: '/assets/restaurant/hero.jpg',
    title: 'Open-Fire Tasting Presentation',
    note: 'Warm wood-charred small plates finished tableside over toasted black pepper & saffron emulsion.',
    alt: 'Saffron glazed fine dining small plate on dark stoneware',
  },
  {
    src: '/assets/restaurant/dish-thali.jpg',
    title: 'Stoneware & Copper Kettle Service',
    note: 'Hand-spun copper vessels and matte studio pottery crafted by Ahmedabad ceramicists.',
    alt: 'Millet handvo and copper bowl of slow simmered dal with charred flatbread',
  },
  {
    src: '/assets/restaurant/chef.jpg',
    title: 'Pass & Herb Finishing Station',
    note: 'Every plate is dressed immediately before table service with micro-herbs & house oils.',
    alt: 'Executive chef finishing dish at kitchen pass',
  },
];

export default function RestaurantGalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#231914]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
            03 / Atmosphere &amp; Plating
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#231914]">
            Courtyard Visual Archive
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#6B5B51]">
            Inside our 44-cover dining room, open mango garden lawn, and private
            timber gathering alcoves in Bodakdev.
          </p>
        </div>
        <Link
          href="/restaurant/reservations"
          className="inline-flex min-h-[44px] w-fit items-center rounded-full bg-[#B84326] px-6 py-2.5 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:bg-[#9A351C]"
        >
          Book Evening Table
        </Link>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {PHOTOS.map((photo) => (
          <figure
            key={photo.title}
            className="overflow-hidden rounded-2xl border border-[#231914]/12 bg-[#F0E8DA]/65"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 92vw, 46vw"
                className="object-cover"
              />
            </div>
            <figcaption className="p-6">
              <h2 className="font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914]">
                {photo.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6B5B51]">
                {photo.note}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Private Seating Zones Overview */}
      <section className="mt-16 border-t border-[#231914]/15 pt-14">
        <h2 className="font-[family-name:var(--font-restaurant-serif)] text-3xl text-[#231914]">
          Seating Areas &amp; Group Capacities
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {RESTAURANT_DATA.seatingZones.map((zone) => (
            <div
              key={zone.id}
              className="rounded-xl border border-[#231914]/12 bg-[#F0E8DA]/65 p-6"
            >
              <p className="text-xs font-bold tracking-wider text-[#3F5E45] uppercase">
                {zone.capacity}
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914]">
                {zone.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5B51]">
                {zone.vibe}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
