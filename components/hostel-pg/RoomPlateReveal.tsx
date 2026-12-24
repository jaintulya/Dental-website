'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface RoomPlateRevealProps {
  src: string;
  alt: string;
  sizes: string;
  aspectClass?: string;
  badge?: string;
}

export function RoomPlateReveal({
  src,
  alt,
  sizes,
  aspectClass = 'aspect-[16/10]',
  badge,
}: RoomPlateRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(7% 0% 7% 0% round 16px)', opacity: 0.25 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl border border-[#DED8CC] bg-[#F4F1EA]`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      {badge && (
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0C6158] shadow-xs">
          {badge}
        </span>
      )}
    </motion.div>
  );
}
