'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useRef, useState } from 'react';
import { experience } from '@/data/content';
import { Anchor, Briefcase, MapPin } from './Icons';
import Reveal from './Reveal';
import Section from './Section';
import SkillTag from './SkillTag';

const PREVIEW = 2;

function Points({ points }) {
  const [open, setOpen] = useState(false);
  const extra = points.length - PREVIEW;
  return (
    <>
      <ul className="mt-5 space-y-3">
        {points.map((p, i) => (
          <li
            key={p}
            className={`gap-3 text-sm leading-relaxed text-muted sm:flex sm:text-base ${i >= PREVIEW && !open ? 'hidden' : 'flex'}`}
          >
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
            <span className="text-pretty">{p}</span>
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-accent sm:hidden"
        >
          {open ? 'Show less' : `Show ${extra} more`}
          <span aria-hidden className={`transition-transform ${open ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </button>
      )}
    </>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      id="experience"
      title="Experience"
    >
      <div ref={ref} className="relative">
        <div className="absolute top-2 bottom-2 left-[23px] hidden w-px bg-[var(--line)] sm:block" />
        <motion.div
          aria-hidden
          className="absolute top-2 bottom-2 left-[23px] hidden w-px origin-top bg-accent sm:block"
          style={{ scaleY }}
        />
        <ol className="space-y-10 sm:space-y-14">
          {experience.map((job, i) => {
            const Icon = i === 0 ? Briefcase : Anchor;
            return (
              <li key={job.role} className="relative sm:pl-20">
                <Reveal className="absolute top-0 left-0 hidden sm:block" y={0}>
                  <span className="relative grid size-10 place-items-center rounded-full border border-line bg-elev text-accent shadow-lg sm:size-12">
                    <Icon className="size-5" />
                  </span>
                </Reveal>
                <Reveal className="card p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-sm text-muted">{job.period}</span>
                    {job.current && (
                      <span className="text-xs font-semibold text-accent">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-balance sm:text-3xl">{job.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
                    <span className="font-semibold text-[var(--fg)]">{job.org}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {job.place}
                    </span>
                  </p>
                  <Points points={job.points} />
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <li key={t}>
                        <SkillTag tag={t} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted" />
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
