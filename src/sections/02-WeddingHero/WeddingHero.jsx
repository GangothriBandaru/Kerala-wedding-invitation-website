import { wedding } from '../../data/wedding';
import { ASSETS, asset } from '../../data/assets';
import { useParallax } from '../../hooks/useParallax';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { KasavuEdge } from '../../components/ui/KasavuDivider';
import { LotusBloom } from '../../components/motifs/Motifs';
import { Petal } from '../../components/motifs/Botanicals';
import { LotusLakeLayer, LakePalms, LakeForeground } from './LotusLakeScene';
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
  const fgRef = useParallax(-0.08);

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
  const mode = scene && boat ? 'layered' : single ? 'single' : 'illustrated';
  const alt = `${wedding.groom.firstName} and ${wedding.bride.firstName} in a traditional boat on a Kerala lotus lake`;

  return (
    <section id="hero" className={`hero hero--${mode} ${ready ? 'is-ready' : ''}`} aria-labelledby="hero-title">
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
            <LotusLakeLayer variant={variant} layer="bg" className="hero__layer hero__layer--bg" palms={frontPalms && backPalms} />
            {frontPalms && backPalms && <LakePalms variant={variant} images={frontPalms} className="hero__layer hero__layer--bg hero__palms" />}
            {frontPalms && backPalms && <LakePalms variant={variant} images={frontPalms} side="left" className="hero__layer hero__layer--bg hero__palms-left" />}
            <LotusLakeLayer variant={variant} layer="back" className="hero__layer hero__layer--back" />
            <LotusLakeLayer variant={variant} layer="boat" className="hero__layer hero__layer--boat" boatImage={boat} />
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
        <div className="hero__fg" ref={fgRef} aria-hidden="true">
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
          </div>
        </div>
      </div>

      <a href="#couple" className="hero__scroll hero__anim" style={{ '--d': '3800ms' }}>
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
      <KasavuEdge position="bottom" />
    </section>
  );
}
