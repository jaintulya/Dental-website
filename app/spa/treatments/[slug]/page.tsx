import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Droplets, ShieldCheck } from 'lucide-react';
import { SPA_DATA, formatInr } from '@/data/spa';

interface TreatmentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SPA_DATA.treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: TreatmentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = SPA_DATA.treatments.find((t) => t.slug === slug);
  if (!treatment) {
    return { title: 'Ritual Not Found' };
  }
  return {
    title: treatment.title,
    description: `${treatment.subtitle}. ${treatment.summary}`,
  };
}

export default async function SpaTreatmentDetailPage({
  params,
}: TreatmentDetailPageProps) {
  const { slug } = await params;
  const treatment = SPA_DATA.treatments.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const otherRituals = SPA_DATA.treatments.filter((t) => t.slug !== treatment.slug).slice(0, 3);

  return (
    <>
      {/* Deep Moss-Olive Dossier Header */}
      <section className="bg-[#1B241E] text-[#F3EFE8] py-14 sm:py-20 border-b border-[#F3EFE8]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <Link
            href="/spa/treatments"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C98A63] hover:text-[#F3EFE8] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Ritual Menu</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C98A63]">
                <span>Ritual {treatment.code}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.primaryCategory}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.pressure} Pressure</span>
              </div>

              <h1 className="font-[family-name:var(--font-spa-display)] text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.08] tracking-[0.015em] text-[#F3EFE8]">
                {treatment.title}
              </h1>

              <p className="font-[family-name:var(--font-spa-serif)] italic text-xl sm:text-2xl text-[#B9C2BA] leading-relaxed">
                {treatment.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#F3EFE8]/90 leading-relaxed max-w-2xl">
                {treatment.summary}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={`/spa/booking?ritual=${treatment.slug}&duration=90`}
                  className="inline-flex items-center justify-center rounded-full bg-[#C98A63] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1B241E] transition-colors hover:bg-[#d89c77]"
                >
                  Reserve This Ritual
                </Link>
                <a
                  href={SPA_DATA.phoneHref}
                  className="inline-flex items-center justify-center rounded-full border border-[#F3EFE8]/25 bg-[#243028] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F3EFE8] transition-colors hover:border-[#C98A63]"
                >
                  Call {SPA_DATA.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[400px] aspect-[3/4] rounded-t-[180px] rounded-b-2xl overflow-hidden border border-[#C98A63]/35 bg-[#243028]">
                <Image
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  fill
                  preload
                  sizes="(max-width: 768px) 92vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Linen Tariff & Protocol Breakdown */}
      <section className="bg-[#F2EDE4] text-[#1E2520] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Duration Tariffs + Botanical Origin */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-[#1E2520]/15 bg-[#E7E0D3] p-6 sm:p-8 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                Sitting Durations &amp; Tariffs
              </p>
              <div className="divide-y divide-[#1E2520]/12">
                {treatment.durations.map((opt) => (
                  <div
                    key={opt.mins}
                    className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="font-[family-name:var(--font-spa-display)] text-xl text-[#1E2520] tabular-nums">
                        {opt.mins} Minutes
                      </p>
                      <p className="text-xs text-[#515B53] leading-relaxed">{opt.ritualNote}</p>
                    </div>
                    <div className="text-right shrink-0 space-y-2">
                      <p className="font-[family-name:var(--font-spa-display)] text-2xl text-[#1E2520] tabular-nums">
                        {formatInr(opt.priceInr)}
                      </p>
                      <Link
                        href={`/spa/booking?ritual=${treatment.slug}&duration=${opt.mins}`}
                        className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C4A27] hover:text-[#1E2520]"
                      >
                        Select →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2520]/12 bg-[#F2EDE4] p-6 space-y-4">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Botanical Formulation</span>
              </p>
              <p className="text-sm font-bold text-[#1E2520]">{treatment.botanicalBlend}</p>
              <p className="text-sm text-[#515B53] leading-relaxed">{treatment.oilOrigin}</p>
              <p className="text-xs text-[#515B53] border-t border-[#1E2520]/10 pt-3">
                <span className="font-bold text-[#1E2520]">Pressure Character:</span>{' '}
                {treatment.pressureNote}
              </p>
            </div>
          </div>

          {/* Right: Ritual Flow, Benefits, Hygiene */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                Step-by-Step Sitting Cadence
              </p>
              <ol className="divide-y divide-[#1E2520]/15 border-y border-[#1E2520]/15">
                {treatment.ritualFlow.map((step, idx) => (
                  <li key={step} className="py-4 flex items-baseline gap-4">
                    <span className="font-[family-name:var(--font-spa-display)] text-lg text-[#8C4A27] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-[#1E2520] leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                  Restorative Benefits
                </p>
                <ul className="space-y-3 text-sm text-[#1E2520]">
                  {treatment.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-[#8C4A27] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hygiene &amp; Room Inclusions</span>
                </p>
                <ul className="space-y-3 text-sm text-[#515B53]">
                  {treatment.hygieneInclusions.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-[#8C4A27] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Rituals on Stone Panel */}
      <section className="bg-[#E7E0D3] text-[#1E2520] py-16 border-t border-[#1E2520]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8C4A27]">
            Continue Exploring the Ledger
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherRituals.map((item) => (
              <article
                key={item.slug}
                className="rounded-2xl border border-[#1E2520]/12 bg-[#F2EDE4] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C4A27] tabular-nums">
                    {item.code} · {item.primaryCategory}
                  </span>
                  <h2 className="font-[family-name:var(--font-spa-display)] text-xl text-[#1E2520]">
                    {item.title}
                  </h2>
                  <p className="font-[family-name:var(--font-spa-serif)] italic text-base text-[#515B53]">
                    {item.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#1E2520]/10">
                  <span className="text-sm font-bold text-[#1E2520] tabular-nums">
                    From {formatInr(item.durations[0].priceInr)}
                  </span>
                  <Link
                    href={`/spa/treatments/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-[#8C4A27] hover:text-[#1E2520]"
                  >
                    <span>Dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
