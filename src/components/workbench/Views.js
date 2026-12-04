'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import CleaningDemo from '../CleaningDemo';
import Ticker from '../insights/Ticker';
import { columns, contributions, queries, risk, students, summary } from './data';

const ease = [0.22, 1, 0.36, 1];
const label = 'font-mono text-[11px] uppercase tracking-widest text-muted';

function Table({ cols, rows, reduce }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="w-full border-separate border-spacing-0 font-mono text-[11px] sm:text-xs">
        <thead>
          <tr className="text-left text-muted">
            {cols.map((c) => (
              <th key={c} scope="col" className="border-b border-line px-2 py-1.5 font-medium whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr
              key={r.join('|')}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : i * 0.08 }}
            >
              {r.map((cell, j) => (
                <td key={j} className="border-b border-line px-2 py-1.5 whitespace-nowrap">
                  {cell}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IngestView({ reduce }) {
  const [run, setRun] = useState(0);
  return <Ingest key={run} reduce={reduce} replay={() => setRun((r) => r + 1)} />;
}

function Ingest({ reduce, replay }) {
  const [ready, setReady] = useState(false);
  const loaded = ready || reduce;
  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(t);
  }, [reduce]);

  const files = [
    ['registrar_export.xlsx', '12 rows · 6 columns'],
    ['advising_log.csv', '13 visits · 3 columns'],
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className={label}>Drop in messy files</p>
        <div className="relative mt-3 space-y-2 rounded-xl border border-dashed border-line-strong p-3">
          {files.map(([f, d], i) => (
            <motion.div
              key={f}
              className="flex items-center gap-3 rounded-lg border border-line bg-[var(--bg)] px-3 py-2"
              initial={reduce ? false : { opacity: 0, y: -18, rotate: i ? 2 : -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2, ease }}
            >
              <span className="grid size-8 place-items-center rounded-md bg-accent/15 font-mono text-[10px] font-bold text-accent">
                {f.endsWith('xlsx') ? 'XLS' : 'CSV'}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-sm font-semibold">{f}</span>
                <span className="text-[11px] text-muted">{d}</span>
              </span>
              <span className={`shrink-0 text-xs font-semibold ${loaded ? 'text-emerald-600 dark:text-emerald-300' : 'text-muted'}`}>
                {loaded ? '✓ read' : 'reading…'}
              </span>
            </motion.div>
          ))}
          <p className="pt-1 text-center text-[11px] text-muted">
            {loaded ? 'Joined on student_id → 12 students, 7 columns' : 'Detecting types from the values…'}
          </p>
        </div>
        <button
          type="button"
          onClick={replay}
          className="mt-3 cursor-pointer rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent"
        >
          ↻ Load again
        </button>
      </div>
      <div>
        <p className={label}>Detected schema</p>
        <ul className="mt-3 divide-y divide-[var(--line)] rounded-xl border border-line bg-[var(--bg)]">
          {columns.map((c, i) => (
            <li key={c.name} className="flex items-center gap-3 px-3 py-1.5">
              <span className="w-32 shrink-0 truncate font-mono text-xs">{c.name}</span>
              <AnimatePresence initial={false}>
                {loaded && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, delay: reduce ? 0 : i * 0.07 }}
                    className="shrink-0 rounded-full bg-accent-2/15 px-2 py-0.5 text-[10px] font-semibold text-accent-2"
                  >
                    {c.type}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="ml-auto hidden truncate text-[11px] text-muted sm:block">{c.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CleanView() {
  return <CleaningDemo bare />;
}

export function QueryView({ reduce }) {
  const [qi, setQi] = useState(0);
  return <Query key={qi} qi={qi} setQi={setQi} reduce={reduce} />;
}

function Query({ qi, setQi, reduce }) {
  const q = queries[qi];
  const [chars, setTyped] = useState(0);
  const typed = reduce ? q.sql.length : chars;
  const done = typed >= q.sql.length;
  const result = useMemo(() => q.run(), [q]);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setTyped((n) => (n >= q.sql.length ? n : n + 3)), 18);
    return () => clearInterval(t);
  }, [q, reduce]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <p className={`${label} mr-1`}>DuckDB SQL</p>
        {queries.map((x, i) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={i === qi}
            onClick={() => setQi(i)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              i === qi ? 'border-transparent bg-accent text-on-accent' : 'border-line text-muted hover:text-[var(--fg)]'
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <pre className="min-h-32 overflow-x-auto rounded-xl border border-line bg-[#0b1020] p-3 font-mono text-[11px] leading-relaxed text-sky-200 sm:text-xs">
          <code>
            {q.sql.slice(0, typed)}
            {!done && <span className="animate-blink">▍</span>}
          </code>
        </pre>
        <div className="min-h-32">
          {done ? (
            <>
              <Table cols={result.cols} rows={result.rows} reduce={reduce} />
              <p className="mt-2 font-mono text-[11px] text-muted">
                {result.rows.length} rows · 12 scanned · fictional data
              </p>
            </>
          ) : (
            <p className="grid h-full place-items-center text-xs text-muted">Running…</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Slider({ name, value, min, max, step, onChange, fmt }) {
  return (
    <label className="block">
      <span className="flex justify-between text-xs">
        <span className="font-medium">{name}</span>
        <span className="font-mono text-muted">{fmt(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full cursor-pointer accent-[var(--color-accent)]"
      />
    </label>
  );
}

export function ModelView() {
  const [s, setS] = useState({ gpa: 1.9, credits: 12, visits: 1, hold: false });
  const p = risk(s);
  const parts = contributions(s);
  const maxAbs = Math.max(1, ...Object.values(parts).map(Math.abs));
  const level = p >= 0.5 ? ['High risk', 'text-rose-600 dark:text-rose-300', 'bg-rose-400', 'bg-rose-400/15'] : p >= 0.25 ? ['Watch', 'text-amber-600 dark:text-amber-300', 'bg-amber-400', 'bg-amber-400/15'] : ['On track', 'text-emerald-600 dark:text-emerald-300', 'bg-emerald-400', 'bg-emerald-400/15'];
  const set = (k) => (v) => setS((o) => ({ ...o, [k]: v }));

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div>
        <div className="flex flex-wrap items-center gap-1.5">
          <p className={`${label} mr-1`}>Load a student</p>
          {students.slice(0, 4).map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setS({ gpa: st.gpa, credits: st.credits, visits: st.visits, hold: st.hold })}
              className="cursor-pointer rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-muted transition-colors hover:border-accent hover:text-[var(--fg)]"
            >
              {st.name.split(' ')[0]}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          <Slider name="GPA" value={s.gpa} min={0} max={4} step={0.1} onChange={set('gpa')} fmt={(v) => v.toFixed(1)} />
          <Slider name="Credit load" value={s.credits} min={3} max={18} step={1} onChange={set('credits')} fmt={(v) => `${v} cr`} />
          <Slider name="Advising visits" value={s.visits} min={0} max={6} step={1} onChange={set('visits')} fmt={(v) => v} />
          <label className="flex cursor-pointer items-center justify-between text-xs">
            <span className="font-medium">Registration hold</span>
            <input type="checkbox" checked={s.hold} onChange={(e) => set('hold')(e.target.checked)} className="size-4 cursor-pointer accent-[var(--color-accent)]" />
          </label>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-[var(--bg)] p-4">
        <div className="flex items-end justify-between">
          <div>
            <p className={label}>Chance of not returning</p>
            <p className="mt-1 font-display text-5xl leading-none font-bold">
              <Ticker value={Math.round(p * 100)} suffix="%" />
            </p>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${level[1]} ${level[3]}`}>{level[0]}</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--line)]">
          <motion.div className={`h-full rounded-full ${level[2]}`} animate={{ width: `${p * 100}%` }} transition={{ duration: 0.4, ease }} />
        </div>
        <p className={`${label} mt-4`}>Why: each factor&apos;s push</p>
        <ul className="mt-2 space-y-1.5">
          {Object.entries(parts).map(([k, v]) => (
            <li key={k} className="grid grid-cols-[7.5rem_1fr] items-center gap-2 text-[11px]">
              <span className="truncate">{k}</span>
              <span className="relative h-2.5 rounded-full bg-[var(--line)]">
                <span className="absolute inset-y-0 left-1/2 w-px bg-[var(--muted)]/50" />
                <motion.span
                  className={`absolute inset-y-0 rounded-full ${v > 0 ? 'bg-rose-400' : 'bg-emerald-400'}`}
                  animate={{ left: v > 0 ? '50%' : `${50 - (Math.abs(v) / maxAbs) * 50}%`, width: `${(Math.abs(v) / maxAbs) * 50}%` }}
                  transition={{ duration: 0.35, ease }}
                />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[10.5px] leading-snug text-muted">
          Red raises risk, green lowers it. Illustrative weights on fictional data; the real model is regularized logistic regression with 5-fold cross-validation and fairness checks.
        </p>
      </div>
    </div>
  );
}

export function ReportView({ reduce }) {
  const r = summary();
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  const kpis = [
    { v: r.n, l: 'students' },
    { v: r.retainedPct, s: '%', l: 'retained' },
    { v: r.avgGpa, d: 2, l: 'average GPA' },
    { v: r.flagged, l: 'flagged by the model' },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <div className="grid grid-cols-2 gap-2">
        {kpis.map((k) => (
          <div key={k.l} className="rounded-xl border border-line bg-[var(--bg)] p-3">
            <Ticker value={k.v} decimals={k.d ?? 0} suffix={k.s ?? ''} className="font-display text-2xl font-bold text-gradient" />
            <p className="text-[11px] text-muted">{k.l}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-line bg-[var(--bg)] p-3">
        <p className={label}>Retained next term, by GPA band</p>
        <ul className="mt-3 space-y-2.5">
          {r.bands.map((b, i) => (
            <li key={b.label} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-2 text-xs">
              <span>{b.label}</span>
              <span className="h-3 overflow-hidden rounded-full bg-[var(--line)]">
                <motion.span
                  className="block h-full origin-left rounded-full bg-gradient-to-r from-accent to-accent-2"
                  style={{ width: `${b.retained}%` }}
                  initial={{ scaleX: reduce ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease }}
                />
              </span>
              <span className="text-right font-mono">{b.retained}%</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {['Excel', 'PDF'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setToast(f)}
              className="cursor-pointer rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent"
            >
              Export {f}
            </button>
          ))}
          <AnimatePresence>
            {toast && (
              <motion.span
                role="status"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-[11px] text-emerald-600 dark:text-emerald-300"
              >
                ✓ In the app this writes a formatted {toast} report. Nothing downloads here.
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
