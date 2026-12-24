'use client';

import { motion } from 'framer-motion';

interface ClipPlateProps {
  children: React.ReactNode;
  className?: string;
}

export function ClipPlate({ children, className = '' }: ClipPlateProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.35 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}
