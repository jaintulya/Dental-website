'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';

export function PaintComparator() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<number>(52);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw)));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#13161C]">
      {/* Comparator Header Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 font-[family-name:var(--font-auto-mono)] text-[11px] text-[#9DA4B0] sm:px-5">
        <span>OPTICAL CLEARCOAT SPLIT · SCANGRIP CRI+</span>
        <span className="tabular-nums text-[#F4F5F7]">SPLIT: {position}%</span>
      </div>

      {/* Interactive Split Viewport */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Paint correction before and after comparison slider"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={position}
        aria-valuetext={`${position}% corrected clearcoat revealed`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none touch-none overflow-hidden bg-[#090A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252]"
      >
        {/* Base Layer: BEFORE (Swirled Clearcoat) */}
        <Image
          src="/assets/car-detailing/paint-before.jpg"
          alt="Before two-stage paint correction: dark automotive clearcoat with heavy wash swirls and haze"
          fill
          sizes="(max-width: 1024px) 100vw, 680px"
          className="pointer-events-none object-cover"
        />

        {/* Clipped Layer: AFTER (Mirror Corrected Clearcoat) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src="/assets/car-detailing/paint-after.jpg"
            alt="After two-stage paint correction: mirror-gloss swirl-free dark clearcoat"
            fill
            sizes="(max-width: 1024px) 100vw, 680px"
            className="pointer-events-none object-cover"
          />
        </div>

        {/* Corner Telemetry Labels (no uppercase on µm) */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 rounded border border-white/15 bg-[#090A0D]/85 px-2.5 py-1 font-[family-name:var(--font-auto-mono)] text-[11px] font-medium text-[#F4F5F7] backdrop-blur-sm">
          AFTER · 105 µm Mirror
        </div>
        <div className="pointer-events-none absolute top-3.5 right-3.5 rounded border border-white/15 bg-[#090A0D]/85 px-2.5 py-1 font-[family-name:var(--font-auto-mono)] text-[11px] font-medium text-[#9DA4B0] backdrop-blur-sm">
          BEFORE · 108 µm Swirls
        </div>

        {/* Vertical Machined Steel Divider + Crimson Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F4F5F7]/90 shadow-[0_0_16px_rgba(0,0,0,0.9)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#C82323] text-white shadow-[0_8px_24px_rgba(0,0,0,0.7)]">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Footer Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-[#9DA4B0] sm:px-5">
        <span>Drag handle or use Left / Right arrow keys to inspect clearcoat clarity.</span>
        <span className="font-[family-name:var(--font-auto-mono)] text-[#F05252]">
          Zero Silicone Fillers
        </span>
      </div>
    </div>
  );
}
