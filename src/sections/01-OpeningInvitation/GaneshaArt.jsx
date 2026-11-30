/* Section 01 — Lord Ganesha as a simple brush-stroke emblem (colour comes from CSS) */

const f = (n) => n.toFixed(1);

/** A brush stroke along a cubic curve: thin at both ends, `w` wide at its fullest */
function brush([x0, y0, x1, y1, x2, y2, x3, y3], w) {
  const left = [];
  const right = [];
  const N = 22;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const u = 1 - t;
    const x = u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3;
    const y = u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3;
    const dx = u * u * (x1 - x0) + 2 * u * t * (x2 - x1) + t * t * (x3 - x2);
    const dy = u * u * (y1 - y0) + 2 * u * t * (y2 - y1) + t * t * (y3 - y2);
    const len = Math.hypot(dx, dy) || 1;
    const half = (w * (0.16 + 0.84 * Math.max(0, Math.sin(Math.PI * t)) ** 0.8)) / 2;
    left.push(`${f(x - (dy / len) * half)} ${f(y + (dx / len) * half)}`);
    right.unshift(`${f(x + (dy / len) * half)} ${f(y - (dx / len) * half)}`);
  }
  return `M${left.join('L')}L${right.join('L')}Z`;
}

const mirror = (c) => c.map((v, i) => (i % 2 ? v : 200 - v));

/* drawn once, then mirrored */
const PAIRED = [
  [[72, 68, 58, 48, 32, 46, 12, 55], 6.4], // ear, top
  [[13, 57, 34, 66, 16, 104, 56, 113], 6.4], // ear, side
  [[56, 113, 65, 111, 70, 103, 72, 95], 3.6], // ear, lobe
  [[70, 66, 66, 82, 70, 96, 78, 106], 4], // cheek
  [[76, 88, 80, 81, 88, 81, 92, 87], 3.8], // eye
  [[60, 173, 12, 164, 6, 212, 46, 209], 8], // knee
  [[46, 209, 72, 206, 92, 192, 118, 214], 6.4], // shin, crossing at the centre
];

const SINGLE = [
  [[86, 33, 92, 25, 108, 25, 114, 33], 4],
  [[77, 47, 85, 31, 115, 31, 123, 47], 5.2],
  [[70, 62, 82, 45, 118, 45, 130, 62], 5.6],
  [[82, 102, 86, 132, 110, 149, 132, 139], 7.4], // trunk
  [[131, 139.5, 143, 133, 140, 117, 129, 122], 4.2], // trunk tip
  [[113, 93, 106, 112, 112, 128, 125, 127], 4], // trunk, inner line
  [[81, 108, 76, 111, 71, 114, 67, 121], 4.6], // tusk
  [[58, 118, 42, 156, 78, 188, 120, 174], 7.6], // belly
  [[38, 160, 24, 148, 28, 132, 37, 122], 4.6], // blessing hand
  [[37, 122, 48, 130, 50, 148, 43, 159], 4],
  [[149, 141, 149, 131, 158, 130, 160, 121], 3.6], // modak
  [[160, 121, 162, 130, 171, 131, 171, 141], 3.6],
  [[143, 144, 146, 163, 174, 163, 177, 144], 5.2], // hand
];

const STROKES = [...PAIRED.flatMap(([c, w]) => [brush(c, w), brush(mirror(c), w)]), ...SINGLE.map(([c, w]) => brush(c, w))];

export function GaneshaArt({ className = '', title = 'Lord Ganesha' }) {
  return (
    <svg viewBox="6 4 188 216" className={className} role="img" aria-label={title} focusable="false" fill="currentColor">
      {STROKES.map((d, i) => (
        <path key={i} d={d} />
      ))}
      <path d="M100 6C104 13 107 17 107 22H93C93 17 96 13 100 6Z" />
      <path d="M100 63C103.500 68 103.500 73 100 77C96.500 73 96.500 68 100 63Z" />
      <circle cx="98" cy="163" r="2.4" />
    </svg>
  );
}
