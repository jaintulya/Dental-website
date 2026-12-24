'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { FLOOR_IMAGES, FLOOR_SPECS, GYM_BRAND } from '@/components/gym/content';
import styles from '@/components/gym/gym.module.css';

export function FloorManifesto() {
  const rootRef = useRef<HTMLElement>(null);
  const cropARef = useRef<HTMLDivElement>(null);
  const cropBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (cropARef.current) {
        gsap.fromTo(
          cropARef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: cropARef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }
      if (cropBRef.current) {
        gsap.fromTo(
          cropBRef.current,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: cropBRef.current,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="floor" ref={rootRef} className={styles.floorSection} aria-labelledby="floor-heading">
      <div className={styles.wrap}>
        <div className={styles.floorGrid}>
          <div>
            <p className={styles.kicker}>02 · THE ROOM</p>
            <h2 id="floor-heading" className={styles.sectionTitle}>
              BUILT FOR <span className={styles.accentSlash}>LIFTERS</span>,<br />
              NOT MIRRORS.
            </h2>
            <p className={styles.stageCopy} style={{ marginTop: '1.25rem', maxWidth: '52ch' }}>
              No flashing club LEDs or treadmill walls blocking the racks. Rubber drops where bars
              hit the ground, dry chalk sits at waist height, and windows stay open for morning air.
              Women-only hours run daily {GYM_BRAND.womenOnlyHours}.
            </p>

            <div ref={cropARef} className={styles.photoCropPrimary} style={{ marginTop: '2.5rem' }}>
              <Image
                src={FLOOR_IMAGES.hero}
                alt="Dark strength warehouse with calibrated power racks and steel bars"
                fill
                sizes="(max-width: 960px) 94vw, 56vw"
                className={styles.photoImg}
              />
            </div>
          </div>

          <div>
            <div ref={cropBRef} className={styles.photoCropSecondary}>
              <Image
                src={FLOOR_IMAGES.floor}
                alt="Barbell plates and rack bay inside the training room"
                fill
                sizes="(max-width: 960px) 90vw, 380px"
                className={styles.photoImg}
              />
            </div>
            <p className={styles.stageNote} style={{ textAlign: 'right', marginTop: '0.75rem' }}>
              Sample photography · Replacement prompts listed in build report
            </p>
          </div>
        </div>

        <div className={styles.specStrip}>
          {FLOOR_SPECS.map((spec) => (
            <div key={spec.code} className={styles.specCell}>
              <p className={styles.specQty}>{spec.qty}</p>
              <p className={styles.specItem}>{spec.item}</p>
              <p className={styles.specNote}>{spec.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
