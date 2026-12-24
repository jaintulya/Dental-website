'use client';

import Image from 'next/image';
import { useRef, type PointerEvent } from 'react';
import { LOOKBOOK_PLATES } from '@/components/salon/content';
import styles from '@/components/salon/salon.module.css';

export function LookbookStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
    };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    trackRef.current.scrollLeft =
      dragRef.current.scrollLeft - (e.clientX - dragRef.current.startX) * 1.15;
  };

  const onUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section id="lookbook" className={styles.section} aria-labelledby="lookbook-heading">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
        <div>
          <p className={styles.eyebrow}>Lookbook · Contact Sheet</p>
          <h2 id="lookbook-heading" className={styles.h2}>
            Seen in <i>the mirror</i>
          </h2>
        </div>
        <p className={styles.eyebrow} style={{ color: 'var(--s-taupe)' }}>
          Drag or swipe →
        </p>
      </div>

      <div
        ref={trackRef}
        className={styles.lookTrack}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        aria-label="Editorial salon lookbook gallery"
      >
        {LOOKBOOK_PLATES.map((plate) => (
          <figure key={plate.id} className={styles.lookFigure}>
            <div className={styles.lookFrame}>
              <Image
                src={plate.image}
                alt={plate.caption}
                fill
                sizes="(max-width: 640px) 78vw, 320px"
                style={{ objectFit: 'cover', objectPosition: plate.pos }}
                draggable={false}
              />
            </div>
            <figcaption className={styles.lookCap}>
              <span>{plate.code}</span>
              {plate.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
