'use client';

import { motion, useInView } from 'motion/react';
import useAutoCycle from '@/lib/useAutoCycle';
import Ticker from './Ticker';

// Death rates by age relative to under-25s, and each group's share of deaths,
// 2020–2022 (from the reviewed analysis; see /projects/covid).
const ages = [
  { age: '0–24', ratio: 1, share: 0.4 },
  { age: '25–34', ratio: 6.9, share: 1.1 },
  { age: '35–44', ratio: 17.6, share: 2.7 },
  { age: '45–54', ratio: 44.3, share: 6.4 },
  { age: '55–64', ratio: 92.5, share: 14.2 },
  { age: '65–74', ratio: 184.8, share: 22.6 },
  { age: '75–84', ratio: 424.2, share: 26.0 },
  { age: '85+', ratio: 1170, share: 26.6 },
];
const max = 1170;

export default function CovidInsight() {
  const { ref, index, pick, playing, reduce } = useAutoCycle(ages.length, { start: ages.length - 1, interval: 1600 });
  const inView = useInView(ref, { once: true });
  const a = ages[index];
  const decimals = a.ratio >= 100 || a.ratio === 1 ? 0 : 1;

  return (
    <div ref={ref} className="flex h-full flex-col gap-2 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3" aria-live={playing ? 'off' : 'polite'}>
        <div className="leading-none">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Ages {a.age}</p>
          <p className="mt-1.5 font-display text-4xl font-bold sm:text-5xl">
            {a.age === '85+' && <span className="mr-1 align-top text-xl text-muted">≈</span>}
            <Ticker value={a.ratio} decimals={decimals} suffix="×" />
          </p>
          <p className="mt-1 text-[10px] text-muted">{a.ratio === 1 ? 'baseline: the under-25 death rate' : 'the death rate of people under 25'}</p>
        </div>
        <div className="text-right leading-none">
          <Ticker value={a.share} decimals={1} suffix="%" className="font-display text-xl font-bold" />
          <p className="mt-1 text-[10px] text-muted">of all deaths</p>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-8 items-end gap-1" role="group" aria-label="Age groups">
        {ages.map((g, i) => {
          const on = i === index;
          const h = Math.max((g.ratio / max) * 100, 3);
          return (
            <button
              key={g.age}
              type="button"
              aria-pressed={on}
              aria-label={`Ages ${g.age}`}
              onClick={() => pick(i)}
              className="group/bar flex h-full cursor-pointer flex-col justify-end"
            >
              <motion.span
                className="block w-full origin-bottom rounded-t-md"
                style={{
                  height: `${h}%`,
                  background: on
                    ? 'linear-gradient(to top, var(--color-accent), var(--color-accent-2))'
                    : 'color-mix(in oklch, var(--color-accent) 35%, transparent)',
                }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={reduce ? { duration: 0 } : { duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              />
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-8 gap-1 border-t border-line pt-1">
        {ages.map((g, i) => (
          <span key={g.age} className={`text-center font-mono text-[8.5px] ${i === index ? 'text-accent' : 'text-muted'}`}>
            {g.age.replace('–', '-')}
          </span>
        ))}
      </div>
      <p className="font-mono text-[10px] text-muted">1.09M deaths · tap an age group</p>
    </div>
  );
}
