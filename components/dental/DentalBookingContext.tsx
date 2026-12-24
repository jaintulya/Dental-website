'use client';

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { bookingTimeSlots } from '@/data/dentist';

export interface BookingPrefill {
  treatment?: string;
  timeSlot?: string;
}

interface DentalBookingContextValue {
  isOpen: boolean;
  initialTreatment: string;
  initialTimeSlot: string;
  triggerRef: RefObject<HTMLElement | null>;
  openBooking: (prefill?: string | BookingPrefill) => void;
  closeBooking: () => void;
}

const DentalBookingContext = createContext<DentalBookingContextValue | null>(
  null,
);

const DEFAULT_TREATMENT = 'Initial Specialist Consultation (₹600)';
const DEFAULT_TIME_SLOT = bookingTimeSlots[0];

export function DentalBookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialTreatment, setInitialTreatment] = useState(DEFAULT_TREATMENT);
  const [initialTimeSlot, setInitialTimeSlot] = useState<string>(DEFAULT_TIME_SLOT);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((prefill?: string | BookingPrefill) => {
    if (document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }

    if (typeof prefill === 'string') {
      setInitialTreatment(prefill || DEFAULT_TREATMENT);
      setInitialTimeSlot(DEFAULT_TIME_SLOT);
    } else if (prefill) {
      setInitialTreatment(prefill.treatment || DEFAULT_TREATMENT);
      setInitialTimeSlot(prefill.timeSlot || DEFAULT_TIME_SLOT);
    } else {
      setInitialTreatment(DEFAULT_TREATMENT);
      setInitialTimeSlot(DEFAULT_TIME_SLOT);
    }

    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DentalBookingContext.Provider
      value={{
        isOpen,
        initialTreatment,
        initialTimeSlot,
        triggerRef,
        openBooking,
        closeBooking,
      }}
    >
      {children}
    </DentalBookingContext.Provider>
  );
}

export function useDentalBooking() {
  const ctx = useContext(DentalBookingContext);
  if (!ctx) {
    throw new Error('useDentalBooking must be used inside DentalBookingProvider');
  }
  return ctx;
}
