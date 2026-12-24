import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  dentalTreatments,
  getTreatmentBySlug,
} from '@/data/dentist';
import { TreatmentBookButton } from '@/components/dental/TreatmentBookButton';

interface TreatmentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return dentalTreatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: TreatmentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return {
      title: 'Treatment Not Found',
    };
  }
  return {
    title: treatment.name,
    description: `${treatment.summary} Typical fee: ${treatment.feeRange}. Performed by ${treatment.leadDoctor} at Toothwright Dental Practice, E-3 Quarter, Bhopal.`,
  };
}

export default async function TreatmentDetailPage({
  params,
}: TreatmentDetailPageProps) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const related = dentalTreatments
    .filter((item) => item.slug !== treatment.slug)
    .slice(0, 3);

  return (
    <div className="bg-[#F4F7F5]">
      {/* Breadcrumb & Hero Dossier */}
      <section className="border-b border-[#CCD6D1] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#425A53]"
          >
            <Link
              href="/dentist"
              className="hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
            >
              Toothwright
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <Link
              href="/dentist/treatments"
              className="hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
            >
              Treatments
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-[#135E4B]">{treatment.shortName}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#135E4B] tabular-nums">
                Procedure {treatment.code} · {treatment.category}
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-dental-display)] text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#0D241E]">
                {treatment.name}
              </h1>
              <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.68] text-[#425A53]">
                {treatment.clinicalOverview}
              </p>

              {/* Key Clinical Facts Bar */}
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[#CCD6D1] py-6 sm:grid-cols-4">
                <div>
                  <dt className="font-[family-name:var(--font-dental-mono)] text-[11px] uppercase tracking-[0.12em] text-[#425A53]">
                    Fee Range
                  </dt>
                  <dd className="mt-1 font-[family-name:var(--font-dental-mono)] text-sm font-semibold text-[#0D241E] tabular-nums">
                    {treatment.feeRange}
                  </dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-dental-mono)] text-[11px] uppercase tracking-[0.12em] text-[#425A53]">
                    Chair Time
                  </dt>
                  <dd className="mt-1 font-[family-name:var(--font-dental-mono)] text-sm font-semibold text-[#0D241E] tabular-nums">
                    {treatment.duration}
                  </dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-dental-mono)] text-[11px] uppercase tracking-[0.12em] text-[#425A53]">
                    Visits
                  </dt>
                  <dd className="mt-1 font-[family-name:var(--font-dental-mono)] text-sm font-semibold text-[#0D241E] tabular-nums">
                    {treatment.visits}
                  </dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-dental-mono)] text-[11px] uppercase tracking-[0.12em] text-[#425A53]">
                    Lead Doctor
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0D241E]">
                    {treatment.leadDoctor}
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <TreatmentBookButton treatmentName={treatment.name} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#CCD6D1] bg-[#E6ECE9]">
                <Image
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-5 border border-[#CCD6D1] bg-[#E6ECE9] p-5">
                <div className="flex items-center gap-2 font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.12em] text-[#135E4B]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Comfort &amp; Anesthesia Protocol
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#0D241E]">
                  {treatment.comfortProtocol}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Steps & Guidance */}
      <section className="border-b border-[#CCD6D1] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Steps */}
          <div className="lg:col-span-7">
            <p className="font-[family-name:var(--font-dental-mono)] text-xs font-medium uppercase tracking-[0.14em] text-[#135E4B]">
              Clinical Sequence
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-dental-display)] text-2xl font-medium tracking-[-0.02em] text-[#0D241E] sm:text-3xl">
              What happens during your appointment.
            </h2>

            <ol className="mt-8 divide-y divide-[#CCD6D1] border-y border-[#CCD6D1]">
              {treatment.steps.map((item) => (
                <li
                  key={item.step}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-[family-name:var(--font-dental-mono)] text-xs font-medium text-[#135E4B] tabular-nums sm:col-span-2">
                    STEP {item.step}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-[family-name:var(--font-dental-display)] text-xl font-medium text-[#0D241E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-[54ch] text-[15px] leading-relaxed text-[#425A53]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Ideal For + Aftercare */}
          <div className="space-y-10 lg:col-span-5">
            <div className="border-t border-[#CCD6D1] pt-6">
              <h2 className="font-[family-name:var(--font-dental-display)] text-xl font-medium text-[#0D241E]">
                When this treatment is indicated
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#425A53]">
                {treatment.idealFor.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#135E4B]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#CCD6D1] pt-6">
              <h2 className="font-[family-name:var(--font-dental-display)] text-xl font-medium text-[#0D241E]">
                Post-visit care &amp; longevity
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#425A53]">
                {treatment.aftercare.map((note) => (
                  <li key={note} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D241E]"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Procedures */}
      <section className="bg-[#E6ECE9] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CCD6D1] pb-6">
            <h2 className="font-[family-name:var(--font-dental-display)] text-2xl font-medium text-[#0D241E]">
              Other specialist procedures
            </h2>
            <Link
              href="/dentist/treatments"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#135E4B] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All treatments
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 divide-y divide-[#CCD6D1] md:grid-cols-3 md:divide-x md:divide-y-0">
            {related.map((item, idx) => (
              <div
                key={item.slug}
                className={`py-6 md:py-2 ${
                  idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'
                }`}
              >
                <p className="font-[family-name:var(--font-dental-mono)] text-[11px] uppercase tracking-[0.12em] text-[#425A53] tabular-nums">
                  {item.category} · {item.feeRange}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-dental-display)] text-xl font-medium text-[#0D241E]">
                  <Link
                    href={`/dentist/treatments/${item.slug}`}
                    className="inline-flex items-center gap-1 hover:text-[#135E4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
                  >
                    {item.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#425A53]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
