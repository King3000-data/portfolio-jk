'use client';

import { motion, useInView } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { DataTable, Legend, Panel, Segmented, Tip, fmt, useNarrow, useTip } from './ui';

const ease = [0.22, 1, 0.36, 1];
const segColor = (i) => `var(--seg-${i + 1})`;
const FEATURE_META = {
  Recency: { letter: 'R', name: 'Recency', q: 'How recently did they buy?', unit: 'days since last order', fmtv: (v) => fmt.int(v) },
  Frequency: { letter: 'F', name: 'Frequency', q: 'How often do they buy?', unit: 'distinct orders', fmtv: (v) => fmt.int(v) },
  MonetaryValue: { letter: 'M', name: 'Monetary', q: 'How much do they spend?', unit: 'net spend (£)', fmtv: (v) => fmt.gbp(v) },
};

function useOnce() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return [ref, inView];
}

/* ---------- R, F, M explained + feature engineering ---------- */

function Histogram({ hist, logged, label, fmtEdge }) {
  const [tip, show, hide] = useTip();
  const W = 300;
  const H = 120;
  const max = Math.max(...hist.counts);
  const bw = W / hist.counts.length;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H + 18}`} className="w-full" role="img" aria-label={label}>
        <line x1="0" x2={W} y1={H} y2={H} stroke="var(--viz-axis)" />
        {hist.counts.map((c, i) => {
          const h = (c / max) * (H - 4);
          return (
            <rect
              key={i}
              x={i * bw + 0.5}
              y={H - h}
              width={Math.max(bw - 1.5, 1)}
              height={Math.max(h, c > 0 ? 1 : 0)}
              rx="1.5"
              fill="var(--viz-1)"
              onPointerMove={(e) =>
                show(e, {
                  title: `${fmtEdge(hist.edges[i])} – ${fmtEdge(hist.edges[i + 1])}`,
                  rows: [['Customers', fmt.int(c)]],
                })
              }
              onPointerLeave={hide}
            />
          );
        })}
        <text x="0" y={H + 14} fontSize="10" fill="var(--muted)">
          {fmtEdge(hist.edges[0])}
        </text>
        <text x={W} y={H + 14} fontSize="10" fill="var(--muted)" textAnchor="end">
          {fmtEdge(hist.edges[hist.edges.length - 1])}
        </text>
        <text x={W / 2} y={H + 14} fontSize="10" fill="var(--muted)" textAnchor="middle">
          {logged ? 'log(1 + value)' : 'raw value'}
        </text>
      </svg>
      <Tip tip={tip} />
    </div>
  );
}

export function FeatureCards({ features }) {
  const [mode, setMode] = useState('raw');
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm text-muted">
          K-Means measures straight-line distance, so a few huge customers would dominate raw values. Toggle to see why
          each feature is log-transformed and standardized before clustering.
        </p>
        <Segmented
          label="Feature scale"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'raw', label: 'Raw values' },
            { value: 'log', label: 'Log-transformed' },
          ]}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {Object.entries(features).map(([key, f]) => {
          const meta = FEATURE_META[key];
          const logged = mode === 'log';
          return (
            <Panel key={key} className="flex flex-col">
              <div className="mb-3 flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold text-gradient">{meta.letter}</span>
                <div>
                  <p className="font-display text-lg font-bold">{meta.name}</p>
                  <p className="text-sm text-muted">{meta.q}</p>
                </div>
              </div>
              <p className="mb-3 text-sm">
                Median customer: <b className="font-mono">{meta.fmtv(f.median)}</b>{' '}
                <span className="text-muted">{meta.unit}</span>
              </p>
              <Histogram
                hist={logged ? f.log : f.raw}
                logged={logged}
                label={`${meta.name} distribution, ${logged ? 'log-transformed' : 'raw'}`}
                fmtEdge={logged ? (v) => v.toFixed(1) : (v) => (key === 'MonetaryValue' ? fmt.gbp(v) : fmt.int(v))}
              />
              <p className="mt-2 font-mono text-xs text-muted">
                skewness {logged ? f.skewLog.toFixed(2) : f.skewRaw.toFixed(2)}
                {logged ? '  (near 0 = balanced)' : '  (heavily right-skewed)'}
              </p>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Pipeline ---------- */

export function Pipeline({ summary }) {
  const steps = [
    { n: fmt.int(summary.raw_rows), l: 'raw invoice lines', d: 'UCI Online Retail, Dec 2010 – Dec 2011' },
    { n: fmt.int(summary.product_lines), l: 'product lines', d: `no ID, duplicates, fees and postage removed; ${fmt.int(summary.return_lines)} returns kept` },
    { n: fmt.int(summary.customers), l: 'customers', d: 'R, F and M per customer, spend net of returns' },
    { n: '3', l: 'features', d: 'log(1 + x), then standardized to mean 0, SD 1' },
    { n: `k = ${summary.k}`, l: 'K-Means', d: 'k = 2 to 8 scored on silhouette and Davies-Bouldin' },
    { n: '2', l: 'validation checks', d: '90-day out-of-time test and bootstrap stability' },
  ];
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.l} className="card relative p-4">
          <span className="absolute right-4 top-4 font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
          <p className="font-display text-2xl font-bold">{s.n}</p>
          <p className="text-sm font-semibold">{s.l}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Choosing k ---------- */

function niceTicks(lo, hi, n) {
  const raw = (hi - lo) / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((st) => st >= raw);
  const out = [];
  for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-12; t += step) out.push(Number(t.toFixed(10)));
  return out;
}

const METRICS = {
  silhouette: { key: 'silhouette', label: 'Silhouette', better: 'higher is better', fmtv: (v) => v.toFixed(2) },
  daviesBouldin: { key: 'daviesBouldin', label: 'Davies-Bouldin', better: 'lower is better', fmtv: (v) => v.toFixed(2) },
  inertia: { key: 'inertia', label: 'Elbow (inertia)', better: 'lower is tighter, look for the bend', fmtv: (v) => fmt.int(v) },
};

export function KChart({ kSearch }) {
  const [metric, setMetric] = useState('silhouette');
  const [tip, show, hide] = useTip();
  const m = METRICS[metric];
  const vals = kSearch[m.key];
  const narrow = useNarrow();
  const W = narrow ? 360 : 640;
  const H = narrow ? 240 : 260;
  const pad = { l: 52, r: 16, t: 16, b: 34 };
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const y0 = min - span * 0.12;
  const y1 = max + span * 0.12;
  const x = (i) => pad.l + (i / (vals.length - 1)) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - (v - y0) / (y1 - y0)) * (H - pad.t - pad.b);
  const ticks = niceTicks(y0, y1, 4);
  const bi = kSearch.k.indexOf(kSearch.best);
  const path = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
  return (
    <Panel
      title="How many segments? Scoring k = 2 to 8"
      subtitle={m.better}
      right={
        <Segmented
          label="Metric"
          value={metric}
          onChange={setMetric}
          options={Object.values(METRICS).map((o) => ({ value: o.key, label: o.label }))}
        />
      }
      caption={`k = 2 scores best but only splits active from lapsed customers, which is too coarse to act on. Among k ≥ 3, k = 3 and k = 4 tie on silhouette (${kSearch.silhouette[1].toFixed(3)} vs ${kSearch.silhouette[2].toFixed(3)}, within 0.005), so the tie goes to the lower Davies-Bouldin index: k = 4 (${kSearch.daviesBouldin[2].toFixed(3)} vs ${kSearch.daviesBouldin[1].toFixed(3)}).`}
    >
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${m.label} score for each k`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--viz-grid)" />
              <text x={pad.l - 8} y={y(t) + 4} fontSize="11" textAnchor="end" fill="var(--muted)">
                {m.fmtv(t)}
              </text>
            </g>
          ))}
          <line x1={x(bi)} x2={x(bi)} y1={pad.t} y2={H - pad.b} stroke="var(--muted)" strokeDasharray="4 4" />
          <text x={x(bi) + 6} y={pad.t + 10} fontSize="11" fill="var(--fg)" fontWeight="600">
            chosen k = {kSearch.best}
          </text>
          <motion.path
            key={metric}
            d={path}
            fill="none"
            stroke="var(--viz-1)"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease }}
          />
          {vals.map((v, i) => (
            <g key={i}>
              <circle
                cx={x(i)}
                cy={y(v)}
                r={i === bi ? 7 : 5}
                fill={i === bi ? 'var(--bg-elev)' : 'var(--viz-1)'}
                stroke="var(--viz-1)"
                strokeWidth={i === bi ? 3 : 0}
              />
              <circle
                cx={x(i)}
                cy={y(v)}
                r="16"
                fill="transparent"
                onPointerMove={(e) =>
                  show(e, {
                    title: `k = ${kSearch.k[i]}`,
                    rows: [
                      ['Silhouette', kSearch.silhouette[i].toFixed(3)],
                      ['Davies-Bouldin', kSearch.daviesBouldin[i].toFixed(3)],
                      ['Inertia', fmt.int(kSearch.inertia[i])],
                    ],
                  })
                }
                onPointerLeave={hide}
              />
              <text x={x(i)} y={H - pad.b + 18} fontSize="12" textAnchor="middle" fill="var(--muted)">
                {kSearch.k[i]}
              </text>
            </g>
          ))}
          <text x={(W + pad.l) / 2} y={H - 2} fontSize="11" textAnchor="middle" fill="var(--muted)">
            k (number of clusters)
          </text>
        </svg>
        <Tip tip={tip} />
      </div>
    </Panel>
  );
}

/* ---------- Segment profiles ---------- */

function ShareBar({ value, color, inView, delay }) {
  return (
    <span className="block h-2 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{ width: `${value * 100}%`, background: color }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay, ease }}
      />
    </span>
  );
}

export function SegmentCards({ segments }) {
  const [ref, inView] = useOnce();
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-2">
      {segments.map((s, i) => (
        <article key={s.name} className="card viz p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="inline-flex items-center gap-2 font-display text-lg font-bold">
              <span className="size-3 rounded-full" style={{ background: segColor(i) }} />
              {s.name}
            </h3>
            <span className="font-mono text-xs text-muted">{fmt.int(s.customers)} customers</span>
          </div>
          <div className="space-y-2 text-xs">
            <p className="flex items-center gap-3">
              <span className="w-20 text-muted">Customers</span>
              <ShareBar value={s.shareCustomers} color="var(--viz-1-soft)" inView={inView} delay={0.1 + i * 0.08} />
              <span className="w-10 text-right font-mono">{fmt.pct(s.shareCustomers)}</span>
            </p>
            <p className="flex items-center gap-3">
              <span className="w-20 text-muted">Revenue</span>
              <ShareBar value={s.shareRevenue} color={segColor(i)} inView={inView} delay={0.2 + i * 0.08} />
              <span className="w-10 text-right font-mono font-semibold">{fmt.pct(s.shareRevenue)}</span>
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
            {[
              ['R', `${fmt.int(s.medianRecency)} days`],
              ['F', `${fmt.int(s.medianOrders)} ${s.medianOrders === 1 ? 'order' : 'orders'}`],
              ['M', fmt.gbp(s.medianSpend)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] text-muted">{k} (median)</dt>
                <dd className="font-display text-base font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm leading-relaxed text-pretty">
            <span className="font-semibold">Action:</span> {s.action.replace(/\.$/, '')}.
          </p>
        </article>
      ))}
    </div>
  );
}

/* ---------- Try the model ---------- */

const SLIDERS = [
  { key: 0, label: 'Days since last order', min: 0, max: 373, step: 1, log: false, fmtv: (v) => fmt.int(v) },
  { key: 1, label: 'Number of orders', min: 1, max: 210, step: 1, log: true, fmtv: (v) => fmt.int(v) },
  { key: 2, label: 'Net spend', min: 10, max: 280000, step: 1, log: true, fmtv: (v) => fmt.gbp(v) },
];

const toSlider = (s, v) => (s.log ? (Math.log(v) - Math.log(s.min)) / (Math.log(s.max) - Math.log(s.min)) : (v - s.min) / (s.max - s.min));
const fromSlider = (s, t) => {
  const v = s.log ? Math.exp(Math.log(s.min) + t * (Math.log(s.max) - Math.log(s.min))) : s.min + t * (s.max - s.min);
  return s.key === 2 ? Math.round(v) : Math.round(v);
};

export function Classifier({ scaler, centers, segments, rows }) {
  const [vals, setVals] = useState([50, 2, 648]);
  const [actual, setActual] = useState(null);
  const order = useMemo(() => Object.fromEntries(segments.map((s, i) => [s.name, i])), [segments]);
  const z = vals.map((v, i) => (Math.log1p(v) - scaler.mean[i]) / scaler.std[i]);
  const dists = centers
    .map((c) => ({ name: c.segment, d: Math.sqrt(c.scaled.reduce((a, cv, i) => a + (z[i] - cv) ** 2, 0)) }))
    .sort((a, b) => a.d - b.d);
  const pred = dists[0].name;
  const seg = segments[order[pred]];
  const maxD = Math.max(...dists.map((d) => d.d));

  const randomCustomer = () => {
    const r = rows[Math.floor(Math.random() * rows.length)];
    setVals([r[0], r[1], r[2]]);
    setActual(segments[r[3]].name);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
      <Panel title="Describe a customer" subtitle="The page runs the trained model in your browser.">
        <div className="space-y-5">
          {SLIDERS.map((s) => (
            <label key={s.key} className="block">
              <span className="mb-1.5 flex justify-between text-sm">
                <span>{s.label}</span>
                <b className="font-mono">{s.fmtv(vals[s.key])}</b>
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.001"
                value={toSlider(s, Math.max(s.min, vals[s.key]))}
                onChange={(e) => {
                  const next = [...vals];
                  next[s.key] = fromSlider(s, Number(e.target.value));
                  setVals(next);
                  setActual(null);
                }}
                className="w-full accent-[var(--color-accent)]"
              />
            </label>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={randomCustomer}
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            Load a random real customer
          </button>
          {actual && (
            <span className="text-xs text-muted">
              K-Means put this customer in <b className="text-[var(--fg)]">{actual}</b>
              {actual === pred ? ' ✓ matches' : ''}
            </span>
          )}
        </div>
        <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">
          standardized: R {z[0].toFixed(2)} · F {z[1].toFixed(2)} · M {z[2].toFixed(2)}
        </p>
      </Panel>
      <Panel title="Nearest cluster center wins" subtitle="Distance in standardized log space (shorter = closer)">
        <ul className="space-y-3">
          {dists.map((d) => {
            const i = order[d.name];
            return (
              <li key={d.name} className="text-sm">
                <span className="mb-1 flex justify-between">
                  <span className={d.name === pred ? 'font-semibold' : ''}>{d.name}</span>
                  <span className="font-mono text-xs">{d.d.toFixed(2)}</span>
                </span>
                <span className="block h-2.5 overflow-hidden rounded-full bg-[var(--line)]">
                  <span
                    className="block h-full rounded-full transition-[width] duration-300"
                    style={{ width: `${(d.d / maxD) * 100}%`, background: segColor(i), opacity: d.name === pred ? 1 : 0.45 }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 rounded-xl border border-line p-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Predicted segment</p>
          <p className="mt-1 inline-flex items-center gap-2 font-display text-2xl font-bold">
            <span className="size-3.5 rounded-full" style={{ background: segColor(order[pred]) }} />
            {pred}
          </p>
          <p className="mt-1 text-sm text-pretty">{seg.action}</p>
        </div>
      </Panel>
    </div>
  );
}

/* ---------- Validation ---------- */

export function HoldoutChart({ holdout, segments }) {
  const [ref, inView] = useOnce();
  const order = Object.fromEntries(segments.map((s, i) => [s.name, i]));
  const [tip, show, hide] = useTip();
  return (
    <Panel
      title={`Did they buy again in the next ${holdout.days} days?`}
      subtitle={`Segments built only from orders before ${new Date(holdout.cutoff).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`}
      caption={`The dashed line is the rate for all customers (${fmt.pct(holdout.overallRepeatRate)}). Champions were ${(holdout.segments[0].repeatRate / holdout.segments.at(-1).repeatRate).toFixed(1)} times as likely as Lapsed customers to order again.`}
    >
      <div ref={ref} className="relative space-y-3">
        {holdout.segments.map((h, i) => (
          <div
            key={h.name}
            className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-sm sm:grid-cols-[9rem_1fr]"
            onPointerMove={(e) =>
              show(e, {
                title: h.name,
                rows: [
                  ['Customers at cutoff', fmt.int(h.customers)],
                  ['Ordered again', fmt.pct(h.repeatRate, 1)],
                  ['Avg. spend after', fmt.gbp(h.avgFutureSpend)],
                  ['Share of revenue after', fmt.pct(h.shareFutureRevenue, 1)],
                ],
              })
            }
            onPointerLeave={hide}
          >
            <span className="truncate">{h.name}</span>
            <span className="relative block h-7 rounded-md bg-[var(--line)]">
              <motion.span
                className="absolute inset-y-0 left-0 origin-left rounded-md"
                style={{ width: `${h.repeatRate * 100}%`, background: segColor(order[h.name]) }}
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}
              />
              <span className="absolute inset-y-0 left-1.5 flex items-center">
                <span className="rounded bg-[var(--bg-elev)] px-1.5 py-0.5 font-mono text-xs font-semibold text-[var(--fg)]">{fmt.pct(h.repeatRate)}</span>
              </span>
              <span
                className="absolute inset-y-[-4px] border-l-2 border-dashed border-[var(--muted)]"
                style={{ left: `${holdout.overallRepeatRate * 100}%` }}
              />
            </span>
          </div>
        ))}
        <Tip tip={tip} />
      </div>
    </Panel>
  );
}

export function StabilityStrip({ stability }) {
  const W = 600;
  const H = 70;
  const x = (v) => 20 + ((v - 0.6) / 0.4) * (W - 40);
  return (
    <Panel
      title="Are the clusters stable?"
      subtitle="Agreement between the full model and 30 models refit on bootstrap resamples (adjusted Rand index)"
      caption={`Median ${stability.median.toFixed(2)}, 5th percentile ${stability.p5.toFixed(2)}. 1.0 would mean identical clusters; 0 would mean no better than chance.`}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Bootstrap adjusted Rand index values">
        <line x1="20" x2={W - 20} y1="34" y2="34" stroke="var(--viz-axis)" />
        {[0.6, 0.7, 0.8, 0.9, 1].map((t) => (
          <text key={t} x={x(t)} y={H - 4} fontSize="11" fill="var(--muted)" textAnchor="middle">
            {t.toFixed(1)}
          </text>
        ))}
        {stability.ari.map((v, i) => (
          <circle key={i} cx={x(v)} cy={34 + ((i % 5) - 2) * 4} r="5" fill="var(--viz-1)" fillOpacity="0.7" />
        ))}
        <line x1={x(stability.median)} x2={x(stability.median)} y1="12" y2="52" stroke="var(--fg)" strokeWidth="2" />
        <text x={x(stability.median)} y="9" fontSize="11" textAnchor="middle" fill="var(--fg)" fontWeight="600">
          median {stability.median.toFixed(2)}
        </text>
      </svg>
    </Panel>
  );
}

export function SegmentTable({ segments }) {
  return (
    <DataTable
      caption="Segment profiles"
      columns={[
        { key: 'name', label: 'Segment' },
        { key: 'customers', label: 'Customers', num: true, render: (r) => fmt.int(r.customers) },
        { key: 'r', label: 'Median days', num: true, render: (r) => fmt.int(r.medianRecency) },
        { key: 'f', label: 'Avg. orders', num: true, render: (r) => r.avgOrders.toFixed(1) },
        { key: 'm', label: 'Avg. spend', num: true, render: (r) => fmt.gbp(r.avgSpend) },
        { key: 'rev', label: 'Revenue', num: true, render: (r) => fmt.gbp(r.revenue) },
        { key: 'share', label: 'Share', num: true, render: (r) => fmt.pct(r.shareRevenue, 1) },
      ]}
      rows={segments}
    />
  );
}

export { Legend };
