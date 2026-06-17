import { useEffect, type RefObject } from 'react';

interface UseIntersectionObserverOptions {
  root?: RefObject<Element | null>;
  threshold?: number;
  enabled?: boolean;
}

export function useIntersectionObserver(
  target: RefObject<Element | null>,
  onIntersect: () => void,
  { root, threshold = 0.1, enabled = true }: UseIntersectionObserverOptions = {},
) {
  useEffect(() => {
    if (!enabled || !target.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) onIntersect(); },
      { root: root?.current ?? null, threshold },
    );

    observer.observe(target.current);
    return () => observer.disconnect();
  }, [target, onIntersect, root, threshold, enabled]);
}
