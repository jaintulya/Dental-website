'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  BILL_DISHES,
  DISH_SECTIONS,
  SECTION_MEDIA,
  inr,
  type DishSection,
} from '@/components/restaurant/content';
import styles from '@/components/restaurant/restaurant.module.css';

interface ReceiptBillMenuProps {
  order: Record<string, number>;
  onAdd: (id: string) => void;
  onSub: (id: string) => void;
  onSendToTable: () => void;
}

/**
 * Refined printed Michelin Menu Ledger.
 * Category tabs, dietary marks, ₹ pricing, optional pre-order tally,
 * and sticky editorial dish plate photography.
 */
export function ReceiptBillMenu({ order, onAdd, onSub, onSendToTable }: ReceiptBillMenuProps) {
  const [section, setSection] = useState<DishSection>('Fire Starters');

  const visibleDishes = BILL_DISHES.filter((d) => d.section === section);
  const media = SECTION_MEDIA[section];

  const selectedItems = BILL_DISHES.filter((d) => (order[d.id] || 0) > 0);
  const totalCount = selectedItems.reduce((sum, d) => sum + (order[d.id] || 0), 0);
  const totalPrice = selectedItems.reduce((sum, d) => sum + d.price * (order[d.id] || 0), 0);

  return (
    <section id="menu" className={styles.menuSection} aria-labelledby="rest-menu-heading">
      <div className={styles.container}>
        <div className={styles.menuHeaderRow}>
          <div>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              Evening Service Ledger
            </p>
            <h2 id="rest-menu-heading" className={styles.sectionTitle}>
              From the <em>kitchen.</em>
            </h2>
          </div>

          <Link href="/restaurant/menu" className={styles.ghostBtn}>
            Explore Full Menu <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.tabBar} role="tablist" aria-label="Menu sections">
          {DISH_SECTIONS.map((sec) => {
            const active = sec === section;
            return (
              <button
                key={sec}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSection(sec)}
                className={`${styles.tabBtn} ${active ? styles.tabBtnActive : ''}`}
              >
                {sec}
              </button>
            );
          })}
        </div>

        <div className={styles.menuGrid}>
          <ul className={styles.menuList}>
            {visibleDishes.map((dish) => {
              const qty = order[dish.id] || 0;
              return (
                <li key={dish.id} className={styles.menuRow}>
                  <div>
                    <div className={styles.dishTop}>
                      <span
                        className={`${styles.dietMark} ${dish.veg ? styles.vegMark : styles.nonVegMark}`}
                        title={dish.veg ? 'Vegetarian' : 'Non-vegetarian'}
                        aria-label={dish.veg ? 'Vegetarian' : 'Non-vegetarian'}
                      >
                        <span className={styles.dietDot} />
                      </span>
                      <span className={styles.dishTitle}>{dish.name}</span>
                      {dish.signature && <span className={styles.sigTag}>House Signature</span>}
                    </div>
                    <p className={styles.dishDesc}>{dish.note}</p>
                  </div>

                  <div className={styles.dishRight}>
                    <span className={styles.dishPrice}>{inr(dish.price)}</span>
                    <div className={styles.qtyCtrl} aria-label={`Quantity for ${dish.name}`}>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => onSub(dish.id)}
                        disabled={qty === 0}
                        aria-label={`Remove one ${dish.name}`}
                      >
                        −
                      </button>
                      <span className={styles.qtyVal}>{qty}</span>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => onAdd(dish.id)}
                        aria-label={`Add one ${dish.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className={styles.menuSideSticky}>
            <div className={styles.menuPlate}>
              <Image
                src={media.image}
                alt={media.alt}
                fill
                sizes="(max-width: 980px) 92vw, 34vw"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div className={styles.tallyCard}>
              <div className={styles.tallyRow}>
                <span style={{ color: 'var(--r-ash)', textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '0.68rem' }}>
                  {media.label}
                </span>
                <span style={{ color: 'var(--r-brass)', fontSize: '0.68rem' }}>
                  {totalCount} {totalCount === 1 ? 'plate' : 'plates'} noted
                </span>
              </div>

              <div
                className={styles.tallyRow}
                style={{
                  marginTop: '0.9rem',
                  paddingTop: '0.9rem',
                  borderTop: '1px solid var(--r-rule)',
                }}
              >
                <span>Estimated Table Pre-Order</span>
                <strong style={{ color: 'var(--r-paper)', fontSize: '1.05rem' }}>
                  {inr(totalPrice)}
                </strong>
              </div>

              <button
                type="button"
                onClick={onSendToTable}
                className={styles.primaryBtn}
                style={{ width: '100%', marginTop: '1.1rem' }}
              >
                {totalCount > 0 ? 'Attach to Reservation →' : 'Reserve a Table →'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
