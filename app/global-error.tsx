'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F8F7F4',
          color: '#111110',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          padding: '24px',
        }}
      >
        <div
          style={{
            maxWidth: '460px',
            width: '100%',
            background: '#FFFFFF',
            border: '1px solid rgba(17,17,16,0.15)',
            padding: '32px',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: '12px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#5E5C57',
              fontWeight: 600,
            }}
          >
            Recovery Mode
          </p>
          <h1 style={{ margin: '12px 0 8px', fontSize: '28px', lineHeight: 1.15 }}>
            Unable to load the portfolio.
          </h1>
          <p style={{ margin: '0 0 24px', fontSize: '14px', lineHeight: 1.6, color: '#4B4A46' }}>
            A critical rendering error occurred. Click below to reload safely.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: '44px',
              padding: '0 22px',
              borderRadius: '999px',
              border: 'none',
              background: '#111110',
              color: '#F8F7F4',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reload Showcase
          </button>
        </div>
      </body>
    </html>
  );
}
