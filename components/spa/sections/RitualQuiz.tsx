'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { QUIZ_STEPS, SPA_TREATMENTS, inr } from '@/components/spa/content';
import styles from '@/components/spa/spa.module.css';

interface RitualQuizProps {
  onPickTreatment: (name: string) => void;
}

export function RitualQuiz({ onPickTreatment }: RitualQuizProps) {
  const [mood, setMood] = useState<'Rest' | 'Release' | 'Stillness' | 'Polish'>('Rest');
  const [pressure, setPressure] = useState<'Rest' | 'Release' | 'Stillness' | 'Polish'>('Rest');
  const [duration, setDuration] = useState<60 | 90>(60);

  const recommended =
    SPA_TREATMENTS.find((t) => t.tag === pressure) ??
    SPA_TREATMENTS.find((t) => t.tag === mood) ??
    SPA_TREATMENTS[0];

  return (
    <section id="find" className={styles.sectionSand} aria-labelledby="quiz-heading">
      <div className={styles.wrap}>
        <p className={styles.eyebrow} style={{ color: 'var(--sp-clay-ink)' }}>
          Ritual Guide · 3 Questions
        </p>
        <h2 id="quiz-heading" className={styles.h2}>
          Find your quiet hour
        </h2>

        <div className={styles.quizGrid}>
          <div>
            <div>
              <p className={styles.label} style={{ marginBottom: 0 }}>01 · {QUIZ_STEPS[0].q}</p>
              <div className={styles.optionRow}>
                {QUIZ_STEPS[0].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={mood === opt.tag}
                    onClick={() => setMood(opt.tag)}
                    className={`${styles.optionBtn} ${mood === opt.tag ? styles.optionBtnActive : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <p className={styles.label} style={{ marginBottom: 0 }}>02 · {QUIZ_STEPS[1].q}</p>
              <div className={styles.optionRow}>
                {QUIZ_STEPS[1].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={pressure === opt.tag}
                    onClick={() => setPressure(opt.tag)}
                    className={`${styles.optionBtn} ${pressure === opt.tag ? styles.optionBtnActive : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <p className={styles.label} style={{ marginBottom: 0 }}>03 · How long can you stay?</p>
              <div className={styles.optionRow}>
                {([60, 90] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={duration === m}
                    onClick={() => setDuration(m)}
                    className={`${styles.optionBtn} ${duration === m ? styles.optionBtnActive : ''}`}
                  >
                    {m} minutes
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className={styles.resultCard} aria-live="polite">
            <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', marginBottom: '1.25rem' }}>
              <Image
                src={recommended.image}
                alt={recommended.name}
                fill
                sizes="(max-width: 900px) 90vw, 420px"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <p className={styles.eyebrow} style={{ color: '#e4ba9b' }}>
              Suggested for you · {duration} min
            </p>
            <h3 style={{ fontFamily: 'var(--sp-display)', fontSize: '2.1rem', fontWeight: 400, margin: '0.35rem 0 0' }}>
              {recommended.name}
            </h3>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.9, margin: '0.65rem 0 1.25rem' }}>
              {recommended.note}
            </p>
            <p style={{ fontFamily: 'var(--sp-display)', fontSize: '2rem', margin: '0 0 1.25rem', fontVariantNumeric: 'tabular-nums' }}>
              {inr(recommended.mins[duration])}
            </p>
            <Link
              href="#book"
              onClick={() => onPickTreatment(`${recommended.name} (${duration} min)`)}
              className={`${styles.primaryBtn} ${styles.primaryBtnLight}`}
              style={{ width: '100%' }}
            >
              Reserve This Ritual
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
