'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { site } from '@/data/content';
import { ArrowUpRight, Download, GitHub, LinkedIn, Mail } from './Icons';

const ease = [0.22, 1, 0.36, 1];
const item = (d) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease },
});

function Portrait() {
  return (
    <motion.figure
      className="mx-auto w-full max-w-[17rem] sm:max-w-xs lg:mx-0 lg:ml-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease }}
    >
      <div className="overflow-hidden rounded-lg border border-line bg-elev p-1.5">
        <Image
          src="/images/jared-king.webp"
          alt="Portrait of Jared King"
          width={676}
          height={767}
          priority
          sizes="(max-width: 640px) 272px, 320px"
          className="h-auto w-full rounded-md object-cover"
        />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-xs text-muted">
        <span>{site.location}</span>
        <span>U.S. Navy veteran</span>
      </figcaption>
    </motion.figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="container-page grid items-end gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <motion.p {...item(0.05)} className="text-sm text-muted sm:text-base">
            {site.role}, {site.employer}
            <span className="mx-2 text-[var(--line-strong)]">/</span>
            <a href="#contact" className="text-[var(--fg)] underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              Open to {site.openTo.where.toLowerCase()} roles
            </a>
          </motion.p>

          <motion.h1
            {...item(0.12)}
            className="mt-4 font-display text-6xl font-medium leading-[0.95] tracking-[-0.02em] sm:text-8xl xl:text-[7.5rem]"
          >
            Jared King
          </motion.h1>

          <motion.p
            {...item(0.22)}
            className="mt-6 max-w-2xl font-display text-2xl leading-snug text-balance sm:text-[2rem]"
          >
            I&apos;m a data analyst who writes software. Mostly, I turn messy spreadsheets and manual steps into tools
            people <em>use every day</em>.
          </motion.p>

          <motion.p {...item(0.32)} className="mt-5 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
            At Lamar University I built Data Workbench, a 13,000-line Python app our team uses for retention reporting,
            and led the technical build of the Slate CRM portals advisors use every day. Before that, four years in the
            Navy keeping aircraft fueled.
          </motion.p>

          <motion.ul {...item(0.38)} className="mt-6 flex flex-wrap gap-2" aria-label="Credentials">
            {['M.S. in MIS', 'B.B.A. in MIS, Magna Cum Laude', 'U.S. Navy veteran', 'Python · SQL · Slate CRM'].map((b) => (
              <li key={b} className="rounded-md border border-line bg-elev/80 px-3 py-1.5 text-xs font-medium backdrop-blur sm:text-sm">
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.div {...item(0.46)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-md bg-[var(--fg)] px-5 py-3 font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent"
            >
              See my projects
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 font-semibold underline decoration-[var(--line-strong)] decoration-1 underline-offset-[6px] transition hover:decoration-accent"
            >
              Resume (PDF) <Download className="size-4" />
            </a>
            <span className="flex items-center gap-4 text-muted">
              <a href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="transition hover:text-accent">
                <LinkedIn className="size-5" />
              </a>
              <a href={site.github} target="_blank" rel="noopener" aria-label="GitHub" className="transition hover:text-accent">
                <GitHub className="size-5" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email" className="transition hover:text-accent">
                <Mail className="size-5" />
              </a>
            </span>
          </motion.div>
        </div>

        <Portrait />
      </div>
    </section>
  );
}
