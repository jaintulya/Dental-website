'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface DocumentaryFrameProps {
  src: string;
  alt: string;
  caption: string;
  indexLabel?: string;
  aspectClass?: string;
  sizes?: string;
  preload?: boolean;
}

export function DocumentaryFrame({
  src,
  alt,
  caption,
  indexLabel,
  aspectClass = 'aspect-[16/10]',
  sizes = '(max-width: 1024px) 94vw, 48vw',
  preload = false,
}: DocumentaryFrameProps) {
  return (
    <figure className="border border-[#0B192C]/15 bg-white p-2">
      <motion.div
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden bg-[#E8EEF5] ${aspectClass}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B192C]/10 px-2 pt-2.5 pb-1 font-[family-name:var(--font-coach-mono)] text-[11px] tracking-[0.08em] text-[#445368] uppercase">
        <span>{caption}</span>
        {indexLabel ? (
          <span className="font-semibold text-[#123F7A]">{indexLabel}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
