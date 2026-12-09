import Image from 'next/image';
import Link from 'next/link';
import { featuredProject, projects } from '@/data/content';
import CategoryTag from './CategoryTag';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

// Home page project list: one picture, one line and a link each. The detail lives on each project's page.
const ORDER = ['rfm', 'vantrel', 'covid', 'slate'];
const rest = ORDER.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);

function Thumb({ slug, alt, sizes, priority = false }) {
  return (
    <>
      <Image
        src={`/images/work/${slug}-light.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:hidden"
      />
      <Image
        src={`/images/work/${slug}-dark.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:block"
      />
    </>
  );
}

function More({ children = 'Read more' }) {
  return (
    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition group-hover:text-accent group-hover:decoration-accent">
      {children}
      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

export default function Work({ level = 2 }) {
  const f = featuredProject;
  return (
    <Section
      id="work"
      level={level}
      title="Projects"
      intro="A tool in daily use at work, two analysis projects, a full-stack web app and a CRM build. Each has its own page with the details, demos and code."
    >
      <Reveal>
        <Link
          href={f.page}
          className="card group grid overflow-hidden md:grid-cols-[1fr_1.25fr]"
          aria-label={`${f.name}: ${f.oneLine}`}
        >
          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-xs font-semibold text-accent">Featured · in use for university reporting</p>
            <h3 className="mt-3 font-display text-4xl font-medium tracking-[-0.015em] sm:text-5xl">{f.name}</h3>
            <p className="mt-3 text-muted text-pretty sm:text-lg">{f.oneLine}</p>
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {[
                { value: '13,000+', label: 'lines of Python' },
                { value: '540+', label: 'automated tests' },
                { value: '15×', label: 'faster cleaning' },
              ].map((m) => (
                <div key={m.label} className="border-l border-line pl-3">
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="font-display text-2xl font-medium">{m.value}</dd>
                  <dd className="text-xs text-muted">{m.label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto">
              <More>See it work</More>
            </div>
          </div>
          <div className="relative aspect-[16/10] border-t border-line surface-2 md:aspect-auto md:min-h-[22rem] md:border-t-0 md:border-l">
            <Thumb slug={f.slug} alt={`${f.name} demo`} sizes="(max-width: 768px) 100vw, 640px" priority />
          </div>
        </Link>
      </Reveal>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 2) * 0.06}>
            <Link href={p.page} className="card group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] border-b border-line surface-2">
                <Thumb slug={p.slug} alt={`${p.name} preview`} sizes="(max-width: 640px) 100vw, 560px" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <CategoryTag category={p.category} kind={p.kind} />
                <h3 className="mt-2.5 font-display text-2xl font-medium tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{p.oneLine}</p>
                <div className="mt-auto">
                  <More />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
