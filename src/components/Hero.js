'use client';

import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { heroWords, site } from '@/data/content';
import NetworkCanvas from './NetworkCanvas';
import Typewriter from './Typewriter';
import { ArrowDown, ArrowUpRight, Download, GitHub, LinkedIn, MapPin } from './Icons';
import useReducedMotion from '@/lib/useReducedMotion';

const ease = [0.22, 1, 0.36, 1];
const item = (d) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease },
});

const chips = [
  { text: '540+ tests passing', dot: 'bg-emerald-400', pos: 'left-[-6%] top-[12%] sm:left-[-14%]', delay: 0.9 },
  { text: '3 min → 12 s', dot: 'bg-accent-3', pos: 'right-[-4%] top-[44%] sm:right-[-12%]', delay: 1.05 },
  { text: 'AUC · calibration · fairness', dot: 'bg-accent-2', pos: 'left-[2%] bottom-[6%] sm:left-[-10%]', delay: 1.2 },
];

function Portrait() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm [perspective:1000px]"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
        <div className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-accent/50 via-accent-2/40 to-accent-3/40 opacity-70 blur-2xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 p-2 shadow-2xl">
          <Image
            src="/images/jared-king.webp"
            alt="Portrait of Jared King"
            width={676}
            height={767}
            priority
            sizes="(max-width: 640px) 304px, 384px"
            className="h-auto w-full rounded-[1.6rem] object-cover"
          />
          <div className="pointer-events-none absolute inset-2 rounded-[1.6rem] bg-[radial-gradient(120%_80%_at_50%_0%,transparent_55%,rgba(2,6,23,0.55))] ring-1 ring-inset ring-white/10" />
        </div>
        {chips.map((c) => (
          <motion.div
            key={c.text}
            className={`absolute ${c.pos} [transform:translateZ(40px)]`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: c.delay, ease }}
          >
            <div className="flex animate-float items-center gap-2 whitespace-nowrap rounded-full border border-line bg-[color-mix(in_oklch,var(--bg-elev)_88%,transparent)] px-3 py-1.5 font-mono text-[11px] shadow-lg backdrop-blur-md sm:text-xs">
              <span className={`size-2 rounded-full ${c.dot}`} />
              {c.text}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28">
      <div className="absolute inset-0 -z-10 grid-bg" />
      <div className="absolute inset-0 -z-10">
        <NetworkCanvas />
      </div>
      

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="min-w-0 text-center lg:text-left">
          <motion.p
            {...item(0.05)}
            className="mx-auto mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-elev/60 px-3.5 py-1.5 text-xs font-medium backdrop-blur sm:text-sm lg:mx-0"
          >
            <span className="relative flex size-2.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">
              {site.role} · <span className="text-muted">{site.employer}</span>
            </span>
          </motion.p>

          <motion.h1
            {...item(0.15)}
            className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl"
          >
            Jared <span className="text-gradient">King</span>
          </motion.h1>

          <motion.p {...item(0.28)} className="mt-5 font-display text-2xl font-medium sm:text-3xl">
            I build{' '}
            <Typewriter words={heroWords} className="text-accent" />
          </motion.p>

          <motion.p
            {...item(0.4)}
            className="mx-auto mt-6 max-w-xl text-base text-muted text-pretty sm:text-lg lg:mx-0"
          >
            Data analyst and developer working across analytics, software, machine learning and
            systems. I wrote a 13,000-line Python app that a university uses for retention
            reporting, led a CRM build from requirements to launch, and spent four years keeping
            Navy aircraft fueled.
          </motion.p>

          <motion.div
            {...item(0.52)}
            className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 font-semibold text-on-accent shadow-[0_10px_40px_-10px_var(--color-accent)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-10px_var(--color-accent)]"
            >
              See my work
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-elev/60 px-6 py-3.5 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-accent"
            >
              Download resume <Download className="size-4" />
            </a>
          </motion.div>

          <motion.div
            {...item(0.64)}
            className="mt-8 flex items-center justify-center gap-5 text-muted lg:justify-start"
          >
            <a href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="transition hover:-translate-y-0.5 hover:text-accent">
              <LinkedIn className="size-5" />
            </a>
            <a href={site.github} target="_blank" rel="noopener" aria-label="GitHub" className="transition hover:-translate-y-0.5 hover:text-accent">
              <GitHub className="size-5" />
            </a>
            <span className="h-4 w-px bg-[var(--line)]" />
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin className="size-4" /> {site.location}
            </span>
            <a href="#contact" className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-400/25 dark:text-emerald-300">
              Open to {site.openTo.where.toLowerCase()}
            </a>
          </motion.div>
        </div>

        <Portrait />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-accent sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  );
}
