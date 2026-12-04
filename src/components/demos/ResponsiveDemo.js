'use client';

import { motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

// Shows the same layout reflowing across screen sizes and themes. It cycles on its
// own until someone picks a size, and stays still for reduced-motion visitors.
const sizes = [
  { id: 'phone', label: 'Phone', width: '30%', cols: 1 },
  { id: 'tablet', label: 'Tablet', width: '66%', cols: 2 },
  { id: 'desktop', label: 'Desktop', width: '100%', cols: 3 },
];

export default function ResponsiveDemo() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10% 0px -10% 0px' });
  const [i, setI] = useState(2);
  const [dark, setDark] = useState(true);
  const [touched, setTouched] = useState(false);
  const size = sizes[i];
  const spring = reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30 };

  useEffect(() => {
    if (reduce || touched || !inView) return;
    const t = setInterval(() => setI((v) => (v + 1) % sizes.length), 2600);
    return () => clearInterval(t);
  }, [reduce, touched, inView]);

  const theme = dark
    ? { page: 'bg-[#0b1020]', bar: 'bg-white/10', line: 'bg-white/15', card: 'bg-white/[0.07] border-white/10' }
    : { page: 'bg-[#f6f8fc]', bar: 'bg-slate-900/10', line: 'bg-slate-900/10', card: 'bg-white border-slate-900/10' };

  return (
    <div ref={ref} className="flex h-full flex-col gap-2.5 p-3 sm:p-4">
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5 rounded-lg border border-line bg-[var(--bg)] p-0.5" role="group" aria-label="Preview size">
          {sizes.map((s, k) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={k === i}
              onClick={() => {
                setTouched(true);
                setI(k);
              }}
              className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
                k === i ? 'bg-accent text-on-accent' : 'text-muted hover:text-[var(--fg)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={dark}
          onClick={() => setDark((d) => !d)}
          className="ml-auto cursor-pointer rounded-md border border-line bg-[var(--bg)] px-2 py-1 text-[10px] font-semibold text-muted transition-colors hover:text-[var(--fg)]"
        >
          {dark ? '☾ Dark' : '☀ Light'}
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 justify-center" aria-hidden>
        <motion.div
          className={`flex h-full flex-col overflow-hidden rounded-lg border border-line shadow-xl transition-colors duration-500 ${theme.page}`}
          animate={{ width: size.width }}
          initial={false}
          transition={spring}
        >
          <div className={`flex h-3.5 shrink-0 items-center gap-1 px-1.5 ${theme.bar}`}>
            <span className="size-1 rounded-full bg-rose-400" />
            <span className="size-1 rounded-full bg-amber-400" />
            <span className="size-1 rounded-full bg-emerald-400" />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-1.5 p-2">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-8 rounded bg-gradient-to-r from-accent to-accent-2" />
              {size.cols > 1 ? (
                <span className="flex gap-1">
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={`h-1 w-3 rounded ${theme.line}`} />
                  ))}
                </span>
              ) : (
                <span className="flex flex-col gap-0.5">
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={`h-0.5 w-2.5 rounded ${theme.line}`} />
                  ))}
                </span>
              )}
            </div>
            <span className="mt-1 h-2.5 w-4/5 rounded bg-gradient-to-r from-accent to-accent-2 opacity-90" />
            <span className={`h-1.5 w-full rounded ${theme.line}`} />
            <span className={`h-1.5 w-2/3 rounded ${theme.line}`} />
            <div className="mt-1 grid min-h-0 flex-1 gap-1.5" style={{ gridTemplateColumns: `repeat(${size.cols}, minmax(0, 1fr))` }}>
              {[0, 1, 2, 3, 4, 5].slice(0, size.cols * 2).map((k) => (
                <motion.span key={k} layout={!reduce} transition={spring} className={`rounded-md border ${theme.card}`} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <p className="font-mono text-[9.5px] text-muted">
        {size.label} · {size.cols} {size.cols === 1 ? 'column' : 'columns'} · {dark ? 'dark' : 'light'} theme
      </p>
    </div>
  );
}
