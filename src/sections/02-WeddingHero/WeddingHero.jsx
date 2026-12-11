import { useEffect, useRef } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS, asset } from '../../data/assets';
import { useParallax } from '../../hooks/useParallax';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { LotusBloom } from '../../components/motifs/Motifs';
import { Petal } from '../../components/motifs/Botanicals';
import { LotusLakeLayer, LakePalms, LakeForeground, FlowingWater, boatBox } from './LotusLakeScene';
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
  const bgRef = useParallax(0.12);
  const heroRef = useRef(null);
  const trackRef = useRef(null);
  const boatRef = useRef(null);
  const reduced = useReducedMotion();

  /* Scroll-driven scene, all transforms/opacity updated once per animation frame (no re-renders):
     1. pinned briefly (the hero holds while a short track scrolls by): the boat glides to the
        horizontal centre and comes a touch closer (≈1.07×), settling low in the frame by the
        seam with Meet the Couple; the lake behind softens slightly and the names fade;
     2. released: the hero scrolls away as before — depth slices sink at different speeds
        (data-depth = px sunk by the end) and the boat rides with the water, clipped at the
        hero's edge, so it never covers the next section. */
  useEffect(() => {
    const hero = heroRef.current;
    const track = trackRef.current;
    if (!hero || !track || reduced) return undefined;
    const stage = boatRef.current;
    const layers = [...hero.querySelectorAll('[data-depth]')];
    const text = hero.querySelector('.hero__content');
    const defocus = hero.querySelector('.hero__defocus');
    const phone = window.matchMedia('(max-width: 720px), (max-aspect-ratio: 4/5)');
    const tablet = window.matchMedia('(max-width: 1100px)');
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    let frame = 0;
    let m = null;

    const measure = () => {
      const pinH = hero.offsetHeight;
      m = { pinH, dist: Math.max(1, track.offsetHeight - pinH), start: track.getBoundingClientRect().top + window.scrollY };
      if (!stage) return;
      /* where the boat artwork sits on screen (the SVG is "slice"-fitted to the stage) */
      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      const b = boatBox(phone.matches ? 'mobile' : 'desktop');
      const s = Math.max(W / b.vw, H / b.vh);
      const ox = (W - b.vw * s) / 2;
      const oy = (H - b.vh * s) / 2;
      const cx = ox + b.cx * s;
      const top = oy + b.top * s;
      const bottom = oy + b.bottom * s;
      const cy = (top + bottom) / 2;
      /* a gentle step closer, never wider than the screen */
      const S = Math.min(phone.matches ? 1.03 : tablet.matches ? 1.05 : 1.07, (0.98 * W) / (b.width * s));
      /* the hull settles just inside the hero's lower edge, by the seam with the next section */
      const seam = -stage.offsetTop + pinH * (phone.matches ? 0.95 : 0.975);
      m.S = S;
      m.dx = W / 2 - cx;
      m.dy = Math.max(0, seam - (cy + (bottom - cy) * S));
      stage.style.transformOrigin = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    };

    const update = () => {
      frame = 0;
      if (!m) measure();
      const y = window.scrollY - m.start;
      const p = clamp(y / m.dist);
      const e = ease(p);
      if (stage) {
        /* after release the boat sinks with the lake (matches .hero__media's 0.12 parallax) */
        const ride = Math.max(0, y - m.dist) * 0.12;
        stage.style.transform = `translate3d(${(m.dx * e).toFixed(1)}px, ${(m.dy * e + ride).toFixed(1)}px, 0) scale(${(1 + (m.S - 1) * e).toFixed(4)})`;
      }
      if (defocus) defocus.style.opacity = e.toFixed(3);
      if (text) {
        const t = ease(clamp(p / 0.6));
        text.style.transform = `translate3d(0, ${(-40 * t).toFixed(1)}px, 0)`;
        text.style.opacity = (1 - t).toFixed(3);
      }
      /* after release: depth parallax as the hero scrolls away (gentler on tablets, none on phones) */
      const k = phone.matches ? 0 : tablet.matches ? 0.5 : 1;
      const q = clamp((y - m.dist) / m.pinH) * k;
      for (const l of layers) l.style.transform = `translate3d(0, ${(q * l.dataset.depth).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      m = null;
      onScroll();
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
      if (stage) stage.style.transform = '';
    };
  }, [reduced, variant]);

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
    /* the track gives the pinned glide its scroll distance; the pin holds hero + boat in view */
    <div ref={trackRef} className={`hero-track${reduced ? '' : ' hero-track--pinned'}`}>
    <div className="hero-pin">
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
              <LotusLakeLayer variant={variant} layer="bg" part="sky" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
            </div>
            <div className="hero__depth" data-depth="150">
              <LotusLakeLayer variant={variant} layer="bg" part="far" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
            </div>
            <div className="hero__depth" data-depth="100">
              <LotusLakeLayer variant={variant} layer="bg" part="hills" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
            </div>
            <div className="hero__depth" data-depth="0">
              <LotusLakeLayer variant={variant} layer="bg" part="water" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
              <LotusLakeLayer variant={variant} layer="bg" part="waterfx" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
            </div>
            <div className="hero__depth" data-depth="45">
              <LotusLakeLayer variant={variant} layer="bg" part="near" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
              {frontPalms && backPalms && <LakePalms variant={variant} images={frontPalms} layers={layers} drop className="hero__layer hero__layer--bg hero__palms" />}
              {frontPalms && backPalms && <LakePalms variant={variant} images={frontPalms} layers={layers} side="left" className="hero__layer hero__layer--bg hero__palms-left" />}
            </div>
            <FlowingWater variant={variant} className="hero__layer hero__layer--back" />
            <LotusLakeLayer variant={variant} layer="back" className="hero__layer hero__layer--back" />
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

      {/* softly defocuses the lake behind the boat as it glides */}
      <div className="hero__defocus" aria-hidden="true" />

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

    {/* boat & couple on their own layer above the softened lake, so they stay sharp */}
    {mode === 'illustrated' && (
      <div ref={boatRef} className={`hero__boat${ready ? ' is-ready' : ''}`}>
        <LotusLakeLayer variant={variant} layer="boat" className="hero__layer hero__layer--boat" boatImage={boat} />
      </div>
    )}
    </div>
    </div>
  );
}
