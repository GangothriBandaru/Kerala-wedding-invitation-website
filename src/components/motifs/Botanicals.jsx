/* ==========================================================================
   Botanical & architectural illustrations (decorative, aria-hidden SVG).
   Coconut fronds, lotus pads, lotus pond strips, kuruthola festoons,
   the Kerala "mukhappu" gable and a brass urli with floating flowers.
   ========================================================================== */
import { LotusBloom } from './Motifs';

const hidden = { 'aria-hidden': true, focusable: 'false' };

/** Deterministic pseudo-random generator so illustrations render identically every time */
export function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Arching coconut frond — a curved rachis with drooping leaflets. Great for corner framing. */
export function CoconutFrond({ className = '', leaflets = 34, seed = 5, ...rest }) {
  // Rachis: quadratic curve from base, arching up then drooping to the tip
  const P0 = [10, 200];
  const P1 = [190, -20];
  const P2 = [410, 150];
  const rnd = seeded(seed);
  const pt = (t) => [
    (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t ** 2 * P2[0],
    (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t ** 2 * P2[1],
  ];
  const tangent = (t) => {
    const dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]);
    const dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]);
    return Math.atan2(dy, dx);
  };

  /** A slender, tapered leaflet that droops under gravity */
  const leaflet = ([x, y], angle, len, width) => {
    const gravity = 0.55; // pulls the tip downward
    const tx = x + Math.cos(angle) * len;
    const ty = y + Math.sin(angle) * len + len * gravity * 0.6;
    const mx = x + Math.cos(angle) * len * 0.5;
    const my = y + Math.sin(angle) * len * 0.5 + len * gravity * 0.12;
    const nx = -Math.sin(angle) * width;
    const ny = Math.cos(angle) * width;
    return `M${x} ${y}Q${mx + nx} ${my + ny} ${tx} ${ty}Q${mx - nx} ${my - ny} ${x} ${y}Z`;
  };

  const leaves = [];
  for (let i = 1; i <= leaflets; i++) {
    const t = 0.05 + (i / (leaflets + 1)) * 0.95;
    const p = pt(t);
    const a = tangent(t);
    const len = (60 + Math.sin(t * Math.PI) * 95) * (0.85 + rnd() * 0.3);
    const w = 3.2 + rnd() * 1.6;
    leaves.push({ d: leaflet(p, a - 1.05 - rnd() * 0.25, len * 0.9, w), o: 0.9 + rnd() * 0.1 });
    leaves.push({ d: leaflet(p, a + 1.0 + rnd() * 0.3, len, w), o: 0.78 + rnd() * 0.15 });
  }
  return (
    <svg viewBox="0 0 440 340" fill="currentColor" className={className} {...hidden} {...rest}>
      {leaves.map((l, i) => (
        <path key={i} d={l.d} opacity={l.o} />
      ))}
      <path d={`M${P0[0]} ${P0[1]}Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/** Single lotus pad (leaf) seen in perspective */
export function LotusPad({ cx, cy, r, tilt = 0.38, fill = 'var(--c-leaf)', notch = 0 }) {
  const ry = r * tilt;
  const a = notch;
  const x1 = cx + Math.cos(a - 0.18) * r;
  const y1 = cy + Math.sin(a - 0.18) * ry;
  const x2 = cx + Math.cos(a + 0.18) * r;
  const y2 = cy + Math.sin(a + 0.18) * ry;
  return (
    <g>
      <path
        d={`M${cx} ${cy}L${x1} ${y1}A${r} ${ry} 0 1 0 ${x2} ${y2}Z`}
        fill={fill}
      />
      <ellipse cx={cx} cy={cy} rx={r * 0.92} ry={ry * 0.92} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
    </g>
  );
}

/**
 * A strip of lotus pads with pink & white blooms — used as foreground or as a
 * decorative "pond edge" at the bottom of sections.
 */
export function LotusPond({ className = '', seed = 7, width = 1600, height = 260, density = 26, blooms = 9, ...rest }) {
  const rnd = seeded(seed);
  const pads = Array.from({ length: density }, () => {
    const y = height * (0.35 + rnd() * 0.65);
    const r = 30 + (y / height) * 80 + rnd() * 20;
    return { x: rnd() * width, y, r, n: rnd() * Math.PI * 2, shade: rnd() };
  }).sort((a, b) => a.y - b.y);
  const flowers = Array.from({ length: blooms }, (_, i) => ({
    x: (width / blooms) * (i + 0.5) + (rnd() - 0.5) * 80,
    y: height * (0.25 + rnd() * 0.45),
    s: 0.7 + rnd() * 0.9,
    pink: rnd() > 0.45,
  }));
  const shades = ['var(--c-leaf)', 'var(--c-leaf-deep)', 'var(--c-forest-soft)', '#7d8d6f'];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMax slice" className={className} {...hidden} {...rest}>
      {pads.map((p, i) => (
        <LotusPad key={i} cx={p.x} cy={p.y} r={p.r} notch={p.n} fill={shades[Math.floor(p.shade * shades.length)]} />
      ))}
      {flowers.map((f, i) => (
        <g key={`f${i}`} transform={`translate(${f.x - 60 * f.s} ${f.y - 80 * f.s}) scale(${f.s})`}>
          <path d="M60 66v70" stroke="var(--c-leaf-deep)" strokeWidth="3" />
          <BloomPaths tone={f.pink ? 'pink' : 'white'} />
        </g>
      ))}
    </svg>
  );
}

/** Inline lotus bloom paths (same shape as <LotusBloom>, usable inside other SVGs) */
export function BloomPaths({ tone = 'pink' }) {
  const fill = tone === 'pink' ? 'var(--c-lotus)' : 'var(--c-lotus-white)';
  const inner = tone === 'pink' ? 'var(--c-lotus-soft)' : 'var(--c-white)';
  const stroke = tone === 'pink' ? 'var(--c-lotus-deep)' : 'var(--c-gold-soft)';
  return (
    <g stroke={stroke} strokeWidth="1" strokeLinejoin="round">
      <path d="M60 64C44 60 22 58 6 62c12 10 34 12 54 2Z" fill={fill} />
      <path d="M60 64c16-4 38-6 54-2-12 10-34 12-54 2Z" fill={fill} />
      <path d="M60 64C46 48 32 38 16 34c2 16 20 28 44 30Z" fill={fill} />
      <path d="M60 64c14-16 28-26 44-30-2 16-20 28-44 30Z" fill={fill} />
      <path d="M60 64C50 50 46 34 48 18c8 8 13 22 12 46Z" fill={inner} />
      <path d="M60 64c10-14 14-30 12-46-8 8-13 22-12 46Z" fill={inner} />
      <path d="M60 64C54 46 54 26 60 8c6 18 6 38 0 56Z" fill={fill} />
    </g>
  );
}

/** Kuruthola — festoon of tender-coconut-leaf pendants used at Kerala weddings */
export function Kuruthola({ className = '', count = 18, ...rest }) {
  const w = 60;
  return (
    <svg
      viewBox={`0 0 ${count * w} 90`}
      preserveAspectRatio="xMidYMin slice"
      className={className}
      {...hidden}
      {...rest}
    >
      <path d={`M0 6Q${(count * w) / 2} 26 ${count * w} 6`} stroke="var(--c-gold)" strokeWidth="2" fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const x = i * w + w / 2;
        const sag = 6 + Math.sin((i / (count - 1)) * Math.PI) * 18;
        const long = i % 2 === 0;
        return (
          <g key={i} transform={`translate(${x} ${sag})`}>
            <path d={`M0 0L-13 ${long ? 46 : 34}L0 ${long ? 62 : 46}L13 ${long ? 46 : 34}Z`} fill="#e3d9a8" stroke="#c8b77a" strokeWidth="1" />
            <path d={`M0 4V${long ? 58 : 42}M-7 ${long ? 30 : 22}L0 ${long ? 40 : 30}L7 ${long ? 30 : 22}`} stroke="#b9a564" strokeWidth="1" fill="none" />
            {long && <circle cy="70" r="4" fill="var(--c-lotus-white)" stroke="var(--c-gold-soft)" />}
          </g>
        );
      })}
    </svg>
  );
}

/** Mukhappu — the carved triangular wooden gable of Kerala architecture */
export function Mukhappu({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 400 150" className={className} {...hidden} {...rest}>
      <defs>
        <linearGradient id="mk-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--c-teak-light)" />
          <stop offset="1" stopColor="var(--c-teak-deep)" />
        </linearGradient>
        <pattern id="mk-lattice" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="var(--c-teak-deep)" />
          <rect x="2" y="2" width="10" height="10" fill="#6b4c30" />
        </pattern>
      </defs>
      {/* outer gable with upturned eaves */}
      <path d="M0 148L200 6l200 142h-24L200 30 24 148Z" fill="url(#mk-wood)" />
      {/* lattice infill */}
      <path d="M44 140L200 36l156 104Z" fill="url(#mk-lattice)" />
      {/* carved inner frame */}
      <path d="M44 140L200 36l156 104" fill="none" stroke="var(--c-gold)" strokeWidth="2" />
      {/* central medallion */}
      <circle cx="200" cy="100" r="22" fill="var(--c-teak-deep)" stroke="var(--c-gold)" strokeWidth="2" />
      <g transform="translate(176 78) scale(.4)">
        <BloomPaths tone="white" />
      </g>
      {/* finial */}
      <path d="M200 6v-6" stroke="var(--c-gold)" strokeWidth="4" />
      <circle cx="200" cy="2" r="4" fill="var(--c-gold)" />
      {/* hanging brass bells at eaves */}
      {[30, 370].map((x) => (
        <g key={x} transform={`translate(${x} 140)`} fill="var(--c-gold)">
          <path d="M-1 0h2v6h-2z" />
          <path d="M0 6c-4 0-6 4-6 8h12c0-4-2-8-6-8Z" />
        </g>
      ))}
    </svg>
  );
}

/** Brass urli (wide bowl) with floating lotus & jasmine — placed at thresholds */
export function Urli({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 240 110" className={className} {...hidden} {...rest}>
      <defs>
        <linearGradient id="urli-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2c98d" />
          <stop offset=".5" stopColor="var(--c-gold)" />
          <stop offset="1" stopColor="var(--c-gold-deep)" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="40" rx="112" ry="18" fill="#6c8a7a" />
      <ellipse cx="120" cy="40" rx="112" ry="18" fill="none" stroke="url(#urli-brass)" strokeWidth="6" />
      <path d="M8 42c6 34 50 56 112 56s106-22 112-56c-8 12-50 20-112 20S16 54 8 42Z" fill="url(#urli-brass)" />
      <ellipse cx="120" cy="102" rx="40" ry="6" fill="var(--c-gold-deep)" />
      {/* floating flowers */}
      <g transform="translate(70 4) scale(.62)">
        <BloomPaths tone="pink" />
      </g>
      <g transform="translate(118 12) scale(.48)">
        <BloomPaths tone="white" />
      </g>
      {[48, 58, 170, 182, 150].map((x, i) => (
        <circle key={x} cx={x} cy={36 + (i % 2) * 6} r="4" fill="var(--c-lotus-white)" stroke="var(--c-gold-soft)" />
      ))}
    </svg>
  );
}

/** Small lotus petal — used for drifting petal animation */
export function Petal({ className = '', tone = 'pink', ...rest }) {
  return (
    <svg viewBox="0 0 20 32" className={className} {...hidden} {...rest}>
      <path
        d="M10 1C16 9 18 20 10 31 2 20 4 9 10 1Z"
        fill={tone === 'pink' ? 'var(--c-lotus)' : 'var(--c-lotus-white)'}
        stroke={tone === 'pink' ? 'var(--c-lotus-deep)' : 'var(--c-gold-soft)'}
        strokeWidth=".8"
      />
    </svg>
  );
}

export { LotusBloom };
