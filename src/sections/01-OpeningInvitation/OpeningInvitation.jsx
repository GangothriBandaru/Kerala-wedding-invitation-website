import { useEffect, useRef, useState } from 'react';
import { wedding } from '../../data/wedding';
import { LotusBloom } from '../../components/motifs/Motifs';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollLock } from '../../hooks/useScrollLock';
import { GaneshaArt } from './GaneshaArt';
import { LotusThoranam, LotusHanging } from './OpeningArt';
import './OpeningInvitation.css';

/*
 * Section 01 — Opening Invitation (welcome screen).
 * A lotus thoranam across the top continues into full-height lotus hangings
 * down both sides; Ganesha, invocation, names, date and the CTA run down the
 * centre. closed → opening: the centre lifts away, then onOpened()
 */
const TIMING = { open: 1900, reduced: 450 };

export function OpeningInvitation({ onOpened }) {
  const [state, setState] = useState('closed'); // closed | opening
  const reduced = useReducedMotion();
  const ctaRef = useRef(null);
  const { groom, bride } = wedding;
  useScrollLock(true);

  useEffect(() => {
    ctaRef.current?.focus({ preventScroll: true });
  }, []);

  const open = () => {
    if (state !== 'closed') return;
    setState('opening');
    setTimeout(onOpened, reduced ? TIMING.reduced : TIMING.open);
  };

  return (
    <section id="opening" className={`opening is-${state}`} aria-labelledby="opening-title" role="dialog" aria-modal="true">
      {/* Lotus thoranam: a wider arrangement on large screens, fewer swags on phones */}
      <LotusThoranam className="opening__thoranam opening__thoranam--wide" swags={8} width={1600} inset={44} />
      <LotusThoranam className="opening__thoranam opening__thoranam--narrow" swags={4} width={760} inset={44} />

      {/* full-height hangings that continue from the thoranam's end lotuses */}
      <LotusHanging className="opening__hanging opening__hanging--l" />
      <LotusHanging className="opening__hanging opening__hanging--r" />

      <div className="opening__stack">
        <span className="opening__ganesha op-anim" style={{ '--d': '200ms' }}>
          <GaneshaArt className="opening__ganesha-art" />
        </span>
        <p className="opening__blessing op-anim" style={{ '--d': '350ms' }}>
          || Om Shri Ganeshaya Namah ||
        </p>

        {/* fine gold separator between the invocation and the invitation */}
        <span className="opening__divider op-anim" style={{ '--d': '420ms' }} aria-hidden="true">
          <span />
          <LotusBloom tone="pink" className="opening__divider-lotus" />
          <span />
        </span>

        <p className="opening__invited op-anim" style={{ '--d': '500ms' }}>
          You are invited to the wedding of
        </p>

        <h1 id="opening-title" className="opening__names">
          <span className="opening__name op-anim" style={{ '--d': '650ms' }}>
            {groom.firstName}
          </span>
          <span className="opening__amp op-anim" style={{ '--d': '800ms' }}>
            &amp;
          </span>
          <span className="opening__name op-anim" style={{ '--d': '950ms' }}>
            {bride.firstName}
          </span>
        </h1>

        <p className="opening__date op-anim" style={{ '--d': '1100ms' }}>
          {wedding.dateLabel}
        </p>

        <button ref={ctaRef} type="button" className="opening__cta op-anim" style={{ '--d': '1250ms' }} onClick={open} disabled={state !== 'closed'}>
          <span className="opening__cta-text">Open Invitation</span>
          <svg className="opening__cta-arrow" viewBox="0 0 26 12" aria-hidden="true">
            <path d="M0 6h24M19 1l5 5-5 5" />
          </svg>
        </button>
      </div>

      <div className="opening__kasavu" aria-hidden="true" />
    </section>
  );
}
