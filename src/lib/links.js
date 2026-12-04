import { skillAliases, skills } from '@/data/content';

// Small cross-section links: a tag anywhere on the page can open that skill in the
// skills explorer, and a skill's proof can jump to a project even when a filter hides it.
const allSkills = new Set(skills.flatMap((g) => g.items));
export const SKILL_EVENT = 'portfolio:skill';
export const PROJECT_EVENT = 'portfolio:project';

export function skillFor(tag) {
  const name = skillAliases[tag] ?? tag;
  return allSkills.has(name) ? name : null;
}

const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

export function openSkill(name) {
  window.dispatchEvent(new CustomEvent(SKILL_EVENT, { detail: name }));
  document.getElementById('skills')?.scrollIntoView({ behavior: smooth(), block: 'start' });
}

// Follows an in-page link like "#project-slate", clearing project filters first.
export function followHash(href) {
  const id = href.slice(1);
  if (id.startsWith('project-')) window.dispatchEvent(new CustomEvent(PROJECT_EVENT, { detail: id }));
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: smooth(), block: 'start' });
      history.replaceState(null, '', href);
    }),
  );
}
