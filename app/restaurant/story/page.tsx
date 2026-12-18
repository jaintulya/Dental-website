import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Sparkles, Utensils } from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';

export const metadata: Metadata = {
  title: 'Our Kitchen Story | Aura Kitchen & Courtyard',
  description:
    'Discover the heirloom Gujarat millets, copper kettle craftsmanship, and Chef Kabir Suri behind Aura Kitchen & Courtyard.',
};

const PROVENANCE_LEDGER = [
  {
    region: 'Kutch & Bhavnagar',
    ingredient: 'Heirloom Bajra, Jowar & Ragi',
    notes:
      'Cold stone-milled in small weekly batches for thin crisp rotlas and fermenting batters.',
  },
  {
    region: 'Gir & Anand Pastures',
    ingredient: 'Cultured A2 Bilona Ghee & Milk',
    notes:
      'Used exclusively in slow stoneware dals, tempering tadkas, and hand-churned saffron desserts.',
  },
  {
    region: 'Surat & Valsad Coast',
    ingredient: 'Green Garlic, Tender Suran & Tamarind',
    notes:
      'Delivered fresh mornings for wood-fired skewers, smoked chutneys, and warm winter plates.',
  },
];

export default function RestaurantStoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#231914]/15 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
            02 / Culinary Heritage
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-restaurant-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#231914]">
            Heirloom grain, copper fire &amp; open sky in Bodakdev.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B5B51]">
            Built around an older shaded mango courtyard, our kitchen pairs
            patient slow-cooked stocks and native Saurashtra grains with warm
            contemporary plating without rushing table turns.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#231914]/15 lg:col-span-6">
          <Image
            src="/assets/restaurant/courtyard.jpg"
            alt="Amber-lit outdoor mango tree courtyard tables at Aura Kitchen"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Chef & Chapters */}
      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-[#231914]/15">
            <Image
              src="/assets/restaurant/chef.jpg"
              alt="Head Chef Kabir Suri garnishing plate in open kitchen"
              fill
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="object-cover object-top"
            />
          </div>
          <div className="mt-4 rounded-xl border border-[#231914]/12 bg-[#F0E8DA] p-5">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#B84326] uppercase">
              <Utensils size={13} aria-hidden="true" />
              <span>Chef Kabir Suri · Head of Kitchen</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B5B51]">
              Trained across Mumbai coastal dining rooms and regional family
              kitchens across Kutch before opening our 44-cover garden
              courtyard.
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          {RESTAURANT_DATA.storyChapters.map((chap) => (
            <div
              key={chap.step}
              className="rounded-xl border border-[#231914]/12 bg-[#F0E8DA]/65 p-6"
            >
              <span className="text-xs font-bold tracking-wider text-[#B84326] tabular-nums uppercase">
                Chapter {chap.step}
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914]">
                {chap.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5B51]">
                {chap.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredient Provenance & Dedicated Jain Kitchen */}
      <section className="mt-18 border-t border-[#231914]/15 pt-14">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B84326] uppercase">
            <Sparkles size={13} aria-hidden="true" />
            <span>Ingredient Ledger</span>
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-3xl text-[#231914] sm:text-4xl">
            Sourced directly from regional growers
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PROVENANCE_LEDGER.map((item) => (
            <div
              key={item.region}
              className="rounded-xl border border-[#231914]/12 bg-[#F0E8DA]/65 p-6"
            >
              <p className="text-xs font-bold tracking-wider text-[#B84326] uppercase">
                {item.region}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-restaurant-serif)] text-2xl text-[#231914]">
                {item.ingredient}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5B51]">
                {item.notes}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#3F5E45]/30 bg-[#3F5E45]/10 p-7 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#3F5E45] uppercase">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Separate Jain &amp; Allergen Pass</span>
            </p>
            <p className="mt-1.5 text-sm text-[#231914]">
              Jain menu preparations are cooked using dedicated copper kettles,
              utensils, and cold-milled oils on a strictly segregated prep
              counter.
            </p>
          </div>
          <Link
            href="/restaurant/reservations"
            className="inline-flex min-h-[46px] shrink-0 items-center rounded-full bg-[#B84326] px-7 py-3 text-xs font-bold tracking-wider text-[#FAF6EE] uppercase transition hover:bg-[#9A351C]"
          >
            Reserve a Table →
          </Link>
        </div>
      </section>
    </div>
  );
}
