/* ==========================================================================
   Kerala visual motifs — lightweight inline SVGs that inherit `currentColor`
   so they can be tinted with the palette. All are decorative (aria-hidden).
   ========================================================================== */

import { useId } from 'react';

const svgProps = (className, rest) => ({
  className,
  'aria-hidden': true,
  focusable: 'false',
  ...rest,
});

/** Lotus — open bloom with layered petals */
export function Lotus({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 120 72" fill="none" stroke="currentColor" strokeWidth="1.4" {...svgProps(className, rest)}>
      <path d="M60 8c9 11 12 24 0 46C48 32 51 19 60 8Z" />
      <path d="M60 54C50 40 38 31 22 28c3 15 17 26 38 26Z" />
      <path d="M60 54c10-14 22-23 38-26-3 15-17 26-38 26Z" />
      <path d="M60 54C46 46 26 44 8 48c10 9 30 11 52 6Z" opacity=".75" />
      <path d="M60 54c14-8 34-10 52-6-10 9-30 11-52 6Z" opacity=".75" />
      <path d="M30 62c20 6 40 6 60 0" opacity=".55" />
    </svg>
  );
}

/** Nilavilakku — traditional brass standing lamp */
export function Nilavilakku({ className = '', lit = true, ...rest }) {
  return (
    <svg viewBox="0 0 80 200" fill="none" {...svgProps(className, rest)}>
      {lit && (
        <g className="motif-flame">
          <path d="M40 6c5 8 7 13 7 18a7 7 0 0 1-14 0c0-5 2-10 7-18Z" fill="#E9B65B" />
          <path d="M40 14c2.6 4.4 3.6 7 3.6 9.4a3.6 3.6 0 0 1-7.2 0c0-2.4 1-5 3.6-9.4Z" fill="#FFF3D6" />
        </g>
      )}
      <g fill="currentColor">
        <path d="M33 34h14l-2 6H35z" />
        <path d="M14 42h52c-2 10-12 16-26 16S16 52 14 42Z" />
        <rect x="37" y="58" width="6" height="18" rx="2" />
        <ellipse cx="40" cy="80" rx="9" ry="4" />
        <rect x="37.5" y="84" width="5" height="34" rx="2" />
        <ellipse cx="40" cy="120" rx="11" ry="4.5" />
        <rect x="37" y="124" width="6" height="26" rx="2" />
        <ellipse cx="40" cy="152" rx="8" ry="3.5" />
        <path d="M34 156h12l10 22H24z" />
        <ellipse cx="40" cy="182" rx="30" ry="7" />
        <ellipse cx="40" cy="190" rx="34" ry="5" opacity=".7" />
      </g>
    </svg>
  );
}

/** Coconut palm silhouette */
export function CoconutPalm({ className = '', flip = false, ...rest }) {
  return (
    <svg
      viewBox="0 0 160 260"
      fill="currentColor"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      {...svgProps(className, rest)}
    >
      <path d="M84 70c-6 60-2 120 12 190h-10C72 192 68 130 78 70Z" />
      <path d="M80 72C62 52 34 46 8 54c24-2 46 6 66 24Z" />
      <path d="M80 72C70 44 50 26 22 22c24 8 40 26 52 54Z" />
      <path d="M82 70C86 42 104 20 132 14c-22 12-36 32-44 60Z" />
      <path d="M84 72c20-18 48-22 72-12-26-2-46 6-66 22Z" />
      <path d="M82 74c16 2 34 14 44 34-14-12-28-20-46-26Z" />
      <path d="M78 74C62 78 46 92 40 112c10-14 24-24 40-30Z" />
      <circle cx="76" cy="80" r="4.5" />
      <circle cx="85" cy="81" r="4.5" />
      <circle cx="80" cy="87" r="4.5" />
    </svg>
  );
}

/** Jasmine sprig — small five-petal blooms */
export function Jasmine({ className = '', ...rest }) {
  const bloom = (x, y, s = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="0" cy="-7" rx="3.4" ry="7" transform={`rotate(${r})`} />
      ))}
      <circle r="2" fill="var(--c-gold)" stroke="none" />
    </g>
  );
  return (
    <svg viewBox="0 0 120 60" fill="var(--c-white)" stroke="currentColor" strokeWidth="1" {...svgProps(className, rest)}>
      <path d="M6 40c30-18 70-24 108-18" fill="none" />
      {bloom(24, 30, 1)}
      {bloom(56, 22, 1.15)}
      {bloom(90, 24, 0.95)}
    </svg>
  );
}

/* Banana leaf geometry (viewBox 240×120): stalk end at left, tip at right */
const BL = {
  mid: [[4, 60], [80, 56], [160, 50], [236, 40]],
  up: [[4, 60], [50, 10], [150, 0], [236, 40]],
  low: [[4, 60], [60, 116], [160, 96], [236, 40]],
};
const cub = (P, t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
};
const n1 = (v) => v.toFixed(1);
const BANANA = (() => {
  const veins = { up: [], low: [] };
  for (let i = 1; i < 34; i++) {
    const t = i / 34;
    const m = cub(BL.mid, t);
    for (const side of ['up', 'low']) {
      // veins sweep forward (towards the tip) from the midrib to the edge
      const e = cub(BL[side], Math.min(t + 0.07, 0.99));
      const c = [m[0] + (e[0] - m[0]) * 0.35, m[1] + (e[1] - m[1]) * 0.55];
      veins[side].push(`M${n1(m[0])} ${n1(m[1])}Q${n1(c[0])} ${n1(c[1])} ${n1(e[0])} ${n1(e[1])}`);
    }
  }
  // natural tears along the edges, following the vein direction
  const tears = [
    ['up', 0.34, 0.55],
    ['up', 0.52, 0.7],
    ['up', 0.71, 0.5],
    ['low', 0.28, 0.6],
    ['low', 0.47, 0.42],
    ['low', 0.63, 0.66],
    ['low', 0.8, 0.45],
  ].map(([side, t, depth]) => {
    const e = cub(BL[side], t + 0.07);
    const m = cub(BL.mid, t);
    const p = [e[0] + (m[0] - e[0]) * depth, e[1] + (m[1] - e[1]) * depth];
    return `M${n1(e[0] - 1.6)} ${n1(e[1])}L${n1(p[0])} ${n1(p[1])}L${n1(e[0] + 1.6)} ${n1(e[1])}Z`;
  });
  const P = (A) => `C${A[1].join(' ')} ${A[2].join(' ')} ${A[3].join(' ')}`;
  const rev = (A) => `C${A[2].join(' ')} ${A[1].join(' ')} ${A[0].join(' ')}`;
  return {
    outline: `M4 60${P(BL.up)}${rev(BL.low)}Z`,
    upHalf: `M4 60${P(BL.up)}${rev(BL.mid)}Z`,
    lowHalf: `M4 60${P(BL.mid)}${rev(BL.low)}Z`,
    midrib: `M4 60${P(BL.mid)}`,
    upEdge: `M4 60${P(BL.up)}`,
    veinsUp: veins.up.join(''),
    veinsLow: veins.low.join(''),
    tears: tears.join(''),
  };
})();

/**
 * Banana leaf — painterly two-tone leaf (lighter upper half, darker lower half),
 * pale midrib, fine parallel veins, a few natural tears and a dark painted edge.
 */
export function BananaLeaf({ className = '', flip = false, ...rest }) {
  const uid = useId().replace(/:/g, '');
  const id = (k) => `banana-${uid}-${k}`;
  return (
    <svg viewBox="0 0 240 120" {...svgProps(className, rest)}>
      <defs>
        <linearGradient id={id('up')} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#a6c96c" />
          <stop offset=".55" stopColor="#7aac4c" />
          <stop offset="1" stopColor="#5d9340" />
        </linearGradient>
        <linearGradient id={id('low')} x1="0" y1="0" x2="0.1" y2="1">
          <stop offset="0" stopColor="#4f8a3a" />
          <stop offset="1" stopColor="#2f612c" />
        </linearGradient>
        <mask id={id('m')} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="120">
          <rect width="240" height="120" fill="#fff" />
          <path d={BANANA.tears} fill="#000" />
        </mask>
      </defs>
      <g transform={flip ? 'matrix(-1 0 0 1 240 0)' : undefined} mask={`url(#${id('m')})`}>
        <path d={BANANA.upHalf} fill={`url(#${id('up')})`} />
        <path d={BANANA.lowHalf} fill={`url(#${id('low')})`} />
        <path d={BANANA.veinsUp} stroke="#dfe9b4" strokeWidth=".55" fill="none" opacity=".45" />
        <path d={BANANA.veinsLow} stroke="#1f4220" strokeWidth=".55" fill="none" opacity=".4" />
        <path d={BANANA.upEdge} stroke="#d2e39a" strokeWidth="1.4" fill="none" opacity=".45" />
        <path d={BANANA.outline} stroke="#1f3d1d" strokeWidth=".9" fill="none" opacity=".55" />
        <path d={BANANA.midrib} stroke="#e4e6a8" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d={BANANA.midrib} stroke="#9fb56a" strokeWidth=".8" fill="none" opacity=".8" transform="translate(0 1.1)" />
      </g>
    </svg>
  );
}

/** Pookalam — concentric floral rangoli used as a background pattern */
export function Pookalam({ className = '', ...rest }) {
  const ring = (r, count, petal, key) => (
    <g key={key}>
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={`M0 ${-r}c${petal} ${petal * 1.2} ${petal} ${petal * 2.4} 0 ${petal * 3.2}c${-petal} ${-petal * 0.8} ${-petal} ${-petal * 2} 0 ${-petal * 3.2}Z`}
          transform={`rotate(${(360 / count) * i})`}
        />
      ))}
    </g>
  );
  return (
    <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" strokeWidth="1" {...svgProps(className, rest)}>
      <circle r="196" />
      <circle r="188" strokeDasharray="2 6" />
      {ring(186, 48, 6, 'a')}
      <circle r="160" />
      {ring(158, 32, 9, 'b')}
      <circle r="122" />
      <circle r="114" strokeDasharray="1 5" />
      {ring(112, 24, 8, 'c')}
      <circle r="84" />
      {ring(82, 16, 10, 'd')}
      <circle r="48" />
      {ring(46, 8, 9, 'e')}
      <circle r="14" />
    </svg>
  );
}

/** Ganesha emblem fallback — Om within a lotus roundel (used until a Ganesha artwork is supplied) */
export function OmEmblem({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 100 100" {...svgProps(className, rest)}>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="currentColor" strokeWidth=".6" strokeDasharray="1.5 3.5" />
      <text
        x="50"
        y="52"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="40"
        fill="currentColor"
        fontFamily="'Nirmala UI','Noto Sans Devanagari','Mangal',serif"
      >
        ॐ
      </text>
    </svg>
  );
}

/** Thin ornamental flourish used beside headings */
export function Flourish({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 120 12" fill="none" stroke="currentColor" strokeWidth="1" {...svgProps(className, rest)}>
      <path d="M0 6h46" />
      <path d="M74 6h46" />
      <path d="M60 1l5 5-5 5-5-5z" fill="currentColor" />
      <circle cx="50" cy="6" r="1.6" fill="currentColor" />
      <circle cx="70" cy="6" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Ornamental bell for the nav / dividers */
export function TempleBell({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 40 80" fill="currentColor" {...svgProps(className, rest)}>
      <path d="M19 0h2v26h-2z" />
      <circle cx="20" cy="30" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M20 34c-8 0-12 8-12 20 0 6-3 10-6 12h36c-3-2-6-6-6-12 0-12-4-20-12-20Z" />
      <circle cx="20" cy="72" r="4" />
    </svg>
  );
}

/** Filled lotus bloom — tone 'white' (invitation accents) or 'pink' (subtle floral decoration) */
export function LotusBloom({ className = '', tone = 'white', ...rest }) {
  const fill = tone === 'pink' ? 'var(--c-lotus-pink)' : 'var(--c-lotus-white)';
  const inner = tone === 'pink' ? 'var(--c-lotus-pink-soft)' : 'var(--c-white)';
  return (
    <svg viewBox="0 0 120 80" stroke="var(--c-gold)" strokeWidth="1" strokeLinejoin="round" {...svgProps(className, rest)}>
      <path d="M60 64C44 60 22 58 6 62c12 10 34 12 54 2Z" fill={fill} />
      <path d="M60 64c16-4 38-6 54-2-12 10-34 12-54 2Z" fill={fill} />
      <path d="M60 64C46 48 32 38 16 34c2 16 20 28 44 30Z" fill={fill} />
      <path d="M60 64c14-16 28-26 44-30-2 16-20 28-44 30Z" fill={fill} />
      <path d="M60 64C50 50 46 34 48 18c8 8 13 22 12 46Z" fill={inner} />
      <path d="M60 64c10-14 14-30 12-46-8 8-13 22-12 46Z" fill={inner} />
      <path d="M60 64C54 46 54 26 60 8c6 18 6 38 0 56Z" fill={fill} />
      <path d="M40 70c13 4 27 4 40 0" fill="none" opacity=".6" />
    </svg>
  );
}

/** Pink lotus flanked by two white lotuses — for invitation cards and closing accents */
export function LotusCluster({ className = '', ...rest }) {
  return (
    <span className={`lotus-cluster ${className}`} aria-hidden="true" {...rest}>
      <LotusBloom tone="white" className="lotus-cluster__side" />
      <LotusBloom tone="pink" className="lotus-cluster__main" />
      <LotusBloom tone="white" className="lotus-cluster__side" />
    </span>
  );
}

/** Kathakali — line-art face with kireedam (crown) and chutti; a distinctive accent, use sparingly */
export function Kathakali({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 120 140" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" {...svgProps(className, rest)}>
      {/* halo of the kireedam */}
      <circle cx="60" cy="52" r="46" />
      <circle cx="60" cy="52" r="40" strokeDasharray="2 4" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={60 + Math.cos(a) * 40}
            y1={52 + Math.sin(a) * 40}
            x2={60 + Math.cos(a) * 46}
            y2={52 + Math.sin(a) * 46}
          />
        );
      })}
      {/* crown band */}
      <path d="M30 50c8-10 52-10 60 0" />
      <path d="M33 44c8-8 46-8 54 0" />
      <circle cx="60" cy="38" r="4" fill="currentColor" />
      {/* face */}
      <path d="M36 54c0 24 10 42 24 44 14-2 24-20 24-44" fill="var(--c-ivory)" />
      {/* chutti — the white paper ridge framing the face */}
      <path d="M34 58c-2 26 10 48 26 50 16-2 28-24 26-50" strokeDasharray="1 3.2" strokeWidth="2.4" />
      {/* brows & eyes */}
      <path d="M42 62c5-4 10-4 14-1M64 61c4-3 9-3 14 1" />
      <path d="M42 68c4-3 10-3 14 0-4 2-10 2-14 0ZM64 68c4-3 10-3 14 0-4 2-10 2-14 0Z" fill="currentColor" />
      {/* nose tilak & mouth */}
      <path d="M60 56v14" />
      <path d="M50 86c6 4 14 4 20 0" />
      <path d="M53 86c4 1.5 10 1.5 14 0" />
      {/* ear ornaments */}
      <circle cx="31" cy="72" r="5" />
      <circle cx="89" cy="72" r="5" />
      {/* neck ornament */}
      <path d="M44 110c10 8 22 8 32 0" />
      <path d="M40 118c12 10 28 10 40 0" strokeDasharray="1 4" />
    </svg>
  );
}

/** Chenda — the cylindrical Kerala temple drum with crossed sticks */
export function Chenda({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 120 150" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" {...svgProps(className, rest)}>
      {/* drum body (animated in the countdown) */}
      <g className="chenda__body">
      <ellipse cx="60" cy="56" rx="34" ry="10" fill="var(--c-ivory)" />
      <path d="M26 56v68c0 6 15 10 34 10s34-4 34-10V56" />
      <ellipse cx="60" cy="56" rx="28" ry="7" strokeDasharray="1.5 3" />
      {/* rope lacing */}
      <path d="M30 66l10 54M40 66l-10 54M44 68l10 56M54 68l-10 56M66 68l10 56M76 68l-10 56M80 66l10 54M90 66l-10 54" opacity=".75" />
      <path d="M26 92c0 6 15 10 34 10s34-4 34-10" />
      {/* strap */}
      <path d="M26 64c-10 10-12 30-6 46M94 64c10 10 12 30 6 46" opacity=".6" />
      </g>
      {/* ripples on the drum head where a stick lands */}
      <ellipse className="chenda__hit chenda__hit--l" cx="58" cy="55" rx="10" ry="3" />
      <ellipse className="chenda__hit chenda__hit--r" cx="62" cy="55" rx="10" ry="3" />
      {/* sticks, pivoting at the hand end */}
      <path className="chenda__stick chenda__stick--l" d="M22 8l42 44" strokeWidth="2.2" />
      <g className="chenda__stick chenda__stick--r">
        <path d="M98 8L56 52" strokeWidth="2.2" />
        <path d="M98 8c3-2 6 1 4 4" />
      </g>
    </svg>
  );
}

export const MOTIFS = {
  lotus: Lotus,
  lotusBloom: LotusCluster,
  lamp: Nilavilakku,
  palm: CoconutPalm,
  jasmine: Jasmine,
  leaf: BananaLeaf,
  kathakali: Kathakali,
  chenda: Chenda,
};
