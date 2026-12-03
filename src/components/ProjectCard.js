'use client';

import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from './Icons';

function CrmVisual() {
  const rows = ['Check-in queue', 'Advising notes', 'Appointments', 'Student search'];
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-6" aria-hidden>
      {rows.map((r, i) => (
        <motion.div
          key={r}
          className="flex items-center gap-3 rounded-lg border border-line bg-[var(--bg)]/70 px-3 py-2"
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12 }}
        >
          <span className="size-6 rounded-full bg-gradient-to-br from-accent to-accent-2" />
          <span className="text-xs font-medium">{r}</span>
          <span className="ml-auto h-1.5 w-12 rounded-full bg-[var(--line)]">
            <motion.span
              className="block h-full rounded-full bg-accent"
              initial={{ width: 0 }}
              whileInView={{ width: `${40 + i * 15}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.8 }}
            />
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function WebVisual() {
  return (
    <div className="flex h-full items-center justify-center p-6" aria-hidden>
      <div className="w-full max-w-[16rem] overflow-hidden rounded-xl border border-line bg-[var(--bg)]/80 shadow-xl">
        <div className="flex gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-rose-400" />
          <span className="size-2 rounded-full bg-amber-400" />
          <span className="size-2 rounded-full bg-emerald-400" />
        </div>
        <div className="space-y-2 p-4">
          <motion.div className="h-3 w-2/3 rounded bg-gradient-to-r from-accent to-accent-2" animate={{ width: ['40%', '70%', '40%'] }} transition={{ duration: 4, repeat: Infinity }} />
          <div className="h-2 w-full rounded bg-[var(--line)]" />
          <div className="h-2 w-5/6 rounded bg-[var(--line)]" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-10 rounded-md bg-[var(--line)]"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const visuals = { crm: CrmVisual, web: WebVisual };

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
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          Visual && <Visual />
        )}
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 font-mono text-[11px] text-white backdrop-blur">
          {project.kind}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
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
