import Reveal from './Reveal';

export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative py-16 sm:py-24 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container-page">
        <Reveal className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent sm:text-sm">
            <span className="text-muted">{index} /</span> {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base text-muted text-pretty sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
