import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  hearthManifestoChapters,
  restaurantInfo,
  teamMembers,
} from '@/data/restaurant';
import { ClipReveal } from '@/components/restaurant/ClipReveal';

export const metadata: Metadata = {
  title: 'Our Story & Team',
  description:
    'Meet Chef-Patron Raghavendra Rathore, Head Sommelier Devika Pareek, and General Manager Farhan Qureshi at Koyla 09, Sample District.',
};

export default function RestaurantStoryPage() {
  return (
    <div className="bg-[#110D0B] py-16 text-[#F5EDE0] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <header className="grid grid-cols-1 gap-10 border-b border-[#F5EDE0]/12 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E89B2D]">
              Our Story · Sector D (Sample)
            </p>
            <h1
              className="mt-4 font-[family-name:var(--font-rest-display)] leading-[1.04] tracking-tight text-[#F5EDE0]"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}
            >
              Built Around a Twelve-Foot Babul Fire
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#C4B39D]">
              Koyla 09 opened on Sawai Ram Singh Marg with a simple conviction:
              Rajasthani cooking deserves the same nocturnal focus, ingredient provenance, and
              unhurried craft as the world’s finest open-fire dining rooms—without ever losing the
              warmth of a Sample District courtyard.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ClipReveal className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E89B2D]/30 bg-[#1B1410]">
              <Image
                src="/assets/restaurant/chef.jpg"
                alt="Chef-Patron Raghavendra Rathore tending the open wood-fire hearth"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </ClipReveal>
          </div>
        </header>

        {/* Three Pillars */}
        <section className="border-b border-[#F5EDE0]/12 py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E89B2D]">
            Hearth Discipline
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-rest-display)] text-3xl text-[#F5EDE0] sm:text-4xl">
            Three Craft Constraints
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {hearthManifestoChapters.map((chapter) => (
              <div
                key={chapter.number}
                className="rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410] p-7"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E89B2D]">
                  {chapter.number}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0]">
                  {chapter.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C4B39D]">{chapter.body}</p>
                <p className="mt-5 border-t border-[#F5EDE0]/10 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EDE0]/80">
                  {chapter.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E89B2D]">
              The People Behind the Fire
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-rest-display)] text-3xl text-[#F5EDE0] sm:text-4xl">
              Kitchen, Cellar &amp; Dining Room
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {teamMembers.map((member, index) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410]"
              >
                <ClipReveal
                  delay={index * 0.08}
                  className="relative aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </ClipReveal>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E89B2D]">
                    {member.role}
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#C4B39D]">
                    {member.focus}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#F5EDE0]/85">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#F5EDE0]/12 bg-[#1B1410] p-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-[family-name:var(--font-rest-display)] text-2xl text-[#F5EDE0]">
                Join us at {restaurantInfo.address}
              </p>
              <p className="mt-1 text-sm text-[#C4B39D]">{restaurantInfo.hoursSummary}</p>
            </div>
            <Link
              href="/restaurant/reservations"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E89B2D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#110D0B] transition-colors hover:bg-[#ECA948]"
            >
              <span>Reserve Table</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
