import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/data/content';

export const alt = `${site.name}, data, software and systems`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'src/app/og-portrait.jpg'));
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '80px',
          background: 'linear-gradient(135deg, #0b1020 0%, #121a33 60%, #1d1240 100%)',
          color: '#f1f5f9',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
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
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={src} width={340} height={386} style={{ borderRadius: 32, border: '4px solid rgba(255,255,255,0.12)', objectFit: 'cover' }} />
      </div>
    ),
    size,
  );
}
