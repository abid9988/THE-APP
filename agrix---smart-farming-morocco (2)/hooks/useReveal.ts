
import { useEffect, useRef } from 'react';

/**
 * Options for the useReveal hook, extending standard IntersectionObserver options.
 */
interface UseRevealOptions extends IntersectionObserverInit {
  once?: boolean;
}

export const useReveal = (options: UseRevealOptions = {}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          if (options.once) observer.unobserve(entry.target);
        } else if (!options.once) {
          entry.target.classList.remove('active');
        }
      });
    }, {
      threshold: 0.15,
      ...options
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options.once]);

  return ref;
};
