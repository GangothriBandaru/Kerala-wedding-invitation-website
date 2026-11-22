import { useEffect, useRef, useState } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS, asset } from '../../data/assets';
import { AssetImage } from '../../components/ui/AssetImage';
import { Button } from '../../components/ui/Button';
import { Nilavilakku, OmEmblem, BananaLeaf, LotusCluster, Lotus, Jasmine } from '../../components/motifs/Motifs';
import { CoconutFrond, Kuruthola, Mukhappu, Urli } from '../../components/motifs/Botanicals';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollLock } from '../../hooks/useScrollLock';
import './OpeningInvitation.css';

/*
 * closed   → card waits in the doorway; the wax seal is the only control
 * opening  → seal cracks · flap opens · letter slides out of the envelope
 * revealed → the full invitation rests in front; guest chooses to continue
 * entering → doors swing open and we walk through into the website
 */
const TIMING = {
  reveal: 2900, // opening → revealed
  enter: 2900, // entering → onOpened
  reducedReveal: 300,
  reducedEnter: 450,
};

/** A single carved teak door leaf. Uses a photo if supplied, else a CSS-built door. */
function DoorLeaf({ side }) {
  const path = side === 'left' ? ASSETS.doorLeft : ASSETS.doorRight;
  return (
    <div className={`door door--${side}`}>
      <AssetImage
        path={path}
        className="door__photo"
        fallback={
          <div className="door__wood">
            <div className="door__panel door__panel--top">
              <span className="door__studs" />
            </div>
            <div className="door__panel door__panel--mid">
              <span className="door__studs" />
              <span className="door__boss" />
            </div>
            <div className="door__panel door__panel--low">
              <span className="door__studs" />
            </div>
            <span className="door__ring" />
            <span className="door__hinge door__hinge--a" />
            <span className="door__hinge door__hinge--b" />
          </div>
        }
      />
    </div>
  );
}

/** Hanging jasmine strand */
const Strand = ({ style }) => <span className="opening__strand" style={style} aria-hidden="true" />;

/**
 * Section 01 — Opening Invitation.
 * Full-screen overlay; calls onOpened() when the reveal finishes.
 */
export function OpeningInvitation({ onOpened }) {
  const [state, setState] = useState('closed'); // closed | opening | revealed | entering
  const reduced = useReducedMotion();
  const btnRef = useRef(null);
  const enterRef = useRef(null);
  const paper = asset(ASSETS.envelopePaper);
  const { groom, bride, families, venue } = wedding;
  useScrollLock(true);

  useEffect(() => {
    btnRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (state === 'revealed') enterRef.current?.focus({ preventScroll: true });
  }, [state]);

  const open = () => {
    if (state !== 'closed') return;
    setState('opening');
    setTimeout(() => setState('revealed'), reduced ? TIMING.reducedReveal : TIMING.reveal);
  };

  const enter = () => {
    if (state !== 'revealed') return;
    setState('entering');
    setTimeout(onOpened, reduced ? TIMING.reducedEnter : TIMING.enter);
  };

  const sealArt = (
    <AssetImage
      path={ASSETS.waxSeal}
      alt=""
      className="envelope__seal-img"
      fallback={
        <span className="envelope__seal-wax">
          <Lotus className="envelope__seal-lotus" />
        </span>
      }
    />
  );

  return (
    <section id="opening" className={`opening is-${state}`} aria-labelledby="opening-title" role="dialog" aria-modal="true">
      {/* Ambient setting: lime-plastered Nalukettu wall, eave, festoon, greenery */}
      <div className="opening__wall" aria-hidden="true">
        <AssetImage path={ASSETS.openingBackdrop} className="opening__backdrop" fallback={null} priority />
        <div className="opening__plinth" />
        <div className="opening__roof" />
        <Kuruthola className="opening__festoon" count={28} />
        <CoconutFrond className="opening__frond opening__frond--l" />
        <CoconutFrond className="opening__frond opening__frond--r" />
      </div>

      {/* Doorway */}
      <div className="opening__doorway">
        <Mukhappu className="opening__gable" />
        <div className="opening__lintel" aria-hidden="true">
          <span className="opening__lintel-carving" />
        </div>
        <div className="opening__strands" aria-hidden="true">
          {[6, 18, 30, 70, 82, 94].map((left, i) => (
            <Strand key={left} style={{ left: `${left}%`, '--len': `${[30, 20, 12, 12, 20, 30][i]}%` }} />
          ))}
        </div>
        <span className="opening__pillar opening__pillar--l" aria-hidden="true" />
        <span className="opening__pillar opening__pillar--r" aria-hidden="true" />
        <div className="opening__frame">
          <div className="opening__light" aria-hidden="true" />
          <DoorLeaf side="left" />
          <DoorLeaf side="right" />
        </div>
        <div className="opening__threshold" aria-hidden="true" />
      </div>

      <Nilavilakku className="opening__lamp opening__lamp--l" />
      <Nilavilakku className="opening__lamp opening__lamp--r" />
      <Urli className="opening__urli" />
      <BananaLeaf className="opening__leaf opening__leaf--l" />
      <BananaLeaf className="opening__leaf opening__leaf--r" flip />

      {/* Invitation envelope */}
      <div className="opening__stage">
      <div className="envelope" style={paper ? { '--env-paper': `url(${paper})` } : undefined}>
        <div className="envelope__back" aria-hidden="true" />

        {/* The invitation letter: tucked inside, slides out when the seal is broken */}
        <div className="envelope__letter" aria-hidden={state === 'closed' || state === 'opening'}>
          <AssetImage
            path={ASSETS.ganesha}
            alt=""
            className="letter__ganesha"
            fallback={<OmEmblem className="letter__ganesha" />}
          />
          <p className="letter__blessing script">{wedding.blessing}</p>
          <p className="letter__kicker">Shubha Vivaham</p>
          <p className="letter__intro script">{wedding.invitationIntro},</p>
          <div className="letter__families">
            <p>{families.groom.parents}</p>
            <span className="letter__and script">&amp;</span>
            <p>{families.bride.parents}</p>
          </div>
          <p className="letter__request">request the pleasure of your company at the wedding of</p>
          <p className="letter__names">
            <span>{groom.fullName}</span>
            <span className="letter__amp script">with</span>
            <span>{bride.fullName}</span>
          </p>
          <span className="letter__rule" />
          <p className="letter__date">{wedding.dateLabel}</p>
          <p className="letter__venue">{venue.name}</p>
          <LotusCluster className="letter__lotus" />
          <Jasmine className="letter__jasmine" />
        </div>

        {/* Lower pocket */}
        <div className="envelope__pocket">
          <div className="envelope__pocket-text">
            <p className="envelope__invite">invite you to celebrate their wedding</p>
            <p className="envelope__date">{wedding.dateLabel}</p>
            <p className="envelope__venue">{wedding.venue.name}</p>
          </div>
          <LotusCluster className="envelope__pocket-lotus" />
          <Jasmine className="envelope__jasmine" />
        </div>

        {/* Top flap with blessing and names */}
        <div className="envelope__flap">
          <div className="envelope__flap-face envelope__flap-front">
            <AssetImage
              path={ASSETS.ganesha}
              alt="Lord Ganesha"
              className="envelope__ganesha"
              priority
              fallback={<OmEmblem className="envelope__ganesha envelope__ganesha--ph" />}
            />
            <p className="envelope__blessing script">{wedding.blessing}</p>
            <p className="envelope__kicker">Together with their families</p>
            <h1 id="opening-title" className="envelope__names">
              <span>{wedding.groom.firstName}</span>
              <span className="envelope__amp">&amp;</span>
              <span>{wedding.bride.firstName}</span>
            </h1>
          </div>
          <div className="envelope__flap-face envelope__flap-back" aria-hidden="true" />
        </div>

        {/* Thin Kasavu-gold ornamental frame */}
        <div className="envelope__border" aria-hidden="true" />

        {/* Wax seal — the primary "open" control */}
        <button
          ref={btnRef}
          type="button"
          className="envelope__seal"
          onClick={open}
          disabled={state !== 'closed'}
          aria-label="Break the seal to open the invitation"
        >
          {/* two halves of one seal, so it can crack apart along a jagged seam */}
          <span className="envelope__seal-half envelope__seal-half--l">{sealArt}</span>
          <span className="envelope__seal-half envelope__seal-half--r">{sealArt}</span>
        </button>
      </div>

      <Button
        ref={enterRef}
        variant="primary"
        className="opening__cta"
        onClick={enter}
        disabled={state !== 'revealed'}
        tabIndex={state === 'revealed' ? 0 : -1}
        aria-hidden={state !== 'revealed'}
      >
        Enter the celebration
      </Button>
      <p className="opening__hint" aria-hidden="true">
        Tap the seal to open
      </p>
      </div>
    </section>
  );
}
