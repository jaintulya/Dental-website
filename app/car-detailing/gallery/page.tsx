import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import { BeforeAfterCompare } from '@/components/shared/BeforeAfterCompare';

export const metadata: Metadata = {
  title: 'Before & After Gallery | Aura Auto Studio',
  description:
    'Paint swirl correction slider and studio protection work off S.G. Highway.',
};

const BAY_LOGS = [
  {
    vehicle: 'Obsidian Coupe · Weekend Sports',
    workDone: '3-Stage Jewelling Correction + Full-Body Matte/Gloss TPU PPF',
    hours: '36 Hrs Inside Enclosed Bay',
    protection: '190-Micron Optical TPU · 5-Yr Self-Healing Warranty',
  },
  {
    vehicle: 'Graphite Full-Size Highway SUV',
    workDone: 'Heavy Water-Spot Decontamination + Dual-Layer 9H Ceramic Armor',
    hours: '22 Hrs + IR Curing Cycle',
    protection: '9H Multi-Layer SiO2 + Wheel Face & Caliper Sealed',
  },
  {
    vehicle: 'Pearl Executive Sedan · Daily Commuter',
    workDone: 'Single-Stage Gloss Enhancement + Front Impact PPF Kit',
    hours: '14 Hrs Precision Wrapping',
    protection: 'Front Bumper, Hood, Mirrors & Headlamps Covered Seamlessly',
  },
];

export default function AutoGalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#E12D39] uppercase">
            03 / Optical Proof
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-auto-display)] text-4xl font-bold text-white uppercase sm:text-6xl">
            Paint Correction &amp; Studio Bays
          </h1>
          <p className="mt-3 max-w-xl text-sm text-neutral-300">
            Side-by-side paint clarity comparisons under high-CRI Scangrip lamps
            and completed bay installations.
          </p>
        </div>
        <Link
          href="/car-detailing/booking"
          className="inline-flex min-h-[44px] w-fit items-center rounded bg-[#E12D39] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white hover:text-[#07080B]"
        >
          Book Paint Inspection
        </Link>
      </div>

      <div className="mt-12 overflow-hidden rounded-xl border border-white/15">
        <BeforeAfterCompare
          beforeImage="/assets/car-detailing/paint-before.jpg"
          afterImage="/assets/car-detailing/paint-after.jpg"
          beforeAlt="Uncorrected automotive clearcoat panel"
          afterAlt="Multi-stage corrected mirror reflection finish"
          beforeLabel="SWIRL HAZE"
          afterLabel="MIRROR FINISH"
        />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#12141B]">
          <div className="relative aspect-[16/10]">
            <Image
              src="/assets/car-detailing/ppf-apply.jpg"
              alt="Technician applying clear protection film inside bay"
              fill
              sizes="(max-width: 768px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <p className="p-4 font-mono text-xs text-neutral-300 uppercase">
            Plotter-Cut 190-Micron Optical TPU Installation Bay
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#12141B]">
          <div className="relative aspect-[16/10]">
            <Image
              src="/assets/car-detailing/hero.jpg"
              alt="Completed glossy black coupe parked inside dark studio"
              fill
              sizes="(max-width: 768px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <p className="p-4 font-mono text-xs text-neutral-300 uppercase">
            Post-Infrared Bake Final Scangrip Inspection
          </p>
        </div>
      </div>

      <section className="mt-16 border-t border-white/10 pt-14">
        <p className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E12D39] uppercase">
          <Shield size={13} />
          <span>Recent Detailing Logs</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-auto-display)] text-3xl font-bold text-white uppercase">
          Real Time Invested Per Vehicle
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {BAY_LOGS.map((log) => (
            <div
              key={log.vehicle}
              className="rounded-xl border border-white/12 bg-[#12141B] p-6"
            >
              <p className="font-mono text-[10px] font-bold tracking-wider text-[#E12D39] uppercase">
                {log.hours}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-auto-display)] text-xl font-bold text-white">
                {log.vehicle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                {log.workDone}
              </p>
              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-neutral-400">
                {log.protection}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
