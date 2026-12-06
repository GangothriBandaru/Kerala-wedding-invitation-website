import { wedding } from '../../data/wedding';
import { ASSETS, asset } from '../../data/assets';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { LakePalms, LotusLakeLayer } from '../../sections/02-WeddingHero/LotusLakeScene';
import { NalukettuHouse } from '../../sections/08-VenueDirections/NalukettuScene';
import { LotusBloom, LotusCluster, Pookalam } from '../motifs/Motifs';
import { Reveal } from '../ui/Reveal';
import './Footer.css';

const LINKS = [
  ['couple', 'The Couple'],
  ['celebrations', 'Celebrations'],
  ['countdown', 'Countdown'],
  ['gallery', 'Gallery'],
  ['venue', 'Venue'],
  ['rsvp', 'RSVP'],
];

/** A lamplit nalukettu on the far bank, drawn in the lake's own coordinates */
function LakeHouse({ variant }) {
  const [w, h, x, y] = variant === 'mobile' ? [900, 1600, 450, 912] : [1600, 900, 800, 600];
  return (
    <svg className="footer__layer" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="footer-tiles" width="22" height="14" patternUnits="userSpaceOnUse">
          <rect width="22" height="14" fill="#8a5d3b" />
          <path d="M0 13h22M11 0v14" stroke="#6d4a2e" strokeWidth="1.5" />
          <path d="M0 0h22" stroke="#a47452" strokeWidth="1" />
        </pattern>
        <radialGradient id="footer-lamp">
          <stop offset="0" stopColor="#ffdf9c" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffdf9c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="footer-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".34" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="footer-refl-mask" maskUnits="userSpaceOnUse" x="0" y={y} width={w} height="150">
          <rect x="0" y={y} width={w} height="150" fill="url(#footer-refl)" />
        </mask>
      </defs>
      {/* reflection, bank, house, lamplight */}
      <g mask="url(#footer-refl-mask)">
        <g transform={`translate(${x} ${y}) scale(.4 -.34) translate(-800 -634)`}>
          <NalukettuHouse tiles="url(#footer-tiles)" />
        </g>
      </g>
      <path d={`M${x - 330} ${y + 4}Q${x} ${y - 34} ${x + 330} ${y + 4}Q${x} ${y + 12} ${x - 330} ${y + 4}Z`} fill="#6f8463" />
      <g transform={`translate(${x} ${y - 6}) scale(.4) translate(-800 -634)`}>
        <NalukettuHouse tiles="url(#footer-tiles)" />
        {[450, 590, 800, 1010, 1150].map((cx) => (
          <circle key={cx} cx={cx} cy="520" r="90" fill="url(#footer-lamp)" />
        ))}
      </g>
    </svg>
  );
}

/** Soft light streaks drifting across the pond, so the water seems to flow.
    Two identical tiles side by side scroll left forever without a seam. */
function FlowingWater({ variant }) {
  const [w, h, horizon] = variant === 'mobile' ? [900, 1600, 912] : [1600, 900, 600];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const streaks = [];
  for (let i = 0; i < 46; i++) {
    const t = Math.pow(rnd(), 1.4); // more streaks near the horizon
    const y = horizon + 8 + t * (h - horizon - 20);
    const len = (30 + rnd() * 70) * (0.5 + t * 1.4);
    streaks.push({ x: rnd() * w, y, len, wid: 0.8 + t * 2.2, op: 0.4 + rnd() * 0.4 });
  }
  const tile = (dx) =>
    streaks.map((s, i) => (
      <path key={`${dx}-${i}`} d={`M${(s.x + dx).toFixed(1)} ${s.y.toFixed(1)}h${s.len.toFixed(1)}`} strokeWidth={s.wid} opacity={s.op} />
    ));
  return (
    <svg className="footer__layer footer__flow" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="footer-flow-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".08" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity=".6" />
        </linearGradient>
        <mask id="footer-flow-mask" maskUnits="userSpaceOnUse" x="0" y={horizon} width={w} height={h - horizon}>
          <rect x="0" y={horizon} width={w} height={h - horizon} fill="url(#footer-flow-fade)" />
        </mask>
      </defs>
      <g mask="url(#footer-flow-mask)">
        <g className="footer__flow-band" stroke="#fffaf0" strokeLinecap="round" fill="none" style={{ '--flow-w': `${w}px` }}>
          {tile(0)}
          {tile(w)}
        </g>
      </g>
    </svg>
  );
}

/** Section 09 — Footer: the hero's lotus lake with a nalukettu, then a Kasavu-edged panel */
export function Footer({ hidden, music }) {
  const isMobile = useMediaQuery('(max-width: 720px), (max-aspect-ratio: 4/5)');
  const variant = isMobile ? 'mobile' : 'desktop';
  const all = (paths) => {
    const urls = paths.map(asset);
    return urls.every(Boolean) ? urls : undefined;
  };
  const front = all(ASSETS.heroPalmsFront);
  const back = front && all(ASSETS.heroPalmsBack);
  const { groom, bride, venue } = wedding;

  return (
    <footer className="footer" aria-hidden={hidden || undefined}>
      <div className="footer__scene">
        <LotusLakeLayer variant={variant} layer="bg" className="footer__layer" palms={back} />
        <LakeHouse variant={variant} />
        {back && <LakePalms variant={variant} images={front} className="footer__layer" />}
        {back && <LakePalms variant={variant} images={front} side="left" className="footer__layer footer__palms-left" />}
        <FlowingWater variant={variant} />
        <LotusLakeLayer variant={variant} layer="back" className="footer__layer footer__pads" />
        <LotusLakeLayer variant={variant} layer="front" className="footer__layer footer__pads footer__pads--front" />
        <div className="footer__veil" aria-hidden="true" />
        <Reveal className="footer__closing">
          <p className="eyebrow">{wedding.closingBlessing}</p>
          <h2 className="footer__heading">{wedding.footerHeading}</h2>
          <p className="footer__meaning script">{wedding.closingBlessingMeaning}</p>
        </Reveal>
      </div>

      <div className="footer__panel">
        <Pookalam className="footer__pookalam" />
        <div className="footer__frame">
          <LotusCluster className="footer__cluster" />
          <p className="footer__love script">With love,</p>
          <p className="footer__names">
            <span>{groom.firstName}</span> <i>&amp;</i> <span>{bride.firstName}</span>
          </p>
          <p className="footer__meta">
            <span>{wedding.dateLabel}</span>
            <LotusBloom tone="white" className="footer__dot" />
            <span>
              {venue.name}, {venue.location}
            </span>
          </p>
          <nav aria-label="Footer">
            <ul className="footer__links">
              {LINKS.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="footer__thanks">{wedding.thankYouMessage}</p>
          <div className="footer__actions">
            <button type="button" className="footer__btn" onClick={music.toggle} aria-pressed={music.playing}>
              <span aria-hidden="true">♪</span> {music.note || (music.playing ? 'Pause music' : 'Play music')}
            </button>
            <a href="#hero" className="footer__btn">
              <span aria-hidden="true">↑</span> Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
