'use client';

import React, { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterCompareProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectClassName?: string;
  accentColor?: string;
}

export function BeforeAfterCompare({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  aspectClassName = 'aspect-[16/10]',
  accentColor = '#E12D39',
}: BeforeAfterCompareProps) {
  const [splitPercent, setSplitPercent] = useState(52);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setSplitPercent(Math.round(pct));
  }, []);

  return (
    <div
      ref={trackRef}
      className={`relative w-full select-none overflow-hidden bg-neutral-900 ${aspectClassName}`}
      style={{ touchAction: 'pan-y' }}
      onPointerDown={(e) => {
        isDraggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!isDraggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        isDraggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
    >
      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        sizes="(max-width: 768px) 94vw, 60vw"
        className="object-cover"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 94vw, 60vw"
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 z-10 rounded bg-black/75 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-neutral-100 uppercase backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 z-10 rounded bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-neutral-950 uppercase backdrop-blur-sm">
        {afterLabel}
      </span>

      <div
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-white/90"
        style={{ left: `${splitPercent}%` }}
      >
        <div
          className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-white shadow-xl"
          style={{ borderColor: accentColor }}
        >
          <MoveHorizontal size={16} aria-hidden="true" />
        </div>
      </div>

      <input
        type="range"
        min={4}
        max={96}
        value={splitPercent}
        onChange={(e) => setSplitPercent(Number(e.target.value))}
        aria-label="Slide to compare before and after finish"
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
