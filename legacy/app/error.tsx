'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, ArrowLeft } from 'lucide-react';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[app/error]', error.digest ?? error.message);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F7F4] px-5 py-16 text-[#111110]">
      <div className="w-full max-w-lg border border-[#111110]/15 bg-white p-8 sm:p-10">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#5E5C57] uppercase">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-showcase-serif)] text-3xl leading-tight text-[#111110] sm:text-4xl">
          Something interrupted this page.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4B4A46]">
          Please retry loading this view or return to the main showcase gallery.
          {error.digest ? (
            <span className="mt-2 block font-mono text-xs text-[#5E5C57]">
              Ref: {error.digest}
            </span>
          ) : null}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111110] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#F8F7F4] transition hover:bg-[#32322F] cursor-pointer"
          >
            <RefreshCw size={14} aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#111110]/20 px-5 py-2.5 text-xs font-semibold text-[#111110] transition hover:border-[#111110]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All 12 Websites</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
