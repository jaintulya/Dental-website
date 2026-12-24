import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PACKAGE_FAQS } from '@/data/car-detailing';
import { PackageConfigurator } from '@/components/car-detailing/PackageConfigurator';

export const metadata: Metadata = {
  title: 'Packages & Pricing',
  description:
    'Interactive vehicle class pricing configurator for 2-Stage Paint Correction, 9H Ceramic Shield, Full-Body 200 µm PPF, and Track-Pack Front PPF (Sample Demo).',
};

export default function CarDetailingPackagesPage() {
  return (
    <div className="bg-[#090A0D] pt-10 pb-20 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.22em] uppercase text-[#F05252]">
            Transparent Bay Telemetry
          </p>
          <h1
            className="mt-3 font-[family-name:var(--font-auto-display)] font-bold tracking-[-0.02em] uppercase text-[#F4F5F7]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.85rem)', lineHeight: 0.98 }}
          >
            Protection Packages &amp; Live ₹ Pricing
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9DA4B0]">
            Switch your chassis class below to compare clearcoat correction, 9H SiO2 ceramic, and
            190–200 µm self-healing TPU PPF tiers. Every package includes a written ultrasonic depth
            audit at Bay 04.
          </p>
        </div>

        <div className="mt-10">
          <PackageConfigurator />
        </div>

        {/* Technical FAQ */}
        <section className="mt-20 border-t border-white/10 pt-16">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.2em] uppercase text-[#F05252]">
              Technical Clarifications
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-2xl font-bold uppercase text-[#F4F5F7] sm:text-3xl">
              Frequently Asked Bay Questions
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {PACKAGE_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/12 bg-[#13161C] p-6"
              >
                <h3 className="font-[family-name:var(--font-auto-display)] text-lg font-semibold text-[#F4F5F7]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9DA4B0]">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#13161C] p-6">
            <div>
              <p className="font-[family-name:var(--font-auto-display)] text-lg font-bold uppercase text-[#F4F5F7]">
                Unsure between Track-Pack PPF and Full-Body PPF?
              </p>
              <p className="mt-1 text-sm text-[#9DA4B0]">
                Book a complimentary 20-minute LED tunnel inspection with Armaan Siddiqui and
                Gurpreet Gill.
              </p>
            </div>
            <Link
              href="/car-detailing/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#4FE0F5] px-6 py-3 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#b01e1e]"
            >
              <span>Book Free Inspection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
