import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';

export const metadata: Metadata = {
  title: 'Page Not Found — Website Portfolio',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] px-5 py-16 text-[#111110] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#111110] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Website Portfolio</span>
        </Link>

        <p className="mt-12 text-xs font-semibold tracking-[0.18em] text-[#5E5C57] uppercase">
          404 · Not Found
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-showcase-serif)] text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-[#111110]">
          This page doesn’t exist.
        </h1>
        <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#4B4A46]">
          The link may be outdated or mistyped. Jump directly into any of the 12
          live sample websites below.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {SHOWCASE_BUSINESSES.map((biz) => (
            <Link
              key={biz.id}
              href={biz.route}
              className="group flex min-h-[52px] items-center justify-between border border-[#111110]/14 bg-white px-4 py-3 text-sm font-semibold text-[#111110] transition hover:border-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110]"
            >
              <span>
                <span className="mr-2 tabular-nums text-xs text-[#5E5C57]">
                  {biz.number}
                </span>
                {biz.simpleTitle}
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-[#5E5C57] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111110]"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
