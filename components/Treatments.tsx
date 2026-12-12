'use client';

import {
  ArrowRight,
  Droplets,
  Gem,
  HeartPulse,
  ShieldPlus,
  Smile,
  Sparkles,
} from 'lucide-react';
import { siteConfig, type TreatmentIconKey } from '@/data/site';
import { useClinic } from './ClinicProvider';

const TREATMENT_ICONS: Record<TreatmentIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  smile: Smile,
  gem: Gem,
  'shield-plus': ShieldPlus,
  'heart-pulse': HeartPulse,
  droplets: Droplets,
};

export function Treatments() {
  const { selectTreatmentByIndex } = useClinic();

  return (
    <section id="treatments" aria-labelledby="treatments-heading">
      <div className="shell">
        <div className="eyebrow rv">{siteConfig.treatmentsSection.eyebrow}</div>
        <h2 id="treatments-heading" className="rv">
          {siteConfig.treatmentsSection.titleStart}{' '}
          <em>{siteConfig.treatmentsSection.titleAccent}</em>.
        </h2>
        <p className="lead rv">{siteConfig.treatmentsSection.lead}</p>

        <div className="tl rv">
          {siteConfig.treatments.map((treatment, idx) => {
            const Icon = TREATMENT_ICONS[treatment.icon];
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={treatment.id}
                type="button"
                className="tr"
                onClick={() => selectTreatmentByIndex(idx, true)}
              >
                <span className="n">
                  <span>{num}</span>
                  <Icon size={14} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>
                  <h3>{treatment.title}</h3>
                  <p>{treatment.summary}</p>
                </span>
                <span className="go" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={2} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
