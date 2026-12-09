'use client';

import { useRouter } from 'next/navigation';
import { openSkill, skillFor } from '@/lib/links';

// A tag that matches a skill opens it in the skills explorer (on the About page).
export default function SkillTag({ tag, className }) {
  const router = useRouter();
  const skill = skillFor(tag);
  if (!skill) return <span className={className}>{tag}</span>;
  return (
    <button
      type="button"
      onClick={() => openSkill(skill, router.push)}
      title={`See where I've used ${skill}`}
      className={`${className} cursor-pointer transition-colors hover:border-accent hover:text-accent`}
    >
      {tag}
    </button>
  );
}
