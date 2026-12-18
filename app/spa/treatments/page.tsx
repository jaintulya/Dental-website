import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SPA_DATA } from '@/data/spa';

export const metadata: Metadata = {
  title: 'Spa Treatments & Rituals | Aura Wellness',
  description:
    'Ayurvedic abhyanga, deep myofascial release, botanical facials, and private couples sanctuary suites.',
};

export default function SpaTreatmentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-[#243428]/15 pb-8">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9E6B43] uppercase">
          01 / Sanctuary Menu
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-spa-serif)] text-5xl text-[#243428]">
          Therapies &amp; Menu Tariffs
        </h1>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {SPA_DATA.treatments.map((t) => (
          <Link
            key={t.slug}
            href={`/spa/treatments/${t.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#243428]/12 bg-white transition hover:border-[#9E6B43]"
          >
            <div className="relative aspect-[16/10] bg-[#D8DDD1]">
              <Image
                src={t.image}
                alt={t.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 46vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#9E6B43] uppercase">
                  {t.category} · Best for {t.moodTag}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
                  {t.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#243428]/75">
                  {t.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#243428]/10 pt-4 text-xs">
                <span className="font-semibold text-[#243428]">
                  {t.durations
                    .map((d) => `${d.mins}m: ₹${d.priceInr.toLocaleString('en-IN')}`)
                    .join(' · ')}
                </span>
                <span className="font-semibold text-[#9E6B43]">Read Ritual →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Etiquette & Aftercare Guide */}
      <section className="mt-16 rounded-2xl border border-[#243428]/12 bg-white p-8 sm:p-10">
        <h2 className="font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
          Arrival Etiquette &amp; Session Preparation
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Arrive 15 Minutes Early',
              detail:
                'Change into soft organic cotton linens without rush while sipping warm ginger-tulsi tea prior to stepping into your suite.',
            },
            {
              title: 'Silent Phone Policy',
              detail:
                'Treatment rooms remain completely digital-free so breathing, warm sesame oils, and quiet steam recovery stay uninterrupted.',
            },
            {
              title: 'Custom Pressure & Oil Temperature',
              detail:
                'Let your practitioner adjust oil warmth and thumb pressure anytime during deep myofascial or abhyanga strokes.',
            },
          ].map((tip) => (
            <div key={tip.title} className="rounded-xl bg-[#F3EFE9] p-5">
              <h3 className="font-semibold text-[#243428]">{tip.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#243428]/75">
                {tip.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
