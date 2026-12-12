import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#28251F',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          border: '6px solid #A4AA96',
          color: '#F6F3ED',
          fontFamily: 'Georgia, serif',
          fontSize: 96,
        }}
      >
        É
      </div>
    ),
    { ...size },
  );
}
