'use client';

import { animate } from 'motion/react';
import { useEffect, useRef } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

const format = (n, decimals, suffix) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

// A number that rolls from its last value to the new one whenever `value` changes.
export default function Ticker({ value, decimals = 0, suffix = '', className }) {
  const ref = useRef(null);
  const last = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const from = last.current;
    last.current = value;
    if (reduce || from === value) {
      el.textContent = format(value, decimals, suffix);
      return undefined;
    }
    const c = animate(from, value, { duration: 0.7, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = format(v, decimals, suffix)) });
    return () => c.stop();
  }, [value, reduce, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {format(value, decimals, suffix)}
    </span>
  );
}
