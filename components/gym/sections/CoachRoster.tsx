import Image from 'next/image';
import { COACH_ROSTER } from '@/components/gym/content';
import styles from '@/components/gym/gym.module.css';

export function CoachRoster() {
  const lead = COACH_ROSTER[0];
  const others = COACH_ROSTER.slice(1);

  return (
    <section id="coaches" className={styles.coachSection} aria-labelledby="coaches-heading">
      <div className={styles.wrap}>
        <p className={styles.kicker}>04 · FLOOR COACHES (FICTIONAL PROFILES)</p>
        <h2 id="coaches-heading" className={styles.sectionTitle}>
          WHO <span className={styles.accentSlash}>WATCHES</span> THE BAR
        </h2>

        <div className={styles.coachLayout}>
          <article className={styles.leadCoachCard}>
            <div className={styles.coachPhotoWrap}>
              {lead.image && (
                <Image
                  src={lead.image}
                  alt={lead.imageAlt || lead.name}
                  fill
                  sizes="(max-width: 960px) 92vw, 320px"
                  className={styles.photoImg}
                  style={{ objectPosition: '50% 18%' }}
                />
              )}
            </div>
            <div className={styles.coachBody}>
              <div>
                <p className={styles.kicker}>{lead.index} · {lead.role}</p>
                <h3 className={styles.coachName}>{lead.name}</h3>
                <p className={styles.rowDetail} style={{ marginTop: '0.85rem' }}>{lead.note}</p>
              </div>
              <div>
                <p className={styles.stageNote}>{lead.credentials}</p>
                <p className={styles.rowSub} style={{ color: '#f4f3ee' }}>{lead.floorHours}</p>
              </div>
            </div>
          </article>

          <div className={styles.coachStack}>
            {others.map((coach) => (
              <article key={coach.id} className={styles.coachRow}>
                <p className={styles.kicker}>{coach.index} · {coach.role}</p>
                <h3 className={styles.coachName} style={{ fontSize: '1.9rem' }}>{coach.name}</h3>
                <p className={styles.rowDetail} style={{ marginTop: '0.6rem' }}>{coach.note}</p>
                <p className={styles.stageNote} style={{ marginTop: '0.85rem' }}>
                  {coach.credentials}
                </p>
                <p className={styles.rowSub} style={{ color: '#f4f3ee' }}>{coach.floorHours}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
