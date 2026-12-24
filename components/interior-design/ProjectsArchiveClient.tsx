'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MONOGRAPH_PROJECTS, type ProjectCategory } from '@/data/interior-design';

type FilterOption = 'All' | ProjectCategory;
const FILTERS: FilterOption[] = ['All', 'Residential', 'Hospitality'];

export function ProjectsArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? MONOGRAPH_PROJECTS
      : MONOGRAPH_PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="bg-[#E6DFD3] text-[#1E1B18]">
      <section className="border-b border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            02 · Works Archive
          </p>
          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-interior-display)] text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[1.03] text-[#1E1B18]">
            Completed architectural monographs.
          </h1>
          <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.75] text-[#5A534C]">
            Selected residences and hospitality interiors executed across Sample District with transparent
            carpet areas, execution windows, and zone-by-zone material schedules.
          </p>

          <div
            role="group"
            aria-label="Filter monographs by typology"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {FILTERS.map((filter) => {
              const active = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedCategory(filter)}
                  aria-pressed={active}
                  className={`min-h-[44px] border px-5 py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3923] ${
                    active
                      ? 'border-[#8A3923] bg-[#8A3923] text-[#F0EBE1]'
                      : 'border-[#1E1B18]/25 bg-[#E6DFD3] text-[#1E1B18] hover:border-[#1E1B18]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="group flex flex-col border border-[#1E1B18]/15 bg-[#F0EBE1]"
            >
              <Link
                href={`/interior-design/projects/${project.slug}`}
                className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3923]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E1B18]/10">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    preload={idx === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 bg-[#1E1B18]/86 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F0EBE1]">
                    {project.plateLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h2 className="font-[family-name:var(--font-interior-display)] text-[34px] leading-[1.08] text-[#1E1B18] transition-colors group-hover:text-[#8A3923]">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#5A534C]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1E1B18]/15 pt-4 text-[12px]">
                    <span className="tabular-nums text-[#5A534C]">
                      {project.location} · {project.areaSqFt}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium uppercase tracking-[0.16em] text-[#8A3923]">
                      <span>Open Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
