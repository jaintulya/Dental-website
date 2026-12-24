'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap, ScrollTrigger } from '@/lib/motion';
import { RE_BRAND, RE_IMAGES, ZOOM_STAGES } from '@/components/real-estate/content';
import styles from '@/components/real-estate/real-estate.module.css';

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getServerReduced = () => false;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

const WINDOWS = Array.from({ length: 28 }, (_, i) => {
  const col = i % 4;
  const row = Math.floor(i / 4);
  const lit = (i * 7 + row * 3) % 5 !== 0;
  return { x: 452 + col * 26, y: 120 + row * 40, lit: lit || i === 13 };
});

export function SkylineZoomHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const interiorRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const idxRef = useRef(0);

  const [stageIdx, setStageIdx] = useState(0);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getServerReduced);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          const z = clamp(p / 0.85);
          if (skyRef.current) {
            skyRef.current.style.transform = `scale(${lerp(1, 3.2, z).toFixed(3)})`;
          }
          const open = clamp((p - 0.16) / 0.7);
          const isMobile = window.innerWidth < 768;
          const insetY = lerp(isMobile ? 35 : 30, 0, open);
          const insetX = lerp(isMobile ? 12 : 34, 0, open);
          if (interiorRef.current) {
            interiorRef.current.style.clipPath = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}%)`;
          }
          if (frameRef.current) {
            frameRef.current.style.inset = `${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}%`;
            frameRef.current.style.opacity = String(p < 0.08 ? 0 : p > 0.9 ? Math.max(0, 1 - (p - 0.9) * 10) : 1);
          }

          const next = p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.74 ? 2 : 3;
          if (next !== idxRef.current) {
            idxRef.current = next;
            setStageIdx(next);
          }
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  const jump = (idx: number) => {
    idxRef.current = idx;
    setStageIdx(idx);
    if (reduced || !trackRef.current) return;
    const stops = [0.02, 0.34, 0.62, 0.94];
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const dist = trackRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + dist * stops[idx], behavior: 'smooth' });
  };

  const stage = ZOOM_STAGES[stageIdx];

  if (reduced) {
    return (
      <section id="skyline" className={styles.zoomTrackStatic} aria-label="Plinth 08 overview">
        <div className={styles.wrap}>
          <p className={styles.kicker}>{stage.code} · {RE_BRAND.cityNote}</p>
          <h1 className={styles.heroTitle}>{stage.title}</h1>
          <p className={styles.heroLead}>{stage.copy}</p>
          <div style={{ position: 'relative', aspectRatio: '16 / 9', marginTop: '2rem', overflow: 'hidden', border: '1px solid #f2c15a' }}>
            <Image
              src={RE_IMAGES.living}
              alt="Golden-hour living room interior inside Plinth 08"
              fill
              priority
              sizes="94vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link href="#plan" className={styles.primaryBtn}>Walk the Floor Plan</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="skyline" ref={trackRef} className={styles.zoomTrack} aria-label="Scroll to zoom from skyline into interior">
      <div className={styles.zoomSticky}>
        {/* Night Skyline SVG Layer */}
        <div ref={skyRef} className={styles.skylineBg} aria-hidden="true">
          <svg viewBox="0 0 1000 560" style={{ width: '100%', height: '100%' }} preserveAspectRatio="xMidYMax slice">
            {/* Distant skyline silhouettes */}
            <rect x="40" y="250" width="90" height="310" fill="#142032" />
            <rect x="148" y="190" width="110" height="370" fill="#111b2c" />
            <rect x="280" y="290" width="120" height="270" fill="#152236" />
            <rect x="610" y="230" width="120" height="330" fill="#131f31" />
            <rect x="752" y="170" width="105" height="390" fill="#101928" />
            <rect x="875" y="275" width="90" height="285" fill="#152236" />
            {/* Featured Plinth 08 Tower */}
            <rect x="430" y="88" width="142" height="472" fill="#0B121E" stroke="#F2C15A" strokeWidth="1.2" opacity="0.95" />
            <line x1="430" y1="88" x2="572" y2="88" stroke="#F2C15A" strokeWidth="2.5" />
            {WINDOWS.map((w, i) => (
              <rect
                key={i}
                x={w.x}
                y={w.y}
                width="16"
                height="24"
                fill={w.lit ? '#F2C15A' : '#1B2A40'}
                opacity={w.lit ? (i === 13 ? 1 : 0.45) : 0.7}
              />
            ))}
          </svg>
        </div>

        {/* Zoom-Revealed Living Room Interior */}
        <div ref={interiorRef} className={styles.interiorReveal}>
          <Image
            src={RE_IMAGES.living}
            alt="Sunlit 3BHK living room overlooking evening skyline"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
          <div className={styles.interiorScrim} aria-hidden="true" />
        </div>

        {/* Warm yellow window frame aperture */}
        <div ref={frameRef} className={styles.windowFrame} aria-hidden="true" />

        {/* Copy & Keyboard Controls */}
        <div className={styles.zoomOverlay}>
          <div>
            <p className={styles.kicker}>
              {stage.code} · {RE_BRAND.reraNotice.split('(')[0].trim()}
            </p>
            <h1 className={styles.heroTitle}>{stage.title}</h1>
            <p className={styles.heroLead}>{stage.copy}</p>
          </div>

          <div className={styles.zoomControls}>
            <div className={styles.zoomBtns} role="group" aria-label="Jump to camera zoom stage">
              {ZOOM_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={idx === stageIdx}
                  onClick={() => jump(idx)}
                  className={`${styles.zoomBtn} ${idx === stageIdx ? styles.zoomBtnActive : ''}`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <Link href="#plan" className={styles.primaryBtn}>
              Walk Floor Plan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
