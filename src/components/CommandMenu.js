'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { nav, site } from '@/data/content';
import { toggleTheme } from '@/lib/theme';

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const actions = [
  ...nav.map((n) => ({ group: 'Sections', label: n.label, run: () => go(n.id) })),
  { group: 'Actions', label: 'Download resume (PDF)', run: () => window.open(site.resume, '_blank', 'noopener') },
  { group: 'Actions', label: 'Email Jared', run: () => (window.location.href = `mailto:${site.email}`) },
  { group: 'Actions', label: 'Copy email address', run: () => navigator.clipboard?.writeText(site.email) },
  { group: 'Actions', label: 'Toggle light / dark theme', run: () => toggleTheme() },
  { group: 'Links', label: 'LinkedIn', run: () => window.open(site.linkedin, '_blank', 'noopener') },
  { group: 'Links', label: 'GitHub', run: () => window.open(site.github, '_blank', 'noopener') },
];

// A keyboard-first menu (Ctrl/⌘ + K) for jumping around the site.
export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    setQ('');
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === 'Escape') close();
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-menu', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-menu', onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? actions.filter((a) => a.label.toLowerCase().includes(t) || a.group.toLowerCase().includes(t)) : actions;
  }, [q]);

  const run = (a) => {
    close();
    setTimeout(a.run, 60);
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      run(results[active]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-elev shadow-2xl"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span className="font-mono text-accent">›</span>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                aria-controls="command-results"
                aria-activedescendant={results[active] ? `cmd-${active}` : undefined}
                className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted focus-visible:outline-none"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">esc</kbd>
            </div>
            <ul id="command-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li>}
              {results.map((a, i) => {
                const header = i === 0 || results[i - 1].group !== a.group ? a.group : null;
                return (
                  <li key={a.label} role="presentation">
                    {header && <p className="px-3 pt-3 pb-1 font-mono text-[10px] uppercase tracking-widest text-muted">{header}</p>}
                    <button
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={i === active}
                      type="button"
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(a)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${
                        i === active ? 'bg-accent/15 text-[var(--fg)]' : 'text-muted'
                      }`}
                    >
                      {a.label}
                      {i === active && <span className="font-mono text-[10px] text-accent">↵</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
