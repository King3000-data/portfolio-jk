'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { experience } from '@/data/content';
import { Anchor, Briefcase, MapPin } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Where I've done the work"
      intro="From fuel samples to student records, the job has always been the same: get the data right, then make it useful."
    >
      <div ref={ref} className="relative">
        <div className="absolute top-2 bottom-2 left-[19px] w-px bg-[var(--line)] sm:left-[23px]" />
        <motion.div
          aria-hidden
          className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-3 sm:left-[23px]"
          style={{ scaleY }}
        />
        <ol className="space-y-10 sm:space-y-14">
          {experience.map((job, i) => {
            const Icon = i === 0 ? Briefcase : Anchor;
            return (
              <li key={job.role} className="relative pl-14 sm:pl-20">
                <Reveal className="absolute top-0 left-0" y={0}>
                  <span className="relative grid size-10 place-items-center rounded-full border border-line bg-elev text-accent shadow-lg sm:size-12">
                    {job.current && <span className="absolute inset-0 animate-ping rounded-full border border-accent/50" />}
                    <Icon className="size-5" />
                  </span>
                </Reveal>
                <Reveal className="card spotlight p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-mono text-xs text-accent sm:text-sm">{job.period}</span>
                    {job.current && (
                      <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-500 dark:text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-balance sm:text-2xl">{job.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-muted">
                    <span className="font-semibold text-[var(--fg)]">{job.org}</span>
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {job.place}
                    </span>
                  </p>
                  <ul className="mt-5 space-y-3">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="text-pretty">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
