import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Fades registered elements by their distance from the viewport centre:
 * fully visible near the middle, gradually fading as they leave.
 * Styles are written straight to the DOM so scrolling never triggers a re-render;
 * only the index of the closest element is kept in state.
 */
export function useScrollFocus<T extends HTMLElement>(count: number) {
  const items = useRef<Array<T | null>>([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const register = useCallback((i: number) => (el: T | null) => { items.current[i] = el; }, []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      const mid = vh / 2;
      let best = 0;
      let bestDist = Infinity;
      items.current.forEach((el, k) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dd = r.top + r.height / 2 - mid;
        const d = Math.abs(dd);
        if (d < bestDist) { bestDist = d; best = k; }
        let t = Math.min(1, Math.max(0, d - vh * 0.1) / (vh * 0.5));
        t = t * t * (3 - 2 * t);
        el.style.opacity = (1 - t * 0.85).toFixed(3);
        el.style.transform = reduced ? 'none' : `translateY(${((dd > 0 ? 1 : -1) * t * 28).toFixed(1)}px)`;
      });
      setActive(best);
    };
    const request = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    update();
    return () => {
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
    };
  }, [count, reduced]);

  return { active, register };
}
