import Image from 'next/image';
import { STYLIST_FOLIO } from '@/components/salon/content';
import styles from '@/components/salon/salon.module.css';

export function StylistFolio() {
  const lead = STYLIST_FOLIO[0];
  const others = STYLIST_FOLIO.slice(1);

  return (
    <section id="stylists" className={styles.section} aria-labelledby="stylists-heading">
      <p className={styles.eyebrow}>Contributors · Fictional Profiles</p>
      <h2 id="stylists-heading" className={styles.h2}>
        Hands behind <i>the shears</i>
      </h2>

      <div className={styles.stylistGrid}>
        <article className={styles.leadStylist}>
          <div className={styles.stylistPhoto}>
            {lead.image && (
              <Image
                src={lead.image}
                alt={lead.imageAlt || lead.name}
                fill
                sizes="(max-width: 900px) 92vw, 320px"
                style={{ objectFit: 'cover', objectPosition: '50% 18%' }}
              />
            )}
          </div>
          <div className={styles.stylistBody}>
            <div>
              <p className={styles.eyebrow}>{lead.code} · {lead.role}</p>
              <h3 className={styles.stylistName}>{lead.name}</h3>
              <p className={styles.stylistNote}>{lead.note}</p>
            </div>
            <p className={styles.eyebrow} style={{ color: 'var(--s-ink)' }}>
              Next open slot · {lead.nextFree}
            </p>
          </div>
        </article>

        <div className={styles.stylistStack}>
          {others.map((s) => (
            <article key={s.id} className={styles.stylistItem}>
              <p className={styles.eyebrow}>{s.code} · {s.role}</p>
              <h3 className={styles.stylistName}>{s.name}</h3>
              <p className={styles.stylistNote}>{s.note}</p>
              <p className={styles.eyebrow} style={{ color: 'var(--s-ink)', marginTop: '0.85rem' }}>
                Next open slot · {s.nextFree}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
