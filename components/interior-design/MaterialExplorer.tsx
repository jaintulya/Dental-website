'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TACTILE_MATERIALS } from '@/data/interior-design';

export function MaterialExplorer() {
  const [activeId, setActiveId] = useState(TACTILE_MATERIALS[0].id);
  const activeMaterial =
    TACTILE_MATERIALS.find((item) => item.id === activeId) ?? TACTILE_MATERIALS[0];

  return (
    <div className="border border-[#1E1B18]/15 bg-[#F0EBE1]">
      {/* Swatch Selector Bar */}
      <div
        role="tablist"
        aria-label="Architectural material specimens"
        className="grid grid-cols-1 divide-y divide-[#1E1B18]/15 border-b border-[#1E1B18]/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4"
      >
        {TACTILE_MATERIALS.map((material) => {
          const isSelected = material.id === activeMaterial.id;
          return (
            <button
              key={material.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`specimen-panel-${material.id}`}
              id={`specimen-tab-${material.id}`}
              onClick={() => setActiveId(material.id)}
              className={`group flex min-h-[76px] flex-col items-start justify-between p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8A3923] ${
                isSelected
                  ? 'bg-[#1E1B18] text-[#F0EBE1]'
                  : 'bg-[#F0EBE1] text-[#1E1B18] hover:bg-[#E6DFD3]'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`tabular-nums text-[11px] font-medium uppercase tracking-[0.2em] ${
                    isSelected ? 'text-[#E6DFD3]/80' : 'text-[#5A534C]'
                  }`}
                >
                  {material.indexNo}
                </span>
                <span
                  className="h-4 w-4 border border-[#1E1B18]/25"
                  style={{ backgroundColor: material.swatchHex }}
                  aria-hidden="true"
                />
              </div>
              <span className="mt-3 text-[13px] font-medium leading-snug">
                {material.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tactile Specimen Sheet */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMaterial.id}
          id={`specimen-panel-${activeMaterial.id}`}
          role="tabpanel"
          aria-labelledby={`specimen-tab-${activeMaterial.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12"
        >
          {/* Visual Tactile Sample Block */}
          <div className="lg:col-span-5">
            <div
              className="relative flex aspect-[4/3] w-full flex-col justify-between border border-[#1E1B18]/15 p-5"
              style={{
                background: `linear-gradient(145deg, ${activeMaterial.swatchHex} 0%, ${activeMaterial.swatchAccentHex} 100%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="bg-[#1E1B18]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F0EBE1]">
                  {activeMaterial.indexNo} · Specimen
                </span>
              </div>
              <div className="bg-[#1E1B18]/88 px-3.5 py-2.5 text-[#F0EBE1]">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#E6DFD3]/85">
                  Surface Character
                </p>
                <p className="mt-0.5 text-[13px] font-medium">{activeMaterial.grainNote}</p>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-[#1E1B18]/15 pt-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                Sample Allowance
              </span>
              <span className="tabular-nums text-[15px] font-semibold text-[#8A3923]">
                {activeMaterial.allowancePerSqFt}
              </span>
            </div>
          </div>

          {/* Specification Table */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
                Tactile Spec Sheet · {activeMaterial.indexNo}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-interior-display)] text-[36px] leading-[1.08] text-[#1E1B18]">
                {activeMaterial.name}
              </h3>

              <dl className="mt-6 divide-y divide-[#1E1B18]/15 border-y border-[#1E1B18]/15">
                <div className="grid gap-1.5 py-3.5 sm:grid-cols-12">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C] sm:col-span-4">
                    Quarry / Origin
                  </dt>
                  <dd className="text-[14px] leading-[1.65] text-[#1E1B18] sm:col-span-8">
                    {activeMaterial.origin}
                  </dd>
                </div>

                <div className="grid gap-1.5 py-3.5 sm:grid-cols-12">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C] sm:col-span-4">
                    Surface Finish
                  </dt>
                  <dd className="text-[14px] leading-[1.65] text-[#1E1B18] sm:col-span-8">
                    {activeMaterial.finish}
                  </dd>
                </div>

                <div className="grid gap-1.5 py-3.5 sm:grid-cols-12">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C] sm:col-span-4">
                    Acoustic &amp; Thermal
                  </dt>
                  <dd className="text-[14px] leading-[1.65] text-[#1E1B18] sm:col-span-8">
                    {activeMaterial.acousticThermalNotes}
                  </dd>
                </div>

                <div className="grid gap-1.5 py-3.5 sm:grid-cols-12">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C] sm:col-span-4">
                    Maintenance
                  </dt>
                  <dd className="text-[14px] leading-[1.65] text-[#5A534C] sm:col-span-8">
                    {activeMaterial.maintenance}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
