import { Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function Marquee() {
  const repeated = [...siteConfig.marqueeItems, ...siteConfig.marqueeItems];

  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="mq-item">
            <span>{label}</span>
            <Sparkles
              size={14}
              strokeWidth={1.75}
              className="mq-sep"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
