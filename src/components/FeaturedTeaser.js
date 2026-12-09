import Image from 'next/image';
import Link from 'next/link';
import { featuredProject as f, projects } from '@/data/content';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

// One project up front on the home page, then a clear way to the rest.
export default function FeaturedTeaser() {
  return (
    <Section
      id="featured"
      title="Featured project"
      intro={`The tool I'm proudest of, plus ${projects.length} more projects on the Projects page.`}
    >
      <Reveal>
        <Link href={f.page} className="card group grid overflow-hidden md:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-xs font-semibold text-accent">In use for university reporting</p>
            <h3 className="mt-3 font-display text-4xl font-medium tracking-[-0.015em] sm:text-5xl">{f.name}</h3>
            <p className="mt-3 text-muted text-pretty sm:text-lg">{f.oneLine}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 self-start rounded-md bg-[var(--fg)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)] transition group-hover:bg-accent group-hover:text-on-accent">
              See it work <ArrowUpRight className="size-3.5" />
            </span>
          </div>
          <div className="relative aspect-[16/10] border-t border-line surface-2 md:aspect-auto md:min-h-[22rem] md:border-t-0 md:border-l">
            <Image src={`/images/work/${f.slug}-light.webp`} alt={`${f.name} demo`} fill sizes="(max-width: 768px) 100vw, 640px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:hidden" />
            <Image src={`/images/work/${f.slug}-dark.webp`} alt={`${f.name} demo`} fill sizes="(max-width: 768px) 100vw, 640px" className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:block" />
          </div>
        </Link>
      </Reveal>
      <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-elev/70 p-5 backdrop-blur">
        <p className="text-pretty">
          <span className="font-semibold">Also:</span>{' '}
          <span className="text-muted">{projects.map((p) => p.name.split(':')[0]).join(' · ')}</span>
        </p>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent hover:decoration-accent"
        >
          All projects <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </Section>
  );
}
