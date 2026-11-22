import { useEffect } from 'react';

let locks = 0;

/** Locks page scroll while `locked` is true. Safe for multiple simultaneous users. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    locks += 1;
    document.body.classList.add('is-locked');
    return () => {
      locks -= 1;
      if (locks === 0) document.body.classList.remove('is-locked');
    };
  }, [locked]);
}
