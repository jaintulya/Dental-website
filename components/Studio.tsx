import { Clock, HeartHandshake, ScanLine, ShieldCheck } from 'lucide-react';
import { siteConfig, type StudioIconKey } from '@/data/site';
import { PhotoSlot } from './PhotoSlot';

const STUDIO_ICONS: Record<StudioIconKey, typeof ShieldCheck> = {
  'shield-check': ShieldCheck,
  'scan-line': ScanLine,
  'heart-handshake': HeartHandshake,
  clock: Clock,
};

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-heading">
      <div className="shell stg">
        <div>
          <div className="eyebrow rv">{siteConfig.studioSection.eyebrow}</div>
          <h2 id="studio-heading" className="rv">
            {siteConfig.studioSection.titleStart}{' '}
            <em>{siteConfig.studioSection.titleAccent}</em>.
          </h2>

          <div className="pts rv">
            {siteConfig.studioSection.points.map((point) => {
              const Icon = STUDIO_ICONS[point.icon];
              return (
                <div key={point.num}>
                  <span className="pt-num">
                    <span>{point.num}</span>
                    <Icon size={14} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <p>
                    <b>{point.title}</b>
                    <span>{point.description}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="col rv">
          {siteConfig.studioSection.photos.map((photo, idx) => (
            <PhotoSlot
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              placeholderLabel={photo.placeholderLabel}
              sizes={
                idx === 0
                  ? '(max-width: 899px) 92vw, 42vw'
                  : '(max-width: 899px) 45vw, 20vw'
              }
              className="slot"
              style={{ background: photo.placeholderBg }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
