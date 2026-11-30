/**
 * Front elevation of a traditional Kerala Nalukettu home with coconut palms
 * and banana plants — the venue band's stand-in until a venue photo is supplied.
 */
import { Mukhappu } from '../../components/motifs/Botanicals';

function Palm({ x, y, s, lean, fill }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`} fill={fill}>
      <path d="M-3 0C-1-70 6-140 14-200h5C12-140 6-70 5 0Z" />
      <g transform="translate(16 -200)">
        <path d="M0 0C-24-22-60-24-92-8c30-6 58-2 92 12Z" />
        <path d="M0 0C-12-30-38-50-72-54 C-42-42-22-24 0 4Z" />
        <path d="M0 0C10-30 34-48 66-52 36-40 16-22 0 4Z" />
        <path d="M0 0C26-18 62-18 92-2 62-8 32-4 0 8Z" />
        <path d="M0 2C22 4 46 18 58 42 42 24 22 12 0 8Z" />
        <path d="M0 2C-22 6-44 22-52 46-38 26-20 14 0 8Z" />
      </g>
    </g>
  );
}

function Banana({ x, y, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#5b7052">
      <path d="M-4 0V-120h8V0Z" fill="#6f8463" />
      <path d="M0-110C-40-150-110-150-150-120c40 0 90 4 150 18Z" />
      <path d="M0-115C30-170 90-190 140-170c-40 10-90 30-140 62Z" fill="#65765c" />
      <path d="M0-100C-30-90-70-60-80-20c20-30 50-50 80-70Z" fill="#4f6447" />
      <path d="M0-95C40-90 80-60 96-20 70-50 40-70 0-85Z" fill="#7d9070" />
    </g>
  );
}

/** The house alone, on the scene's coordinates (base at y=634, centre x=800) */
export function NalukettuHouse({ tiles }) {
  return (
    <g>
      {/* Upper roof */}
      <path d="M520 250L640 150h320l120 100Z" fill={tiles} />
      <path d="M520 250h560" stroke="#3d2a18" strokeWidth="6" />
      <Mukhappu x="680" y="82" width="240" height="90" />

      {/* Upper floor wall */}
      <rect x="560" y="250" width="480" height="90" fill="#f6efe1" />
      {[600, 680, 760, 840, 920, 1000].map((x) => (
        <rect key={x} x={x - 14} y="270" width="28" height="50" fill="#5c4128" opacity=".85" />
      ))}

      {/* Lower, broad roof */}
      <path d="M300 420L520 330h560l220 90Z" fill={tiles} />
      <path d="M300 420h1000" stroke="#3d2a18" strokeWidth="8" />
      <path d="M300 420l-30 14M1300 420l30 14" stroke="#3d2a18" strokeWidth="8" strokeLinecap="round" />

      {/* Verandah */}
      <rect x="340" y="428" width="920" height="160" fill="#f8f5eb" />
      <rect x="340" y="428" width="920" height="10" fill="#d9c59c" />
      {[380, 520, 660, 940, 1080, 1220].map((x) => (
        <g key={x}>
          <rect x={x - 9} y="438" width="18" height="150" fill="#6b4a2e" />
          <rect x={x - 14} y="438" width="28" height="10" fill="#b89a62" />
          <rect x={x - 14} y="574" width="28" height="12" fill="#b89a62" />
        </g>
      ))}
      {/* Main door */}
      <rect x="740" y="460" width="120" height="128" fill="#5c4128" />
      <rect x="748" y="468" width="50" height="112" fill="#6f4e31" />
      <rect x="802" y="468" width="50" height="112" fill="#6f4e31" />
      <circle cx="790" cy="524" r="4" fill="#b89a62" />
      <circle cx="810" cy="524" r="4" fill="#b89a62" />
      {/* Plinth & steps */}
      <rect x="320" y="588" width="960" height="22" fill="#c9b08a" />
      <rect x="720" y="610" width="160" height="12" fill="#d9c59c" />
      <rect x="700" y="622" width="200" height="12" fill="#e8d8bd" />
    </g>
  );
}

export function NalukettuScene({ className = '' }) {
  const tiles = 'url(#nk-tiles)';
  return (
    <svg className={className} viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9e2d6" />
          <stop offset="1" stopColor="#f6ecd9" />
        </linearGradient>
        <pattern id="nk-tiles" width="22" height="14" patternUnits="userSpaceOnUse">
          <rect width="22" height="14" fill="#8a5d3b" />
          <path d="M0 13h22M11 0v14" stroke="#6d4a2e" strokeWidth="1.5" />
          <path d="M0 0h22" stroke="#a47452" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1600" height="760" fill="url(#nk-sky)" />

      {/* Palms behind */}
      {[90, 250, 1340, 1500, 1180, 420].map((x, i) => (
        <Palm key={x} x={x} y={600} s={1.4 + (i % 3) * 0.25} lean={i % 2 ? 6 : -5} fill={i % 2 ? '#7f9172' : '#6d8062'} />
      ))}

      <NalukettuHouse tiles={tiles} />

      {/* Ground & greenery */}
      <path d="M0 640Q800 600 1600 640V760H0Z" fill="#8fa08a" />
      <path d="M0 690Q800 650 1600 690V760H0Z" fill="#6f8463" />
      <Banana x={250} y={660} s={1.3} />
      <Banana x={1360} y={660} s={1.3} flip />
      <Banana x={120} y={700} s={1} flip />
      <Banana x={1500} y={700} s={1} />
    </svg>
  );
}
