'use client';

import Image from 'next/image';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

// Small animated charts drawn from the real numbers in each project's write-up.
const ease = [0.22, 1, 0.36, 1];

function useOnce() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return [ref, inView];
}

function Frame({ title, children, foot }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5 sm:p-6" aria-hidden>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{title}</p>
      {children}
      {foot && <p className="font-mono text-[10px] text-muted">{foot}</p>}
    </div>
  );
}

function HBars({ rows, max, format, colors }) {
  const [ref, inView] = useOnce();
  return (
    <ul ref={ref} className="space-y-2.5">
      {rows.map((r, i) => (
        <li key={r.label} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-2 text-[11px]">
          <span className="truncate font-medium">{r.label}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-[var(--line)]">
            <motion.span
              className={`block h-full origin-left rounded-full ${colors?.[i] ?? 'bg-gradient-to-r from-accent to-accent-2'}`}
              style={{ width: `${(r.value / max) * 100}%` }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}
            />
          </span>
          <span className="font-mono text-muted">{format(r.value)}</span>
        </li>
      ))}
    </ul>
  );
}

export function RfmVisual() {
  // Share of customers vs share of revenue per segment (corrected report).
  const [ref, inView] = useOnce();
  const segs = [
    { label: 'Champions', customers: 19, revenue: 58 },
    { label: 'Loyal', customers: 40, revenue: 33 },
    { label: 'At risk', customers: 42, revenue: 10 },
  ];
  return (
    <Frame title="Share of customers vs share of revenue" foot="4,146 customers · K-Means on RFM features">
      <ul ref={ref} className="space-y-2.5">
        {segs.map((sg, i) => (
          <li key={sg.label} className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-[11px]">
            <span className="font-medium">{sg.label}</span>
            <span className="space-y-1">
              {[
                ['customers', sg.customers, 'bg-[var(--muted)]/50'],
                ['revenue', sg.revenue, 'bg-gradient-to-r from-accent to-accent-2'],
              ].map(([k, v, c]) => (
                <span key={k} className="flex items-center gap-2">
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                    <motion.span
                      className={`block h-full origin-left rounded-full ${c}`}
                      style={{ width: `${v}%` }}
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: 1 } : {}}
                      transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}
                    />
                  </span>
                  <span className="w-16 font-mono text-[10px] text-muted">
                    {v}% {k === 'revenue' ? 'rev' : 'cust'}
                  </span>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function CovidVisual() {
  const [ref, inView] = useOnce();
  const share = 75;
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <Frame title="U.S. COVID-19 deaths by age, 2020–2022" foot="1.09M deaths · ANOVA, Kruskal-Wallis, Wilcoxon, Friedman">
      <div ref={ref} className="flex items-center gap-5">
        <svg viewBox="0 0 90 90" className="size-24 shrink-0 -rotate-90 sm:size-28">
          <circle cx="45" cy="45" r={r} fill="none" stroke="var(--line)" strokeWidth="12" />
          <motion.circle
            cx="45"
            cy="45"
            r={r}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={inView ? { strokeDashoffset: c * (1 - share / 100) } : {}}
            transition={{ duration: 1.4, ease }}
          />
        </svg>
        <ul className="space-y-2 text-[11px]">
          <li className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-accent" />
            <span>
              <b className="font-display text-base">75%</b> aged 65 and older
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[var(--line)] ring-1 ring-[var(--muted)]/40" />
            <span>
              <b className="font-display text-base">25%</b> under 65
            </span>
          </li>
          <li className="pt-1 font-mono text-muted">Pneumonia on 47% of certificates</li>
        </ul>
      </div>
    </Frame>
  );
}

export function CrmVisual() {
  const rows = ['Student search', 'Check-in queue', 'Appointments', 'Advising notes'];
  return (
    <Frame title="Slate Student Success · portals">
      <div className="space-y-2">
        {rows.map((r, i) => (
          <motion.div
            key={r}
            className="flex items-center gap-3 rounded-lg border border-line surface-2 px-3 py-1.5"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
          >
            <span className="size-5 rounded-full bg-gradient-to-br from-accent to-accent-2" />
            <span className="text-[11px] font-medium">{r}</span>
            <motion.span
              className="ml-auto rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[9px] text-emerald-500 dark:text-emerald-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.12 }}
            >
              live
            </motion.span>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

export function WebVisual() {
  return (
    <Frame title="Next.js · Tailwind · Motion">
      <BrowserChrome>
        <div className="space-y-2 p-4">
          <motion.div
            className="h-3 rounded bg-gradient-to-r from-accent to-accent-2"
            animate={{ width: ['40%', '70%', '40%'] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="h-2 w-full rounded bg-[var(--line)]" />
          <div className="h-2 w-5/6 rounded bg-[var(--line)]" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-8 rounded-md bg-[var(--line)]"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
              />
            ))}
          </div>
        </div>
      </BrowserChrome>
    </Frame>
  );
}

function BrowserChrome({ children, url }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line surface-2 shadow-xl">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-rose-400" />
        <span className="size-2 rounded-full bg-amber-400" />
        <span className="size-2 rounded-full bg-emerald-400" />
        {url && <span className="ml-2 truncate font-mono text-[9px] text-muted">{url}</span>}
      </div>
      {children}
    </div>
  );
}

export function ScreenshotVisual({ src, alt, url }) {
  return (
    <div className="flex h-full items-center justify-center p-5 sm:p-6">
      <div className="w-full transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-[1.02]">
        <BrowserChrome url={url}>
          <div className="relative aspect-[16/9]">
            <Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 30vw" className="object-cover object-top" />
          </div>
        </BrowserChrome>
      </div>
    </div>
  );
}

export function StoreVisual() {
  const [ref, inView] = useOnce();
  const bars = [38, 62, 48, 80, 66, 92];
  return (
    <Frame title="Vantrel · store + admin">
      <BrowserChrome url="vantrel · admin">
        <div ref={ref} className="grid grid-cols-[1fr_1.2fr] gap-3 p-3">
          <div className="space-y-1.5">
            <p className="font-display text-sm font-bold tracking-tight">Vantrel</p>
            {['Stores', 'Products', 'Orders'].map((t) => (
              <div key={t} className="rounded-md bg-[var(--line)] px-2 py-1 text-[9px] text-muted">
                {t}
              </div>
            ))}
          </div>
          <div className="flex items-end gap-1 rounded-md border border-line p-2">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 origin-bottom rounded-sm bg-gradient-to-t from-accent to-accent-2"
                style={{ height: `${h}%` }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease }}
              />
            ))}
          </div>
        </div>
      </BrowserChrome>
    </Frame>
  );
}

export const visuals = {
  store: StoreVisual,
  rfm: RfmVisual,
  covid: CovidVisual,
  crm: CrmVisual,
  web: WebVisual,
};
