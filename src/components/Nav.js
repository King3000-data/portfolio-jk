'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/data/content';
import { Download } from './Icons';
import ThemeToggle from './ThemeToggle';

// One quiet header for every page: name, three links, theme and resume.
export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = (href) => (href === '/about' ? path === '/about' : href === '/#work' && path.startsWith('/projects'));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background,border-color] duration-300 ${
        scrolled ? 'border-line bg-[color-mix(in_oklch,var(--bg)_92%,transparent)] backdrop-blur' : 'border-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-3" aria-label="Main">
        <Link href="/" className="shrink-0 font-display text-xl font-medium tracking-tight transition hover:text-accent">
          Jared King
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center">
            {nav.map((item) => {
              const on = current(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={on ? 'page' : undefined}
                    className={`relative rounded-md px-2 py-2 text-sm font-medium transition-colors sm:px-3 ${
                      on ? 'text-[var(--fg)]' : 'text-muted hover:text-[var(--fg)]'
                    }`}
                  >
                    {item.label}
                    {on && <span aria-hidden className="absolute inset-x-2 bottom-1 h-px bg-accent sm:inset-x-3" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-md bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent sm:inline-flex"
          >
            Resume <Download className="size-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}
