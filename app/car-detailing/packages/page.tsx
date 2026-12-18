'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { AUTO_DATA, type VehicleClassKey } from '@/data/car-detailing';

export default function AutoPackagesPage() {
  const [vc, setVc] = useState<VehicleClassKey>('suv');

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#E12D39] uppercase">
            02 / Package Matrix
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-auto-display)] text-4xl font-bold text-white uppercase sm:text-6xl">
            Vehicle Protection Tariffs
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {AUTO_DATA.vehicleClasses.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setVc(item.key)}
              className={`min-h-[40px] rounded px-4 py-1.5 font-mono text-xs font-bold uppercase transition ${
                vc === item.key
                  ? 'bg-[#E12D39] text-white'
                  : 'border border-white/20 text-neutral-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {AUTO_DATA.packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`flex flex-col justify-between rounded-xl border p-7 ${
              pkg.popular
                ? 'border-[#E12D39] bg-[#171216]'
                : 'border-white/15 bg-[#12141B]'
            }`}
          >
            <div>
              <span className="font-mono text-[11px] font-bold text-[#E12D39] uppercase">
                {pkg.warrantyNote} · {pkg.cureTime}
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-2xl font-bold text-white uppercase">
                {pkg.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                {pkg.summary}
              </p>
              <p className="my-6 border-y border-white/10 py-4 font-[family-name:var(--font-auto-display)] text-4xl font-bold text-white">
                ₹{pkg.pricing[vc].toLocaleString('en-IN')}
              </p>
              <ul className="space-y-2.5 text-xs text-neutral-300">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check
                      size={14}
                      className="mt-0.5 shrink-0 text-[#E12D39]"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/car-detailing/booking"
              className="mt-8 flex min-h-[46px] items-center justify-center rounded bg-[#E12D39] text-xs font-bold tracking-wider text-white uppercase hover:bg-white hover:text-[#07080B]"
            >
              Reserve Studio Bay
            </Link>
          </div>
        ))}
      </div>

      {/* Maintenance & Aftercare Protocol */}
      <section className="mt-16 grid gap-6 border-t border-white/10 pt-14 md:grid-cols-2">
        <div className="rounded-xl border border-white/12 bg-[#12141B] p-7">
          <p className="font-mono text-xs font-bold tracking-wider text-[#E12D39] uppercase">
            Post-Delivery Checkup
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-2xl font-bold text-white uppercase">
            Complimentary 14-Day Edge Audit
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-neutral-300">
            Two weeks after PPF installation, we wash the car using pH-neutral
            deionized foam and inspect every bumper and mirror crease under heat
            lamps at zero extra cost.
          </p>
        </div>
        <div className="rounded-xl border border-white/12 bg-[#12141B] p-7">
          <p className="font-mono text-xs font-bold tracking-wider text-[#E12D39] uppercase">
            Annual Care Plan
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-2xl font-bold text-white uppercase">
            Ceramic Top-Coat &amp; Hydrophobic Check
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-neutral-300">
            Annual decontamination removes iron brake dust and hard-water scales
            to preserve crisp bead angles across monsoon and summer highway runs.
          </p>
        </div>
      </section>
    </div>
  );
}
