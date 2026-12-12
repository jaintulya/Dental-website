'use client';

import { useEffect, useRef } from 'react';
import { TOOTH_CLIP_PATHS, TOOTH_SILHOUETTE_PATH } from './ToothSilhouette';

interface ToothScrollSpec {
  id: string;
  className: string;
  start: number;
  end: number;
  factor: number;
}

const TOOTH_SPECS: readonly ToothScrollSpec[] = [
  { id: 'bt-0', className: 'bt t1', start: 0, end: 0.96, factor: 1 },
  { id: 'bt-1', className: 'bt t2', start: 0.08, end: 0.78, factor: 0.76 },
  { id: 'bt-2', className: 'bt t3', start: 0.25, end: 1, factor: 0.88 },
];

export function BackgroundTeeth() {
  const toothRefs = useRef<(HTMLDivElement | null)[]>([]);
  const doneFlags = useRef<boolean[]>([false, false, false]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const reduce = motionQuery.matches;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / (maxScroll * 0.94)));

      TOOTH_SPECS.forEach((spec, idx) => {
        const el = toothRefs.current[idx];
        if (!el) return;

        if (reduce) {
          el.classList.add('joined');
          el.classList.remove('glow');
          el.style.setProperty('--cy', '0px');
          el.style.setProperty('--cr', '0deg');
          el.style.setProperty('--lx', '0px');
          el.style.setProperty('--ly', '0px');
          el.style.setProperty('--lr', '0deg');
          el.style.setProperty('--rx', '0px');
          el.style.setProperty('--ry', '0px');
          el.style.setProperty('--rr', '0deg');
          doneFlags.current[idx] = true;
          return;
        }

        const local = Math.min(
          1,
          Math.max(0, (progress - spec.start) / (spec.end - spec.start)),
        );
        const eased = local * local * (3 - 2 * local);
        const gap = 1 - eased;
        const k = spec.factor;

        el.style.setProperty('--cy', `${(-22 * gap * k).toFixed(2)}px`);
        el.style.setProperty('--cr', `${(-1.2 * gap * k).toFixed(2)}deg`);
        el.style.setProperty('--lx', `${(-23 * gap * k).toFixed(2)}px`);
        el.style.setProperty('--ly', `${(19 * gap * k).toFixed(2)}px`);
        el.style.setProperty('--lr', `${(-2.2 * gap * k).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(23 * gap * k).toFixed(2)}px`);
        el.style.setProperty('--ry', `${(19 * gap * k).toFixed(2)}px`);
        el.style.setProperty('--rr', `${(2.2 * gap * k).toFixed(2)}deg`);

        const isDone = local >= 1;
        el.classList.toggle('joined', isDone);

        if (isDone && !doneFlags.current[idx]) {
          el.classList.remove('glow');
          void el.offsetWidth;
          el.classList.add('glow');
        }
        doneFlags.current[idx] = isDone;
      });
    };

    const requestUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    motionQuery.addEventListener('change', requestUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      motionQuery.removeEventListener('change', requestUpdate);
    };
  }, []);

  return (
    <>
      {TOOTH_SPECS.map((spec, idx) => (
        <div
          key={spec.id}
          ref={(node) => {
            toothRefs.current[idx] = node;
          }}
          className={spec.className}
          aria-hidden="true"
        >
          <svg viewBox="0 0 448 512" role="presentation" focusable="false">
            <defs>
              <clipPath id={`${spec.id}-c`}>
                <path d={TOOTH_CLIP_PATHS.crown} />
              </clipPath>
              <clipPath id={`${spec.id}-l`}>
                <path d={TOOTH_CLIP_PATHS.left} />
              </clipPath>
              <clipPath id={`${spec.id}-r`}>
                <path d={TOOTH_CLIP_PATHS.right} />
              </clipPath>
            </defs>
            <g className="fr c">
              <path
                clipPath={`url(#${spec.id}-c)`}
                d={TOOTH_SILHOUETTE_PATH}
              />
            </g>
            <g className="fr l">
              <path
                clipPath={`url(#${spec.id}-l)`}
                d={TOOTH_SILHOUETTE_PATH}
              />
            </g>
            <g className="fr r">
              <path
                clipPath={`url(#${spec.id}-r)`}
                d={TOOTH_SILHOUETTE_PATH}
              />
            </g>
          </svg>
        </div>
      ))}
    </>
  );
}
