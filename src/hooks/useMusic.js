import { useEffect, useRef, useState } from 'react';
import { asset, ASSETS } from '../data/assets';

/** Background music, shared by the floating button and the footer. Off until pressed. */
export function useMusic() {
  const src = asset(ASSETS.music);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!note) return undefined;
    const t = setTimeout(() => setNote(''), 3200);
    return () => clearTimeout(t);
  }, [note]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!src || !audio) {
      setNote('Music will be added soon');
      return;
    }
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      audio.volume = 0.5;
      await audio.play();
      setPlaying(true);
    } catch {
      setNote('Unable to play music');
    }
  };

  return { src, audioRef, playing, note, toggle };
}
