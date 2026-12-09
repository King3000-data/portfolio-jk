'use client';

import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import demo from '@/data/workbench-demo.json';
import useReducedMotion from '@/lib/useReducedMotion';
import { AnalyzeView, CleanView, PredictView, RiskView } from './Views';

// Every number here is real output from the Data Workbench engine (predict, analyze,
// forecast and smart-clean) run on the app's built-in fictional industry samples.
export const steps = [
  { id: 'predict', label: 'Predict', View: PredictView },
  { id: 'risk', label: 'Risk list', View: RiskView },
  { id: 'analyze', label: 'Analyze', View: AnalyzeView },
  { id: 'clean', label: 'Clean', View: CleanView },
];
const TOUR = 6000;

export default function Studio({ step, setStep, app }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15% 0px -15% 0px' });
  // Opens on SaaS churn, one of the clearer models (AUC 0.71); the tour then visits every sample.
  const [ds, setDs] = useState(1);
  const [touring, setTouring] = useState(true);
  const playing = touring && inView && !reduce;
  const d = demo[ds];
  const { View } = steps[step];

  // Tour: each view in turn, then the next industry.
  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => {
      if (step < steps.length - 1) setStep(step + 1);
      else {
        setStep(0);
        setDs((i) => (i + 1) % demo.length);
      }
    }, TOUR);
    return () => clearTimeout(t);
  }, [playing, step, setStep]);

  // Wake the free-plan host in the background once the demo is on screen.
  const woke = useRef(false);
  useEffect(() => {
    if (!inView || woke.current || !app?.wake) return;
    woke.current = true;
    fetch(app.wake, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
  }, [inView, app]);

  const stop = () => setTouring(false);

  return (
    <div ref={ref} id="workbench-studio" className="scroll-mt-24 overflow-hidden rounded-lg border border-line surface-2">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-rose-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 min-w-0 truncate font-mono text-[11px] text-muted">
          <span className="hidden sm:inline">Data Workbench · </span>
          <span className="text-[var(--fg)]">{d.name}</span>
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-amber-400/40 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-widest text-amber-800 dark:text-amber-300">
          Sample data
        </span>
      </div>

      <div className="border-b border-line px-3 py-2.5 sm:px-4">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">Pick a dataset · {demo.length} industries</p>
        <div role="radiogroup" aria-label="Sample dataset" className="flex flex-wrap gap-1.5">
          {demo.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={i === ds}
              onClick={() => {
                stop();
                setDs(i);
              }}
              className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                i === ds ? 'border-transparent bg-accent text-on-accent' : 'border-line text-muted hover:text-[var(--fg)]'
              }`}
            >
              {x.short}
            </button>
          ))}
        </div>
      </div>

      <div role="tablist" aria-label="Workbench tools" className="grid grid-cols-4 border-b border-line">
        {steps.map((s, i) => {
          const on = i === step;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="workbench-panel"
              onClick={() => {
                stop();
                setStep(i);
              }}
              className={`relative cursor-pointer px-1 py-2.5 text-center text-xs font-semibold transition-colors sm:text-sm ${on ? 'text-[var(--fg)]' : 'text-muted hover:text-[var(--fg)]'}`}
            >
              {s.label}
              {on && (
                <motion.span
                  layoutId="studio-tab"
                  className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {on && playing && (
                <motion.span
                  key={`tour-${ds}-${step}`}
                  aria-hidden
                  className="absolute inset-x-2 bottom-0 h-0.5 origin-left rounded-full bg-[var(--fg)]/40"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: TOUR / 1000, ease: 'linear' }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div id="workbench-panel" role="tabpanel" className="relative min-h-[26rem] p-3 sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${ds}-${step}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0.1 : 0.3 }}
          >
            <View d={d} reduce={reduce} />
          </motion.div>
        </AnimatePresence>
      </div>

      {app && (
        <div className="flex flex-col gap-2 border-t border-line bg-accent/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs">
            <p className="font-semibold">This is a preview. The whole app is live too.</p>
            <p className="text-muted">{app.note}</p>
          </div>
          <a
            href={app.href}
            target="_blank"
            rel="noopener"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent"
          >
            Open the full app <span aria-hidden>↗</span>
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-4 py-2.5 text-[11px] text-muted">
        <span>
          {playing ? 'Touring… tap anything to take over.' : 'Real output from the app’s engine, run on its built-in made-up samples.'}
        </span>
        {!touring && !reduce && (
          <button type="button" onClick={() => setTouring(true)} className="ml-auto cursor-pointer font-semibold text-accent">
            ▶ Resume tour
          </button>
        )}
      </div>
    </div>
  );
}
