'use client';

import React from 'react';
import { useClinic } from './ClinicProvider';

export function MainShell({ children }: { children: React.ReactNode }) {
  const { isMenuOpen } = useClinic();

  return (
    <div
      inert={isMenuOpen ? true : undefined}
      aria-hidden={isMenuOpen || undefined}
    >
      {children}
    </div>
  );
}
