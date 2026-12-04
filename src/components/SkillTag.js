'use client';

import { openSkill, skillFor } from '@/lib/links';

// A tag that matches a skill opens it in the skills explorer.
export default function SkillTag({ tag, className }) {
  const skill = skillFor(tag);
  if (!skill) return <span className={className}>{tag}</span>;
  return (
    <button
      type="button"
      onClick={() => openSkill(skill)}
      title={`See where I've used ${skill}`}
      className={`${className} cursor-pointer transition-colors hover:border-accent hover:text-accent`}
    >
      {tag}
    </button>
  );
}
