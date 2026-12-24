'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, ScrollTrigger } from '@/lib/motion';
import { LOAD_STAGES } from '@/components/gym/content';
import { BarbellFallback } from '@/components/gym/sections/BarbellFallback';
import type { BarbellSceneState } from '@/components/gym/3d/BarbellScene';
import styles from '@/components/gym/gym.module.css';

const BarbellScene = dynamic(() => import('@/components/gym/3d/BarbellScene'), {
  ssr: false,
  loading: () => <BarbellFallback pairs={0} />,
});

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getServerReducedSnapshot = () => false;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const remap = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function LoadingBay() {
  const trackRef = useRef<HTMLDivElement>(null);
  const weightElRef = useRef<HTMLSpanElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const stageIdxRef = useRef(0);

  const sceneRef = useRef<BarbellSceneState>({
    plates: [0, 0, 0, 0, 0],
    collar: 0,
    yaw: -0.48,
    roll: 0,
    slamY: 0,
  });

  const [stageIdx, setStageIdx] = useState(0);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedSnapshot,
    getServerReducedSnapshot,
  );
  const [webglFailed, setWebglFailed] = useState(false);
  const [near, setNear] = useState(true);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: '200px' },
    );
    io.observe(el);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          const s = sceneRef.current;

          // Five sequential plate loads across 0.06..0.82
          const p0 = easeOutExpo(remap(p, 0.05, 0.2));
          const p1 = easeOutExpo(remap(p, 0.2, 0.35));
          const p2 = easeOutExpo(remap(p, 0.35, 0.5));
          const p3 = easeOutExpo(remap(p, 0.5, 0.65));
          const p4 = easeOutExpo(remap(p, 0.65, 0.8));
          s.plates = [p0, p1, p2, p3, p4];
          s.collar = easeOutExpo(remap(p, 0.8, 0.9));

          // Camera sweeps from angled hero view to straight-on lock
          s.yaw = -0.48 + p * 0.92;
          s.roll = p * Math.PI * 2.2;

          // Heavy rack-slam impulse between 0.90 and 0.98
          const slamP = remap(p, 0.9, 0.98);
          s.slamY = slamP > 0 ? -Math.sin(slamP * Math.PI) * 0.095 : 0;

          const totalKg = Math.round(20 + p0 * 50 + p1 * 40 + p2 * 30 + p3 * 20 + p4 * 10);
          if (weightElRef.current) {
            weightElRef.current.textContent = String(totalKg);
          }
          if (progressFillRef.current) {
            progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
          }

          const nextIdx =
            p < 0.14 ? 0 : p < 0.3 ? 1 : p < 0.46 ? 2 : p < 0.62 ? 3 : p < 0.78 ? 4 : 5;
          if (nextIdx !== stageIdxRef.current) {
            stageIdxRef.current = nextIdx;
            setStageIdx(nextIdx);
          }
        },
      });
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, [reduced]);

  const jumpToStage = (idx: number) => {
    setStageIdx(idx);
    stageIdxRef.current = idx;
    if (reduced || !trackRef.current) return;
    const stops = [0.02, 0.24, 0.4, 0.56, 0.72, 0.93];
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const distance = trackRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + distance * stops[idx], behavior: 'smooth' });
  };

  const stage = LOAD_STAGES[stageIdx];

  if (reduced) {
    return (
      <section id="bay" className={styles.bayTrackStatic} aria-label="Loading bay overview">
        <div className={styles.wrap}>
          <div className={styles.bayTopRow}>
            <div>
              <p className={styles.kicker}>LOHA 14 · BARBELL &amp; PLATFORM CLUB (SAMPLE)</p>
              <h1 className={styles.stageTitle}>LOAD THE BAR</h1>
            </div>
            <div className={styles.weightReadout}>
              <span className={styles.weightNumber}>{stage.weightKg}</span>
              <span className={styles.weightUnit}>KG</span>
            </div>
          </div>
          <div style={{ margin: '2.5rem 0' }}>
            <BarbellFallback pairs={stage.pairs} />
          </div>
          <div className={styles.bayBottomRow}>
            <div>
              <p className={styles.stageNote}>{stage.repLabel} · {stage.plateNote}</p>
              <p className={styles.stageCopy}>{stage.detail}</p>
            </div>
            <div className={styles.weightRail} role="group" aria-label="Inspect loading stage">
              {LOAD_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  aria-pressed={stageIdx === idx}
                  className={`${styles.railBtn} ${stageIdx === idx ? styles.railBtnActive : ''}`}
                >
                  {st.weightKg}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="bay" ref={trackRef} className={styles.bayTrack} aria-label="Scroll to load barbell plates">
      <div className={styles.baySticky}>
        <div className={styles.grainOverlay} aria-hidden="true" />
        <div className={styles.bayFloorLine} aria-hidden="true" />

        <div className={styles.bayTopRow}>
          <div>
            <p className={styles.kicker}>{stage.repLabel} · {stage.plateNote}</p>
            <h1 className={styles.stageTitle}>{stage.headline}</h1>
          </div>
          <div className={styles.weightReadout} aria-live="off">
            <span ref={weightElRef} className={styles.weightNumber}>20</span>
            <span className={styles.weightUnit}>KG</span>
          </div>
        </div>

        <div className={styles.bayStage}>
          <div className={styles.canvasHost}>
            {webglFailed ? (
              <BarbellFallback pairs={stage.pairs} />
            ) : (
              <BarbellScene
                sceneRef={sceneRef}
                active={near}
                onError={() => setWebglFailed(true)}
              />
            )}
          </div>
        </div>

        <div className={styles.bayBottomRow}>
          <div>
            <p className={styles.stageNote}>
              Scroll to slide plates onto the sleeves · Tap a load to jump
            </p>
            <p className={styles.stageCopy}>{stage.detail}</p>
            <div className={styles.progressTrack} aria-hidden="true">
              <div ref={progressFillRef} className={styles.progressFill} />
            </div>
          </div>

          <div className={styles.weightRail} role="group" aria-label="Jump to bar weight">
            {LOAD_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => jumpToStage(idx)}
                aria-pressed={stageIdx === idx}
                className={`${styles.railBtn} ${stageIdx === idx ? styles.railBtnActive : ''}`}
              >
                {st.weightKg}kg
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
