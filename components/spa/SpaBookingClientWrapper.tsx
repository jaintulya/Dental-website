'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { RitualBookingForm } from '@/components/spa/RitualBookingForm';

function SpaBookingSearchParamsInner() {
  const searchParams = useSearchParams();
  const ritual = searchParams.get('ritual') ?? undefined;
  const durationParam = searchParams.get('duration');
  const duration = durationParam ? Number(durationParam) : undefined;
  const pkg = searchParams.get('package') ?? undefined;

  return (
    <RitualBookingForm
      initialRitualSlug={ritual}
      initialDuration={duration}
      initialPackageName={pkg}
    />
  );
}

export function SpaBookingClientWrapper() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#1E2520]/15 bg-[#F2EDE4] p-8 text-sm text-[#515B53]">
          Preparing sanctuary reservation folio…
        </div>
      }
    >
      <SpaBookingSearchParamsInner />
    </Suspense>
  );
}
