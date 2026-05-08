'use client';

import { useEffect, useState } from 'react';

/** Hook client-only : première frame false, puis valeur réelle (évite mismatch SSR). */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const m = window.matchMedia(query);
    const sync = () => setMatches(m.matches);
    sync();
    m.addEventListener('change', sync);
    return () => m.removeEventListener('change', sync);
  }, [query]);

  return matches;
}
