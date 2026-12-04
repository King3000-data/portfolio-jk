'use client';

import { useEffect, useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

// Types each word, pauses, deletes it, then moves to the next.
export default function Typewriter({ words, className = '' }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return undefined;
    const word = words[i % words.length];
    let delay = deleting ? 40 : 75;
    if (!deleting && text === word) delay = 1700;
    if (deleting && text === '') delay = 250;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setI((n) => n + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, reduce]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden>
        {reduce ? words[0] : text}
        <span className="ml-0.5 inline-block w-[0.08em] animate-blink bg-current align-baseline">&nbsp;</span>
      </span>
    </span>
  );
}
