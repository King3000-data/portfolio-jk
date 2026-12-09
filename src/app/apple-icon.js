import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1f1b18',
          color: '#f8f5ef',
          borderBottom: '18px solid #b94a26',
          fontSize: 80,
          fontWeight: 800,
          fontFamily: 'serif',
        }}
      >
        JK
      </div>
    ),
    size,
  );
}
