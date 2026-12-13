import { useEffect, useRef, useState } from 'react';
import { asset, ASSETS } from '../data/assets';

/* the first user gestures that browsers accept for starting audio with sound */
const GESTURES = ['pointerdown', 'click', 'keydown', 'touchend'];

/**
 * Background music, shared by the floating button and the footer.
 * On by default: it starts as soon as the browser allows — on load if autoplay is
 * permitted, otherwise on the visitor's first tap or key press (usually the
 * "open the invitation" button). Once the visitor turns it off, it stays off.
 */
export function useMusic() {
  const src = asset(ASSETS.music);
  const audioRef = useRef(null);
  const userOff = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!note) return undefined;
    const t = setTimeout(() => setNote(''), 3200);
    return () => clearTimeout(t);
  }, [note]);

  const play = async (quiet) => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      audio.volume = 0.5;
      await audio.play();
      setPlaying(true);
      return true;
    } catch {
      if (!quiet) setNote('Unable to play music');
      return false;
    }
  };

  /* start by default — on load if allowed, else on the first interaction */
  useEffect(() => {
    if (!src) return undefined;
    let done = false;
    const stop = () => GESTURES.forEach((g) => window.removeEventListener(g, attempt, true));
    async function attempt() {
      if (done || userOff.current) return stop();
      if (await play(true)) {
        done = true;
        stop();
      }
    }
    GESTURES.forEach((g) => window.addEventListener(g, attempt, true));
    attempt();
    return stop;
  }, [src]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!src || !audio) {
      setNote('Music will be added soon');
      return;
    }
    if (!audio.paused) {
      userOff.current = true; // the visitor's choice: keep it off
      audio.pause();
      setPlaying(false);
      return;
    }
    userOff.current = false;
    await play(false);
  };

  return { src, audioRef, playing, note, toggle };
}
