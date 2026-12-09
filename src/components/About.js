import { about } from '@/data/content';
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

    </Section>
  );
}
