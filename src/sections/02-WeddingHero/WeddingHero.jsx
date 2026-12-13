import { useEffect, useRef } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS, asset } from '../../data/assets';
import { useParallax } from '../../hooks/useParallax';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { LotusBloom } from '../../components/motifs/Motifs';
import { Petal } from '../../components/motifs/Botanicals';
import { LotusLakeLayer, LakePalms, LakeForeground, FlowingWater } from './LotusLakeScene';
import './WeddingHero.css';

/* Drifting lotus petals: [start %, delay s, duration s, size px, tone] */
const PETALS = [
  [8, 3.0, 26, 18, 'pink'],
  [22, 8, 30, 14, 'white'],
  [38, 4.5, 24, 16, 'pink'],
  [55, 12, 28, 12, 'white'],
  [68, 6, 32, 18, 'pink'],
  [82, 15, 27, 14, 'pink'],
  [92, 10, 34, 12, 'white'],
];

/**
 * Section 02 — Wedding Hero: cinematic Kerala lotus lake.
 *
 * Entrance sequence (once the invitation is opened):
 *   1. lake environment fades in   2. lotus field & foreground settle
 *   3. boat & couple appear         4. names and date reveal
 * Artwork modes, in order of preference:
 *   - layered art  (hero-scene + hero-couple-boat): fully staged entrance
 *   - single art   (hero-couple): fades in as one image
 *   - illustrated lake (current); if hero-couple-boat is supplied on its own,
 *     it replaces the drawn boat inside the illustrated scene
 */
export function WeddingHero({ ready }) {
  const isMobile = useMediaQuery('(max-width: 720px), (max-aspect-ratio: 4/5)');
  const variant = isMobile ? 'mobile' : 'desktop';
  /* phones skip the background parallax: fewer moving layers keeps iPhone Safari's
     graphics memory in check (it drops and misplaces layers when it runs short) */
  const bgRef = useParallax(isMobile ? 0 : 0.12);
  const heroRef = useRef(null);
  const reduced = useReducedMotion();

  /* Layered parallax: each depth slice is its own compositor layer, moved with a
     transform on every animation frame while scrolling — no repaints, so it stays smooth.
     data-depth = how many px that slice sinks by the time the hero has scrolled away. */
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reduced) return undefined;
    const layers = [...el.querySelectorAll('[data-depth]')];
    const text = el.querySelector('.hero__content');
    const drift = el.querySelector('.hero__boat-drift');
    const phone = window.matchMedia('(max-width: 720px), (max-aspect-ratio: 4/5)');
    const tablet = window.matchMedia('(max-width: 1100px)');
    let frame = 0;
    let boatFrame = 0;
    let boatTarget = 0;
    let boatX = 0;
    const glide = () => {
      boatX += (boatTarget - boatX) * 0.035;
      if (Math.abs(boatTarget - boatX) < 0.02) boatX = boatTarget;
      if (drift) drift.style.transform = `translate3d(${boatX.toFixed(3)}%, 0, 0)`;
      boatFrame = boatX === boatTarget ? 0 : requestAnimationFrame(glide);
    };
    const update = () => {
      frame = 0;
      const k = phone.matches ? 0 : tablet.matches ? 0.5 : 1;
      const s = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      const p = s * k;
      /* the boat sails off to the left as the hero scrolls away (on every screen size),
         easing after the scroll so it glides like a boat on water instead of snapping */
      boatTarget = -s * 55;
      if (!boatFrame) boatFrame = requestAnimationFrame(glide);
      /* depth parallax and the text lift (off on phones: nothing to move, so set nothing and
         let those layers stay flat — see the phone rules in WeddingHero.css) */
      for (const l of layers) l.style.transform = k ? `translate3d(0, ${(p * l.dataset.depth).toFixed(1)}px, 0)` : '';
      if (text) {
        text.style.transform = k ? `translate3d(0, ${(-p * 120).toFixed(1)}px, 0)` : '';
        text.style.opacity = k ? String(1 - p * 0.9) : '';
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(boatFrame);
    };
  }, [reduced, isMobile]);

  const pick = (desk, mob) => (isMobile ? asset(mob) || asset(desk) : asset(desk) || asset(mob));
  const scene = pick(ASSETS.heroScene, ASSETS.heroSceneMobile);
  const boat = pick(ASSETS.heroBoat, ASSETS.heroBoatMobile);
  const single = pick(ASSETS.heroCouple, ASSETS.heroCoupleMobile);
  const all = (paths) => {
    const urls = paths.map(asset);
    return urls.every(Boolean) ? urls : undefined;
  };
  const backPalms = all(ASSETS.heroPalmsBack);
  const frontPalms = all(ASSETS.heroPalmsFront);
  const palmLayers = ASSETS.heroPalmLayers.map(all);
  const layers = palmLayers.every(Boolean) ? palmLayers : undefined;
  const mode = scene && boat ? 'layered' : single ? 'single' : 'illustrated';
  const alt = `${wedding.groom.firstName} and ${wedding.bride.firstName} in a traditional boat on a Kerala lotus lake`;

  return (
    <section id="hero" ref={heroRef} className={`hero hero--${mode} ${ready ? 'is-ready' : ''}`} aria-labelledby="hero-title">
      <div className="hero__media" ref={bgRef}>
        {mode === 'layered' && (
          <>
            <img className="hero__layer hero__layer--bg" src={scene} alt="" fetchpriority="high" />
            <img className="hero__layer hero__layer--boat" src={boat} alt={alt} />
          </>
        )}
        {mode === 'single' && <img className="hero__layer hero__layer--bg" src={single} alt={alt} fetchpriority="high" />}
        {mode === 'illustrated' && (
          <>
            {/* depth slices, farthest first (see the parallax effect above) */}
            <div className="hero__depth" data-depth="230">
              <LotusLakeLayer variant={variant} layer="bg" part="sky" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} grove={frontPalms} />
            </div>
            <div className="hero__depth" data-depth="150">
              <LotusLakeLayer variant={variant} layer="bg" part="far" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} grove={frontPalms} />
            </div>
            <div className="hero__depth" data-depth="100">
              <LotusLakeLayer variant={variant} layer="bg" part="hills" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} grove={frontPalms} />
            </div>
            <div className="hero__depth" data-depth="0">
              <LotusLakeLayer variant={variant} layer="bg" part="water" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} grove={frontPalms} />
              <LotusLakeLayer variant={variant} layer="bg" part="waterfx" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} grove={frontPalms} />
            </div>
            <div className="hero__depth" data-depth="45">
              <LotusLakeLayer variant={variant} layer="bg" part="near" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} grove={frontPalms} />
              {frontPalms && backPalms && <LakePalms variant={variant} images={frontPalms} layers={layers} drop banks className="hero__layer hero__layer--bg hero__palms" />}
              {frontPalms && backPalms && <LakePalms variant={variant} images={frontPalms} layers={layers} side="left" banks className="hero__layer hero__layer--bg hero__palms-left" />}
            </div>
            <FlowingWater variant={variant} className="hero__layer hero__layer--back" />
            <LotusLakeLayer variant={variant} layer="back" className="hero__layer hero__layer--back" />
            {/* the boat glides in from the right; scrolling carries it away to the left */}
            <div className="hero__boat-drift">
              <LotusLakeLayer variant={variant} layer="boat" className="hero__layer hero__layer--boat" boatImage={boat} />
            </div>
            <LotusLakeLayer variant={variant} layer="front" className="hero__layer hero__layer--front" />
          </>
        )}
      </div>

      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__petals" aria-hidden="true">
        {PETALS.map(([left, delay, dur, size, tone], i) => (
          <span key={i} className="hero__petal" style={{ '--x': `${left}%`, '--delay': `${delay}s`, '--dur': `${dur}s`, '--size': `${size}px` }}>
            <Petal tone={tone} />
          </span>
        ))}
      </div>

      {/* Illustrated foreground only: the realistic hero-foreground-lotus.png was removed at the couple's request */}
      {mode === 'illustrated' && (
        <div className="hero__fg" aria-hidden="true">
          <LakeForeground className="hero__fg-art" />
        </div>
      )}

      <div className="hero__content container">
        <div className="hero__text">
          <LotusBloom tone="pink" className="hero__lotus hero__anim" style={{ '--d': '2300ms' }} />
          <p className="eyebrow hero__eyebrow hero__anim" style={{ '--d': '2450ms' }}>
            The wedding of
          </p>
          <h1 id="hero-title" className="hero__names">
            <span className="hero__name hero__anim" style={{ '--d': '2600ms' }}>
              {wedding.groom.firstName}
            </span>
            <span className="hero__amp hero__anim" style={{ '--d': '2800ms' }}>
              &amp;
            </span>
            <span className="hero__name hero__anim" style={{ '--d': '2950ms' }}>
              {wedding.bride.firstName}
            </span>
          </h1>
          <p className="hero__tagline script hero__anim" style={{ '--d': '3200ms' }}>
            {wedding.heroTagline}
          </p>
          <div className="hero__date hero__anim" style={{ '--d': '3400ms' }}>
            <span className="hero__rule" />
            <span>{wedding.dateLabel}</span>
            <span className="hero__rule" />
          </div>
        </div>
      </div>

    </section>
  );
}
