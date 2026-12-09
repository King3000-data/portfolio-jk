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
        <Reveal className="relative overflow-hidden border-t border-line pt-10 sm:pt-14">
          <div className="relative">
            <h2 id="contact-title" className="max-w-3xl font-display text-5xl font-medium tracking-[-0.02em] text-balance sm:text-7xl">
              Get in touch
            </h2>
            <p className="mt-5 max-w-xl text-muted text-pretty sm:text-lg">
              I&apos;m looking for {site.openTo.where.toLowerCase()} roles in data and software. If your team has
              messy data or a manual process that should be a tool, I&apos;d like to hear about it.
            </p>

            <div className="mt-6 max-w-2xl">
              <p className="text-sm text-muted">Roles I&apos;m open to, {site.openTo.where.toLowerCase()}:</p>
              <dl className="mt-2 grid gap-1.5">
                {site.openTo.tracks.map((t) => (
                  <div key={t.label} className="flex flex-wrap items-baseline gap-x-3">
                    <dt className="w-20 shrink-0 font-mono text-xs tracking-wide text-muted uppercase">{t.label}</dt>
                    <dd className="font-medium">{t.roles.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-[var(--fg)] px-6 py-3.5 font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent"
              >
                <Mail className="size-5" /> Email me
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-line-strong px-5 py-3.5 font-mono text-sm transition hover:border-accent"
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
                    {copied ? 'Copied' : site.email}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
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
