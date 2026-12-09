'use client';

import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';

import { featuredProject as p } from '@/data/content';
import useReducedMotion from '@/lib/useReducedMotion';
import { Block, Panel } from '../projects/ui';
import Studio from './Studio';

const ease = [0.22, 1, 0.36, 1];

function Pipeline({ step, onPick }) {
  const ref = useRef(null);
  const active = p.pipeline.findIndex((s) => s.step === step);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  return (
    <ol ref={ref} className="relative space-y-2">
      <motion.span
        aria-hidden
        className="absolute top-4 bottom-4 left-[15px] w-px origin-top bg-accent"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.2, ease }}
      />
      {p.pipeline.map((s, i) => {
        const on = i === active;
        return (
          <motion.li
            key={s.label}
            className="relative"
            initial={{ opacity: 0, x: 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15, ease }}
          >
            <button type="button" onClick={() => onPick(s.step)} aria-pressed={on} className="group/step flex w-full cursor-pointer items-center gap-3 text-left">
              <span
                className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-colors ${
                  on ? 'border-transparent bg-accent text-on-accent' : 'border-line bg-elev text-accent'
                }`}
              >
                0{i + 1}
              </span>
              <span
                className={`flex flex-1 flex-wrap items-baseline justify-between gap-x-3 rounded-lg border px-3 py-2 transition-colors ${
                  on ? 'border-accent bg-accent/10' : 'border-line bg-[var(--bg)] group-hover/step:border-accent/60'
                }`}
              >
                <span className="text-sm font-semibold">{s.label}</span>
                <span className="text-xs text-muted">{s.detail}</span>
              </span>
            </button>
          </motion.li>
        );
      })}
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
      <p className="text-sm text-muted">Cleaning {rows} rows</p>
      {[
        { label: 'Original scripts', value: 'over 3 min', dur: slow, w: 1, color: 'bg-[var(--line-strong)]' },
        { label: 'Data Workbench', value: '~12 s', dur: slow * ratio * 2.5, w: ratio, color: 'bg-accent' },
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
        className="font-display text-4xl font-medium"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: reduce ? 0 : 1.3, duration: 0.5, ease }}
      >
        15× faster
      </motion.p>
    </div>
  );
}

// The interactive part of the Data Workbench page: live demo, the pipeline that drives it, speed and what it does.
export default function CaseStudy() {
  const [step, setStep] = useState(0);
  const pickStep = (i) => {
    setStep(i);
    document.getElementById('workbench-studio')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };
  return (
    <>
      <Block id="story" title="The short version">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.story.map((b, i) => (
            <li key={b.title} className="card p-5 sm:p-6">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-2 font-display text-xl font-medium">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{b.body}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block
        id="demo"
        title="Try it on sample data"
        intro="This preview runs the app's real engine output on seven made-up industry datasets. Pick a dataset and a view, or open the full app."
      >
        <Studio step={step} setStep={setStep} app={p.app} />
      </Block>

      <Block id="how" title="How it works" intro="Five steps that used to be separate scripts. Pick a step to see it in the demo above.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel title="Pipeline">
            <Pipeline step={step} onPick={pickStep} />
          </Panel>
          <Panel title="Speed">
            <SpeedRace />
          </Panel>
        </div>
      </Block>

      <Block id="what" title="What it does">
        <ul className="grid gap-x-12 gap-y-1 border-b border-line md:grid-cols-2">
          {p.points.map((pt) => (
            <li key={pt} className="border-t border-line py-5 leading-relaxed text-muted text-pretty">
              {pt}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Built with {p.stack.join(', ')}. The public edition uses made-up sample data only; no real student records.
        </p>
      </Block>
    </>
  );
}
