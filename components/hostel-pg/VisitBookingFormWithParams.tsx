'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { VisitBookingForm } from '@/components/hostel-pg/VisitBookingForm';

function VisitFormInner() {
  const searchParams = useSearchParams();
  const roomSlug = searchParams.get('room') ?? undefined;
  return <VisitBookingForm defaultRoomSlug={roomSlug} />;
}

export function VisitBookingFormWithParams() {
  return (
    <Suspense fallback={<VisitBookingForm />}>
      <VisitFormInner />
    </Suspense>
  );
}
