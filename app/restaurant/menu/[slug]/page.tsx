import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';

export function generateStaticParams() {
  return RESTAURANT_DATA.dishes.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dish = RESTAURANT_DATA.dishes.find((d) => d.slug === slug);
  if (!dish) return { title: 'Dish Not Found' };
  return {
    title: `${dish.name} | Aura Kitchen & Courtyard`,
    description: dish.description,
  };
}

export default async function RestaurantDishDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dish = RESTAURANT_DATA.dishes.find((d) => d.slug === slug);
  if (!dish) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/restaurant/menu"
        className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#B84326] uppercase hover:underline"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>Back to Seasonal Menu</span>
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#231914]/15 bg-[#F0E8DA]">
            <Image
              src={dish.image}
              alt={dish.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 92vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center md:col-span-6">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#B84326] uppercase tabular-nums">
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] border border-[#3F5E45] bg-[#FAF6EE]"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-[#3F5E45]" />
            </span>
            <span>
              {dish.course} · ₹{dish.priceInr}
            </span>
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-4xl leading-tight text-[#231914] sm:text-5xl">
            {dish.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B5B51]">
            {dish.description}
          </p>

          <dl className="mt-8 space-y-4 border-y border-[#231914]/15 py-5 text-sm">
            <div>
              <dt className="text-xs font-bold tracking-wider text-[#B84326] uppercase">
                Sourcing &amp; Provenance
              </dt>
              <dd className="mt-1 font-medium text-[#231914]">
                {dish.provenance}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-wider text-[#B84326] uppercase">
                Palate Profile
              </dt>
              <dd className="mt-1 font-medium text-[#231914]">
                {dish.tastingNotes}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-wider text-[#B84326] uppercase">
                Recommended Courtyard Pairing
              </dt>
              <dd className="mt-1 font-medium text-[#231914]">
                {dish.pairing}
              </dd>
            </div>
          </dl>

          <Link
            href="/restaurant/reservations"
            className="mt-7 inline-flex min-h-[48px] w-fit items-center rounded-full bg-[#B84326] px-7 py-3 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:bg-[#9A351C]"
          >
            Reserve a Table for Tonight
          </Link>
        </div>
      </div>
    </div>
  );
}
