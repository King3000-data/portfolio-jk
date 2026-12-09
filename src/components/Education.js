import { education } from '@/data/content';
import Reveal from './Reveal';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="border-b border-line">
        {education.map((e, i) => (
          <Reveal
            as="li"
            key={e.degree}
            delay={i * 0.06}
            className="grid gap-1 border-t border-line py-6 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-8"
          >
            <p className="text-sm text-muted">{e.date}</p>
            <div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-balance">{e.degree}</h3>
              <p className="mt-1 text-muted">{e.school}</p>
            </div>
            {e.honor && <p className="text-sm font-semibold text-accent sm:text-right">{e.honor}</p>}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
