'use client';

import { motion } from 'motion/react';
import useAutoCycle from '@/lib/useAutoCycle';
import Ticker from './Ticker';

// Numbers from the reviewed RFM report (public/docs/rfm-customer-segmentation.pdf).
const segs = [
  { name: 'Champions', cust: 16, rev: 64, again: 93, color: 'var(--color-accent)', action: 'Reward with VIP perks and early access' },
  { name: 'Needs attention', cust: 28, rev: 24, again: 67, color: 'var(--color-accent-2)', action: 'Re-engage with outreach before they lapse' },
  { name: 'New / promising', cust: 19, rev: 5, again: 58, color: 'var(--color-accent-3)', action: 'Convert with a second-order incentive' },
  { name: 'Lapsed', cust: 38, rev: 7, again: 38, color: 'var(--muted)', action: 'One low-cost win-back, then stop' },
];

function Stack({ label, field, index, pick }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{label}</span>
      <div className="flex h-4 gap-0.5 overflow-hidden rounded-md">
        {segs.map((s, i) => (
          <motion.button
            key={s.name}
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => pick(i)}
            className="h-full cursor-pointer first:rounded-l-md last:rounded-r-md"
            style={{ width: `${s[field]}%`, background: s.color }}
            animate={{ opacity: i === index ? 1 : 0.28 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function RfmInsight() {
  const { ref, index, pick, playing, interval } = useAutoCycle(segs.length);
  const s = segs[index];

  return (
    <div ref={ref} className="flex h-full flex-col gap-3 p-4 sm:p-5">
      <div role="tablist" aria-label="Customer segments" className="flex flex-wrap gap-1.5">
        {segs.map((sg, i) => {
          const on = i === index;
          return (
            <button
              key={sg.name}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(i)}
              className={`relative cursor-pointer overflow-hidden rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                on ? 'border-transparent text-[var(--fg)]' : 'border-line text-muted hover:text-[var(--fg)]'
              }`}
              style={on ? { background: `color-mix(in oklch, ${sg.color} 22%, transparent)` } : undefined}
            >
              <span className="relative inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full" style={{ background: sg.color }} />
                {sg.name}
              </span>
              {on && playing && (
                <motion.span
                  key={`p${index}`}
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left"
                  style={{ background: sg.color }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: interval / 1000, ease: 'linear' }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-end gap-3" aria-live="polite">
        <p className="leading-none">
          <Ticker value={s.cust} suffix="%" className="font-display text-4xl font-bold sm:text-5xl" />
          <span className="mt-1 block text-[10px] text-muted">of customers</span>
        </p>
        <span aria-hidden className="pb-4 text-lg text-muted">→</span>
        <p className="leading-none">
          <Ticker value={s.rev} suffix="%" className="font-display text-4xl font-bold sm:text-5xl" />
          <span className="mt-1 block text-[10px] text-muted">of revenue</span>
        </p>
        <p className="ml-auto pb-0.5 text-right leading-tight">
          <Ticker value={s.again} suffix="%" className="font-display text-xl font-bold" />
          <span className="block text-[10px] text-muted">
            bought again
            <br />
            in 90 days
          </span>
        </p>
      </div>

      <div className="space-y-1.5">
        <Stack label="Customers" field="cust" index={index} pick={pick} />
        <Stack label="Revenue" field="rev" index={index} pick={pick} />
      </div>

      <p className="mt-auto truncate font-mono text-[10px] text-muted">
        <span style={{ color: s.color }}>Action ▸</span> {s.action}
      </p>
    </div>
  );
}
