import { useEffect, useState } from 'react';

/**
 * useMediaQuery — subscribe to a CSS media query and re-render on change.
 * SSR-safe (defaults to false until mounted).
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** Convenience: true on desktop-sized viewports (Tailwind lg breakpoint). */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)');
}

/** Respect the user's reduced-motion preference. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/**
 * useBodyScrollLock — prevent background scroll while an overlay
 * (bottom sheet, command palette, slide-over) is open.
 */
export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

/** Close an overlay when Escape is pressed. */
export function useEscapeKey(active, onEscape) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onEscape();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onEscape]);
}
