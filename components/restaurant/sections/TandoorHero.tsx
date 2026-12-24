'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { EASE, prefersReducedMotion } from '@/lib/motion';
import { REST_BRAND, REST_IMAGES } from '@/components/restaurant/content';
import styles from '@/components/restaurant/restaurant.module.css';

/**
 * Full-bleed candlelit wood-fire dining hero with quiet scroll parallax
 * and museum brass hairline framing.
 */
export function TandoorHero() {
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: EASE.snap,
        clearProps: 'transform,opacity',
      });

      if (mediaRef.current && heroRef.current) {
        gsap.to(mediaRef.current, {
          yPercent: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Koyla 09 Dining Room">
      <div ref={mediaRef} className={styles.heroMedia}>
        <Image
          src={REST_IMAGES.hero}
          alt="Candlelit walnut dining table with steaming seared scallops and prawns in saffron emulsion, charred sea bass, blistered kalonji naan, and brushed brass cutlery"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: '58% 55%' }}
        />
      </div>

      <div className={styles.heroScrim} aria-hidden="true" />
      <div className={styles.heroFrame} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div>
          <p className={styles.eyebrow} data-hero-reveal>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            Wood-Fired Hearth &amp; Courtyard · Tue–Sun
          </p>

          <h1 className={styles.heroTitle} data-hero-reveal>
            Live fire, <em>slow brass,</em> late evenings.
          </h1>

          <p className={styles.heroLead} data-hero-reveal>
            Seasoned babul timber lit at three each afternoon, fourteen-hour black lentils resting
            beside dying coal, and candlelit tables in a quiet terracotta courtyard.
          </p>

          <div className={styles.heroActions} data-hero-reveal>
            <Link href="#reserve" className={styles.primaryBtn}>
              Reserve a Table <span aria-hidden="true">→</span>
            </Link>
            <Link href="#menu" className={styles.ghostBtn}>
              View Evening Menu <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroFooterBar} data-hero-reveal>
          <span>{REST_BRAND.address}</span>
          <span>
            {REST_BRAND.dinner} · Seatings {REST_BRAND.seatings}
          </span>
        </div>
      </div>
    </section>
  );
}
