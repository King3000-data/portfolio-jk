'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { featuredProject, projectCategories, projects } from '@/data/content';
import useReducedMotion from '@/lib/useReducedMotion';
import { toneClass } from './CategoryTag';
import CategoryTag from './CategoryTag';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

// The Projects page: filters by category, then one picture, one line and a link per project.
// Cards are grouped in filter order so "All" reads category by category.
const order = (p) => projectCategories.findIndex((c) => c.id === p.category);
const rest = [...projects].sort((a, b) => order(a) - order(b));
const all = [featuredProject, ...projects];
const filters = [{ id: 'all', label: 'All', blurb: 'Every project, featured build first.' }, ...projectCategories];
const count = (id) => (id === 'all' ? all.length : all.filter((p) => p.category === id).length);
const ease = [0.22, 1, 0.36, 1];

function Thumb({ slug, alt, sizes, priority = false }) {
  return (
    <>
      <Image
        src={`/images/work/${slug}-light.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:hidden"
      />
      <Image
        src={`/images/work/${slug}-dark.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:block"
      />
    </>
  );
}

function More({ children = 'Read more' }) {
  return (
    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition group-hover:text-accent group-hover:decoration-accent">
      {children}
      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

export default function Work({ level = 2 }) {
  // Card titles sit one level under the section title, so headings never skip a level.
  const CardH = level === 1 ? 'h2' : 'h3';
  const f = featuredProject;
  const reduce = useReducedMotion();
  const [area, setArea] = useState('all');
  const shown = area === 'all' ? rest : rest.filter((p) => p.category === area);
  const showFeatured = area === 'all' || f.category === area;
  const current = filters.find((x) => x.id === area);
  const t = reduce ? { duration: 0 } : { duration: 0.4, ease };
  return (
    <Section
      id="work"
      level={level}
      title="Projects"
      intro="A tool in daily use at work, two analysis projects, a full-stack web app and a CRM build. Each has its own page with the details, demos and code."
    >
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
          {filters.map((x) => {
            const on = x.id === area;
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                onClick={() => setArea(x.id)}
                className={`relative cursor-pointer rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                  on
                    ? 'border-transparent text-[var(--bg)]'
                    : 'border-line bg-elev/70 text-muted backdrop-blur hover:border-accent hover:text-[var(--fg)]'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-md bg-[var(--fg)]"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative inline-flex items-center gap-1.5">
                  {x.tone && <span aria-hidden className={`size-1.5 rounded-full ${toneClass[x.tone].dot}`} />}
                  {x.label} <span className="font-mono text-xs opacity-70">{count(x.id)}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {current.blurb}
        </p>
      </div>

      <AnimatePresence initial={false}>
        {showFeatured && (
          <motion.div
            key="featured"
            className="overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={t}
          >
            <Reveal className="pb-6">
              <Link
                href={f.page}
                className="card group grid overflow-hidden md:grid-cols-[1fr_1.25fr]"
              >
                <div className="flex flex-col p-6 sm:p-8">
                  <p className="text-xs font-semibold text-accent">Featured · in use for university reporting</p>
                  <CardH className="mt-3 font-display text-4xl font-medium tracking-[-0.015em] sm:text-5xl">{f.name}</CardH>
                  <p className="mt-3 text-muted text-pretty sm:text-lg">{f.oneLine}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { value: '15×', label: 'faster cleaning' },
                      { value: '540+', label: 'automated tests' },
                      { value: '5-fold', label: 'cross-validated model' },
                    ].map((m) => (
                      <div key={m.label} className="border-l border-line pl-3">
                        <dt className="sr-only">{m.label}</dt>
                        <dd className="font-display text-2xl font-medium">{m.value}</dd>
                        <dd className="text-xs text-muted">{m.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto">
                    <More>See it work</More>
                  </div>
                </div>
                <div className="relative aspect-[16/10] border-t border-line surface-2 md:aspect-auto md:min-h-[22rem] md:border-t-0 md:border-l">
                  <Thumb slug={f.slug} alt={`${f.name} demo`} sizes="(max-width: 768px) 100vw, 640px" priority />
                </div>
              </Link>
            </Reveal>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.ul layout={!reduce} className="grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={t}
            >
              <Link href={p.page} className="card group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] border-b border-line surface-2">
                  <Thumb slug={p.slug} alt={`${p.name} preview`} sizes="(max-width: 640px) 100vw, 560px" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <CategoryTag category={p.category} kind={p.kind} />
                  <CardH className="mt-2.5 font-display text-2xl font-medium tracking-tight">{p.name}</CardH>
                  <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{p.oneLine}</p>
                  <div className="mt-auto">
                    <More />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
