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
