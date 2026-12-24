'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SALON_CHAPTERS, inr } from '@/components/salon/content';
import styles from '@/components/salon/salon.module.css';

export function ServiceIndex() {
  const [openId, setOpenId] = useState<string>(SALON_CHAPTERS[0].id);

  return (
    <section id="index" className={styles.section} aria-labelledby="index-heading">
      <p className={styles.eyebrow}>The Index</p>
      <h2 id="index-heading" className={styles.h2}>
        Four <i>chapters</i> of care
      </h2>

      <ul className={styles.indexList}>
        {SALON_CHAPTERS.map((chapter) => {
          const isOpen = openId === chapter.id;
          const minPrice = Math.min(...chapter.items.map((i) => i.price));

          return (
            <li key={chapter.id} className={styles.indexRow}>
              <button
                type="button"
                className={styles.indexTrigger}
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : chapter.id)}
              >
                <span className={styles.idxNum}>{chapter.num}</span>
                <span className={styles.idxTitle}>{chapter.title}</span>
                <span className={styles.idxPrice}>from {inr(minPrice)}</span>
                <span className={styles.idxSign} aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className={styles.idxPanel}>
                  <div className={styles.idxPhoto}>
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 820px) 92vw, 260px"
                      style={{ objectFit: 'cover', objectPosition: '50% 28%' }}
                    />
                  </div>
                  <div>
                    <p className={styles.editorialLead}>{chapter.blurb}</p>
                    <ul className={styles.idxItems}>
                      {chapter.items.map((item) => (
                        <li key={item.id} className={styles.idxItem}>
                          <span>{item.name}</span>
                          <span className={styles.idxItemMeta}>
                            {item.mins} min · {inr(item.price)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link href="#reserve" className={styles.primaryBtn}>
                      Book {chapter.title}
                    </Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
