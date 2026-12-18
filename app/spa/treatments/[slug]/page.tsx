import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { SPA_DATA } from '@/data/spa';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return SPA_DATA.treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = SPA_DATA.treatments.find((t) => t.slug === slug);
  if (!treatment) return { title: 'Treatment Not Found' };
  return {
    title: `${treatment.title} | Aura Wellness`,
    description: treatment.summary,
  };
}

export default async function SpaTreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = SPA_DATA.treatments.find((t) => t.slug === slug);
  if (!treatment) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/spa/treatments"
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E6B43] uppercase hover:underline"
      >
        <ArrowLeft size={14} />
        <span>All Sanctuary Rituals</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#9E6B43] uppercase">
            {treatment.category} · {treatment.moodTag}
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-spa-serif)] text-5xl text-[#243428]">
            {treatment.title}
          </h1>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-[#243428]/12 bg-[#D8DDD1]">
            <Image
              src={treatment.image}
              alt={treatment.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#243428]/80">
            {treatment.summary}
          </p>

          <div className="mt-6 rounded-xl border border-[#243428]/12 bg-[#EAE4D9] p-5 text-sm">
            <strong className="text-[#9E6B43]">Botanical Formulation:</strong>{' '}
            <span>{treatment.botanicalBlend}</span>
          </div>

          <h2 className="mt-8 font-[family-name:var(--font-spa-serif)] text-3xl text-[#243428]">
            Restorative Benefits
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#243428]">
            {treatment.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <Check size={16} className="mt-0.5 shrink-0 text-[#9E6B43]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#243428]/12 bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9E6B43] uppercase">
              Sitting Durations
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {treatment.durations.map((d) => (
                <span
                  key={d.mins}
                  className="rounded-full border border-[#243428]/20 px-4 py-1.5 text-xs font-semibold text-[#243428]"
                >
                  {d.mins} min · ₹{d.priceInr.toLocaleString('en-IN')}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={SPA_DATA.brand}
                whatsappNumber={SPA_DATA.whatsappNumber}
                submitLabel="Reserve This Ritual"
                selectLabel="Duration Option"
                options={treatment.durations.map((d) => ({
                  label: `${treatment.title} — ${d.mins} Min (₹${d.priceInr.toLocaleString('en-IN')})`,
                  value: `${treatment.title} (${d.mins} min)`,
                }))}
                secondaryFieldLabel="Preferred Day & Time"
                secondaryFieldPlaceholder="e.g. Saturday 5:00 PM"
                theme="light"
                buttonClassName="bg-[#243428] text-white hover:bg-[#9E6B43] rounded-full uppercase tracking-[0.14em] text-xs font-semibold"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
