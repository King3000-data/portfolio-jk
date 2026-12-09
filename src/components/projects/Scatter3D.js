'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';
import { Tip, fmt } from './ui';

// Interactive 3D view of every customer in the model's own feature space:
// log(1 + value), standardized. Drag to rotate; hover a dot for its numbers.

const AXES = [
  { key: 0, label: 'Recency (days)', ticks: [1, 7, 30, 90, 365] },
  { key: 1, label: 'Frequency (orders)', ticks: [1, 3, 10, 30, 100] },
  { key: 2, label: 'Monetary (£)', ticks: [100, 1000, 10000, 100000] },
];

function readColors(el, n) {
  const cs = getComputedStyle(el);
  return {
    seg: Array.from({ length: n }, (_, i) => cs.getPropertyValue(`--seg-${i + 1}`).trim() || '#888'),
    fg: cs.getPropertyValue('--fg').trim() || '#ddd',
    muted: cs.getPropertyValue('--muted').trim() || '#999',
    grid: cs.getPropertyValue('--viz-axis').trim() || 'rgba(128,128,128,.3)',
    bg: cs.getPropertyValue('--bg-elev').trim() || '#000',
  };
}

export default function Scatter3D({ rows, scaler, centers, segments }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(() => new Set());
  const [tip, setTip] = useState(null);
  const [colorsKey, setColorsKey] = useState(0);
  const view = useRef({ yaw: -0.75, pitch: 0.38, auto: true, drag: null, projected: [], t: 0, base: -0.75, visible: false });

  // Positions in standardized log space; the model clusters in exactly this space.
  const pts = useMemo(
    () =>
      rows.map(([r, f, m, s]) => ({
        p: [r, f, m].map((v, i) => (Math.log1p(v) - scaler.mean[i]) / scaler.std[i]),
        raw: [r, f, m],
        s,
      })),
    [rows, scaler],
  );
  const segIndex = useMemo(() => Object.fromEntries(segments.map((s, i) => [s.name, i])), [segments]);
  const ctrs = useMemo(() => centers.map((c) => ({ p: c.scaled, s: segIndex[c.segment] })), [centers, segIndex]);
  // Data extents per axis, used to center the cloud and draw the bounding box.
  const ext = useMemo(() => {
    const lo = [Infinity, Infinity, Infinity];
    const hi = [-Infinity, -Infinity, -Infinity];
    pts.forEach(({ p }) => p.forEach((v, i) => ((lo[i] = Math.min(lo[i], v)), (hi[i] = Math.max(hi[i], v)))));
    return { lo, hi, mid: lo.map((v, i) => (v + hi[i]) / 2), half: lo.map((v, i) => (hi[i] - v) / 2) };
  }, [pts]);

  // Re-read colors when the theme class on <html> flips.
  useEffect(() => {
    const mo = new MutationObserver(() => setColorsKey((k) => k + 1));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c.getContext('2d');
    const colors = readColors(wrap.current, segments.length);
    let raf = 0;
    let last = performance.now();

    const tickPos = (axis, v) => (Math.log1p(v) - scaler.mean[axis]) / scaler.std[axis];
    const { lo, hi, mid, half } = ext;
    const maxHalf = Math.max(...half);

    function draw(now) {
      const v = view.current;
      // Gentle sway around a readable angle rather than a full spin.
      if (v.auto && !reduce && !v.drag) {
        v.t += (now - last) / 1000;
        v.yaw = v.base + 0.4 * Math.sin(v.t * 0.35);
      }
      last = now;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cy = Math.cos(v.yaw);
      const sy = Math.sin(v.yaw);
      const cp = Math.cos(v.pitch);
      const sp = Math.sin(v.pitch);
      const scale = Math.min(w, h) / (maxHalf * 3.1);
      const ox = w / 2;
      const oy = h / 2 + h * 0.04;
      // World: x = recency, y = monetary (up), z = frequency.
      const project = ([x, y, z]) => {
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y1 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const persp = 1 / (1 + z2 * 0.06);
        return [ox + x1 * scale * persp, oy - y1 * scale * persp, z2, persp];
      };
      // Feature order is [recency, frequency, monetary]; center the cloud on the origin.
      const toWorld = (p) => [p[0] - mid[0], p[2] - mid[2], p[1] - mid[1]];

      // Axes and ticks
      ctx.lineWidth = 1;
      ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
      const origin = [...lo];
      // Light bounding box
      ctx.strokeStyle = colors.grid;
      ctx.globalAlpha = 0.45;
      for (let a = 0; a < 3; a++) {
        for (const b0 of [lo, hi]) {
          for (const c0 of [lo, hi]) {
            const others = [0, 1, 2].filter((k) => k !== a);
            const from = [0, 0, 0];
            from[others[0]] = b0[others[0]];
            from[others[1]] = c0[others[1]];
            from[a] = lo[a];
            const to = [...from];
            to[a] = hi[a];
            const s1 = project(toWorld(from));
            const s2 = project(toWorld(to));
            ctx.beginPath();
            ctx.moveTo(s1[0], s1[1]);
            ctx.lineTo(s2[0], s2[1]);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      AXES.forEach((ax) => {
        const end = [...lo];
        end[ax.key] = hi[ax.key];
        const a = project(toWorld(origin));
        const b = project(toWorld(end));
        ctx.strokeStyle = colors.grid;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
        ctx.fillStyle = colors.muted;
        // Skip tick labels that would collide when the axis is foreshortened.
        const placed = [[b[0], b[1]]];
        ax.ticks.forEach((t) => {
          const q = [...lo];
          q[ax.key] = tickPos(ax.key, t);
          if (q[ax.key] < lo[ax.key] || q[ax.key] > hi[ax.key]) return;
          const s = project(toWorld(q));
          ctx.beginPath();
          ctx.arc(s[0], s[1], 1.5, 0, Math.PI * 2);
          ctx.fill();
          if (placed.some(([px, py]) => Math.hypot(px - s[0], py - s[1]) < 26)) return;
          placed.push([s[0], s[1]]);
          ctx.fillText(ax.key === 2 ? `£${t >= 1000 ? `${t / 1000}k` : t}` : String(t), s[0] + 4, s[1] - 4);
        });
        ctx.fillStyle = colors.fg;
        ctx.font = '600 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(ax.label, b[0] + 6, b[1] + 4);
        ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
      });

      // Points, far to near
      const proj = [];
      for (let i = 0; i < pts.length; i++) {
        const d = pts[i];
        if (hidden.has(d.s)) continue;
        const s = project(toWorld(d.p));
        proj.push([s[0], s[1], s[2], s[3], i]);
      }
      proj.sort((a, b) => b[2] - a[2]);
      ctx.globalAlpha = 0.72;
      for (const [x, y, , persp, i] of proj) {
        ctx.fillStyle = colors.seg[pts[i].s];
        ctx.beginPath();
        ctx.arc(x, y, 2.4 * persp, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      v.projected = proj;

      // Cluster centers
      ctrs.forEach((ct) => {
        if (hidden.has(ct.s)) return;
        const s = project(toWorld(ct.p));
        ctx.lineWidth = 3;
        ctx.strokeStyle = colors.bg;
        ctx.beginPath();
        ctx.arc(s[0], s[1], 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.strokeStyle = colors.seg[ct.s];
        ctx.fillStyle = colors.bg;
        ctx.beginPath();
        ctx.arc(s[0], s[1], 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = colors.seg[ct.s];
        ctx.beginPath();
        ctx.arc(s[0], s[1], 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Keep swaying only while the chart is on screen; off screen it costs nothing.
      if (v.auto && !reduce && v.visible) raf = requestAnimationFrame(draw);
    }
    view.current.redraw = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => view.current.redraw());
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      const was = view.current.visible;
      view.current.visible = e.isIntersecting;
      if (e.isIntersecting && !was) {
        last = performance.now();
        view.current.redraw();
      }
    });
    io.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [pts, ctrs, ext, hidden, reduce, scaler, segments.length, colorsKey]);

  const onDown = (e) => {
    view.current.auto = false;
    view.current.base = view.current.yaw;
    view.current.t = 0;
    view.current.drag = { x: e.clientX, y: e.clientY, yaw: view.current.yaw, pitch: view.current.pitch };
    e.currentTarget.setPointerCapture(e.pointerId);
    setTip(null);
  };
  const onMove = (e) => {
    const v = view.current;
    const r = canvas.current.getBoundingClientRect();
    if (v.drag) {
      v.yaw = v.drag.yaw + (e.clientX - v.drag.x) * 0.008;
      v.pitch = Math.max(-0.2, Math.min(1.35, v.drag.pitch + (e.clientY - v.drag.y) * 0.006));
      v.redraw?.();
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const mx = e.clientX - r.left;
    const my = e.clientY - r.top;
    let best = null;
    let bd = 64;
    for (let i = v.projected.length - 1; i >= 0; i--) {
      const [x, y, , , idx] = v.projected[i];
      const d = (x - mx) ** 2 + (y - my) ** 2;
      if (d < bd) {
        bd = d;
        best = idx;
      }
    }
    if (best == null) return setTip(null);
    const d = pts[best];
    setTip({
      x: mx,
      y: my,
      w: r.width,
      title: segments[d.s].name,
      rows: [
        ['Days since last order', fmt.int(d.raw[0])],
        ['Orders', fmt.int(d.raw[1])],
        ['Net spend', fmt.gbp(d.raw[2])],
      ],
    });
  };
  const onUp = () => {
    view.current.drag = null;
  };

  const toggle = (i) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div ref={wrap} className="viz">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-2 text-xs" aria-label="Show or hide segments">
          {segments.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={!hidden.has(i)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition ${
                  hidden.has(i) ? 'border-line text-muted opacity-60' : 'border-line-strong'
                }`}
              >
                <span className="size-2.5 rounded-full" style={{ background: `var(--seg-${i + 1})` }} />
                {s.name}
                <span className="font-mono text-muted">{fmt.int(s.customers)}</span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            view.current.auto = !view.current.auto;
            view.current.redraw?.();
          }}
          className="text-xs font-semibold text-muted transition hover:text-accent"
        >
          Pause / resume rotation
        </button>
      </div>
      <div className="relative">
        <canvas
          ref={canvas}
          role="img"
          aria-label={`3D scatter of ${rows.length} customers by recency, frequency and spend, colored by segment. Drag to rotate.`}
          className="h-[380px] w-full cursor-grab touch-none select-none active:cursor-grabbing sm:h-[520px]"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => setTip(null)}
        />
        <Tip tip={tip} />
      </div>
      <p className="mt-2 text-xs text-muted">
        Drag to rotate. Hover a dot to see that customer. Ringed markers are the four cluster centers. Axes are on a log
        scale, standardized exactly as the model sees them.
      </p>
    </div>
  );
}
