'use client';

import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { nav, site } from '@/data/content';
import { Close, Download, Menu } from './Icons';
import ThemeToggle from './ThemeToggle';

function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    // The hero (#top) is watched too, so scrolling back up clears the highlight.
    const els = ['top', ...ids].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = nav.map((n) => n.id);
const noop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export default function Nav() {
  const active = useActiveSection(ids);
  const mac = useSyncExternalStore(noop, isMac, () => false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-[color-mix(in_oklch,var(--bg)_78%,transparent)] backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-accent via-accent-2 to-accent-3"
        style={{ scaleX: progress }}
      />
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#top" className="group flex items-center gap-2.5 font-display text-lg font-bold" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 font-mono text-sm text-on-accent transition-transform group-hover:rotate-6">
            JK
          </span>
          <span className="hidden sm:inline">Jared King</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active === item.id ? 'text-[var(--fg)]' : 'text-muted hover:text-[var(--fg)]'
                }`}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--line)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-command-menu'))}
            className="hidden items-center gap-2 rounded-full border border-line px-3 py-2 text-xs text-muted transition hover:border-accent hover:text-[var(--fg)] xl:inline-flex"
            aria-label="Open command menu"
          >
            Quick jump
            <kbd className="rounded border border-line px-1.5 font-mono text-[10px]">{mac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <ThemeToggle />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-full bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex"
          >
            Resume <Download className="size-4" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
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
            className="h-[calc(100dvh-4rem)] overflow-y-auto lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-page flex flex-col gap-1 pt-6 pb-10">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-4 font-display text-3xl font-bold"
                  >
                    <span className="font-mono text-sm text-accent">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="pt-6">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-3 font-semibold text-[var(--bg)]"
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
