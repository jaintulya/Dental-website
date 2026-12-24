'use client';

import { useEffect, useRef } from 'react';
import { Scissors } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import styles from '@/components/salon/salon.module.css';

interface ScissorsCutProps {
  label: string;
}

/**
 * Hairline scissors-line divider that slices horizontally across on scroll (verb: CUT).
 */
export function ScissorsCut({ label }: ScissorsCutProps) {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.cutDivider} aria-hidden="true">
      <Scissors size={14} strokeWidth={1.5} />
      <div ref={lineRef} className={styles.cutLine} />
      <span className={styles.cutLabel}>{label}</span>
    </div>
  );
}
