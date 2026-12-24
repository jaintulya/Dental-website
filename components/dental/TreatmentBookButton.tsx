'use client';

import { ArrowUpRight } from 'lucide-react';
import { useDentalBooking } from './DentalBookingContext';

interface TreatmentBookButtonProps {
  treatmentName: string;
  label?: string;
}

export function TreatmentBookButton({
  treatmentName,
  label = 'Book This Procedure',
}: TreatmentBookButtonProps) {
  const { openBooking } = useDentalBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking({ treatment: treatmentName })}
      className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#135E4B] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D4738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135E4B]"
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
