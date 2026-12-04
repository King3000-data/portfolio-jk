'use client';

import CategoryTag from './CategoryTag';
import CountUp from './CountUp';
import { ArrowUpRight } from './Icons';
import { ScreenshotVisual, visuals } from './ProjectVisuals';
import SkillTag from './SkillTag';
import VantrelGallery from './VantrelGallery';

const external = (href) => !href.startsWith('/projects/');

export default function ProjectCard({ project }) {
  const Visual = project.visual ? visuals[project.visual] : null;
  const [primary, ...more] = project.links;

  return (
    <article className="card spotlight glow-border group flex h-full flex-col overflow-hidden transition-colors hover:border-accent/40">
      <div className="relative h-64 overflow-hidden border-b border-line bg-gradient-to-br from-accent/10 via-transparent to-accent-2/10">
        {project.gallery === 'vantrel' ? (
          <VantrelGallery />
        ) : project.image ? (
          <ScreenshotVisual src={project.image} alt={`${project.name} storefront`} url={project.imageUrl} />
        ) : (
          Visual && <Visual />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <CategoryTag category={project.category} kind={project.kind} className="mb-2.5" />
        <h3 className="font-display text-xl font-bold">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>

        {project.stats ? (
          <dl className="mt-5 grid grid-cols-3 gap-2">
            {project.stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-[var(--bg)]/60 px-2.5 py-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-lg leading-none font-bold sm:text-xl">
                  <span className="text-gradient">
                    {s.text ?? <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} duration={1.6} />}
                  </span>
                </dd>
                <dd aria-hidden className="mt-1.5 text-[10.5px] leading-snug text-muted text-pretty">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          project.finding && (
            <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-pretty">
              <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-widest text-accent">Result</span>
              {project.finding}
            </p>
          )
        )}

        <ul className="flex flex-wrap gap-1.5 py-5">
          {project.stack.map((t) => (
            <li key={t}>
              <SkillTag tag={t} className="block rounded-full border border-transparent bg-[var(--line)] px-2.5 py-0.5 font-mono text-[11px]" />
            </li>
          ))}
        </ul>

        {primary ? (
          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <a
              href={primary.href}
              target={external(primary.href) ? '_blank' : undefined}
              rel={external(primary.href) ? 'noopener' : undefined}
              className="group/cta inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-on-accent shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
            >
              {primary.label}
              <ArrowUpRight className="size-3.5 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </a>
            {more.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target={external(l.href) ? '_blank' : undefined}
                rel={external(l.href) ? 'noopener' : undefined}
                className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-2 text-sm font-semibold text-accent transition-colors hover:border-accent"
              >
                {l.label}
                <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>
        ) : (
          project.note && <p className="mt-auto border-t border-line pt-4 text-xs text-muted">{project.note}</p>
        )}
      </div>
    </article>
  );
}
