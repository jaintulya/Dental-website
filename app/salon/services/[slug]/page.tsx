import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { SALON_DATA } from '@/data/salon';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return SALON_DATA.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SALON_DATA.services.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | Aura Beauty Atelier`,
    description: service.summary,
  };
}

export default async function SalonServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SALON_DATA.services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/salon/services"
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9C6B4E] uppercase hover:underline"
      >
        <ArrowLeft size={14} />
        <span>All Services</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C6B4E] uppercase">
            {service.category} · {service.duration} · ₹
            {service.priceInr.toLocaleString('en-IN')}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-salon-serif)] text-5xl text-[#23171B] sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#23171B]/80">
            {service.summary}
          </p>

          <div className="relative mt-8 aspect-[16/10] overflow-hidden border border-[#23171B]/12 bg-[#EFE5DC]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <h2 className="mt-10 font-[family-name:var(--font-salon-serif)] text-3xl text-[#23171B]">
            Your Appointment Ritual
          </h2>
          <ul className="mt-4 space-y-3 border-t border-[#23171B]/12 pt-5 text-sm text-[#23171B]/80">
            {service.ritualSteps.map((step) => (
              <li key={step} className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-[#9C6B4E]" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-[#23171B]/12 bg-[#F3EAE0] p-5 text-sm">
            <strong className="text-[#9C6B4E]">Recommended for:</strong>{' '}
            <span className="text-[#23171B]">{service.recommendedFor}</span>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#23171B]/12 bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9C6B4E] uppercase">
              Chair Reservation
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-salon-serif)] text-3xl text-[#23171B]">
              Book {service.title}
            </h2>
            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={SALON_DATA.brand}
                whatsappNumber={SALON_DATA.whatsappNumber}
                submitLabel="Request This Ritual"
                selectLabel="Selected Service"
                defaultOption={service.title}
                options={SALON_DATA.services.map((s) => ({
                  label: `${s.title} (₹${s.priceInr.toLocaleString('en-IN')})`,
                  value: s.title,
                }))}
                secondaryFieldLabel="Preferred Stylist & Time"
                secondaryFieldPlaceholder="e.g. Weekend morning"
                theme="light"
                buttonClassName="bg-[#23171B] text-[#FAF6F2] hover:bg-[#9C6B4E] rounded-full uppercase tracking-[0.14em] text-xs font-semibold"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
