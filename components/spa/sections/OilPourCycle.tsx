'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, ScrollTrigger } from '@/lib/motion';
import { POUR_STAGES } from '@/components/spa/content';
import styles from '@/components/spa/spa.module.css';

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getServerReduced = () => false;

export function OilPourCycle() {
  const trackRef = useRef<HTMLDivElement>(null);
  const idxRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getServerReduced);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const next = Math.min(
            POUR_STAGES.length - 1,
            Math.floor(self.progress * POUR_STAGES.length),
          );
          if (next !== idxRef.current) {
            idxRef.current = next;
            setActiveIdx(next);
          }
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  const stage = POUR_STAGES[activeIdx];

  const body = (
    <div className={styles.pourGrid}>
      <div className={styles.vessel} aria-label={`Oil vessel filled ${Math.round(stage.fill * 100)} percent`}>
        <div
          className={styles.oilFill}
          style={{ transform: `scaleY(${stage.fill})` }}
        />
      </div>

      <div>
        <p className={styles.eyebrow}>
          {stage.time} · Slow Pour Sequence
        </p>
        <h2 className={styles.h2}>{stage.title}</h2>
        <p className={styles.bodyCopy}>{stage.copy}</p>

        <div className={styles.stepRow} role="group" aria-label="Ritual cycle step">
          {POUR_STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              aria-pressed={idx === activeIdx}
              onClick={() => {
                idxRef.current = idx;
                setActiveIdx(idx);
              }}
              className={`${styles.stepBtn} ${idx === activeIdx ? styles.stepBtnActive : ''}`}
            >
              {st.time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if (reduced) {
    return (
      <section
        id="ritual"
        style={{ background: stage.bg, color: stage.ink, padding: '5rem clamp(1.2rem, 4vw, 3.5rem)' }}
        aria-label="Slow pour sequence"
      >
        {body}
      </section>
    );
  }

  return (
    <section id="ritual" ref={trackRef} className={styles.pourTrack} aria-label="Scroll to pour oil">
      <div
        className={styles.pourSticky}
        style={{ backgroundColor: stage.bg, color: stage.ink }}
      >
        {body}
      </div>
    </section>
  );
}
