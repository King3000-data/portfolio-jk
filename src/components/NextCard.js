import { site } from '@/data/content';
import { ArrowUpRight, Mail } from './Icons';

// Closes the project grid with a clear next step instead of an empty slot.
export default function NextCard() {
  return (
    <article className="card relative flex h-full flex-col justify-center gap-8 overflow-hidden p-6 sm:p-8">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-accent/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-accent-2/20 blur-3xl" />
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">Next project</p>
        <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance">
          Could be <span className="text-gradient">yours.</span>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted text-pretty">
          Want the story behind any of these? I&apos;m happy to walk through the code, the trade-offs and what I&apos;d build next.
        </p>
      </div>
      <div className="relative flex flex-wrap gap-2">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-on-accent shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
        >
          <Mail className="size-4" />
          Email me
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-2 text-sm font-semibold text-accent transition-colors hover:border-accent"
        >
          All code on GitHub
          <ArrowUpRight className="size-3" />
        </a>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-2 text-sm font-semibold text-accent transition-colors hover:border-accent"
        >
          Resume
          <ArrowUpRight className="size-3" />
        </a>
      </div>
    </article>
  );
}
