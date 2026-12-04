'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { featuredProject, projectAreas, projects } from '@/data/content';
import { PROJECT_EVENT } from '@/lib/links';
import useReducedMotion from '@/lib/useReducedMotion';
import FeaturedProject from './FeaturedProject';
import NextCard from './NextCard';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import Section from './Section';

const ease = [0.22, 1, 0.36, 1];
const count = (id) => (id === 'all' ? projects.length + 1 : [featuredProject, ...projects].filter((p) => p.areas.includes(id)).length);

export default function Projects() {
  const reduce = useReducedMotion();
  const [area, setArea] = useState('all');
  const shown = area === 'all' ? projects : projects.filter((p) => p.areas.includes(area));
  const showFeatured = area === 'all' || featuredProject.areas.includes(area);

  // A link to a hidden project (from the skills explorer) clears the filter first.
  useEffect(() => {
    const onProject = () => setArea('all');
    window.addEventListener(PROJECT_EVENT, onProject);
    return () => window.removeEventListener(PROJECT_EVENT, onProject);
  }, []);

  const t = reduce ? { duration: 0 } : { duration: 0.45, ease };

  return (
    <Section
      id="projects"
      index="01"
      eyebrow="Projects"
      title="Things I've built and shipped"
      intro="Analytics, machine learning, systems and full-stack web. Each one links to the live work, the write-up or the code where it can be public."
    >
      <Reveal className="mb-8 flex flex-wrap items-center gap-2" y={12}>
        <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Filter</span>
        {projectAreas.map((a) => {
          const on = a.id === area;
          return (
            <button
              key={a.id}
              type="button"
              aria-pressed={on}
              onClick={() => setArea(a.id)}
              className={`relative cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                on ? 'border-transparent text-on-accent' : 'border-line text-muted hover:border-accent hover:text-[var(--fg)]'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">
                {a.label} <span className="font-mono text-xs opacity-70">{count(a.id)}</span>
              </span>
            </button>
          );
        })}
      </Reveal>

      <AnimatePresence initial={false}>
        {showFeatured && (
          <motion.div
            key="featured"
            id={`project-${featuredProject.slug}`}
            className="-mx-4 scroll-mt-24 overflow-hidden px-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={t}
          >
            <div className="pb-8">
              <FeaturedProject />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.ul layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, i) => (
            <motion.li
              key={project.slug}
              id={`project-${project.slug}`}
              className="scroll-mt-24"
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={t}
            >
              <Reveal className="h-full" delay={(i % 3) * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            </motion.li>
          ))}
          {area === 'all' && (
            <motion.li
              key="next"
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={t}
            >
              <Reveal className="h-full" delay={0.16}>
                <NextCard />
              </Reveal>
            </motion.li>
          )}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
