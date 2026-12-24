import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site';

export const alt = `${siteConfig.clinic.name} — ${siteConfig.clinic.locality}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#F6F3ED',
          color: '#28251F',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          border: '16px solid #E8E3DA',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(40,37,31,0.18)',
            paddingBottom: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 52,
                height: 52,
                border: '2px solid #28251F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Georgia, serif',
                fontSize: 32,
              }}
            >
              {siteConfig.clinic.shortMark}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: 28,
                  letterSpacing: '0.06em',
                }}
              >
                {siteConfig.clinic.wordmarkTop}
              </span>
              <span
                style={{
                  fontSize: 12,
                  letterSpacing: '0.28em',
                  color: '#5C5B53',
                  fontWeight: 700,
                }}
              >
                {siteConfig.clinic.wordmarkSub}
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: 16,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#65745B',
              fontWeight: 700,
            }}
          >
            {siteConfig.clinic.locality}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span
            style={{
              fontSize: 16,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#8E4B63',
              fontWeight: 700,
            }}
          >
            {siteConfig.clinic.established}
          </span>
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 78,
              lineHeight: 1.03,
              letterSpacing: '-0.03em',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>{siteConfig.hero.titleLine1}</span>
            <span>
              {siteConfig.hero.titleLine2Start}{' '}
              <em style={{ color: '#8E4B63', fontStyle: 'italic' }}>
                {siteConfig.hero.titleAccent}
              </em>
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(40,37,31,0.18)',
            paddingTop: 22,
            fontSize: 20,
            color: '#5C5B53',
          }}
        >
          <span>{siteConfig.clinic.hoursShort}</span>
          <span style={{ color: '#28251F', fontWeight: 700 }}>
            {siteConfig.contact.phoneDisplay}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
