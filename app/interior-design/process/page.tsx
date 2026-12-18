import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Layers } from 'lucide-react';
import { INTERIORS_DATA } from '@/data/interiors';

export const metadata: Metadata = {
  title: 'Design Process | Aura Interiors',
  description:
    'Our transparent five-phase delivery cadence from initial laser survey to final handover.',
};

const MILESTONE_ARTIFACTS = [
  {
    phase: 'Pre-Construction & Concept',
    items: [
      'Laser-accurate as-built floor plans & wall demolition diagrams',
      'Sunlight & glare studies paired with physical travertine & timber boards',
      '100% Itemized Preliminary Bill of Quantities (BOQ) before demo begins',
    ],
  },
  {
    phase: 'Working Drawings & Site Craft',
    items: [
      'Electrical loop, switching scene & VRV AC diffuser ceiling coordinates',
      '1:1 Joinery hardware schedules & factory-finished wardrobe elevations',
      'Weekly photographed supervision reports shared over WhatsApp for outstation owners',
    ],
  },
];

export default function InteriorProcessPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 border-b border-[#1F1B18]/15 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
            03 / Studio Method
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-interiors-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#1F1B18]">
            Five Phases from Brief to Key Handover
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B625A]">
            Predictable residential architecture relies on disciplined upfront
            drawing engineering — avoiding mid-site changes, budget surprises,
            or idle contractor delays.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden border border-[#1F1B18]/12 bg-[#E7E0D7] lg:col-span-6">
          <Image
            src="/assets/interior-design/kitchen-timber.jpg"
            alt="Minimalist finished wood and stone kitchen executed by Aura Interiors"
            fill
            sizes="(max-width: 1024px) 92vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* 5 Phases */}
      <div className="mt-10 divide-y divide-[#1F1B18]/15 border-b border-[#1F1B18]/15">
        {INTERIORS_DATA.processPhases.map((phase) => (
          <div
            key={phase.num}
            className="grid gap-4 py-7 sm:grid-cols-12 sm:items-start"
          >
            <div className="sm:col-span-3">
              <span className="font-[family-name:var(--font-interiors-serif)] text-5xl text-[#A65338] tabular-nums">
                {phase.num}
              </span>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#5C6B5B] uppercase">
                {phase.duration}
              </p>
            </div>
            <div className="sm:col-span-9">
              <h2 className="font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18]">
                {phase.title}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#6B625A]">
                {phase.summary}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Milestone Deliverables */}
      <section className="mt-16">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
          <Layers size={14} aria-hidden="true" />
          <span>Documentation &amp; Site Governance</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-4xl text-[#1F1B18]">
          Tangible Deliverables You Keep
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {MILESTONE_ARTIFACTS.map((group) => (
            <div
              key={group.phase}
              className="border border-[#1F1B18]/12 bg-[#FAF8F5] p-7"
            >
              <h3 className="font-[family-name:var(--font-interiors-serif)] text-2xl text-[#1F1B18]">
                {group.phase}
              </h3>
              <ul className="mt-4 space-y-3 border-t border-[#1F1B18]/10 pt-4 text-sm text-[#1F1B18]">
                {group.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <Check
                      size={15}
                      className="mt-1 shrink-0 text-[#A65338]"
                      aria-hidden="true"
                    />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Link
          href="/interior-design/contact"
          className="mt-10 inline-flex min-h-[46px] items-center bg-[#A65338] px-7 py-3 text-xs font-semibold tracking-wider text-[#FAF8F5] uppercase transition hover:bg-[#8B432B]"
        >
          Book Phase 01 Consultation →
        </Link>
      </section>
    </div>
  );
}
