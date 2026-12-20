import {useEffect, useRef, useState} from 'react';

// Marks an element as "waiting" until it scrolls into view, then as "shown".
// It stays "idle" (fully visible) without JavaScript, with reduced motion, or when already on screen.
export default function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<'idle' | 'waiting' | 'shown'>('idle');

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    setState('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState('shown');
        observer.disconnect();
      },
      {rootMargin: '0px 0px -18% 0px'},
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return {ref, 'data-reveal': state};
}
