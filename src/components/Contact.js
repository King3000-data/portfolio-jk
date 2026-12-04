'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { site } from '@/data/content';
import { ArrowUpRight, Check, Copy, Download, GitHub, LinkedIn, Mail } from './Icons';
import Reveal from './Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24" aria-labelledby="contact-title">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-line bg-elev px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
          <div className="pointer-events-none absolute -top-32 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/30 to-accent-2/30 blur-[100px]" />
          <div className="relative">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent sm:text-sm">
              <span className="text-muted">06 /</span> Contact
            </p>
            <h2 id="contact-title" className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              Let&apos;s build something <span className="text-gradient">useful.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted text-pretty sm:text-lg">
              I&apos;m looking for {site.openTo.where.toLowerCase()} roles in data, software and systems. If your team has
              messy data or a manual process that should be a tool, I&apos;d like to hear about it.
            </p>

            <div className="mx-auto mt-6 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Open to · <span className="text-emerald-500 dark:text-emerald-300">{site.openTo.where}</span>
              </p>
              <ul className="mt-3 flex flex-wrap justify-center gap-2" aria-label="Roles I'm open to">
                {site.openTo.roles.map((r) => (
                  <li key={r} className="rounded-full border border-line bg-[var(--bg)]/60 px-3 py-1 text-xs font-medium sm:text-sm">
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-4 font-semibold text-on-accent shadow-[0_10px_40px_-10px_var(--color-accent)] transition hover:-translate-y-0.5"
              >
                <Mail className="size-5" /> Email me
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-[var(--bg)] px-6 py-4 font-mono text-sm transition hover:border-accent"
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'y' : 'n'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                    {copied ? 'Copied!' : site.email}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold">
              <a href={site.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 transition hover:text-accent">
                <LinkedIn className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" />
              </a>
              <a href={site.github} target="_blank" rel="noopener" className="inline-flex items-center gap-2 transition hover:text-accent">
                <GitHub className="size-4" /> GitHub <ArrowUpRight className="size-3.5" />
              </a>
              <a href={site.resume} target="_blank" rel="noopener" className="inline-flex items-center gap-2 transition hover:text-accent">
                <Download className="size-4" /> Resume (PDF)
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
