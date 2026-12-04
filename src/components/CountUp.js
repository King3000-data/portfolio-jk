'use client';

import { animate, useInView } from 'motion/react';
import { useEffect, useRef } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

const fmt = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function CountUp({ value, prefix = '', suffix = '', decimals = 0, duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return undefined;
    if (reduce) {
      ref.current.textContent = prefix + fmt(value, decimals) + suffix;
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = prefix + fmt(v, decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, decimals, duration, reduce]);

  // Server HTML shows the final number so it is right without JavaScript.
  return <span ref={ref}>{prefix + fmt(value, decimals) + suffix}</span>;
}
