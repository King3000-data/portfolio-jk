'use client';

import { useEffect, useRef } from 'react';
import constellations from '@/lib/constellations';

// The page's living backdrop, fixed behind everything:
// - soft aurora blobs that drift on their own and slide with scroll (parallax),
// - a glow that follows the cursor on devices with a mouse,
// - "data streams": particles flowing through a slowly changing current. They swirl
//   around the cursor or finger, burst outward on a tap, speed up while you scroll,
//   draw threads to the cursor, and shift from rust to gold to blue as you move down the page.
// - several groups gather into astronomical constellations, hold them briefly
//   with its name, then scatter back into the current.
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
// Each particle keeps only its last few positions, and the canvas is cleared every
// frame, so trails fade out completely instead of leaving faint marks behind.
const TRAIL = 26;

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
    if (!ctx) return;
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
    // Constellation state: which shape, where, which particles are its stars, and when it started.
    // Several can be up at once, each in its own empty patch of the screen.
    let skies = [];
    let nextSky = 180;
    let deck = [];
    const GATHER = 1500;
    const HOLD = 5900;
    // Shuffle without replacement so the entire catalog gets a turn.
    const refillDeck = () => {
      deck = [...constellations];
      for (let i = deck.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    };
    refillDeck();
    const monoFont = getComputedStyle(document.body).getPropertyValue('--font-plex-mono') || 'monospace';

    const isDark = () => document.documentElement.classList.contains('dark');

    const spawn = (p) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.trail = [];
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
      skies = [];
      nextSky = time + 180;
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
        for (const q of p.trail) q[1] -= shift;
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

    // How much page content a box would sit on top of, sampled on a 6x6 grid.
    const busy = (x0, y0, size) => {
      let hits = 0;
      for (let i = 0; i < 6; i += 1) {
        for (let j = 0; j < 6; j += 1) {
          // The name sits under the shape, so the box sampled is a little taller than it is wide.
          const el = document.elementFromPoint(x0 + (size * i) / 5, y0 + ((size + 30) * j) / 5);
          if (!el) continue;
          // Buttons, links, photos, cards and pills always count as off limits; plain text counts once.
          if (el.closest('a, button, img, figure, label, .card, nav, [class*="rounded"]')) hits += 20;
          else if (el.closest('p, h1, h2, h3, h4, li, dl')) hits += 1;
        }
      }
      return hits;
    };

    // Scale density to viewport area, keeping a ceiling for rendering cost.
    const maxSkies = () => (w < 640 ? (h < 600 ? 2 : 3) : w < 1280 ? 4 : 5);

    const overlapsSky = (x0, y0, size) =>
      skies.some((s) => x0 < s.x0 + s.size + 16 && x0 + size + 16 > s.x0 && y0 < s.y0 + s.size + 34 && y0 + size + 34 > s.y0);

    const startSky = () => {
      if (!deck.length) refillDeck();
      const index = deck.findIndex((candidate) => !skies.some((s) => s.shape.name === candidate.name));
      if (index < 0) { nextSky = time + 500; return; }
      const shape = deck[index];
      const base = Math.max(80, Math.min(210, Math.min(w, h) * 0.25));
      // Try up to 48 spots in sizes from small to full and keep the emptiest, so a
      // constellation can tuck into gaps between sections but never sits on the words.
      let best = null;
      for (let n = 0; n < 48; n += 1) {
        const size = base * (0.66 + Math.random() * 0.34);
        const x0 = 12 + Math.random() * Math.max(0, w - size - 24);
        const y0 = 70 + Math.random() * Math.max(0, h - size - 100);
        if (overlapsSky(x0, y0, size)) continue;
        // Prefer bigger shapes when two spots are equally empty.
        const score = busy(x0, y0, size) - size / 1000;
        if (!best || score < best.score) best = { x0, y0, size, score };
        if (score < 0 && size > base * 0.9) break;
      }
      // Prefer open space, but allow softly dimmed, unlabelled figures behind
      // text when the viewport is busy. Cards and controls remain on top.
      if (!best) {
        nextSky = time + 650;
        return;
      }
      deck.splice(index, 1);
      const { x0, y0, size } = best;
      const free = parts.filter((p) => !p.star);
      const stars = shape.stars.map(([sx, sy]) => {
        const tx = x0 + sx * size;
        const ty = y0 + sy * size;
        let pick = 0;
        let pickD = Infinity;
        free.forEach((p, i) => {
          const d = (p.x - tx) ** 2 + (p.y - ty) ** 2;
          if (d < pickD) {
            pickD = d;
            pick = i;
          }
        });
        const p = free.splice(pick, 1)[0];
        p.star = { x: tx, y: ty };
        return p;
      });
      const dim = best.score > 20 ? 0.38 : best.score > 1 ? 0.62 : 1;
      skies.push({ shape, stars, start: time, cx: x0 + size / 2, cy: y0 + size / 2, size, x0, y0, dim });
      // Stagger the next one so they don't all appear and scatter together.
      nextSky = time + 450 + Math.random() * 450;
    };

    const drawSky = (sky, dark, pal) => {
      const t = time - sky.start;
      if (t > GATHER + HOLD) {
        // Scatter: let the stars go and push everything nearby outward.
        for (const p of sky.stars) {
          p.star = null;
          p.life = 200 + Math.random() * 400;
        }
        bursts.push({ x: sky.cx, y: sky.cy, age: 0 });
        if (bursts.length > 4) bursts.shift();
        nextSky = Math.min(nextSky, time + 250 + Math.random() * 350);
        return false;
      }
      const fadeIn = Math.min(1, Math.max(0, (t - GATHER * 0.6) / (GATHER * 0.5)));
      const fadeOut = Math.min(1, Math.max(0, (GATHER + HOLD - t) / 700));
      const k = fadeIn * fadeOut * sky.dim;
      if (k <= 0) return true;
      const [r, g, b] = cycle(pal, progress + 0.15 + (sky.cx / Math.max(1, w)) * 0.3);
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${k * (dark ? 0.55 : 0.5)})`;
      ctx.beginPath();
      for (const [a, z] of sky.shape.lines) {
        ctx.moveTo(sky.stars[a].x, sky.stars[a].y);
        ctx.lineTo(sky.stars[z].x, sky.stars[z].y);
      }
      ctx.stroke();
      for (const p of sky.stars) {
        ctx.fillStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${k * 0.18})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = dark ? `rgba(255, 244, 228, ${k * 0.95})` : `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${k})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // A faint shape behind text (phones) goes without its name, so no words collide.
      if (sky.dim < 1) {
        ctx.restore();
        return true;
      }
      ctx.font = `500 11px ${monoFont}`;
      ctx.letterSpacing = '0.2em';
      ctx.fillStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${k * 0.8})`;
      ctx.fillText(sky.shape.name.toUpperCase(), sky.x0, sky.y0 + sky.size + 22);
      ctx.restore();
      return true;
    };

    const updateSky = (dark, pal) => {
      skies = skies.filter((sky) => drawSky(sky, dark, pal));
      const used = skies.reduce((n, s) => n + s.stars.length, 0);
      if (skies.length < maxSkies() && time >= nextSky && parts.length - used > 40) startSky();
    };

    const draw = () => {
      time += 16;
      const dark = isDark();
      const pal = dark ? PALETTE.dark : PALETTE.light;
      const alpha = dark ? 0.6 : 0.5;

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = dark ? 1.5 : 1.35;
      ctx.lineCap = 'round';

      boost *= 0.94;
      const pace = 1 + boost;
      const groups = Array.from({ length: BUCKETS }, () => []);

      for (const p of parts) {
        if (p.star) {
          // A star of the current constellation glides to its spot and waits there.
          p.trail.push([p.x, p.y]);
          if (p.trail.length > TRAIL) p.trail.shift();
          p.x += (p.star.x - p.x) * 0.075;
          p.y += (p.star.y - p.y) * 0.075;
          groups[0].push(p);
          continue;
        }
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

        p.trail.push([p.x, p.y]);
        if (p.trail.length > TRAIL) p.trail.shift();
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

      updateSky(dark, pal);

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

      // Draw each trail in three bands, brightest at the head, so it tapers to nothing.
      const BANDS = [
        [0, 9, 0.2],
        [9, 18, 0.5],
        [18, TRAIL, 1],
      ];
      groups.forEach((g, i) => {
        if (!g.length) return;
        const [r, gg, bb] = cycle(pal, i / BUCKETS);
        for (const [from, to, fade] of BANDS) {
          ctx.strokeStyle = `rgba(${r | 0}, ${gg | 0}, ${bb | 0}, ${alpha * fade})`;
          ctx.beginPath();
          for (const p of g) {
            const t = p.trail;
            const off = TRAIL - t.length;
            const a = Math.max(0, from - off);
            const z = Math.min(t.length, to - off);
            if (z <= a && !(to === TRAIL && t.length)) continue;
            ctx.moveTo(t[a]?.[0] ?? p.x, t[a]?.[1] ?? p.y);
            for (let k = a + 1; k < z; k += 1) ctx.lineTo(t[k][0], t[k][1]);
            if (to === TRAIL) ctx.lineTo(p.x, p.y);
            else if (z < t.length) ctx.lineTo(t[z][0], t[z][1]);
          }
          ctx.stroke();
        }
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
