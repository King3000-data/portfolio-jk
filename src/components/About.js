import { about, focusAreas } from '@/data/content';
import { Check, FocusIcons } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Analyst by title. <span className="text-gradient">Builder by habit.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-pretty">{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <ul className="card spotlight space-y-4 p-6 sm:p-8">
            {about.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <Check className="size-3.5" />
                </span>
                <span className="font-medium">{h}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-16 sm:mt-20">
        <Reveal>
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted sm:text-sm">What I work on</h3>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((f, i) => {
            const Icon = FocusIcons[f.icon];
            return (
              <Reveal as="li" key={f.title} delay={(i % 3) * 0.08} className="card spotlight group p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
                <span className="mb-4 grid size-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="size-5" />
                </span>
                <h4 className="font-display text-lg font-semibold">{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
