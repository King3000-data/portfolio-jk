import Link from 'next/link';
import { education, experience } from '@/data/content';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

// Short work history for the home page; the full version is on /about.
export default function Journey() {
  return (
    <Section id="experience" title="Experience">
      <ul className="border-b border-line">
        {experience.map((job, i) => (
          <Reveal
            as="li"
            key={job.role}
            delay={i * 0.06}
            className="grid gap-1 border-t border-line py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <p className="text-sm text-muted">{job.short}</p>
            <div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-balance">
                {job.role.split(',')[0]}
                <span className="text-muted">, {job.org}</span>
              </h3>
              <p className="mt-2 max-w-3xl text-muted text-pretty">{job.summary}</p>
            </div>
          </Reveal>
        ))}
        <Reveal as="li" className="grid gap-1 border-t border-line py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
          <p className="text-sm text-muted">Education</p>
          <ul className="space-y-1">
            {education.map((e) => (
              <li key={e.degree} className="text-pretty">
                {e.short}
                {e.honor && `, ${e.honor}`}
                <span className="text-muted">
                  {' '}
                  · {e.school}, {e.date.slice(-4)}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </ul>
      <Reveal className="mt-6">
        <Link
          href="/about"
          className="group inline-flex items-center gap-1.5 font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent hover:decoration-accent"
        >
          Full experience, skills and education
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </Section>
  );
}
