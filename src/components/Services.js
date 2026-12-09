import { focusAreas, skills } from '@/data/content';
import Link from 'next/link';
import { ArrowUpRight, FocusIcons } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

// "What I do": the six kinds of work. The full skill list lives on the About page.

export default function Services() {
  return (
    <Section
      id="what-i-do"
      title="What I do"
      intro="Most of my work sits where data meets software: getting data right, building the tool around it, and making sure people can use the result."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((f, i) => {
          const Icon = FocusIcons[f.icon];
          return (
            <Reveal
              as="li"
              key={f.title}
              delay={(i % 3) * 0.07}
              className="card group p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-accent/12 text-accent transition-transform duration-300 group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-medium tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{f.body}</p>
            </Reveal>
          );
        })}
      </ul>
      <Reveal className="mt-8">
        <Link href="/about#skills" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          See all {skills.reduce((n, g) => n + g.items.length, 0)} skills and where I&rsquo;ve used them
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </Section>
  );
}
