import Reveal from './Reveal';

// Plain section heading over a hairline rule: title on the left, a short intro beside it on wide screens.
export default function Section({ id, title, intro, children, className = '', level = 2 }) {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <section id={id} className={`relative py-16 sm:py-24 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container-page">
        <Reveal className="mb-10 grid gap-3 border-t border-line pt-6 sm:mb-14 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <H id={`${id}-title`} className="font-display text-4xl font-medium tracking-[-0.015em] text-balance sm:text-5xl">
            {title}
          </H>
          {intro && <p className="max-w-xl text-base text-muted text-pretty sm:text-lg lg:pt-2">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
