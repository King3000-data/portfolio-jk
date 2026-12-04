'use client';

import { useSyncExternalStore } from 'react';

// Reduced-motion preference that is hydration safe: the server and the first
// client render both see `false`, then React re-renders with the real value.
const query = '(prefers-reduced-motion: reduce)';

function subscribe(callback) {
  const mql = window.matchMedia(query);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

export default function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
