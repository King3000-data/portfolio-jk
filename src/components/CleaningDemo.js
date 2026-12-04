'use client';

import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

// Made-up rows that show the kinds of fixes Data Workbench automates.
const cols = ['Student ID', 'Name', 'Email', 'Phone', 'Enrolled'];
const raw = [
  ['S00012345', '  smith, JOHN', 'J.Smith@EXAMPLE.EDU ', '(555) 010-0142', '3/7/24'],
  ['12345', 'John Smith', 'j.smith@example.edu', '555.010.0142', '2024-03-07'],
  ['s0067890', 'GARCIA , maria e.', ' mgarcia@example.edu', '555-010-0199 x', 'Mar 9 2024'],
  ['', 'Lee, Ana', 'ana.lee@example', '0100177', '2024/03/11'],
];
const clean = [
  ['S00012345', 'John Smith', 'j.smith@example.edu', '(555) 010-0142', '2024-03-07'],
  ['S00012345', 'John Smith', 'j.smith@example.edu', '(555) 010-0142', '2024-03-07'],
  ['S00067890', 'Maria E. Garcia', 'mgarcia@example.edu', '(555) 010-0199', '2024-03-09'],
  ['S00045678', 'Ana Lee', 'ana.lee@example.edu', '(555) 010-0177', '2024-03-11'],
];
const notes = [
  'Trimmed, re-cased and standardized',
  'Duplicate of row 1 · merged',
  'Name order and spacing fixed',
  'ID and email filled from a related file',
];

export default function CleaningDemo({ bare = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -25% 0px' });
  const reduce = useReducedMotion();
  const [cleaned, setCleaned] = useState(false);
  const [touched, setTouched] = useState(false);

  // Runs the cleaning once by itself when it scrolls into view.
  useEffect(() => {
    if (!inView || touched || reduce) return undefined;
    const t = setTimeout(() => setCleaned(true), 1400);
    return () => clearTimeout(t);
  }, [inView, touched, reduce]);

  const rows = cleaned ? clean : raw;

  return (
    <div ref={ref} className={bare ? '' : 'rounded-2xl border border-line surface-2 p-4 sm:p-5'}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">{bare ? 'Messy rows in, clean rows out' : 'Try it · automatic cleaning'}</p>
          <p className="mt-1 text-xs text-muted">Fictional sample rows. No real student data.</p>
        </div>
        <div role="group" aria-label="Show raw or cleaned data" className="relative flex rounded-full border border-line p-1 text-xs font-semibold">
          {[
            ['Raw', false],
            ['Cleaned', true],
          ].map(([label, val]) => (
            <button
              key={label}
              type="button"
              aria-pressed={cleaned === val}
              onClick={() => {
                setTouched(true);
                setCleaned(val);
              }}
              className={`relative z-10 cursor-pointer rounded-full px-4 py-1.5 transition-colors ${cleaned === val ? 'text-on-accent' : 'text-muted hover:text-[var(--fg)]'}`}
            >
              {cleaned === val && (
                <motion.span
                  layoutId="clean-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent to-accent-2"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[40rem] border-separate border-spacing-0 font-mono text-[11px] sm:text-xs">
          <thead>
            <tr className="text-left text-muted">
              {cols.map((c) => (
                <th key={c} scope="col" className="border-b border-line px-2 py-2 font-medium">
                  {c}
                </th>
              ))}
              <th scope="col" className="border-b border-line px-2 py-2 font-medium">
                Fix
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className={cleaned && r === 1 ? 'opacity-45' : ''}>
                {row.map((cell, c) => {
                  const changed = raw[r][c] !== clean[r][c];
                  return (
                    <td key={c} className="border-b border-line px-2 py-2 whitespace-pre">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={`${cleaned}-${cell}`}
                          className={`inline-block rounded px-1 ${
                            changed ? (cleaned ? 'bg-emerald-400/15 text-emerald-600 dark:text-emerald-300' : 'bg-rose-400/15 text-rose-600 dark:text-rose-300') : ''
                          } ${cell === '' ? 'min-w-12' : ''}`}
                          initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                          transition={{ duration: 0.3, delay: cleaned ? r * 0.12 + c * 0.04 : 0 }}
                        >
                          {cell === '' ? '∅' : cell}
                        </motion.span>
                      </AnimatePresence>
                    </td>
                  );
                })}
                <td className="border-b border-line px-2 py-2 font-sans text-[11px] text-muted">
                  <AnimatePresence mode="wait" initial={false}>
                    {cleaned && (
                      <motion.span
                        key="n"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.3 + r * 0.12 }}
                        className="whitespace-nowrap"
                      >
                        {notes[r]}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
