import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { AUTO_DATA } from '@/data/car-detailing';

export const metadata: Metadata = {
  title: 'Detailing & Protection Services | Aura Auto Studio',
  description:
    'Optical TPU paint protection film, multi-stage swirl correction, and OEM-matte leather care on S.G. Highway.',
};

export default function AutoServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-white/10 pb-8">
        <p className="font-mono text-xs tracking-[0.2em] text-[#E12D39] uppercase">
          01 / Protection Discipline
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-auto-display)] text-4xl font-bold text-white uppercase sm:text-6xl">
          Precision Auto Services
        </h1>
      </div>

      <div className="mt-12 space-y-10">
        {AUTO_DATA.services.map((svc) => (
          <div
            key={svc.id}
            className="grid gap-8 overflow-hidden rounded-xl border border-white/15 bg-[#12141B] md:grid-cols-12"
          >
            <div className="relative aspect-[16/10] md:col-span-5 md:aspect-auto">
              <Image
                src={svc.image}
                alt={svc.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7 md:col-span-7">
              <div>
                <p className="font-mono text-xs font-bold text-[#E12D39] uppercase">
                  {svc.subtitle}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-3xl font-bold text-white uppercase">
                  {svc.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {svc.description}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                  {svc.specs.map((sp) => (
                    <li
                      key={sp}
                      className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-200"
                    >
                      <Check size={13} className="shrink-0 text-[#E12D39]" />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <Link
                  href="/car-detailing/packages"
                  className="inline-flex min-h-[42px] items-center rounded bg-[#E12D39] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase hover:bg-white hover:text-[#07080B]"
                >
                  Compare Vehicle Rates →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Studio Bay Standards */}
      <section className="mt-16 border-t border-white/10 pt-14">
        <h2 className="font-[family-name:var(--font-auto-display)] text-3xl font-bold text-white uppercase">
          Bay Conditions &amp; Quality Protocol
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              tag: 'CLEARCOAT MAPPING',
              title: 'Panel-by-Panel Micron Readings',
              copy: 'Every fender, door, and hood is ultrasonically gauged before touching polishing pads so OEM lacquer stays safely preserved.',
            },
            {
              tag: 'DUST-FREE ENCLOSURE',
              title: 'Climate-Controlled Coating Room',
              copy: 'Positive-pressure filtration keeps airborne dust off fresh optical TPU film adhesives and curing 9H SiO2 layers.',
            },
            {
              tag: 'SEAMLESS EDGES',
              title: 'Tucked Wraps Over Pre-Cut Gaps',
              copy: 'Where panel tolerances permit safely, film patterns extend 5mm deeper to tuck cleanly around edges rather than leaving dust lines.',
            },
          ].map((b) => (
            <div
              key={b.tag}
              className="rounded-xl border border-white/12 bg-[#12141B] p-6"
            >
              <p className="font-mono text-[10px] font-bold tracking-wider text-[#E12D39] uppercase">
                {b.tag}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-auto-display)] text-xl font-bold text-white">
                {b.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                {b.copy}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
