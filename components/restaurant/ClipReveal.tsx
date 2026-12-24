'use client';

import { motion } from 'framer-motion';

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ClipReveal({ children, className = '', delay = 0 }: ClipRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.01 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
