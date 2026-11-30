/* ==========================================================================
   Section 01 — welcome-screen artwork (original drawings)
   Flower parts: open lotus, drooping lotus, bud, leaf, jasmine tassel
   - LotusThoranam: garland across the top; nothing sits outside its viewBox
   - LotusHanging:  side garland; a jasmine cord fills whatever height remains
   ========================================================================== */
import { useId } from 'react';

const f = (n) => Number(n).toFixed(1);
const hidden = { 'aria-hidden': true, focusable: 'false' };
const useIds = (p) => {
  const uid = `${p}-${useId().replace(/:/g, '')}`;
  return (k) => `${uid}-${k}`;
};

/* [base, middle, tip, edge] */
const TONES = {
  pink: ['#bd6f74', '#dfa09f', '#f5d6cf', '#a85f65'],
  pinkDeep: ['#a4565e', '#cb8485', '#e6b4ae', '#94505a'],
  white: ['#dcdcb8', '#f8f4e6', '#fffefa', '#c2b48c'],
  whiteDeep: ['#c9c9a2', '#ebe4cf', '#f8f3e4', '#b5a77e'],
};

function Paint({ id }) {
  return (
    <defs>
      {Object.entries(TONES).map(([k, [base, mid, tip]]) => (
        <linearGradient key={k} id={id(k)} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={base} />
          <stop offset=".42" stopColor={mid} />
          <stop offset="1" stopColor={tip} />
        </linearGradient>
      ))}
      <linearGradient id={id('leaf')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a3ba87" />
        <stop offset=".5" stopColor="#718f60" />
        <stop offset="1" stopColor="#4f6e49" />
      </linearGradient>
      <radialGradient id={id('gold')} cx=".35" cy=".3" r=".75">
        <stop offset="0" stopColor="#f8eac0" />
        <stop offset=".6" stopColor="#c8a66a" />
        <stop offset="1" stopColor="#8a6c38" />
      </radialGradient>
      <radialGradient id={id('pearl')} cx=".38" cy=".3" r=".8">
        <stop offset="0" stopColor="#fffefb" />
        <stop offset=".65" stopColor="#f4ecd8" />
        <stop offset="1" stopColor="#cfc09a" />
      </radialGradient>
      <filter id={id('shade')} x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#4b3a22" floodOpacity=".26" />
      </filter>
    </defs>
  );
}

/** Pointed petal from (0,0) up to (0,-len) */
function Petal({ id, tone, len, w, rot }) {
  const edge = TONES[tone][3];
  return (
    <g transform={`rotate(${f(rot)})`}>
      <path
        d={`M0 0C${f(w * 0.7)} ${f(-len * 0.12)} ${f(w * 1.15)} ${f(-len * 0.62)} 0 ${f(-len)}C${f(-w * 1.15)} ${f(-len * 0.62)} ${f(-w * 0.7)} ${f(-len * 0.12)} 0 0Z`}
        fill={`url(#${id(tone)})`}
        stroke={edge}
        strokeWidth=".55"
      />
      <path
        d={`M0 ${f(-len * 0.12)}V${f(-len * 0.86)}M${f(-w * 0.2)} ${f(-len * 0.16)}Q${f(-w * 0.52)} ${f(-len * 0.5)} ${f(-w * 0.16)} ${f(-len * 0.8)}M${f(w * 0.2)} ${f(-len * 0.16)}Q${f(w * 0.52)} ${f(-len * 0.5)} ${f(w * 0.16)} ${f(-len * 0.8)}`}
        stroke={edge}
        strokeWidth=".4"
        fill="none"
        opacity=".38"
      />
    </g>
  );
}

const deepOf = (tone) => (tone === 'pink' ? 'pinkDeep' : 'whiteDeep');
const around = (n, off = 0) => Array.from({ length: n }, (_, i) => off + (360 / n) * i);

/** Open lotus facing the viewer; radius ≈ 36 at s=1 */
function OpenLotus({ id, tone, x = 0, y = 0, s = 1, rot = 0 }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})`} filter={`url(#${id('shade')})`}>
      {around(9, 4).map((a, i) => (
        <Petal key={`a${i}`} id={id} tone={deepOf(tone)} len={34 + (i % 3)} w={9.5} rot={a} />
      ))}
      {around(8, 24).map((a, i) => (
        <Petal key={`b${i}`} id={id} tone={tone} len={27 + (i % 2)} w={8.5} rot={a} />
      ))}
      {around(6, 10).map((a, i) => (
        <Petal key={`c${i}`} id={id} tone={tone} len={18} w={6.6} rot={a} />
      ))}
      {around(16).map((a) => (
        <g key={`s${a}`} transform={`rotate(${a})`}>
          <path d="M0 -4V-9.4" stroke="#d8b04e" strokeWidth=".8" />
          <circle cy="-9.6" r="1.1" fill="#edcb6c" />
        </g>
      ))}
      <circle r="5.2" fill="#b9bf6c" stroke="#8f9a4c" strokeWidth=".6" />
      {around(6).map((a) => (
        <circle key={`d${a}`} r=".8" cy="-2.7" fill="#7c8a3f" transform={`rotate(${a})`} />
      ))}
    </g>
  );
}

/** Lotus hanging face-down from (0,0): ≈ 64 wide × 46 tall at s=1 */
function DroopLotus({ id, tone, x = 0, y = 0, s = 1, rot = 0 }) {
  const deep = deepOf(tone);
  const row = (angles, t, len, w) => angles.map((a, i) => <Petal key={`${t}${len}${i}`} id={id} tone={t} len={len} w={w} rot={180 + a} />);
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})`} filter={`url(#${id('shade')})`}>
      {row([-66, 66], deep, 33, 8)}
      {row([-46, -23, 0, 23, 46], deep, 44, 9)}
      {row([-57, 57], tone, 33, 8.5)}
      {row([-34, 34], tone, 40, 9.5)}
      {row([-12, 13], tone, 43, 9.5)}
      {row([0], tone, 36, 10)}
      <path d="M-7 1C-6 -7 6 -7 7 1C5 6 2.5 3 0 6.5C-2.5 3 -5 6 -7 1Z" fill="#83a06a" stroke="#5b7a4a" strokeWidth=".6" />
    </g>
  );
}

/** Closed bud hanging from (0,0), ≈ 18 × 31 */
function Bud({ id, tone, x = 0, y = 0, s = 1 }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) scale(${s})`} filter={`url(#${id('shade')})`}>
      <Petal id={id} tone={deepOf(tone)} len={28} w={8} rot={193} />
      <Petal id={id} tone={deepOf(tone)} len={28} w={8} rot={167} />
      <Petal id={id} tone={tone} len={30} w={8} rot={180} />
      <path d="M-5.5 2C-4 -4 4 -4 5.5 2C4 6 2 3.4 0 7C-2 3.4 -4 6 -5.5 2Z" fill="#83a06a" stroke="#5b7a4a" strokeWidth=".5" />
    </g>
  );
}

/** Broad veined leaf from (0,0) pointing down, then rotated */
function Leaf({ id, x = 0, y = 0, len = 46, w = 17, rot = 0 }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)})`}>
      <path
        d={`M0 0C${f(w * 1.1)} ${f(len * 0.08)} ${f(w * 1.2)} ${f(len * 0.62)} 0 ${f(len)}C${f(-w * 1.2)} ${f(len * 0.62)} ${f(-w * 1.1)} ${f(len * 0.08)} 0 0Z`}
        fill={`url(#${id('leaf')})`}
        stroke="#4a6743"
        strokeWidth=".55"
      />
      <path d={`M0 1V${f(len * 0.94)}`} stroke="#dbe6c4" strokeWidth=".8" opacity=".85" />
      <path
        d={[0.18, 0.34, 0.5, 0.66]
          .map((t) => {
            const e = w * 0.72 * (1 - Math.abs(t - 0.38) * 1.1);
            return `M0 ${f(len * t)}Q${f(e * 0.5)} ${f(len * (t + 0.03))} ${f(e)} ${f(len * (t + 0.13))}M0 ${f(len * t)}Q${f(-e * 0.5)} ${f(len * (t + 0.03))} ${f(-e)} ${f(len * (t + 0.13))}`;
          })
          .join('')}
        stroke="#dbe6c4"
        strokeWidth=".45"
        fill="none"
        opacity=".6"
      />
    </g>
  );
}

/** Pairs of jasmine buds strung downwards from (0,0) */
function JasmineStrand({ id, x = 0, y = 0, len = 60, spread = 3.6 }) {
  const n = Math.floor(len / 7);
  return (
    <g transform={`translate(${f(x)} ${f(y)})`}>
      <path d={`M0 0V${len}`} stroke="#8fa476" strokeWidth="1" />
      {Array.from({ length: n }, (_, i) =>
        [-1, 1].map((side) => (
          <ellipse
            key={`${i}${side}`}
            cx={side * spread}
            cy={4 + i * 7}
            rx="2.7"
            ry="4.3"
            fill={`url(#${id('pearl')})`}
            stroke="#d6c8a4"
            strokeWidth=".35"
            transform={`rotate(${side * -22} ${side * spread} ${4 + i * 7})`}
          />
        )),
      )}
    </g>
  );
}

/* ---------- Thoranam ---------- */

export function LotusThoranam({ className = '', swags = 8, width = 1600, inset = 44 }) {
  const id = useIds('thoranam');
  const top = 46;
  const sag = 24;
  const seg = (width - inset * 2) / swags;
  const anchors = Array.from({ length: swags + 1 }, (_, i) => inset + i * seg);
  const rope = anchors
    .slice(0, -1)
    .map((x) => `Q${f(x + seg / 2)} ${top + sag * 2} ${f(x + seg)} ${top}`)
    .join('');
  const d = `M0 6Q${f(inset * 0.4)} ${top - 4} ${inset} ${top}${rope}Q${f(width - inset * 0.4)} ${top - 4} ${width} 6`;

  return (
    <svg viewBox={`0 0 ${width} 212`} className={className} {...hidden}>
      <Paint id={id} />
      <path d={d} stroke="#6f8a5a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d={d} stroke="#b5c79a" strokeWidth="1.4" fill="none" strokeDasharray="7 5" />
      {/* open lotus at every tie, with a jasmine tassel and bud */}
      {anchors.map((x, i) => {
        const end = i === 0 || i === swags;
        const edge = Math.abs(i - swags / 2) / (swags / 2);
        const len = 21 + Math.round((edge * 63) / 7) * 7; // shortest above Ganesha
        const tone = i % 2 ? 'white' : 'pink';
        return (
          <g key={x}>
            <path d={`M${f(x)} 0V${top}`} stroke="#9a7c4a" strokeWidth="1.2" />
            {!end && (
              <>
                <JasmineStrand id={id} x={x - 8} y={top + 22} len={len - 14} />
                <JasmineStrand id={id} x={x + 8} y={top + 22} len={len - 14} />
                <JasmineStrand id={id} x={x} y={top + 24} len={len} />
                <Bud id={id} tone={tone} x={x} y={top + 26 + len} />
              </>
            )}
            {/* the corner lotuses keep only their inward leaf, so nothing is cropped */}
            {i > 0 && <Leaf id={id} x={x - 8} y={top} len={44} w={14} rot={72} />}
            {i < swags && <Leaf id={id} x={x + 8} y={top} len={44} w={14} rot={-72} />}
            <OpenLotus id={id} tone={tone} x={x} y={top} s={1.06} rot={i * 11} />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Side hangings ---------- */

function Station({ kind, flip, extra }) {
  const id = useIds('station');
  const m = flip ? -1 : 1;
  return (
    <svg viewBox="-60 -48 120 96" className={`lotus-hanging__piece${extra ? ' lotus-hanging__piece--extra' : ''}`} {...hidden}>
      <Paint id={id} />
      <Leaf id={id} x={-5} y={-14} len={46} w={16} rot={88 + m * 12} />
      <Leaf id={id} x={5} y={-12} len={46} w={16} rot={-70 + m * 12} />
      <Leaf id={id} x={-4} y={6} len={42} w={14} rot={52 - m * 8} />
      <Leaf id={id} x={4} y={4} len={42} w={14} rot={-52 - m * 8} />
      {kind === 'open' ? <OpenLotus id={id} tone="white" s={1.02} rot={m * 8} /> : <DroopLotus id={id} tone="pink" y={-20} s={1.22} rot={m * 4} />}
    </svg>
  );
}

function Tail() {
  const id = useIds('tail');
  return (
    <svg viewBox="-60 -8 120 130" className="lotus-hanging__piece" {...hidden}>
      <Paint id={id} />
      <JasmineStrand id={id} x={-9} y={26} len={35} />
      <JasmineStrand id={id} x={9} y={26} len={35} />
      <JasmineStrand id={id} x={0} y={26} len={56} />
      <Bud id={id} tone="white" x={-10} y={60} s={0.7} />
      <Bud id={id} tone="white" x={10} y={60} s={0.7} />
      <Bud id={id} tone="pink" x={0} y={82} s={1.1} />
      <Leaf id={id} x={-4} y={-2} len={40} w={13} rot={60} />
      <Leaf id={id} x={4} y={-2} len={40} w={13} rot={-60} />
      <DroopLotus id={id} tone="pink" y={-1} s={0.95} />
    </svg>
  );
}

/** Alternating lotuses; the last two only show on tall, narrow screens */
const STATIONS = ['open', 'droop', 'open', 'droop', 'open', 'droop', 'open'];

export function LotusHanging({ className = '' }) {
  return (
    <div className={`lotus-hanging ${className}`} aria-hidden="true">
      {STATIONS.map((kind, i) => (
        <Station key={i} kind={kind} flip={i % 2 === 1} extra={i > 4} />
      ))}
      <Tail />
    </div>
  );
}
