import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/** Applies a gentle translateY to the element as the page scrolls. */
export function useParallax(speed = 0.25) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced || !speed) {
      el.style.transform = ''; // off: leave the element unmoved (and uncomposited)
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      el.style.transform = `translate3d(0, ${(-rect.top * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [speed, reduced]);

  return ref;
}
