'use client';

import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { featuredProject as p } from '@/data/content';
import CleaningDemo from './CleaningDemo';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import SkillTag from './SkillTag';
import useReducedMotion from '@/lib/useReducedMotion';

const ease = [0.22, 1, 0.36, 1];

function Pipeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  return (
    <ol ref={ref} className="relative space-y-2">
      <motion.span
        aria-hidden
        className="absolute top-4 bottom-4 left-[15px] w-px origin-top bg-gradient-to-b from-accent to-accent-2"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.2, ease }}
      />
      {p.pipeline.map((s, i) => (
        <motion.li
          key={s.label}
          className="relative flex items-center gap-3"
          initial={{ opacity: 0, x: 16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: i * 0.15, ease }}
        >
          <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full border border-line bg-elev font-mono text-[11px] text-accent">
            0{i + 1}
          </span>
          <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 rounded-xl border border-line bg-[var(--bg)] px-3 py-2">
            <span className="text-sm font-semibold">{s.label}</span>
            <span className="text-xs text-muted">{s.detail}</span>
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

function SpeedRace() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const reduce = useReducedMotion();
  const { beforeSeconds, afterSeconds, rows } = p.speed;
  const ratio = afterSeconds / beforeSeconds;
  // Animation time is scaled so "before" takes 4 s; "after" finishes in proportion.
  const slow = reduce ? 0 : 4;
  return (
    <div ref={ref} className="space-y-4">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">Cleaning {rows} rows</p>
      {[
        { label: 'Original scripts', value: 'over 3 min', dur: slow, w: 1, color: 'bg-rose-400/80' },
        { label: 'Data Workbench', value: '~12 s', dur: slow * ratio * 2.5, w: ratio, color: 'bg-gradient-to-r from-accent to-emerald-400' },
      ].map((b) => (
        <div key={b.label}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="font-medium">{b.label}</span>
            <span className="font-mono text-muted">{b.value}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[var(--line)]">
            <motion.div
              className={`h-full origin-left rounded-full ${b.color}`}
              style={{ width: `${Math.max(b.w * 100, 6.7)}%` }}
              initial={{ scaleX: reduce ? 1 : 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: b.dur, ease: 'linear' }}
            />
          </div>
        </div>
      ))}
      <motion.p
        className="font-display text-4xl font-bold text-gradient"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: reduce ? 0 : 1.3, duration: 0.5, ease }}
      >
        15× faster
      </motion.p>
    </div>
  );
}

// Illustrative ROC-style curve: shows what the model reports, not real results.
function ModelCurve() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  return (
    <figure ref={ref} className="relative">
      <svg viewBox="0 0 200 140" className="h-auto max-h-44 w-full" role="img" aria-label="Illustration of a model performance curve">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="20" x2="190" y1={20 + i * 25} y2={20 + i * 25} stroke="var(--line)" />
        ))}
        <line x1="20" y1="120" x2="190" y2="20" stroke="var(--muted)" strokeDasharray="4 4" opacity="0.5" />
        <motion.path
          d="M20 120 C 30 60, 60 35, 110 26 S 175 20, 190 20"
          fill="none"
          stroke="url(#curve)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.8, ease }}
        />
        <defs>
          <linearGradient id="curve" x1="0" x2="1">
            <stop offset="0" stopColor="var(--color-accent)" />
            <stop offset="1" stopColor="var(--color-accent-2)" />
          </linearGradient>
        </defs>
      </svg>
      <figcaption className="mt-2 font-mono text-[11px] text-muted">
        Regularized logistic regression · 5-fold CV · calibration · fairness by group
      </figcaption>
    </figure>
  );
}

// On phones only the first point shows until the visitor asks for the rest.
function Points({ points }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ul className="mt-7 space-y-3">
        {points.map((pt, i) => (
          <li key={pt} className={`gap-3 text-sm leading-relaxed text-muted sm:flex ${i > 0 && !open ? 'hidden' : 'flex'}`}>
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            <span className="text-pretty">{pt}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-accent sm:hidden"
      >
        {open ? 'Show less' : `Show ${points.length - 1} more`}
        <span aria-hidden className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>
    </>
  );
}

export default function FeaturedProject() {
  return (
    <Reveal className="card spotlight relative overflow-hidden p-6 sm:p-10">
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-accent-2/20 blur-3xl" />
      <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 font-mono text-xs text-accent">
            ★ Featured build · used in university reporting
          </p>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">{p.name}</h3>
          <p className="mt-3 text-lg font-medium text-pretty">{p.tagline}</p>
          <p className="mt-3 text-muted text-pretty">{p.summary}</p>

          <dl className="mt-6 grid grid-cols-3 gap-3">
            {p.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-line p-3 text-center">
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-xl font-bold sm:text-2xl">{m.value}</dd>
                <dd className="text-[11px] text-muted sm:text-xs">{m.label}</dd>
              </div>
            ))}
          </dl>

          <Points points={p.points} />
          {p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-on-accent transition hover:-translate-y-0.5"
                >
                  {l.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          )}
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t}>
                <SkillTag tag={t} className="block rounded-full border border-line px-3 py-1 font-mono text-xs" />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-line surface-2 p-5">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Pipeline</p>
            <Pipeline />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-line surface-2 p-5">
              <SpeedRace />
            </div>
            <div className="rounded-2xl border border-line surface-2 p-5 max-sm:hidden">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Explainable ML</p>
              <ModelCurve />
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-8">
        <CleaningDemo />
      </div>
    </Reveal>
  );
}
