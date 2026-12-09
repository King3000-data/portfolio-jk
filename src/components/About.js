import { about, focusAreas } from '@/data/content';
import Reveal from './Reveal';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About" level={1}>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className={`text-pretty ${i === 0 ? 'font-display text-2xl leading-snug text-[var(--fg)] sm:text-[1.7rem]' : ''}`}>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <ul className="divide-y divide-[var(--line)] border-y border-line">
            {about.highlights.map((h) => (
              <li key={h} className="py-3.5 font-medium">
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-14 sm:mt-20">
        <Reveal>
          <h3 className="mb-2 font-display text-2xl font-medium tracking-tight">What I work on</h3>
        </Reveal>
        <dl className="grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06} className="border-t border-line py-5">
              <dt className="font-semibold">{f.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted text-pretty">{f.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
