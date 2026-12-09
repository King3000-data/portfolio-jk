import { site } from '@/data/content';
import { ArrowUpRight, Mail } from './Icons';

// Closes the project grid with a clear next step instead of an empty slot.
export default function NextCard() {
  return (
    <article className="card flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
      <div>
        <h3 className="font-display text-3xl font-medium tracking-tight text-balance">Want the longer version?</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted text-pretty">
          I&apos;m happy to walk through any of these: the code, the trade-offs I made and what I&apos;d change next time.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent"
        >
          <Mail className="size-4" />
          Email me
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent hover:decoration-accent"
        >
          GitHub
          <ArrowUpRight className="size-3" />
        </a>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent hover:decoration-accent"
        >
          Resume
          <ArrowUpRight className="size-3" />
        </a>
      </div>
    </article>
  );
}
