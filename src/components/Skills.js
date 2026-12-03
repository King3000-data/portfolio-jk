import { skills } from '@/data/content';
import Reveal from './Reveal';
import Section from './Section';

const marquee = ['Python', 'SQL', 'Power BI', 'Tableau', 'pandas', 'DuckDB', 'React', 'Next.js', 'Slate CRM', 'NumPy', 'R', 'SSIS', 'Playwright', 'Excel', 'JavaScript', 'SAS'];

export default function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="The toolkit"
      intro="Languages, platforms and practices I use on real work, not just in coursework."
    >
      <div
        className="relative -mx-5 mb-12 overflow-hidden py-2 sm:-mx-8 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
        aria-hidden
      >
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="rounded-full border border-line bg-elev px-5 py-2.5 font-display text-lg font-semibold whitespace-nowrap sm:text-xl">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.08} className="card spotlight p-6">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span className="size-1.5 rounded-full bg-accent" />
              {g.group}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="cursor-default rounded-lg border border-line px-3 py-1.5 text-sm transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
