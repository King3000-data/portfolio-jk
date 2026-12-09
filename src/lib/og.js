import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Link previews: charcoal card, one gold constellation, the page title in Newsreader and one sharp line.
// Dark on purpose: it stands out in light feeds (LinkedIn, Slack, iMessage). No photo.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const INK = '#1f1b18';
const PAPER = '#f8f5ef';
const RUST = '#d0633a';
const GOLD = '#e0b45c';
const MUTED = '#b9afa3';

// Simplified star-chart stick figures in a 0..1 box, one per page.
const SKY = {
  leo: { stars: [[0.22, 0.72], [0.26, 0.5], [0.33, 0.36], [0.27, 0.2], [0.17, 0.12], [0.08, 0.22], [0.68, 0.34], [0.96, 0.56], [0.7, 0.6]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 0]] },
  scorpius: { stars: [[0.04, 0.06], [0.1, 0.16], [0.05, 0.3], [0.22, 0.28], [0.3, 0.38], [0.36, 0.5], [0.42, 0.63], [0.5, 0.77], [0.62, 0.88], [0.76, 0.9], [0.87, 0.8], [0.92, 0.66], [0.84, 0.58]], lines: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]] },
  gemini: { stars: [[0.22, 0.04], [0.5, 0.1], [0.18, 0.36], [0.12, 0.66], [0.06, 0.96], [0.5, 0.4], [0.56, 0.7], [0.64, 0.98], [0.32, 0.56]], lines: [[0, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7], [2, 5], [3, 8], [8, 6]] },
  taurus: { stars: [[0.5, 0.52], [0.38, 0.44], [0.3, 0.4], [0.02, 0.08], [0.42, 0.6], [0.3, 0.62], [0.06, 0.46], [0.6, 0.56], [0.94, 0.8]], lines: [[7, 0], [0, 1], [1, 2], [2, 3], [7, 4], [4, 5], [5, 6], [7, 8]] },
  sagittarius: { stars: [[0.2, 0.42], [0.36, 0.3], [0.52, 0.36], [0.56, 0.58], [0.4, 0.72], [0.22, 0.66], [0.74, 0.46], [0.84, 0.72], [0.4, 0.1], [0.02, 0.5]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 8], [8, 2], [2, 6], [6, 7], [7, 3], [0, 9], [9, 5]] },
  cancer: { stars: [[0.5, 0.48], [0.44, 0.08], [0.56, 0.92], [0.1, 0.86], [0.9, 0.78]], lines: [[0, 1], [0, 2], [2, 3], [2, 4]] },
  aries: { stars: [[0.02, 0.62], [0.5, 0.38], [0.8, 0.32], [0.98, 0.42]], lines: [[0, 1], [1, 2], [2, 3]] },
  orion: { stars: [[0.2, 0.08], [0.78, 0.14], [0.42, 0.46], [0.5, 0.5], [0.58, 0.54], [0.26, 0.92], [0.82, 0.86], [0.5, 0.02]], lines: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 7], [7, 1]] },
  lyra: { stars: [[0.3, 0.06], [0.42, 0.3], [0.62, 0.34], [0.36, 0.7], [0.56, 0.76]], lines: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]] },
};

// Faint background stars at fixed spots, so every image is identical build to build.
const DUST = Array.from({ length: 46 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12543.123;
  return [(a - Math.floor(a)) * 1200, (b - Math.floor(b)) * 630, i % 7 === 0 ? 1.8 : 1.1];
});

function Constellation({ name }) {
  const { stars, lines } = SKY[name] ?? SKY.leo;
  const box = 360;
  const pad = 20;
  const pts = stars.map(([x, y]) => [pad + x * box, pad + y * box]);
  const size = box + pad * 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {lines.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={GOLD} strokeOpacity="0.55" strokeWidth="2" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={`h${i}`} cx={x} cy={y} r="13" fill={GOLD} fillOpacity="0.14" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r={i === 0 ? 6 : 4.5} fill={PAPER} />
      ))}
    </svg>
  );
}

const font = (f) => readFile(join(process.cwd(), 'src/assets/og', f));

/**
 * kicker: small line above the title · title: big serif words · line: the one-sentence pitch
 * sky: which constellation · foot: the bottom line (defaults to name + focus)
 */
export async function ogImage({ kicker, title, line, sky = 'leo', foot = 'Jared King · Data analyst who writes software · Open to remote roles' }) {
  const [serif, serifItalic, sans] = await Promise.all([
    font('newsreader-latin-500-normal.woff'),
    font('newsreader-latin-500-italic.woff'),
    font('ibm-plex-sans-latin-500-normal.woff'),
  ]);
  const long = title.length > 14;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: INK,
          backgroundImage: `radial-gradient(circle at 8% 0%, rgba(208, 99, 58, 0.38), rgba(31, 27, 24, 0) 46%), radial-gradient(circle at 92% 100%, rgba(224, 180, 92, 0.18), rgba(31, 27, 24, 0) 50%)`,
          color: PAPER,
          fontFamily: 'Plex',
        }}
      >
        {DUST.map(([x, y, r], i) => (
          <div key={i} style={{ position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: r, background: PAPER, opacity: 0.22 }} />
        ))}
        <div style={{ position: 'absolute', right: 54, top: 95, display: 'flex' }}>
          <Constellation name={sky} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '70px 80px 64px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: GOLD }}>
            <div style={{ display: 'flex', width: 34, height: 3, background: RUST, marginRight: 16 }} />
            {kicker}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 720 }}>
            <div style={{ display: 'flex', fontFamily: 'Newsreader', fontSize: long ? 96 : 124, lineHeight: 1, letterSpacing: -2 }}>{title}</div>
            <div style={{ display: 'flex', fontFamily: 'NewsreaderItalic', fontSize: 40, lineHeight: 1.25, marginTop: 26, color: '#e9e1d6' }}>{line}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: MUTED }}>{foot}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
        { name: 'NewsreaderItalic', data: serifItalic, weight: 500, style: 'italic' },
        { name: 'Plex', data: sans, weight: 500, style: 'normal' },
      ],
    },
  );
}
