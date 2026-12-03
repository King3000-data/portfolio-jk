'use client';

import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from './Icons';
import { ScreenshotVisual, visuals } from './ProjectVisuals';

export default function ProjectCard({ project }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  const Visual = project.visual ? visuals[project.visual] : null;

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      className="card spotlight group flex h-full flex-col overflow-hidden transition-colors hover:border-accent/40 [transform-style:preserve-3d]"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-gradient-to-br from-accent/10 via-transparent to-accent-2/10">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 30vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : project.image ? (
          <ScreenshotVisual src={project.image} alt={`${project.name} storefront`} url={project.imageUrl} />
        ) : (
          Visual && <Visual />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-accent">{project.kind}</p>
        <h3 className="font-display text-xl font-bold">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>
        {project.finding && (
          <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-pretty">
            <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-widest text-accent">Result</span>
            {project.finding}
          </p>
        )}
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full bg-[var(--line)] px-2.5 py-0.5 font-mono text-[11px]">
              {t}
            </li>
          ))}
        </ul>
        {project.links.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="group/link inline-flex items-center gap-1 text-sm font-semibold text-accent"
              >
                {l.label}
                <ArrowUpRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ))}
          </div>
        ) : (
          project.note && <p className="mt-5 border-t border-line pt-4 text-xs text-muted">{project.note}</p>
        )}
      </div>
    </motion.article>
  );
}
