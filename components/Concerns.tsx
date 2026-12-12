'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useClinic } from './ClinicProvider';

export function Concerns() {
  const { selectTreatmentById, selectBookingServiceAndScroll } = useClinic();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeConcern =
    siteConfig.concerns[activeIndex] ?? siteConfig.concerns[0];
  const matchedTreatment =
    siteConfig.treatments.find((t) => t.id === activeConcern.treatmentId) ??
    siteConfig.treatments[0];

  return (
    <section
      className="cwrap"
      id="concern"
      aria-labelledby="concerns-heading"
    >
      <div className="shell">
        <div className="eyebrow rv">{siteConfig.concernsSection.eyebrow}</div>
        <h2 id="concerns-heading" className="rv">
          {siteConfig.concernsSection.titleStart}{' '}
          <em>{siteConfig.concernsSection.titleAccent}</em>?
        </h2>

        <div className="cc rv" role="group" aria-label="Dental concerns">
          {siteConfig.concerns.map((concern, idx) => (
            <button
              key={concern.id}
              type="button"
              aria-pressed={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
            >
              {concern.chipLabel}
            </button>
          ))}
        </div>

        <div className="cp rv" aria-live="polite">
          <h3>{activeConcern.headline}</h3>
          <p>{activeConcern.description}</p>
          <a
            className="btn dark full"
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              selectBookingServiceAndScroll(matchedTreatment.chipLabel);
            }}
          >
            {siteConfig.concernsSection.ctaLabel}
          </a>
          <a
            className="lk"
            href="#results"
            onClick={(e) => {
              e.preventDefault();
              selectTreatmentById(matchedTreatment.id, true);
            }}
          >
            <span>
              See our {matchedTreatment.chipLabel.toLowerCase()} work
            </span>
            <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
