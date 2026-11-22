import { useEffect, useRef, useState } from 'react';
import { asset, ASSETS } from '../../data/assets';
import './MusicToggle.css';

/**
 * Floating background-music toggle. Music is OFF by default and only starts
 * when the visitor explicitly presses this button.
 */
export function MusicToggle({ visible }) {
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

  return (
    <div className={`music ${visible ? 'is-visible' : ''}`}>
      {src && <audio ref={audioRef} src={src} loop preload="none" />}
      <button
        type="button"
        className={`music__btn ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
      >
        <span className="music__bars" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      </button>
      <span className="music__note" role="status" aria-live="polite">
        {note}
      </span>
    </div>
  );
}
