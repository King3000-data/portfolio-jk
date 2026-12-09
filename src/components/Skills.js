'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { proofSources, skillProof, skills } from '@/data/content';
import { SKILL_EVENT, followHash } from '@/lib/links';
import useReducedMotion from '@/lib/useReducedMotion';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import Section from './Section';
import SkillWeb from './SkillWeb';

const ease = [0.22, 1, 0.36, 1];
const groupOf = Object.fromEntries(skills.flatMap((g) => g.items.map((s) => [s, g.group])));

function Proof({ skill }) {
  const proof = skillProof[skill] ?? [];
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{groupOf[skill]}</p>
      <h3 className="mt-1 font-display text-3xl font-medium tracking-tight">{skill}</h3>
      <p className="mt-1 text-sm text-muted">
        {proof.length > 0
          ? `Used in ${proof.length} ${proof.length === 1 ? 'place' : 'places'} you can see on this site.`
          : 'On my resume, without a public project here yet. Happy to walk through how I use it.'}
      </p>
      {proof.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {proof.map(([key, how], i) => {
            const src = proofSources[key];
            // Links within this page scroll smoothly.
            const local = src.href;
            const inPage = local.startsWith('#');
            const ext = src.href.startsWith('http');
            return (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 + i * 0.06, ease }}
              >
                <a
                  href={src.href}
                  target={ext ? '_blank' : undefined}
                  rel={ext ? 'noopener' : undefined}
                  onClick={
                    inPage
                      ? (e) => {
                          e.preventDefault();
                          followHash(local);
                        }
                      : undefined
                  }
                  className="group/proof flex items-start gap-3 rounded-lg border border-line bg-[var(--bg)] px-4 py-3 transition-colors hover:border-accent/60"
                >
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-semibold">{src.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{src.kind}</span>
                    </span>
                    <span className="mt-0.5 block text-sm text-muted text-pretty">{how}</span>
                  </span>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-accent transition-transform group-hover/proof:translate-x-0.5 group-hover/proof:-translate-y-0.5" />
                </a>
              </motion.li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function Skills() {
  const reduce = useReducedMotion();
  const [group, setGroup] = useState(skills[0].group);
  const [skill, setSkill] = useState('Python');
  const panelRef = useRef(null);
  const items = skills.find((g) => g.group === group).items;

  // Tags elsewhere (experience, project stacks) open a skill here, and so does a link
  // from another page such as /about?skill=Python#skills.
  useEffect(() => {
    const open = (name) => {
      if (!groupOf[name]) return;
      setGroup(groupOf[name]);
      setSkill(name);
    };
    const onSkill = (e) => open(e.detail);
    window.addEventListener(SKILL_EVENT, onSkill);
    const want = new URLSearchParams(window.location.search).get('skill');
    const raf = want ? requestAnimationFrame(() => open(want)) : 0;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(SKILL_EVENT, onSkill);
    };
  }, []);

  const pick = (s) => {
    setSkill(s);
    // On narrow screens the panel sits below the list, so bring it into view.
    const el = panelRef.current;
    if (el && window.matchMedia('(max-width: 1023px)').matches) {
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.75) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
  };

  return (
    <Section
      id="skills"
      title="Skills"
      intro="Grouped the way a resume reads. Pick an area, then a skill, to see where I've used it, with links to the project or role."
    >
      <Reveal className="grid gap-5 lg:grid-cols-[1.55fr_1fr] lg:items-start">
        <div className="card hidden p-2 lg:block">
          <SkillWeb group={group} skill={skill} onGroup={setGroup} onSkill={pick} />
          <p className="mt-1 text-center text-xs text-muted">Bright dots have a project or role on this site to back them up.</p>
        </div>
        <div className="card p-5 sm:p-6 lg:hidden">
          <div role="tablist" aria-label="Skill groups" className="flex flex-wrap gap-1.5">
            {skills.map((g) => {
              const on = g.group === group;
              return (
                <button
                  key={g.group}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="skills-list"
                  onClick={() => setGroup(g.group)}
                  className={`relative shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                    on ? 'text-[var(--bg)]' : 'text-muted hover:text-[var(--fg)]'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-md bg-[var(--fg)]"
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{g.group}</span>
                </button>
              );
            })}
          </div>

          <div id="skills-list" role="tabpanel" aria-label={group}>
            <ul className="mt-5 flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {items.map((s, i) => {
                  const n = skillProof[s]?.length ?? 0;
                  const on = s === skill;
                  return (
                    <motion.li
                      key={s}
                      layout={!reduce}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : i * 0.02 }}
                    >
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => pick(s)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition duration-200 hover:-translate-y-0.5 ${
                          on ? 'border-accent bg-accent/15 text-accent' : 'border-line hover:border-accent hover:text-accent'
                        }`}
                      >
                        {s}
                        {n > 0 && (
                          <span className="grid min-w-4 place-items-center rounded-full bg-[var(--line)] px-1 font-mono text-[10px] leading-4 text-muted">
                            {n}
                          </span>
                        )}
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </div>
          <p className="mt-5 font-mono text-[11px] text-muted">The number on a skill is how many places on this site show it in use.</p>
        </div>

        <div ref={panelRef} className="card relative overflow-hidden p-5 sm:p-7 lg:min-h-[22rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={skill}
              className="relative"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
              transition={{ duration: reduce ? 0.1 : 0.3, ease }}
            >
              <Proof skill={skill} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
