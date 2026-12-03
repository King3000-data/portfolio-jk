import { ImageResponse } from 'next/og';
import { site } from '@/data/content';

export const alt = `${site.name}, data, software and systems`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0b1020 0%, #121a33 60%, #1d1240 100%)',
          color: '#f1f5f9',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#5eead4', letterSpacing: 4, textTransform: 'uppercase' }}>
          Portfolio
        </div>
        <div style={{ display: 'flex', fontSize: 110, fontWeight: 800, marginTop: 16 }}>Jared King</div>
        <div style={{ display: 'flex', fontSize: 44, marginTop: 12, color: '#c4b5fd' }}>
          Data · Software · Systems
        </div>
        <div style={{ display: 'flex', fontSize: 28, marginTop: 36, color: '#94a3b8' }}>
          Python · SQL · Machine learning · Slate CRM · React & Next.js · U.S. Navy veteran
        </div>
      </div>
    ),
    size,
  );
}
