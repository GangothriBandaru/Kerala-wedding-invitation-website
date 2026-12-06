import './MusicToggle.css';

/**
 * Floating background-music toggle. Music is OFF by default and only starts
 * when the visitor explicitly presses a music button.
 */
export function MusicToggle({ visible, music }) {
  const { src, audioRef, playing, note, toggle } = music;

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
        {/* music note; a rose strike-through crosses it while the music is off */}
        <svg className="music__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path className="music__note-shape" d="M9 17.5V6.2l10-2.2v11.3" />
          <ellipse className="music__note-head" cx="6.6" cy="17.6" rx="2.6" ry="2.1" />
          <ellipse className="music__note-head" cx="16.6" cy="15.4" rx="2.6" ry="2.1" />
          <path className="music__strike" d="M4.5 4.5L19.5 19.5" />
        </svg>
      </button>
      <span className="music__note" role="status" aria-live="polite">
        {note}
      </span>
    </div>
  );
}
