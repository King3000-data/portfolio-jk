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
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative h-64 overflow-hidden border-b border-line surface-2">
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
        <h3 className="font-display text-2xl font-medium tracking-tight">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>

        {project.stats ? (
          <dl className="mt-5 grid grid-cols-3 gap-2">
            {project.stats.map((s) => (
              <div key={s.label} className="border-l border-line pl-2.5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-xl leading-none font-medium sm:text-2xl">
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
              <SkillTag tag={t} className="block rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted" />
            </li>
          ))}
        </ul>

        {primary ? (
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
            <a
              href={primary.href}
              target={external(primary.href) ? '_blank' : undefined}
              rel={external(primary.href) ? 'noopener' : undefined}
              className="group/cta inline-flex items-center gap-1.5 rounded-md bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent"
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
                className="inline-flex items-center gap-1 py-2 text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent hover:decoration-accent"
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
