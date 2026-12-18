'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { INTERIORS_DATA } from '@/data/interiors';

const PROJECT_FILTERS = ['All', 'Residential', 'Commercial', 'Hospitality'] as const;

export default function InteriorProjectsPage() {
  const [cat, setCat] = useState<(typeof PROJECT_FILTERS)[number]>('All');

  const items =
    cat === 'All'
      ? INTERIORS_DATA.projects
      : INTERIORS_DATA.projects.filter((p) => p.category === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#1F1B18]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A65338] uppercase">
            01 / Project Index
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight text-[#1F1B18]">
            Selected Commissions
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`min-h-[40px] border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition ${
                cat === c
                  ? 'border-[#1F1B18] bg-[#1F1B18] text-[#FAF8F5]'
                  : 'border-[#1F1B18]/20 bg-[#FAF8F5] text-[#6B625A] hover:border-[#A65338] hover:text-[#1F1B18]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {items.map((proj) => (
          <Link
            key={proj.slug}
            href={`/interior-design/projects/${proj.slug}`}
            className="group overflow-hidden border border-[#1F1B18]/12 bg-[#FAF8F5] transition hover:border-[#A65338]"
          >
            <div className="relative aspect-[16/10] bg-[#E7E0D7]">
              <Image
                src={proj.image}
                alt={proj.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 46vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#A65338] uppercase">
                <span>
                  {proj.category} · {proj.location}
                </span>
                <span className="tabular-nums">{proj.areaSqFt}</span>
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18] group-hover:text-[#A65338]">
                {proj.title}
              </h2>
              <p className="mt-2 text-sm text-[#6B625A]">{proj.brief}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
