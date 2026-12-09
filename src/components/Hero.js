import Link from 'next/link';
import { site } from '@/data/content';
import { ArrowUpRight, Download, GitHub, LinkedIn, Mail } from './Icons';
import css from './Hero.module.css';
import Stats from './Stats';

// Staggered CSS entrance: runs as soon as the HTML paints, with no wait for JavaScript.
const item = (d, className = '') => ({ className: `${css.rise} ${className}`, style: { animationDelay: `${d}s` } });

export default function Hero() {
  return (
    <section id="top" className="relative isolate pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="container-page grid items-end gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <p {...item(0.05, 'text-sm text-muted sm:text-base')}>
            {site.role}, {site.employer}
            <span className="mx-2 text-[var(--line-strong)]">/</span>
            <a href="#contact" className="whitespace-nowrap text-[var(--fg)] underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              Open to {site.openTo.where.toLowerCase()} roles
            </a>
          </p>

          <h1 {...item(0.12, 'mt-4 font-display text-6xl font-medium leading-[0.95] tracking-[-0.02em] sm:text-8xl xl:text-[7.5rem]')}>
            Jared King
          </h1>

          <p {...item(0.22, 'mt-6 max-w-2xl font-display text-2xl leading-snug text-balance sm:text-[2rem]')}>
            I&apos;m a data analyst who writes software. Mostly, I turn messy spreadsheets and manual steps into tools
            people <em>use every day</em>.
          </p>

          <p {...item(0.32, 'mt-5 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg')}>
            At Lamar University I built Data Workbench, the Python app our retention reporting runs on, with 540+ tests
            and results checked against the old scripts. I also led the technical build of our Slate CRM advising portals.
            Before that: four years in the Navy keeping aircraft fueled, then a B.B.A. and M.S. in MIS.
          </p>

          <ul {...item(0.38, 'mt-6 flex flex-wrap gap-2')} aria-label="Credentials">
            {['M.S. in MIS', 'B.B.A. in MIS, Magna Cum Laude', 'U.S. Navy veteran', 'Python · SQL · Slate CRM'].map((b) => (
              <li key={b} className="rounded-md border border-line bg-elev/80 px-3 py-1.5 text-xs font-medium backdrop-blur sm:text-sm">
                {b}
              </li>
            ))}
          </ul>

          <div {...item(0.46, 'mt-8 flex flex-wrap items-center gap-x-6 gap-y-4')}>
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
            <span className="flex items-center gap-1 text-muted">
              <a href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-md transition hover:text-accent">
                <LinkedIn className="size-5" />
              </a>
              <a href={site.github} target="_blank" rel="noopener" aria-label="GitHub" className="grid size-10 place-items-center rounded-md transition hover:text-accent">
                <GitHub className="size-5" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email" className="grid size-10 place-items-center rounded-md transition hover:text-accent">
                <Mail className="size-5" />
              </a>
            </span>
          </div>
        </div>

        <Stats {...item(0.5)} />
      </div>
    </section>
  );
}
