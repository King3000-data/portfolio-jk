import { projectCategories } from '@/data/content';

// One color per project category, used on cards and the filter row so they match.
export const toneClass = {
  cyan: { chip: 'bg-cyan-500/12 text-cyan-700 ring-cyan-500/30 dark:text-cyan-300', dot: 'bg-cyan-500' },
  violet: { chip: 'bg-violet-500/12 text-violet-700 ring-violet-500/30 dark:text-violet-300', dot: 'bg-violet-500' },
  amber: { chip: 'bg-amber-500/12 text-amber-700 ring-amber-500/30 dark:text-amber-300', dot: 'bg-amber-500' },
};

export const categoryOf = (id) => projectCategories.find((c) => c.id === id);

// "Data & ML · Machine learning": the filter it lives under, then what kind of project it is.
export default function CategoryTag({ category, kind, className = '' }) {
  const c = categoryOf(category);
  if (!c) return null;
  const t = toneClass[c.tone];
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold ${className}`}>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 ring-1 ring-inset ${t.chip}`}>
        <span aria-hidden className={`size-1.5 rounded-full ${t.dot}`} />
        {c.label}
      </span>
      {kind && <span className="font-mono uppercase tracking-widest text-muted">{kind}</span>}
    </p>
  );
}
