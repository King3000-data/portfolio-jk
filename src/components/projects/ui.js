'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, GitHub } from '../Icons';
import LiveBackground from '../LiveBackground';
import Nav from '../Nav';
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

// Project pages share the site header and moving background; `links` is kept for older callers and shown in the page hero instead.
export function ProjectHeader() {
  return (
    <>
      <LiveBackground />
      <Nav />
    </>
  );
}

export function Hero({ kind, title, lede, stats = [], links = [], children }) {
  return (
    <section className="relative pt-28 pb-10 sm:pt-36 sm:pb-14">
      <div className="container-page">
        <Reveal>
          <Link href="/projects" className="text-sm text-muted transition hover:text-accent">
            ← All projects
          </Link>
          <p className="mt-6 text-sm font-medium text-accent">{kind}</p>
          <h1 className="mt-2 max-w-4xl font-display text-5xl font-medium tracking-[-0.02em] text-balance sm:text-7xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted text-pretty sm:text-xl">{lede}</p>
          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {links.map((l, i) => {
                const first = i === 0;
                const ext = !l.href.startsWith('/') || l.href.endsWith('.pdf');
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    target={ext ? '_blank' : undefined}
                    rel={ext ? 'noopener' : undefined}
                    className={
                      first
                        ? 'inline-flex items-center gap-1.5 rounded-md bg-[var(--fg)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent'
                        : 'inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent hover:decoration-accent'
                    }
                  >
                    {l.icon === 'github' && <GitHub className="size-4" />}
                    {l.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                );
              })}
            </div>
          )}
          {children}
        </Reveal>
        {stats.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-muted text-pretty">{s.label}</dt>
                  <dd className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// `index` and `eyebrow` are accepted for older callers but no longer shown.
export function Block({ id, index, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-12 sm:py-16" aria-labelledby={`${id}-title`}>
      <div className="container-page">
        <Reveal className="mb-8 max-w-3xl">
          <h2 id={`${id}-title`} className="font-display text-3xl font-medium tracking-[-0.015em] text-balance sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 text-base leading-relaxed text-muted text-pretty sm:text-lg">{intro}</p>}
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
            {title && <figcaption className="font-display text-lg font-medium sm:text-xl">{title}</figcaption>}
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
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-md border border-line p-0.5 text-xs">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded px-3 py-1.5 font-semibold transition ${
            value === o.value ? 'bg-[var(--fg)] text-[var(--bg)]' : 'text-muted hover:text-[var(--fg)]'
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

export function Footer({ source, note }) {
  return (
    <footer className="mt-10 border-t border-line py-8" style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}>
      <div className="container-page flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {source ? (
            <>
              Every number on this page is exported by the project&apos;s own pipeline:{' '}
              <code className="font-mono text-xs">{source}</code>
            </>
          ) : (
            note
          )}
        </p>
        <Link href="/projects" className="shrink-0 transition hover:text-accent">
          ← All projects
        </Link>
      </div>
    </footer>
  );
}
