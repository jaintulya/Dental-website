import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_LIST, TEAM_SPECIALISTS } from '@/data/car-detailing';
import { ClipReveal } from '@/components/car-detailing/ClipReveal';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Multi-stage ultrasonic paint correction, 200 µm self-healing TPU PPF, and infrared-cured 9H SiO2 ceramic architecture at Micron Lab, Sample District.',
};

export default function CarDetailingServicesPage() {
  return (
    <div className="bg-[#090A0D] pt-10 pb-20 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-auto-mono)] text-xs font-medium tracking-[0.22em] uppercase text-[#F05252]">
            Bay 04 · Technical Disciplines
          </p>
          <h1
            className="mt-3 font-[family-name:var(--font-auto-display)] font-bold tracking-[-0.02em] uppercase text-[#F4F5F7]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.85rem)', lineHeight: 0.98 }}
          >
            Lab-Grade Paint Correction, PPF &amp; Ceramic Services
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9DA4B0]">
            Every service is executed inside our enclosed ISO-7 filtration bay on Shaheed Path
            Service Corridor with measured clearcoat tolerances and documented handovers.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {SERVICES_LIST.map((service, index) => (
            <ClipReveal key={service.id} delay={index * 0.05}>
              <article className="grid overflow-hidden rounded-2xl border border-white/12 bg-[#13161C] lg:grid-cols-12">
                <div className="relative aspect-[16/10] bg-[#090A0D] lg:col-span-5 lg:aspect-auto">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 rounded border border-white/15 bg-[#090A0D]/85 px-3 py-1 font-[family-name:var(--font-auto-mono)] text-xs text-[#F4F5F7] backdrop-blur-sm">
                    {service.code}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-auto-mono)] text-xs text-[#F05252]">
                        {service.spec}
                      </span>
                      <span className="rounded-full border border-white/10 bg-[#090A0D] px-3 py-1 font-[family-name:var(--font-auto-mono)] text-[11px] text-[#9DA4B0]">
                        {service.duration}
                      </span>
                    </div>

                    <h2 className="mt-3 font-[family-name:var(--font-auto-display)] text-2xl font-bold uppercase text-[#F4F5F7]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9DA4B0] sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#F4F5F7]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F05252]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/car-detailing/booking"
                      className="inline-flex items-center gap-2 rounded-full bg-[#4FE0F5] px-5 py-2.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#b01e1e]"
                    >
                      <span>Schedule Bay Slot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/car-detailing/packages"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090A0D] px-5 py-2.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F5F7] transition-colors hover:border-white/30"
                    >
                      <span>View ₹ Pricing</span>
                    </Link>
                  </div>
                </div>
              </article>
            </ClipReveal>
          ))}
        </div>

        {/* Specialists Strip */}
        <div className="mt-16 rounded-2xl border border-white/12 bg-[#13161C] p-6 sm:p-8">
          <p className="font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.2em] uppercase text-[#F05252]">
            Accountability Ledger
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-2xl font-bold uppercase text-[#F4F5F7]">
            Certified In-House Specialists
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TEAM_SPECIALISTS.map((person) => (
              <div
                key={person.name}
                className="rounded-xl border border-white/10 bg-[#090A0D] p-5"
              >
                <p className="font-[family-name:var(--font-auto-mono)] text-[11px] text-[#F05252]">
                  {person.credential}
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-auto-display)] text-lg font-bold text-[#F4F5F7]">
                  {person.name}
                </p>
                <p className="text-xs uppercase tracking-[0.08em] text-[#9DA4B0]">{person.role}</p>
                <p className="mt-3 text-sm text-[#9DA4B0]">{person.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
