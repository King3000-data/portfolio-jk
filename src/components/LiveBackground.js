'use client';

import { useEffect, useRef } from 'react';

// The page's living backdrop, fixed behind everything:
// - soft aurora blobs that drift on their own and slide with scroll (parallax),
// - a glow that follows the cursor on devices with a mouse,
// - "data streams": particles flowing through a slowly changing current. They swirl
//   around the cursor or finger, burst outward on a tap, speed up while you scroll,
//   draw threads to the cursor, and shift from rust to gold to blue as you move down the page.
// Pauses when the tab is hidden; with reduced motion only the still aurora shows.

// Rust, gold and blue, the site's accent family. Light theme uses deeper steps so the
// streams stay visible on paper; dark uses brighter ones.
const PALETTE = {
  dark: [
    [240, 132, 84],
    [246, 196, 104],
    [120, 168, 236],
  ],
  light: [
    [196, 82, 40],
    [206, 142, 28],
    [44, 96, 178],
  ],
};
const BUCKETS = 18;

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// Position 0..1 around the rust → gold → blue → rust loop.
const cycle = (pal, t) => {
  const s = (((t % 1) + 1) % 1) * 3;
  const i = Math.floor(s);
  return mix(pal[i], pal[(i + 1) % 3], s - i);
};

export default function LiveBackground() {
  const canvasRef = useRef(null);
  const rootRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    const glow = glowRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let w = 0;
    let h = 0;
    let parts = [];
    let raf = 0;
    let time = 0;
    let lastScroll = window.scrollY;
    let boost = 0;
    let progress = 0;
    const pointer = { x: -9999, y: -9999, on: false };
    const bursts = [];

    const isDark = () => document.documentElement.classList.contains('dark');

    const spawn = (p) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.px = p.x;
      p.py = p.y;
      p.life = 200 + Math.random() * 400;
      return p;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(340, Math.max(110, (w * h) / 5000)));
      parts = Array.from({ length: count }, () => spawn({ hue: Math.random(), speed: 0.6 + Math.random() * 0.8 }));
    };

    // A cheap, smooth "current": sums of sines that slowly change over time.
    const field = (x, y) => {
      const s = 0.0018;
      return (
        Math.sin(x * s + time * 0.00021) * 1.3 +
        Math.cos(y * s * 1.3 - time * 0.00017) * 1.1 +
        Math.sin((x + y) * s * 0.6 + time * 0.00011) * 0.9
      );
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScroll;
      lastScroll = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? y / max : 0;
      root.style.setProperty('--bg-p', progress.toFixed(4));
      if (reduce) return;
      boost = Math.min(6, boost + Math.abs(dy) * 0.02);
      // Particles drift up with the page a little (parallax) so scrolling visibly moves them.
      const shift = dy * 0.25;
      for (const p of parts) {
        p.y -= shift;
        p.py -= shift;
      }
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.on = true;
      if (glow && finePointer) glow.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
    };
    const onLeave = () => {
      pointer.on = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onDown = (e) => {
      if (reduce) return;
      bursts.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (bursts.length > 4) bursts.shift();
    };

    const draw = () => {
      time += 16;
      const dark = isDark();
      const pal = dark ? PALETTE.dark : PALETTE.light;
      const alpha = dark ? 0.6 : 0.5;

      // Fade the previous frame instead of clearing it, which leaves short trails.
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.06)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = dark ? 1.5 : 1.35;
      ctx.lineCap = 'round';

      boost *= 0.94;
      const pace = 1 + boost;
      const groups = Array.from({ length: BUCKETS }, () => []);

      for (const p of parts) {
        const a = field(p.x, p.y);
        let vx = Math.cos(a) * p.speed * pace;
        let vy = Math.sin(a) * p.speed * pace;

        if (pointer.on) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 170 * 170) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / 170) * 2.4;
            // Swirl around the pointer, with a slight pull inward.
            vx += (-dy / d) * f - (dx / d) * f * 0.25;
            vy += (dx / d) * f - (dy / d) * f * 0.25;
          }
        }
        for (const b of bursts) {
          const dx = p.x - b.x;
          const dy = p.y - b.y;
          const d = Math.hypot(dx, dy) || 1;
          const ring = b.age * 9;
          if (Math.abs(d - ring) < 60) {
            const f = (1 - Math.abs(d - ring) / 60) * 3.5 * (1 - b.age / 40);
            vx += (dx / d) * f;
            vy += (dy / d) * f;
          }
        }

        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy;
        p.life -= 1;
        if (p.life < 0 || p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20) {
          spawn(p);
          continue;
        }
        const bucket = Math.floor((((p.hue * 0.45 + progress) % 1) + 1) % 1 * BUCKETS) % BUCKETS;
        groups[bucket].push(p);
      }
      for (const b of bursts) b.age += 1;
      while (bursts.length && bursts[0].age > 40) bursts.shift();

      // Threads from the cursor to nearby particles, so the background reacts to every move.
      if (pointer.on) {
        const [r, gg, bb] = cycle(pal, progress);
        ctx.lineWidth = 0.8;
        for (const p of parts) {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d > 150) continue;
          ctx.strokeStyle = `rgba(${r | 0}, ${gg | 0}, ${bb | 0}, ${(1 - d / 150) * (dark ? 0.35 : 0.3)})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
        ctx.lineWidth = dark ? 1.5 : 1.35;
      }

      groups.forEach((g, i) => {
        if (!g.length) return;
        const [r, gg, bb] = cycle(pal, i / BUCKETS);
        ctx.strokeStyle = `rgba(${r | 0}, ${gg | 0}, ${bb | 0}, ${alpha})`;
        ctx.beginPath();
        for (const p of g) {
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      });
    };

    const loop = () => {
      if (!document.hidden) draw();
      raf = requestAnimationFrame(loop);
    };

    resize();
    onScroll();
    if (!reduce) raf = requestAnimationFrame(loop);

    // Clear the trails on a theme switch so the old colors don't linger.
    const mo = new MutationObserver(() => ctx.clearRect(0, 0, w, h));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden [--bg-p:0]">
      <div className="absolute inset-0 [transform:translate3d(0,calc(var(--bg-p)*-25vh),0)]">
        <div className="absolute -top-[20%] -left-[10%] h-[60vmax] w-[60vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-1),transparent_65%)] blur-3xl" />
      </div>
      <div className="absolute inset-0 [transform:translate3d(0,calc(var(--bg-p)*-55vh),0)]">
        <div className="absolute top-[30%] -right-[15%] h-[55vmax] w-[55vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-2),transparent_65%)] blur-3xl [animation-delay:-8s]" />
      </div>
      <div className="absolute inset-0 [transform:translate3d(0,calc(var(--bg-p)*-12vh),0)]">
        <div className="absolute -bottom-[25%] left-[20%] h-[50vmax] w-[50vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-3),transparent_65%)] blur-3xl [animation-delay:-14s]" />
      </div>
      <div
        ref={glowRef}
        className="absolute top-0 left-0 hidden size-[600px] rounded-full bg-[radial-gradient(circle,var(--aurora-2),transparent_60%)] opacity-60 transition-transform duration-300 ease-out [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ transform: 'translate3d(-9999px,-9999px,0)' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
