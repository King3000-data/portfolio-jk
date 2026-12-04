'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import Ticker from '../insights/Ticker';
import { Calibration, GroupBars, TrendForecast } from './Charts';

const ease = [0.22, 1, 0.36, 1];
const label = 'font-mono text-[10px] uppercase tracking-widest text-muted';
const box = 'rounded-xl border border-line bg-[var(--bg)]/40 p-3';

function Kpi({ title, value, decimals = 0, suffix = '', note, tone = 'text-gradient' }) {
  return (
    <div className={`${box} min-w-0`}>
      <p className={label}>{title}</p>
      <p className={`mt-1 font-display text-2xl font-bold leading-none sm:text-3xl ${tone}`}>
        <Ticker value={value} decimals={decimals} suffix={suffix} />
      </p>
      {note && <p className="mt-1 text-[10.5px] leading-snug text-muted">{note}</p>}
    </div>
  );
}

const levelTone = {
  High: 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
  Medium: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  Low: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
};

// Model accuracy, what drives it, and whether its percentages can be trusted.
export function PredictView({ d, reduce }) {
  const m = d.model;
  const [open, setOpen] = useState(0);
  const top = m.drivers[0]?.share || 1;
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed">
        Predicting which rows get <strong className="text-gradient">{d.what}</strong> from {m.rows.toLocaleString()} rows, checked
        with 5-fold cross-validation.
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Kpi title="AUC" value={m.auc} decimals={2} note={`${m.grade} at ranking risk`} />
        <Kpi title="Top 20% caught" value={m.top20.caught * 100} suffix="%" note={`${m.top20.lift.toFixed(1)}× better than random`} />
        <Kpi title="Base rate" value={m.base * 100} decimals={1} suffix="%" note={`${m.positives.toLocaleString()} of ${m.rows.toLocaleString()}`} tone="text-[var(--fg)]" />
      </div>
      <div className="grid gap-3 sm:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
        <div className={box}>
          <p className={label}>What drives it · tap one</p>
          <ul className="mt-2 space-y-1">
            {m.drivers.map((x, i) => (
              <li key={x.column}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={open === i}
                  className={`grid w-full cursor-pointer grid-cols-[minmax(0,6.5rem)_1fr_2.25rem] items-center gap-2 rounded-lg px-1.5 py-1 text-left text-[11px] transition-colors ${
                    open === i ? 'bg-accent/10' : 'hover:bg-[var(--line)]/50'
                  }`}
                >
                  <span className="truncate font-semibold">{x.column}</span>
                  <span className="relative h-2.5 rounded-full bg-[var(--line)]">
                    <motion.span
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                      initial={{ width: reduce ? `${(x.share / top) * 100}%` : 0 }}
                      animate={{ width: `${(x.share / top) * 100}%` }}
                      transition={{ duration: 0.8, delay: reduce ? 0 : i * 0.08, ease }}
                    />
                  </span>
                  <span className="text-right font-mono">{Math.round(x.share * 100)}%</span>
                </button>
              </li>
            ))}
          </ul>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={open}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="mt-2 rounded-lg border border-line px-2.5 py-2 text-[11px] leading-snug"
            >
              <span className="font-semibold">{m.drivers[open].text}</span>
              <span className="block text-muted">{m.drivers[open].detail}</span>
            </motion.p>
          </AnimatePresence>
        </div>
        <div className={box}>
          <p className={label}>Calibration · predicted vs actual</p>
          <div className="mt-1">
            <Calibration bins={m.calibration} reduce={reduce} />
          </div>
          <p className="text-[10.5px] leading-snug text-muted">Dots near the dashed line mean a “30%” really happens about 30% of the time.</p>
        </div>
      </div>
    </div>
  );
}

// The rows the model would flag first, with the reasons it gives for each.
export function RiskView({ d, reduce }) {
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed">
        Every row gets a % chance and plain-English reasons. Most likely <strong className="text-gradient">{d.what}</strong> first:
      </p>
      <ul className="space-y-2">
        {d.flagged.map((f, i) => (
          <motion.li
            key={`${f.label}-${i}`}
            className={box}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduce ? 0 : i * 0.08, duration: 0.35, ease }}
          >
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate font-mono text-[11.5px] font-semibold">{f.label}</span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${levelTone[f.level] || levelTone.Medium}`}>{f.level}</span>
              <span className="w-12 shrink-0 text-right font-display text-base font-bold text-gradient">{f.chance.toFixed(0)}%</span>
            </div>
            <span className="relative mt-1.5 block h-1.5 rounded-full bg-[var(--line)]">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent-2 to-rose-400"
                initial={{ width: reduce ? `${f.chance}%` : 0 }}
                animate={{ width: `${f.chance}%` }}
                transition={{ duration: 0.8, delay: reduce ? 0 : 0.2 + i * 0.08, ease }}
              />
              <span
                className="absolute inset-y-[-3px] w-px bg-[var(--fg)]/60"
                style={{ left: `${d.model.base * 100}%` }}
                title="Average rate"
              />
            </span>
            <div className="mt-2 flex flex-wrap gap-1">
              {f.reasons.split('; ').map((r) => (
                <span key={r} className="rounded-md border border-line px-1.5 py-0.5 text-[10.5px] text-muted">
                  {r}
                </span>
              ))}
            </div>
          </motion.li>
        ))}
      </ul>
      <p className="text-[10.5px] text-muted">The thin mark on each bar is the average rate ({(d.model.base * 100).toFixed(1)}%).</p>
    </div>
  );
}

// Rate by group against the overall rate, then the trend with a forecast.
export function AnalyzeView({ d, reduce }) {
  const g = d.groups;
  const t = d.trend;
  const f = t.future;
  return (
    <div className="grid gap-3 sm:grid-cols-2 [&>*]:min-w-0">
      <div className={box}>
        <p className={label}>% {d.what} by {g.by}</p>
        <div className="mt-2">
          <GroupBars groups={g} reduce={reduce} />
        </div>
        <p className="mt-2 text-[10.5px] text-muted">Line = overall {g.overall.toFixed(1)}%. Pink bars run above it.</p>
      </div>
      <div className={box}>
        <p className={label}>Trend + forecast</p>
        <div className="mt-1">
          <TrendForecast trend={t} reduce={reduce} />
        </div>
        <p className="text-[11px] leading-snug">
          Next: <strong>{f.values.map((v) => `${v.toFixed(1)}%`).join(', ')}</strong>
          <span className="text-muted">
            {' '}
            ({f.labels.join(', ')}), likely {Math.min(...f.lo).toFixed(0)}–{Math.max(...f.hi).toFixed(0)}%
          </span>
        </p>
        {t.open > 0 && (
          <p className="mt-1 text-[10.5px] leading-snug text-muted">
            The latest {t.open === 1 ? 'period is' : `${t.open} periods are`} still open (outcome not known yet), so the forecast
            picks up after {t.open === 1 ? 'it' : 'them'}.
          </p>
        )}
      </div>
    </div>
  );
}

// What the one-click clean found and fixed.
export function CleanView({ d, reduce }) {
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed">One click scans every column and fixes what it finds. On this sample:</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Kpi title="Rows" value={d.rows} tone="text-[var(--fg)]" />
        <Kpi title="Columns" value={d.cols} tone="text-[var(--fg)]" />
        <Kpi title="Fixes found" value={d.fixes} />
        <Kpi title="Cells fixed" value={d.cells} />
      </div>
      <ul className="space-y-1.5">
        {d.examples.map((x, i) => (
          <motion.li
            key={`${x.column}-${i}`}
            className={`${box} grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 py-2`}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : i * 0.07 }}
          >
            <span className="truncate text-[11px] font-semibold">{x.column}</span>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">{x.fix}</span>
            <span className="col-span-2 flex min-w-0 items-center gap-2 font-mono text-[11px]">
              <span className="truncate text-rose-600 line-through decoration-rose-400/60 dark:text-rose-300">{x.before || '(blank)'}</span>
              <span aria-hidden className="text-muted">→</span>
              <span className="truncate text-emerald-700 dark:text-emerald-300">{x.after || '(blank)'}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
