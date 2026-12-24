import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Flame, Sparkles } from 'lucide-react';
import {
  formatInr,
  getCategoryLabel,
  getDishBySlug,
  menuDishes,
} from '@/data/restaurant';
import { DietaryMark } from '@/components/restaurant/DietaryMark';

interface DishPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return menuDishes.map((dish) => ({ slug: dish.slug }));
}

export async function generateMetadata({ params }: DishPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dish = getDishBySlug(slug);
  if (!dish) {
    return { title: 'Dish Not Found' };
  }
  return {
    title: dish.name,
    description: dish.shortDescription,
  };
}

export default async function RestaurantDishDetailPage({ params }: DishPageProps) {
  const { slug } = await params;
  const dish = getDishBySlug(slug);

  if (!dish) {
    notFound();
  }

  const relatedDishes = menuDishes
    .filter((item) => item.slug !== dish.slug && item.category === dish.category)
    .slice(0, 2);

  return (
    <div className="bg-[#110D0B] py-14 text-[#F5EDE0] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <Link
          href="/restaurant/menu"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D] transition-colors hover:text-[#E89B2D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Seasonal Menu</span>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[140px] rounded-b-3xl border border-[#E89B2D]/30 bg-[#1B1410]">
              <Image
                src={dish.image}
                alt={dish.imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#F5EDE0]/18 bg-[#1B1410] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
                {getCategoryLabel(dish.category)}
              </span>
              <DietaryMark isVeg={dish.isVeg} showLabel />
              {dish.isSignature ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E89B2D]/50 bg-[#1B1410] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E89B2D]">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Signature
                </span>
              ) : null}
            </div>

            <h1 className="font-[family-name:var(--font-rest-display)] text-4xl leading-[1.08] tracking-tight text-[#F5EDE0] sm:text-5xl">
              {dish.name}
            </h1>

            <p className="text-2xl font-semibold tabular-nums text-[#E89B2D]">
              {formatInr(dish.priceInr)}
            </p>

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B39D]">
              {dish.provenance}
            </p>

            <p className="max-w-[58ch] text-base leading-relaxed text-[#F5EDE0]/90">
              {dish.fullDescription}
            </p>

            <dl className="space-y-4 rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410] p-6 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E89B2D]">
                  Hearth Method
                </dt>
                <dd className="mt-1 text-[#F5EDE0]">{dish.hearthMethod}</dd>
              </div>
              <div className="border-t border-[#F5EDE0]/10 pt-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E89B2D]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sommelier Pairing Note</span>
                </dt>
                <dd className="mt-1 text-[#F5EDE0]">{dish.pairingNote}</dd>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-[#F5EDE0]/10 pt-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]">
                    Spice Profile
                  </dt>
                  <dd className="mt-1 text-[#F5EDE0]">{dish.spiceLevel}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B39D]">
                    Allergens
                  </dt>
                  <dd className="mt-1 text-[#F5EDE0]">{dish.allergens.join(', ')}</dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/restaurant/reservations"
                className="inline-flex items-center gap-2 rounded-full bg-[#E89B2D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#110D0B] transition-colors hover:bg-[#ECA948]"
              >
                <span>Reserve a Table</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/restaurant/menu"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5EDE0]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5EDE0] transition-colors hover:border-[#E89B2D] hover:text-[#E89B2D]"
              >
                <span>Explore Full Menu</span>
              </Link>
            </div>
          </div>
        </div>

        {relatedDishes.length > 0 ? (
          <section className="mt-20 border-t border-[#F5EDE0]/12 pt-12">
            <h2 className="font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0]">
              More from {getCategoryLabel(dish.category)}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedDishes.map((item) => (
                <Link
                  key={item.slug}
                  href={`/restaurant/menu/${item.slug}`}
                  className="group rounded-2xl border border-[#F5EDE0]/12 bg-[#1B1410] p-6 transition-colors hover:border-[#E89B2D]/50"
                >
                  <div className="flex items-center justify-between gap-4">
                    <DietaryMark isVeg={item.isVeg} />
                    <span className="font-semibold tabular-nums text-[#E89B2D]">
                      {formatInr(item.priceInr)}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-rest-display)] text-xl text-[#F5EDE0] group-hover:text-[#E89B2D]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#C4B39D]">{item.shortDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
