'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { featuredProject, projects } from '@/data/content';

const NAMES = {
  '/': 'Jared King',
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/about': 'About',
  ...Object.fromEntries([featuredProject, ...projects].map((p) => [`/projects/${p.slug}`, p.name.split(':')[0]])),
};

const DURATION = 1100;

// A finite, resolution-aware binary rain animation. The title lives on its own
// layer and a quiet zone around it keeps every character out of the lettering.
function startRain(canvas, title) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d');
  if (!ctx || media.matches) return;
  let raf = 0;
  let start = null;
  let lastFlip = -Infinity;
  let width, height, step, columns, quiet;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    step = Math.max(13, width / 92);
    const row = title.getBoundingClientRect();
    quiet = { left: row.left - 26, right: row.right + 26, top: row.top - 18, bottom: row.bottom + 18 };
    columns = Array.from({ length: Math.ceil(width / step) }, (_, i) => ({
      x: (i + 0.5) * step,
      wait: Math.random() * 125,
      speed: 0.87 + Math.random() * 0.32,
      tail: 8 + Math.floor(Math.random() * 10),
      bits: Array.from({ length: 18 }, () => Math.random() < 0.5 ? '0' : '1'),
    }));
    ctx.font = `500 ${Math.round(step * 0.83)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
  };
  const frame = (now) => {
    if (start === null) start = now;
    const elapsed = now - start;
    ctx.clearRect(0, 0, width, height);
    if (elapsed >= DURATION || media.matches) return;
    const flip = elapsed - lastFlip >= 68;
    if (flip) lastFlip = elapsed;
    const fade = Math.min(1, Math.max(0, (DURATION - elapsed) / 180));
    for (const col of columns) {
      const t = elapsed - col.wait;
      if (t < 0) continue;
      const head = t / 780 * (height + step * 4) * col.speed;
      for (let i = 0; i < col.tail; i += 1) {
        if (flip && Math.random() < 0.55) col.bits[i] = col.bits[i] === '0' ? '1' : '0';
        const y = head - i * step;
        if (y < 0 || y > height) continue;
        if (col.x > quiet.left && col.x < quiet.right && y > quiet.top && y < quiet.bottom) continue;
        const alpha = fade * Math.pow(1 - i / col.tail, 1.35);
        ctx.fillStyle = i === 0 ? `rgba(195,255,214,${alpha})` : `rgba(39,220,115,${alpha * 0.82})`;
        ctx.fillText(col.bits[i], col.x, y);
      }
    }
    raf = requestAnimationFrame(frame);
  };
  resize();
  window.addEventListener('resize', resize);
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    ctx.clearRect(0, 0, width, height);
  };
}

function BinaryCurtain({ name }) {
  const canvas = useRef(null);
  const title = useRef(null);
  useEffect(() => startRain(canvas.current, title.current), []);
  return (
    <div aria-hidden className="page-curtain page-curtain--ink">
      <div className="page-curtain__wash">
        <canvas ref={canvas} className="page-curtain__rain" />
      </div>
      <span ref={title} className="page-curtain__name font-display">{name}</span>
    </div>
  );
}

export default function Template({ children }) {
  const pathname = usePathname();
  const name = NAMES[pathname] ?? '';
  return (
    <>
      <BinaryCurtain key={pathname} name={name} />
      <div className="page-enter">{children}</div>
    </>
  );
}
