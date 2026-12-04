'use client';

import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];

// Predicted vs actual rate in ten score bands: dots on the diagonal mean the % can be trusted.
export function Calibration({ bins, reduce }) {
  const max = Math.max(...bins.flatMap((b) => [b.p, b.a])) * 1.1 || 1;
  const W = 220;
  const H = 150;
  const pad = 22;
  const x = (v) => pad + (v / max) * (W - pad - 6);
  const y = (v) => H - pad - (v / max) * (H - pad - 6);
  const pct = (v) => `${Math.round(v * 100)}%`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Calibration: predicted versus actual rate in ten score bands">
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={pad} x2={W - 6} y1={y(max * t)} y2={y(max * t)} stroke="var(--line)" />
          <text x={pad - 4} y={y(max * t) + 3} textAnchor="end" fontSize="8" fill="var(--muted)">
            {pct(max * t)}
          </text>
        </g>
      ))}
      <line x1={x(0)} y1={y(0)} x2={x(max)} y2={y(max)} stroke="var(--muted)" strokeDasharray="3 3" opacity="0.6" />
      <motion.polyline
        points={bins.map((b) => `${x(b.p)},${y(b.a)}`).join(' ')}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease }}
      />
      {bins.map((b, i) => (
        <motion.circle
          key={i}
          cx={x(b.p)}
          cy={y(b.a)}
          r="3.2"
          fill="var(--color-accent-2)"
          initial={{ scale: reduce ? 1 : 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: reduce ? 0 : 0.4 + i * 0.05 }}
        />
      ))}
      <text x={W - 6} y={H - 6} textAnchor="end" fontSize="8" fill="var(--muted)">
        predicted →
      </text>
      <text x={pad + 2} y={10} fontSize="8" fill="var(--muted)">
        ↑ actual
      </text>
    </svg>
  );
}

// Recent periods, then the forecast with its likely range shaded. Periods whose outcome
// isn't known yet (`open`) are left as a gap, since the forecast picks up after them.
export function TrendForecast({ trend, reduce }) {
  const vals = trend.values;
  const f = trend.future;
  const gap = trend.open > 0 ? 1 : 0;
  const max = Math.max(...vals, ...f.hi) * 1.1 || 1;
  const n = vals.length + gap + f.values.length;
  const W = 300;
  const H = 130;
  const pad = 24;
  const x = (i) => pad + (i / (n - 1)) * (W - pad - 8);
  const y = (v) => H - 18 - (v / max) * (H - 30);
  const last = vals.length - 1;
  const fx = (k) => x(last + gap + 1 + k);
  const fpts = [[x(last), y(vals[last])], ...f.values.map((v, k) => [fx(k), y(v)])];
  const band = [
    ...f.hi.map((v, k) => `${fx(k)},${y(v)}`),
    ...f.lo.map((v, k) => `${fx(k)},${y(v)}`).reverse(),
    `${x(last)},${y(vals[last])}`,
  ].join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Trend with a two-period forecast">
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={pad} x2={W - 8} y1={y(max * t)} y2={y(max * t)} stroke="var(--line)" />
          <text x={pad - 4} y={y(max * t) + 3} textAnchor="end" fontSize="8" fill="var(--muted)">
            {Math.round(max * t)}%
          </text>
        </g>
      ))}
      <polygon points={band} fill="var(--color-accent-2)" opacity="0.18" />
      <motion.polyline
        points={vals.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinejoin="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease }}
      />
      <polyline points={fpts.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--color-accent-2)" strokeWidth="2" strokeDasharray="4 3" />
      {f.values.map((v, k) => (
        <circle key={k} cx={fx(k)} cy={y(v)} r="3" fill="var(--color-accent-2)" />
      ))}
      <text x={x(0)} y={H - 4} fontSize="8" fill="var(--muted)">
        {trend.labels[0]}
      </text>
      <text x={x(last)} y={H - 4} textAnchor="middle" fontSize="8" fill="var(--muted)">
        {trend.labels[last]}
      </text>
      <text x={W - 8} y={H - 4} textAnchor="end" fontSize="8" fill="var(--color-accent-2)">
        {f.labels[f.labels.length - 1]}
      </text>
    </svg>
  );
}

export function GroupBars({ groups, reduce }) {
  const max = Math.max(...groups.values, groups.overall) || 1;
  return (
    <ul className="space-y-1.5">
      {groups.labels.map((l, i) => {
        const v = groups.values[i];
        const hot = v > groups.overall;
        return (
          <li key={l} className="grid grid-cols-[minmax(0,7rem)_1fr_2.75rem] items-center gap-2 text-[11px]">
            <span className="truncate">{l}</span>
            <span className="relative h-3 rounded-full bg-[var(--line)]">
              <motion.span
                className={`absolute inset-y-0 left-0 rounded-full ${hot ? 'bg-gradient-to-r from-accent-2 to-rose-400' : 'bg-gradient-to-r from-accent to-accent-2'}`}
                initial={{ width: reduce ? `${(v / max) * 100}%` : 0 }}
                animate={{ width: `${(v / max) * 100}%` }}
                transition={{ duration: 0.8, delay: reduce ? 0 : i * 0.06, ease }}
              />
              <span className="absolute inset-y-[-3px] w-px bg-[var(--fg)]/60" style={{ left: `${(groups.overall / max) * 100}%` }} />
            </span>
            <span className="text-right font-mono">{v.toFixed(1)}%</span>
          </li>
        );
      })}
    </ul>
  );
}
