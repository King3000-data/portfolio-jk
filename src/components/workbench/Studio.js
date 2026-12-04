'use client';

import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';
import { CleanView, IngestView, ModelView, QueryView, ReportView } from './Views';

export const steps = [
  { id: 'ingest', label: 'Ingest', detail: 'Excel & CSV', View: IngestView },
  { id: 'clean', label: 'Clean', detail: 'Types, IDs, dates', View: CleanView },
  { id: 'query', label: 'Query', detail: 'DuckDB SQL', View: QueryView },
  { id: 'model', label: 'Model', detail: 'Logistic regression', View: ModelView },
  { id: 'report', label: 'Report', detail: 'Dashboards, Excel, PDF', View: ReportView },
];
const TOUR = 5200;

// A hands-on tour of Data Workbench on fictional students. It plays through the
// pipeline once when it comes into view, then hands control to the visitor.
export default function Studio({ step, setStep }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' });
  const [touring, setTouring] = useState(true);
  const playing = touring && inView && !reduce;
  const { View } = steps[step];

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => {
      if (step === steps.length - 1) setTouring(false);
      else setStep(step + 1);
    }, TOUR);
    return () => clearTimeout(t);
  }, [playing, step, setStep]);

  const pick = (i) => {
    setTouring(false);
    setStep(i);
  };

  return (
    <div ref={ref} id="workbench-studio" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line surface-2 shadow-xl">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-rose-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 truncate font-mono text-[11px] text-muted">
          Data Workbench · <span className="text-[var(--fg)]">sample_students</span>
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-amber-400/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-amber-600 dark:text-amber-300">
          Fictional data
        </span>
      </div>

      <div role="tablist" aria-label="Workbench steps" className="grid grid-cols-5 border-b border-line">
        {steps.map((s, i) => {
          const on = i === step;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="workbench-panel"
              onClick={() => pick(i)}
              className={`relative cursor-pointer px-1 py-2.5 text-center transition-colors ${on ? 'text-[var(--fg)]' : 'text-muted hover:text-[var(--fg)]'}`}
            >
              <span className={`mx-auto mb-1 grid size-6 place-items-center rounded-full font-mono text-[10px] ${on ? 'bg-accent text-on-accent' : i < step ? 'bg-accent/20 text-accent' : 'border border-line'}`}>
                {i < step ? '✓' : i + 1}
              </span>
              <span className="block text-[11px] font-semibold sm:text-sm">{s.label}</span>
              <span className="hidden text-[11px] text-muted md:block">{s.detail}</span>
              {on && (
                <motion.span
                  layoutId="studio-tab"
                  className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-accent to-accent-2"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {on && playing && (
                <motion.span
                  key={`tour-${step}`}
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

      <div id="workbench-panel" role="tabpanel" className="relative min-h-[22rem] p-4 sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0.1 : 0.3 }}
          >
            <View reduce={reduce} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-line px-4 py-2.5 text-[11px] text-muted">
        <span>{playing ? 'Touring the pipeline… tap any step to take over.' : 'Your turn: every step is interactive.'}</span>
        {!touring && !reduce && (
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setTouring(true);
            }}
            className="ml-auto cursor-pointer font-semibold text-accent"
          >
            ▶ Replay tour
          </button>
        )}
      </div>
    </div>
  );
}
