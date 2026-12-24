'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type PointerEvent } from 'react';
import { SALON_BRAND, SALON_IMAGES } from '@/components/salon/content';
import styles from '@/components/salon/salon.module.css';

/**
 * Editorial mirror mask hero (verb: CUT).
 * - Desktop: pointer moves the brass arched mirror oval with zero React re-renders.
 * - Mobile / touch / keyboard: accessible range slider sweeps the cut line cleanly.
 */
export function MirrorHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [sliderPct, setSliderPct] = useState(52);

  const setMask = (xPct: number, yPct?: number) => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--mx', `${xPct.toFixed(1)}%`);
    if (yPct !== undefined) el.style.setProperty('--my', `${yPct.toFixed(1)}%`);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(18, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setMask(x, y);
  };

  const handleSlider = (val: number) => {
    setSliderPct(val);
    setMask(val, 44);
  };

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Kajri Hair House cover">
      <div className={styles.heroIssueRow}>
        <span>{SALON_BRAND.issue}</span>
        <span>{SALON_BRAND.hours}</span>
        <span>{SALON_BRAND.cityNote}</span>
      </div>

      <h1 className={styles.masthead}>
        <span>{SALON_BRAND.mastheadTop}</span>
        <span className={styles.mastheadItalic}>{SALON_BRAND.mastheadSub}</span>
      </h1>

      <div className={styles.heroGrid}>
        <div
          className={styles.mirrorStage}
          onPointerMove={handlePointerMove}
        >
          <Image
            src={SALON_IMAGES.cover}
            alt="Soft muted hair look before colour gloss and finish"
            fill
            priority
            sizes="(max-width: 960px) 94vw, 62vw"
            className={styles.mirrorBefore}
            style={{ objectPosition: '50% 24%' }}
          />
          <div className={styles.mirrorAfterWrap} aria-hidden="true">
            <Image
              src={SALON_IMAGES.cover}
              alt=""
              fill
              priority
              sizes="(max-width: 960px) 94vw, 62vw"
              className={styles.mirrorAfter}
              style={{ objectPosition: '50% 24%' }}
            />
          </div>
          <div className={styles.mirrorRing} aria-hidden="true" />
          <div className={styles.mirrorEdgeBar} aria-hidden="true" />
          <span className={styles.mirrorBadgeLeft}>Raw Tone</span>
          <span className={styles.mirrorBadgeRight}>After Gloss</span>
        </div>

        <aside className={styles.heroAside}>
          <p className={styles.editorialLead}>
            A quiet blush-and-brass hair room built around unhurried consultations, dry cutting,
            and colour mixed to grow out softly.
          </p>

          <div className={styles.sliderBox}>
            <label htmlFor="mirror-cut-slider" className={styles.sliderCaption}>
              <span>Sweep Mirror Lens</span>
              <span>{sliderPct}%</span>
            </label>
            <input
              id="mirror-cut-slider"
              type="range"
              min={10}
              max={90}
              value={sliderPct}
              onChange={(e) => handleSlider(Number(e.target.value))}
              className={styles.brassSlider}
            />
          </div>

          <ul className={styles.captionList}>
            <li className={styles.captionItem}>
              <b>Cut</b> Shaped dry around how your hair falls
            </li>
            <li className={styles.captionItem}>
              <b>Colour</b> Ammonia-free gloss &amp; seamless balayage
            </li>
            <li className={styles.captionItem}>
              <b>Bridal</b> Tested under mandap light before the date
            </li>
          </ul>

          <Link href="#reserve" className={styles.primaryBtn}>
            Reserve Your Chair
          </Link>
        </aside>
      </div>
    </section>
  );
}
