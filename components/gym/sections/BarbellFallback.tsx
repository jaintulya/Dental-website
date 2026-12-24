'use client';

import { PLATE_SPECS } from '@/components/gym/content';

interface BarbellFallbackProps {
  /** Number of plate pairs seated on each sleeve (0 to 5). */
  pairs: number;
}

/**
 * Crisp side-view schematic barbell rendered during SSR, WebGL fallback,
 * weak devices, and `prefers-reduced-motion`. Slides plates smoothly via transform.
 */
export function BarbellFallback({ pairs }: BarbellFallbackProps) {
  return (
    <svg
      viewBox="0 0 900 280"
      role="img"
      aria-label={`Olympic barbell loaded with ${pairs} pair${pairs === 1 ? '' : 's'} of bumper plates`}
      style={{ width: '100%', height: 'auto', maxWidth: 960, display: 'block', margin: '0 auto' }}
    >
      {/* Knurled shaft & sleeves */}
      <rect x="40" y="131" width="820" height="18" rx="3" fill="#464A52" />
      <rect x="220" y="133" width="460" height="14" fill="#9CA1AB" />
      {/* Inner knurl marks */}
      <rect x="330" y="133" width="3" height="14" fill="#09090B" opacity="0.55" />
      <rect x="567" y="133" width="3" height="14" fill="#09090B" opacity="0.55" />
      {/* Sleeve stops */}
      <rect x="202" y="114" width="22" height="52" rx="2" fill="#D5D8DE" />
      <rect x="676" y="114" width="22" height="52" rx="2" fill="#D5D8DE" />

      {/* Plate pairs sliding symmetrically from sleeves */}
      {PLATE_SPECS.map((spec, idx) => {
        const seated = idx < pairs;
        const w = Math.max(16, Math.round(spec.thickness * 460));
        const h = Math.round(spec.radius * 840);
        const y = 140 - h / 2;
        const leftX = 200 - (idx + 1) * (w + 4);
        const rightX = 700 + idx * (w + 4) + 4;
        const slideDist = seated ? 0 : 120;
        const opacity = seated ? 1 : 0.14;
        const style = {
          transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease',
        };

        return (
          <g key={spec.kg}>
            <g
              style={{
                ...style,
                transform: `translate3d(${-slideDist}px, 0, 0)`,
                opacity,
              }}
            >
              <rect x={leftX} y={y} width={w} height={h} rx="4" fill={spec.color} stroke="#09090B" strokeWidth="2" />
              <text
                x={leftX + w / 2}
                y="144"
                textAnchor="middle"
                fill={spec.textColor}
                fontSize="11"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                {spec.label}
              </text>
            </g>
            <g
              style={{
                ...style,
                transform: `translate3d(${slideDist}px, 0, 0)`,
                opacity,
              }}
            >
              <rect x={rightX} y={y} width={w} height={h} rx="4" fill={spec.color} stroke="#09090B" strokeWidth="2" />
              <text
                x={rightX + w / 2}
                y="144"
                textAnchor="middle"
                fill={spec.textColor}
                fontSize="11"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                {spec.label}
              </text>
            </g>
          </g>
        );
      })}

      {/* Orange spring collars seated when max load reached */}
      <g
        style={{
          transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease',
          opacity: pairs >= 5 ? 1 : 0,
        }}
      >
        <rect x="64" y="122" width="14" height="36" rx="2" fill="#FF521B" />
        <rect x="822" y="122" width="14" height="36" rx="2" fill="#FF521B" />
      </g>
    </svg>
  );
}
