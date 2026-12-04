'use client';

import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import useReducedMotion from './useReducedMotion';

// Steps through `count` items while the element is on screen. Stops for good once the
// visitor picks an item, and never runs for reduced-motion visitors.
export default function useAutoCycle(count, { start = 0, interval = 2800 } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15% 0px -15% 0px' });
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(start);
  const [touched, setTouched] = useState(false);
  const playing = inView && !reduce && !touched;

  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(t);
  }, [playing, count, interval]);

  const pick = (i) => {
    setTouched(true);
    setIndex(i);
  };
  return { ref, index, pick, playing, reduce, interval };
}
