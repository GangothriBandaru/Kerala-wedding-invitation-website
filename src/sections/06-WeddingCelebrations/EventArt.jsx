/**
 * Illustrated stand-ins for each celebration — shown until the real event
 * visuals are supplied. Each has its own palette and motifs.
 */
import { Chenda, Kathakali, Nilavilakku, Jasmine } from '../../components/motifs/Motifs';
import { BloomPaths, seeded } from '../../components/motifs/Botanicals';

const svg = { 'aria-hidden': true, focusable: 'false' };

/* ---------- Mehendi: henna mandala, paisleys & vines on leaf green ---------- */
function HennaMandala({ cx, cy, r, color }) {
  const ring = (rad, count, len, key) =>
    Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      const x = cx + Math.cos(a) * rad;
      const y = cy + Math.sin(a) * rad;
      return (
        <ellipse
          key={`${key}${i}`}
          cx={x}
          cy={y}
          rx={len * 0.32}
          ry={len}
          transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`}
        />
      );
    });
  return (
    <g fill="none" stroke={color} strokeWidth="1.6">
      <circle cx={cx} cy={cy} r={r * 0.12} fill={color} />
      <circle cx={cx} cy={cy} r={r * 0.22} />
      {ring(r * 0.33, 12, r * 0.1, 'a')}
      <circle cx={cx} cy={cy} r={r * 0.46} strokeDasharray="2 5" />
      {ring(r * 0.6, 18, r * 0.13, 'b')}
      <circle cx={cx} cy={cy} r={r * 0.76} />
      {ring(r * 0.88, 28, r * 0.09, 'c')}
      <circle cx={cx} cy={cy} r={r} strokeDasharray="1 6" strokeWidth="2.4" />
    </g>
  );
}

function Paisley({ x, y, s, rot, color }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={color} strokeWidth="1.8">
      <path d="M0 40C-30 40-40 0-10-25 10-42 40-30 34 0 30 20 14 26 0 40Z" />
      <path d="M0 28C-16 26-22 4-6-12 8-24 24-12 20 2 16 14 8 18 0 28Z" />
      <circle cx="4" cy="2" r="5" fill={color} />
      <path d="M34 0c12-6 18-18 14-30" />
    </g>
  );
}

export function MehendiArt({ className = '' }) {
  const henna = '#c9824e';
  return (
    <svg className={className} viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" {...svg}>
      <defs>
        <radialGradient id="mh-bg" cx=".5" cy=".45" r=".75">
          <stop offset="0" stopColor="#7f9170" />
          <stop offset="1" stopColor="#3f5539" />
        </radialGradient>
      </defs>
      <rect width="600" height="340" fill="url(#mh-bg)" />
      <HennaMandala cx={300} cy={170} r={120} color={henna} />
      <Paisley x={90} y={90} s={1.1} rot={-30} color={henna} />
      <Paisley x={510} y={250} s={1.1} rot={150} color={henna} />
      <Paisley x={500} y={80} s={0.8} rot={20} color={henna} />
      <Paisley x={100} y={260} s={0.8} rot={200} color={henna} />
      {/* trailing henna vines */}
      <g fill="none" stroke={henna} strokeWidth="1.6" opacity=".85">
        <path d="M0 170c60-30 100 20 150-10" />
        <path d="M600 170c-60 30-100-20-150 10" />
        {[30, 70, 110].map((x) => (
          <path key={x} d={`M${x} ${170 - (x % 40)}q8-14 20-10q-6 12-20 10Z`} fill={henna} />
        ))}
      </g>
      {/* jasmine & green leaves */}
      {[
        [40, 40],
        [560, 300],
        [570, 40],
        [30, 300],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cy="-8" rx="4" ry="8" fill="#fdfbf5" transform={`rotate(${r})`} />
          ))}
          <circle r="3" fill="#e3c25e" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Haldi & Sangeet: marigold garlands, string lights, Chenda ---------- */
function MarigoldSwag({ x1, x2, y, sag, count, rnd }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        const x = x1 + (x2 - x1) * t;
        const yy = y + Math.sin(t * Math.PI) * sag;
        const r = 9 + rnd() * 3;
        return (
          <g key={i}>
            <circle cx={x} cy={yy} r={r} fill={i % 3 === 0 ? '#e48a2e' : '#f0b13d'} />
            <circle cx={x - r * 0.3} cy={yy - r * 0.3} r={r * 0.45} fill="#f7cf6a" opacity=".8" />
            {i % 4 === 0 && <path d={`M${x} ${yy + r}l-6 12l6-4l6 4Z`} fill="#5b7a4c" />}
          </g>
        );
      })}
    </g>
  );
}

export function HaldiSangeetArt({ className = '' }) {
  const rnd = seeded(9);
  return (
    <svg className={className} viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" {...svg}>
      <defs>
        <radialGradient id="hs-bg" cx=".5" cy=".55" r=".8">
          <stop offset="0" stopColor="#fbecbf" />
          <stop offset=".6" stopColor="#f0cf78" />
          <stop offset="1" stopColor="#d9a947" />
        </radialGradient>
        <radialGradient id="hs-light" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fffbea" />
          <stop offset=".4" stopColor="#ffe9a8" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="340" fill="url(#hs-bg)" />
      {/* festive string lights */}
      {[112, 168].map((y, k) => (
        <g key={y}>
          <path d={`M-10 ${y}Q300 ${y + 60} 610 ${y}`} stroke="#8a6a35" strokeWidth="1" fill="none" opacity=".6" />
          {Array.from({ length: 16 }, (_, i) => {
            const t = (i + 0.5) / 16;
            const x = -10 + 620 * t;
            const yy = y + Math.sin(t * Math.PI) * 30 + 4;
            return <circle key={i} className={`hs-bulb hs-bulb--${(i + k) % 3}`} cx={x} cy={yy} r="10" fill="url(#hs-light)" />;
          })}
        </g>
      ))}
      {/* marigold garland swags */}
      <MarigoldSwag x1={-10} x2={300} y={62} sag={40} count={16} rnd={rnd} />
      <MarigoldSwag x1={300} x2={610} y={62} sag={40} count={16} rnd={rnd} />
      {/* hanging marigold strings */}
      {[40, 150, 450, 560].map((x) => (
        <g key={x}>
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={x} cy={74 + i * 16} r="7.5" fill={i % 2 ? '#e48a2e' : '#f0b13d'} />
          ))}
        </g>
      ))}
      {/* music: chenda pair */}
      <g transform="translate(222 150)" color="#6b4a22">
        <Chenda width="100" height="125" />
      </g>
      <g transform="translate(318 162)" color="#6b4a22">
        <Chenda width="88" height="110" />
      </g>
      {/* scattered marigold petals */}
      {Array.from({ length: 22 }, (_, i) => (
        <ellipse
          key={i}
          cx={rnd() * 600}
          cy={200 + rnd() * 140}
          rx="4"
          ry="7"
          fill={i % 2 ? '#e48a2e' : '#f0b13d'}
          transform={`rotate(${rnd() * 180})`}
          opacity=".8"
        />
      ))}
    </svg>
  );
}

/* ---------- Muhurtham: Kerala mandapam, Kasavu, lotus, nilavilakku ---------- */
export function MuhurthamArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" {...svg}>
      <defs>
        <linearGradient id="mu-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf4e4" />
          <stop offset=".6" stopColor="#e9e3cf" />
          <stop offset="1" stopColor="#b7c4a8" />
        </linearGradient>
        <linearGradient id="mu-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f7442" />
          <stop offset=".5" stopColor="#e2c98d" />
          <stop offset="1" stopColor="#8f7442" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#mu-bg)" />
      {/* mandapam canopy */}
      <path d="M90 170L400 70l310 100v40H90Z" fill="#354b37" />
      <rect x="90" y="196" width="620" height="6" fill="#b89a62" />
      <rect x="90" y="206" width="620" height="2" fill="#d9c59c" />
      <rect x="90" y="212" width="620" height="4" fill="#b89a62" />
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d={`M${100 + i * 34.4} 216q17 26 34 0`} fill="#f8f5eb" stroke="#d9c59c" />
      ))}
      {/* jasmine strands from the canopy */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 130 + i * 67;
        const len = 60 + (i % 3) * 30;
        return (
          <g key={i}>
            {Array.from({ length: Math.round(len / 10) }, (_, k) => (
              <circle key={k} cx={x} cy={232 + k * 10} r="4.2" fill="#fdfbf5" stroke="#e6dcc4" strokeWidth=".6" />
            ))}
            <circle cx={x} cy={236 + len} r="6" fill="#d9a9a2" />
          </g>
        );
      })}
      {/* brass pillars */}
      {[110, 690].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="216" width="24" height="470" fill="url(#mu-brass)" />
          {[260, 380, 500, 620].map((y) => (
            <rect key={y} x={x - 16} y={y} width="32" height="8" rx="2" fill="#b89a62" />
          ))}
        </g>
      ))}
      {/* nilavilakku pair */}
      <g color="#b89a62">
        <Nilavilakku x="190" y="400" width="90" height="230" />
        <Nilavilakku x="520" y="400" width="90" height="230" />
      </g>
      {/* lotus arrangement on a banana leaf */}
      <path d="M220 640C320 590 480 590 580 640 480 680 320 680 220 640Z" fill="#5b7a4c" />
      <path d="M220 640H580" stroke="#9bb18a" strokeWidth="2" />
      <g transform="translate(330 520) scale(1.2)">
        <BloomPaths tone="pink" />
      </g>
      <g transform="translate(250 560) scale(.8)">
        <BloomPaths tone="white" />
      </g>
      <g transform="translate(455 560) scale(.8)">
        <BloomPaths tone="white" />
      </g>
      {/* Kasavu band at the floor */}
      <rect y="690" width="800" height="110" fill="#f8f5eb" />
      <rect y="694" width="800" height="5" fill="#b89a62" />
      <rect y="703" width="800" height="2" fill="#d9c59c" />
      <rect y="709" width="800" height="4" fill="#b89a62" />
    </svg>
  );
}

/* ---------- Reception: ivory, gold, floral arch, evening lights ---------- */
export function ReceptionArt({ className = '' }) {
  const rnd = seeded(14);
  return (
    <svg className={className} viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" {...svg}>
      <defs>
        <radialGradient id="rc-bg" cx=".5" cy=".6" r=".8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".7" stopColor="#f1e6d0" />
          <stop offset="1" stopColor="#e3d2ae" />
        </radialGradient>
        <radialGradient id="rc-bokeh" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f3dba4" stopOpacity=".9" />
          <stop offset="1" stopColor="#f3dba4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="340" fill="url(#rc-bg)" />
      {/* evening bokeh lights */}
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} className={`rc-bokeh rc-bokeh--${i % 3}`} cx={rnd() * 600} cy={rnd() * 200} r={8 + rnd() * 22} fill="url(#rc-bokeh)" />
      ))}
      {/* floral arch */}
      <path d="M130 340V170a170 150 0 0 1 340 0v170" fill="none" stroke="#b89a62" strokeWidth="2" />
      <path d="M146 340V172a154 136 0 0 1 308 0v168" fill="none" stroke="#d9c59c" strokeWidth="1" />
      {Array.from({ length: 26 }, (_, i) => {
        const a = Math.PI + (i / 25) * Math.PI;
        const x = 300 + Math.cos(a) * 170;
        const y = 170 + Math.sin(a) * 150;
        const pink = i % 3 === 0;
        return (
          <g key={i} transform={`translate(${x - 18} ${y - 22}) scale(.3)`}>
            <BloomPaths tone={pink ? 'pink' : 'white'} />
          </g>
        );
      })}
      {/* Kathakali medallion — gold line-art cultural signature */}
      <circle cx="300" cy="200" r="64" fill="#fdfaf2" stroke="#b89a62" strokeWidth="2" />
      <g color="#b89a62">
        <Kathakali x="248" y="140" width="104" height="120" />
      </g>
      <g color="#b89a62">
        <Jasmine x="200" y="282" width="200" height="60" />
      </g>
    </svg>
  );
}
