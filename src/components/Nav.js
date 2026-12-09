'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { nav, site } from '@/data/content';
import { Close, Download, Menu } from './Icons';
import ThemeToggle from './ThemeToggle';

// One header for every page: name, links, theme, resume, and a reading-progress bar along the bottom edge.
export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const current = (href) => (href.startsWith('/#') ? false : path === href || path.startsWith(`${href}/`));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background,border-color] duration-300 ${
        scrolled || open ? 'border-line bg-[color-mix(in_oklch,var(--bg)_88%,transparent)] backdrop-blur-md' : 'border-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-accent via-accent-3 to-accent-2"
        style={{ scaleX: progress }}
      />
      <nav className="container-page flex h-16 items-center justify-between gap-3" aria-label="Main">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="shrink-0 font-display text-xl font-medium tracking-tight transition hover:text-accent"
        >
          Jared King
        </Link>

        <ul className="hidden items-center md:flex">
          {nav.map((item) => {
            const on = current(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={on ? 'page' : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    on ? 'text-[var(--fg)]' : 'text-muted hover:text-[var(--fg)]'
                  }`}
                >
                  {item.label}
                  {on && <span aria-hidden className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-md bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent sm:inline-flex"
          >
            Resume <Download className="size-4" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="h-[calc(100dvh-4rem)] overflow-y-auto md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-page flex flex-col gap-1 pt-6 pb-10">
              {nav.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-display text-3xl font-medium"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="pt-6">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--fg)] px-5 py-3 font-semibold text-[var(--bg)]"
                >
                  Download resume <Download className="size-4" />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
