import { projectCategories } from '@/data/content';

// One color per project category, used on cards and the filter row so they match.
// Kept quiet on purpose: a colored dot and plain text, no tinted pills.
export const toneClass = {
  cyan: { chip: 'text-[var(--fg)]', dot: 'bg-accent' },
  violet: { chip: 'text-[var(--fg)]', dot: 'bg-accent-2' },
  amber: { chip: 'text-[var(--fg)]', dot: 'bg-accent-3' },
};

export const categoryOf = (id) => projectCategories.find((c) => c.id === id);

// "Data & ML · Machine learning": the filter it lives under, then what kind of project it is.
export default function CategoryTag({ category, kind, className = '' }) {
  const c = categoryOf(category);
  if (!c) return null;
  const t = toneClass[c.tone];
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium ${className}`}>
      <span className={`inline-flex items-center gap-1.5 ${t.chip}`}>
        <span aria-hidden className={`size-1.5 rounded-full ${t.dot}`} />
        {c.label}
      </span>
      {kind && (
        <>
          <span aria-hidden className="text-muted">·</span>
          <span className="text-muted">{kind}</span>
        </>
      )}
    </p>
  );
}
