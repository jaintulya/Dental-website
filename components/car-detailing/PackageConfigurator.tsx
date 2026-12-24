'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, ShieldCheck } from 'lucide-react';
import {
  formatINR,
  PROTECTION_PACKAGES,
  VEHICLE_CLASSES,
  type VehicleClassId,
} from '@/data/car-detailing';

export function PackageConfigurator() {
  const [selectedClass, setSelectedClass] = useState<VehicleClassId>('sedan');
  const activeVehicle =
    VEHICLE_CLASSES.find((v) => v.id === selectedClass) ?? VEHICLE_CLASSES[1];

  return (
    <div id="configurator" className="scroll-mt-24">
      {/* Vehicle Class Segmented Switcher */}
      <div className="rounded-2xl border border-white/15 bg-[#13161C] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[family-name:var(--font-auto-mono)] text-[11px] font-medium tracking-[0.2em] uppercase text-[#F05252]">
              Step 01 · Select Chassis Class
            </p>
            <p className="mt-1 text-sm text-[#9DA4B0]">
              Typical models:{' '}
              <span className="font-medium text-[#F4F5F7]">{activeVehicle.examples}</span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select vehicle class"
            className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#090A0D] p-1.5 sm:grid-cols-4"
          >
            {VEHICLE_CLASSES.map((vClass) => {
              const isSelected = vClass.id === selectedClass;
              return (
                <button
                  key={vClass.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedClass(vClass.id)}
                  className={`relative rounded-lg px-3 py-2.5 text-center font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252] ${
                    isSelected ? 'text-white' : 'text-[#9DA4B0] hover:text-[#F4F5F7]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tarmac-vehicle-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#4FE0F5]"
                    />
                  )}
                  <span className="relative z-10">{vClass.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Protection Package Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {PROTECTION_PACKAGES.map((pkg) => {
          const price = pkg.pricing[selectedClass];
          return (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                pkg.featured
                  ? 'border-[#4FE0F5]/80 bg-[#13161C] shadow-[0_0_0_1px_rgba(200,35,35,0.35)]'
                  : 'border-white/12 bg-[#13161C] hover:border-white/25'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-auto-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#F05252]">
                    {pkg.code}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#090A0D] px-3 py-1 font-[family-name:var(--font-auto-mono)] text-[11px] text-[#F4F5F7]">
                    {pkg.specBadge}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-auto-display)] text-xl font-bold tracking-[-0.01em] text-[#F4F5F7]">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9DA4B0]">{pkg.subtitle}</p>

                {/* Live Tabular-Nums Price Readout */}
                <div className="mt-5 flex items-baseline justify-between border-y border-white/10 py-4">
                  <div>
                    <p className="font-[family-name:var(--font-auto-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9DA4B0]">
                      {activeVehicle.label}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-auto-mono)] text-3xl font-semibold tabular-nums text-[#F4F5F7]">
                      {formatINR(price)}
                    </p>
                  </div>
                  <div className="text-right font-[family-name:var(--font-auto-mono)] text-xs text-[#9DA4B0]">
                    <p className="flex items-center justify-end gap-1.5 text-[#F4F5F7]">
                      <Clock className="h-3.5 w-3.5 text-[#F05252]" />
                      <span>{pkg.bayDuration}</span>
                    </p>
                    <p className="mt-1 flex items-center justify-end gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#F05252]" />
                      <span>{pkg.warranty}</span>
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#9DA4B0]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F05252]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  href={`/car-detailing/booking?class=${selectedClass}&package=${pkg.id}`}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252] ${
                    pkg.featured
                      ? 'bg-[#4FE0F5] text-white hover:bg-[#b01e1e]'
                      : 'border border-white/15 bg-[#090A0D] text-[#F4F5F7] hover:border-[#F05252]/60 hover:bg-[#191D25]'
                  }`}
                >
                  <span>Reserve {pkg.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-4 font-[family-name:var(--font-auto-mono)] text-xs text-[#9DA4B0]">
        * Final bay estimate confirmed after complimentary 20-minute ultrasonic paint depth &amp;
        Scangrip LED audit at Bay 04. GST billed as applicable.
      </p>
    </div>
  );
}
