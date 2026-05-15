import { RefObject, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

function clamp(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

export function useElementProgress<T extends HTMLElement>(ref: RefObject<T>, offset = 0) {
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(1);
      return undefined;
    }

    let frame = 0;

    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const element = ref.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const viewport = window.innerHeight || 1;
        const total = viewport + rect.height;
        setProgress(clamp((viewport - rect.top + offset) / total));
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [offset, prefersReducedMotion, ref]);

  return progress;
}
