'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, GitHub } from '../Icons';
import ThemeToggle from '../ThemeToggle';
import Reveal from '../Reveal';
import { fmt } from './format';

export { fmt };

/** True on phone-width screens, so SVG charts can use a narrower viewBox and stay legible. */
export function useNarrow(query = '(max-width: 640px)') {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return narrow;
}

export function ProjectHeader({ links }) {
  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-[color-mix(in_oklch,var(--bg)_80%,transparent)] backdrop-blur-xl"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link href="/#projects" className="group inline-flex items-center gap-2 text-sm font-semibold">
          <span className="transition-transform group-hover:-translate-x-0.5">←</span>
          <span className="font-display">Jared King</span>
          <span className="hidden text-muted sm:inline">/ Projects</span>
        </Link>
        <div className="flex items-center gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs font-semibold transition hover:border-accent hover:text-accent sm:inline-flex"
            >
              {l.icon === 'github' && <GitHub className="size-3.5" />}
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function Hero({ kind, title, lede, stats, links }) {
  return (
    <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-14">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="container-page">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent sm:text-sm">{kind}</p>
          <h1 className="max-w-4xl font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base text-muted text-pretty sm:text-lg">{lede}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  l.primary
                    ? 'bg-accent text-on-accent hover:opacity-90'
                    : 'border border-line hover:border-accent hover:text-accent'
                }`}
              >
                {l.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-4 sm:p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight text-gradient sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Block({ id, index, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-12 sm:py-16" aria-labelledby={`${id}-title`}>
      <div className="container-page">
        <Reveal className="mb-7 max-w-3xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            <span className="text-muted">{index} /</span> {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="font-display text-2xl font-bold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 text-base text-muted text-pretty">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Panel({ title, subtitle, children, caption, className = '', right }) {
  return (
    <figure className={`card viz min-w-0 p-4 sm:p-6 ${className}`}>
      {(title || right) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <figcaption className="font-display text-base font-bold sm:text-lg">{title}</figcaption>}
            {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
      {caption && <p className="mt-3 text-xs leading-relaxed text-muted">{caption}</p>}
    </figure>
  );
}

export function Segmented({ options, value, onChange, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-line p-0.5 text-xs">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-full px-3 py-1.5 font-semibold transition ${
            value === o.value ? 'bg-accent text-on-accent' : 'text-muted hover:text-[var(--fg)]'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Tooltip positioned inside a relative container; flips left near the right edge. */
export function Tip({ tip }) {
  if (!tip) return null;
  const flip = tip.x > (tip.w ?? 600) * 0.6;
  return (
    <div
      role="status"
      className="pointer-events-none absolute z-10 min-w-36 rounded-lg border border-line bg-elev px-3 py-2 text-xs shadow-lg"
      style={{
        left: tip.x,
        top: tip.y,
        transform: `translate(${flip ? 'calc(-100% - 12px)' : '12px'}, -50%)`,
      }}
    >
      {tip.title && <p className="mb-1 font-semibold">{tip.title}</p>}
      {tip.rows?.map(([k, v]) => (
        <p key={k} className="flex justify-between gap-4">
          <span className="text-muted">{k}</span>
          <span className="font-mono">{v}</span>
        </p>
      ))}
    </div>
  );
}

export function useTip() {
  const [tip, setTip] = useState(null);
  const show = (e, content) => {
    const box = e.currentTarget.ownerSVGElement?.parentElement ?? e.currentTarget.parentElement;
    const r = box.getBoundingClientRect();
    setTip({ ...content, x: e.clientX - r.left, y: e.clientY - r.top, w: r.width });
  };
  return [tip, show, () => setTip(null)];
}

export function Legend({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
      {items.map((it) => (
        <li key={it.label} className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: it.color }} />
          <span>{it.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function DataTable({ columns, rows, caption }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption || 'Data table'}>
      <table className="w-full min-w-[32rem] text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
            {columns.map((c) => (
              <th key={c.key} className={`px-2 py-2 font-semibold ${c.num ? 'text-right' : ''}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {columns.map((c) => (
                <td key={c.key} className={`px-2 py-2 ${c.num ? 'text-right font-mono text-[13px]' : ''}`}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Footer({ source }) {
  return (
    <footer className="mt-10 border-t border-line py-8" style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}>
      <div className="container-page flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          Every number on this page is exported by the project&apos;s own pipeline: <code className="font-mono text-xs">{source}</code>
        </p>
        <Link href="/#projects" className="shrink-0 transition hover:text-accent">
          ← All projects
        </Link>
      </div>
    </footer>
  );
}
