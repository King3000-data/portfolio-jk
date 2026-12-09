import { skillAliases, skills } from '@/data/content';

// Small cross-section links: a tag anywhere on the site can open that skill in the
// skills explorer, and a skill's proof can link to the place it was used.
const allSkills = new Set(skills.flatMap((g) => g.items));
export const SKILL_EVENT = 'portfolio:skill';

export function skillFor(tag) {
  const name = skillAliases[tag] ?? tag;
  return allSkills.has(name) ? name : null;
}

const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

// Opens a skill in the explorer, or goes to the About page's explorer when this page has none.
export function openSkill(name, navigate) {
  const el = document.getElementById('skills');
  if (!el) {
    navigate(`/about?skill=${encodeURIComponent(name)}#skills`);
    return;
  }
  window.dispatchEvent(new CustomEvent(SKILL_EVENT, { detail: name }));
  el.scrollIntoView({ behavior: smooth(), block: 'start' });
}

// Follows an in-page link like "#experience" smoothly.
export function followHash(href) {
  const id = href.slice(1);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: smooth(), block: 'start' });
      history.replaceState(null, '', href);
    }),
  );
}
