'use client';

import { usePathname } from 'next/navigation';
import { featuredProject, projects } from '@/data/content';

const NAMES = {
  '/': 'Jared King',
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/about': 'About',
  ...Object.fromEntries([featuredProject, ...projects].map((p) => [`/projects/${p.slug}`, p.name.split(':')[0]])),
};

// Page transition: on every navigation an ink curtain with the page's name covers the
// screen, then lifts away on a curved edge with a rust wave behind it while the new page
// rises into focus. It is pure CSS, so it runs before JavaScript loads and never leaves the
// page covered; with reduced motion it is instant.
export default function Template({ children }) {
  const name = NAMES[usePathname()] ?? '';
  return (
    <>
      <div aria-hidden className="page-curtain page-curtain--wave bg-accent" />
      <div aria-hidden className="page-curtain page-curtain--ink">
        <span className="page-curtain__name font-display">{name}</span>
      </div>
      <div className="page-enter">{children}</div>
    </>
  );
}
