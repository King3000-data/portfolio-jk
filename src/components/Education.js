import { education } from '@/data/content';
import { Cap } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title="Degrees">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1} className="card spotlight relative overflow-hidden p-6 sm:p-8">
            <span className="pointer-events-none absolute -right-6 -bottom-8 font-display text-[7rem] leading-none font-bold text-[var(--line)] select-none sm:text-[9rem]" aria-hidden>
              {e.date.slice(-4)}
            </span>
            <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
              <Cap className="size-6" />
            </span>
            <p className="mt-5 font-mono text-sm text-accent">{e.date}</p>
            <h3 className="mt-2 font-display text-xl font-bold text-balance sm:text-2xl">{e.degree}</h3>
            <p className="mt-1 text-muted">{e.school}</p>
            {e.honor && (
              <p className="mt-4 inline-flex rounded-full bg-accent-3/15 px-3 py-1 text-sm font-semibold text-amber-600 dark:text-accent-3">
                {e.honor}
              </p>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
