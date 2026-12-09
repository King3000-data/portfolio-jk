import { focusAreas, skills } from '@/data/content';
import { FocusIcons } from './Icons';
import Reveal from './Reveal';
import Section from './Section';
import SkillTag from './SkillTag';

// "What I do": the six kinds of work, then the tools behind them.
const tools = ['Python', 'SQL', 'pandas', 'NumPy', 'DuckDB', 'Power BI', 'Tableau', 'Slate CRM', 'React', 'Next.js', 'Tailwind CSS', 'PowerShell', 'Playwright'];
const known = new Set(skills.flatMap((g) => g.items).concat('Slate CRM'));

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
        <ul className="flex flex-wrap gap-2" aria-label="Tools I use">
          {tools.filter((t) => known.has(t)).map((t) => (
            <li key={t}>
              <SkillTag tag={t} className="block rounded-md border border-line bg-elev px-3 py-1.5 font-mono text-xs" />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
