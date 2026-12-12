'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { siteConfig } from '@/data/site';

interface ClinicContextValue {
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  closeMenu: (options?: { restoreFocus?: boolean }) => void;
  menuToggleRef: React.RefObject<HTMLButtonElement | null>;
  activeTreatmentIndex: number;
  selectTreatmentByIndex: (index: number, scrollToResults?: boolean) => void;
  selectTreatmentById: (id: string, scrollToResults?: boolean) => void;
  selectedBookingService: string;
  setSelectedBookingService: (service: string) => void;
  selectBookingServiceAndScroll: (service: string) => void;
  resultsTablistRef: React.RefObject<HTMLDivElement | null>;
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export function ClinicProvider({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpenState] = useState(false);
  const [activeTreatmentIndex, setActiveTreatmentIndex] = useState(0);
  const [selectedBookingService, setSelectedBookingService] =
    useState<string>('Free check-up');

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const resultsTablistRef = useRef<HTMLDivElement | null>(null);

  const setMenuOpen = useCallback((open: boolean) => {
    setIsMenuOpenState(open);
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('lock', open);
    }
  }, []);

  const closeMenu = useCallback(
    (options?: { restoreFocus?: boolean }) => {
      setMenuOpen(false);
      if (options?.restoreFocus) {
        requestAnimationFrame(() => {
          menuToggleRef.current?.focus();
        });
      }
    },
    [setMenuOpen],
  );

  // Sync body scroll lock & clean up on unmount
  useEffect(() => {
    document.body.classList.toggle('lock', isMenuOpen);
    return () => {
      document.body.classList.remove('lock');
    };
  }, [isMenuOpen]);

  // Close mobile drawer when crossing from mobile (<900px) to desktop (>=900px)
  useEffect(() => {
    let wasDesktop = window.innerWidth >= 900;
    const onResize = () => {
      const isDesktop = window.innerWidth >= 900;
      if (!wasDesktop && isDesktop) {
        setMenuOpen(false);
      }
      wasDesktop = isDesktop;
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [setMenuOpen]);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const selectTreatmentByIndex = useCallback(
    (index: number, shouldScroll = false) => {
      const clamped = Math.max(
        0,
        Math.min(siteConfig.treatments.length - 1, index),
      );
      setActiveTreatmentIndex(clamped);

      requestAnimationFrame(() => {
        const tablist = resultsTablistRef.current;
        const activeChip = tablist?.children[clamped] as
          | HTMLElement
          | undefined;
        if (activeChip && typeof activeChip.scrollIntoView === 'function') {
          const prefersReduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
          ).matches;
          activeChip.scrollIntoView({
            inline: 'center',
            block: 'nearest',
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
        if (shouldScroll) {
          scrollToElement('results');
        }
      });
    },
    [scrollToElement],
  );

  const selectTreatmentById = useCallback(
    (id: string, shouldScroll = false) => {
      const idx = siteConfig.treatments.findIndex((t) => t.id === id);
      if (idx !== -1) {
        selectTreatmentByIndex(idx, shouldScroll);
      }
    },
    [selectTreatmentByIndex],
  );

  const selectBookingServiceAndScroll = useCallback(
    (service: string) => {
      setSelectedBookingService(service);
      requestAnimationFrame(() => {
        scrollToElement('book');
      });
    },
    [scrollToElement],
  );

  return (
    <ClinicContext.Provider
      value={{
        isMenuOpen,
        setMenuOpen,
        closeMenu,
        menuToggleRef,
        activeTreatmentIndex,
        selectTreatmentByIndex,
        selectTreatmentById,
        selectedBookingService,
        setSelectedBookingService,
        selectBookingServiceAndScroll,
        resultsTablistRef,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) {
    throw new Error('useClinic must be used within a ClinicProvider');
  }
  return ctx;
}
