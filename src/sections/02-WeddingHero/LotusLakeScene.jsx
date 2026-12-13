/**
 * Realistic Kerala lotus-lake scene — the hero's stand-in until the final 3D
 * artwork is supplied.
 *
 * The scene is split into layers that share one viewBox, so they stack in
 * perfect alignment and can be revealed in sequence:
 *   bg    → sky, sun, haze, palm-lined banks, water & reflections
 *   back  → lotus field behind the boat
 *   boat  → traditional Kerala vallam (where the 3D couple will sit)
 *   front → lotus field in front of the boat
 * <LakeForeground> is a separate soft-focus depth layer.
 */
import { useId } from 'react';
import { seeded } from '../../components/motifs/Botanicals';

export const LAKE = {
  desktop: {
    w: 1600,
    h: 900,
    horizon: 585,
    sun: { x: 1120, y: 470 },
    boat: { x: 800, y: 742, len: 520 },
    phW: 300,
    phH: 34,
    phFont: 14,
    seed: 41,
    farPalms: 22,
    pads: 200,
    blooms: 34,
    emergent: 12,
    nearPalms: [
      { x: -110, y: 660, h: 680, lean: 70, frond: 230 },
      { x: 1490, y: 650, h: 590, lean: -120, frond: 230 },
      { x: 1610, y: 640, h: 520, lean: -60, frond: 210 },
      { x: 1350, y: 612, h: 300, lean: -40, frond: 140 },
    ],
  },
  mobile: {
    w: 900,
    h: 1600,
    horizon: 900,
    sun: { x: 560, y: 760 },
    boat: { x: 450, y: 1185, len: 490 }, // fits a phone's width with room at both ends
    phW: 470,
    phH: 54,
    phFont: 22,
    seed: 52,
    farPalms: 14,
    pads: 170,
    blooms: 30,
    emergent: 10,
    nearPalms: [
      { x: -170, y: 960, h: 900, lean: 110, frond: 260 },
      { x: 950, y: 960, h: 860, lean: -170, frond: 270 },
      { x: 780, y: 925, h: 420, lean: -50, frond: 170 },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */
const bez = (p0, p1, p2, t) => [
  (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0],
  (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1],
];
const bezAngle = (p0, p1, p2, t) =>
  Math.atan2(
    2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]),
    2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]),
  );
const f = (n) => n.toFixed(1);

/** Thin tapered blade from point p in direction a */
function blade(p, a, len, width, droop) {
  const tx = p[0] + Math.cos(a) * len;
  const ty = p[1] + Math.sin(a) * len + droop;
  const mx = p[0] + Math.cos(a) * len * 0.5;
  const my = p[1] + Math.sin(a) * len * 0.5 + droop * 0.3;
  const nx = -Math.sin(a) * width;
  const ny = Math.cos(a) * width;
  return `M${f(p[0])} ${f(p[1])}Q${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)}Q${f(mx - nx)} ${f(my - ny)} ${f(p[0])} ${f(p[1])}Z`;
}

/** Coconut palm: tapering ringed trunk + crown of drooping fronds */
function buildPalm({ x, y, h, lean, frond, detail, rnd }) {
  const B = [x, y];
  const C = [x + lean * 0.15 + (rnd() - 0.5) * 30, y - h * 0.55];
  const T = [x + lean, y - h];
  const w0 = detail ? Math.max(10, h * 0.045) : Math.max(3, h * 0.04);
  const w1 = w0 * 0.55;
  const left = [];
  const right = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const p = bez(B, C, T, t);
    const a = bezAngle(B, C, T, t) + Math.PI / 2;
    const w = (w0 + (w1 - w0) * t) / 2;
    left.push(`${f(p[0] + Math.cos(a) * w)} ${f(p[1] + Math.sin(a) * w)}`);
    right.unshift(`${f(p[0] - Math.cos(a) * w)} ${f(p[1] - Math.sin(a) * w)}`);
  }
  const trunk = `M${left.join('L')}L${right.join('L')}Z`;

  const rings = [];
  if (detail) {
    for (let t = 0.04; t < 0.98; t += 0.028) {
      const p = bez(B, C, T, t);
      const a = bezAngle(B, C, T, t) + Math.PI / 2;
      const w = (w0 + (w1 - w0) * t) / 2;
      rings.push(`M${f(p[0] + Math.cos(a) * w)} ${f(p[1] + Math.sin(a) * w)}L${f(p[0] - Math.cos(a) * w)} ${f(p[1] - Math.sin(a) * w)}`);
    }
  }

  const fronds = [];
  const n = detail ? 15 : 9;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI + (Math.PI * 2 * i) / n + (rnd() - 0.5) * 0.35;
    const down = Math.sin(a) > 0.2;
    const L = frond * (0.75 + rnd() * 0.35) * (down ? 0.7 : 1) * (0.55 + 0.45 * Math.abs(Math.cos(a)));
    const dir = [Math.cos(a), Math.sin(a) * 0.55];
    const P1 = [T[0] + dir[0] * L * 0.45, T[1] + dir[1] * L * 0.45 - L * (down ? 0.05 : 0.32)];
    const P2 = [T[0] + dir[0] * L, T[1] + dir[1] * L + L * (down ? 0.6 : 0.38)];
    const leaflets = [];
    const steps = detail ? 22 : 9;
    for (let k = 1; k <= steps; k++) {
      const t = 0.08 + (k / steps) * 0.9;
      const p = bez(T, P1, P2, t);
      const ang = bezAngle(T, P1, P2, t);
      const ll = (L * 0.3 * Math.pow(Math.sin(Math.PI * Math.min(t + 0.1, 1)), 0.7) + 4) * (0.85 + rnd() * 0.3);
      const wd = detail ? 2 + rnd() * 1.4 : 1.4;
      leaflets.push(blade(p, ang - 1.2 - rnd() * 0.25, ll, wd, ll * 0.45));
      leaflets.push(blade(p, ang + 1.2 + rnd() * 0.25, ll, wd, ll * 0.5));
    }
    fronds.push({
      rachis: `M${f(T[0])} ${f(T[1])}Q${f(P1[0])} ${f(P1[1])} ${f(P2[0])} ${f(P2[1])}`,
      leaflets: leaflets.join(''),
      shade: rnd(),
    });
  }
  const nuts = detail
    ? Array.from({ length: 5 }, () => [T[0] + (rnd() - 0.5) * w0 * 2.2, T[1] + 6 + rnd() * w0 * 1.2, w0 * (0.45 + rnd() * 0.15)])
    : [];
  return { trunk, rings: rings.join(''), fronds, nuts, top: T };
}

/**
 * Painterly coconut palm (reference: hand-painted Kerala invitation art).
 * Long arching fronds with many slender, drooping two-tone leaflets, a few
 * dry hanging fronds, a lit ringed trunk with a flared base and a cluster of
 * coconuts under the crown. Uses its OWN seeded random source so the rest of
 * the lake (pads, blooms…) keeps exactly the same layout.
 */
function buildCoconutPalm({ x, y, h, lean, frond, detail }, r) {
  const B = [x, y];
  const C = [x + lean * 0.12 + (r() - 0.5) * 24, y - h * 0.55];
  const T = [x + lean, y - h];
  const w0 = detail ? Math.max(12, h * 0.05) : Math.max(3, h * 0.04);
  const w1 = w0 * 0.58;
  const width = (t) => (w0 + (w1 - w0) * t + (t < 0.07 ? (0.07 - t) * w0 * 6 : 0)) / 2;
  const edge = (t, side) => {
    const p = bez(B, C, T, t);
    const a = bezAngle(B, C, T, t) + Math.PI / 2;
    const w = width(t) * side;
    return [p[0] + Math.cos(a) * w, p[1] + Math.sin(a) * w];
  };
  const L = [];
  const R = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    L.push(edge(t, 1));
    R.unshift(edge(t, -1));
  }
  const pts = (arr) => arr.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');
  const trunk = `M${pts(L)}L${pts(R)}Z`;
  // lit side of the trunk: a narrow band along one edge
  const litL = [];
  const litR = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    litL.push(edge(t, -0.15));
    litR.unshift(edge(t, -0.85));
  }
  const lit = `M${pts(litL)}L${pts(litR)}Z`;

  // irregular growth rings, slightly curved
  const rings = [];
  if (detail) {
    for (let t = 0.05; t < 0.97; t += 0.018 + r() * 0.012) {
      const a = edge(t, 1);
      const b = edge(t, -1);
      const sag = width(t) * 0.35;
      rings.push(`M${f(a[0])} ${f(a[1])}Q${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2 + sag)} ${f(b[0])} ${f(b[1])}`);
    }
  }

  const fronds = [];
  const n = detail ? 17 : 9;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI + (Math.PI * 2 * i) / n + (r() - 0.5) * 0.3;
    const sideways = Math.abs(Math.cos(a));
    const down = Math.sin(a) > 0.35;
    const len = frond * (0.85 + r() * 0.35) * (down ? 0.72 : 1) * (0.6 + 0.4 * sideways);
    const dir = [Math.cos(a), Math.sin(a) * 0.45];
    // rachis rises out of the crown, arches over and droops towards the tip
    const P1 = [T[0] + dir[0] * len * 0.5, T[1] + dir[1] * len * 0.5 - len * (down ? 0.08 : 0.36)];
    const P2 = [T[0] + dir[0] * len, T[1] + dir[1] * len + len * (down ? 0.7 : 0.45)];
    const steps = detail ? 28 : 10;
    const upper = [];
    const lower = [];
    for (let k = 1; k <= steps; k++) {
      const t = 0.06 + (k / steps) * 0.92;
      const p = bez(T, P1, P2, t);
      const ang = bezAngle(T, P1, P2, t);
      const ll = (len * 0.3 * Math.pow(Math.sin(Math.PI * Math.min(t + 0.08, 1)), 0.7) + 3) * (0.88 + r() * 0.24);
      const wd = detail ? 2.4 + r() * 1.4 : 1.4;
      // leaflets hang under gravity: heavy droop, more towards the tip
      const droop = ll * (0.18 + t * 0.32);
      upper.push(blade(p, ang - 0.78 - r() * 0.18, ll, wd, droop * 0.7));
      lower.push(blade(p, ang + 0.78 + r() * 0.18, ll, wd, droop));
    }
    fronds.push({
      rachis: `M${f(T[0])} ${f(T[1])}Q${f(P1[0])} ${f(P1[1])} ${f(P2[0])} ${f(P2[1])}`,
      upper: upper.join(''),
      lower: lower.join(''),
      back: r() < 0.45,
      tone: r(),
    });
  }

  // a couple of old, dry fronds hanging against the trunk
  const dry = [];
  if (detail) {
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1;
      const len = frond * (0.55 + r() * 0.15);
      const P1 = [T[0] + s * len * 0.25, T[1] + len * 0.1];
      const P2 = [T[0] + s * len * 0.32, T[1] + len * 0.95];
      const leaves = [];
      for (let k = 1; k <= 16; k++) {
        const t = 0.1 + (k / 16) * 0.85;
        const p = bez(T, P1, P2, t);
        const ang = bezAngle(T, P1, P2, t);
        const ll = len * 0.18 * (0.8 + r() * 0.4);
        leaves.push(blade(p, ang - 0.5, ll, 1.2, ll * 0.4));
        leaves.push(blade(p, ang + 0.5, ll, 1.2, ll * 0.4));
      }
      dry.push({ rachis: `M${f(T[0])} ${f(T[1])}Q${f(P1[0])} ${f(P1[1])} ${f(P2[0])} ${f(P2[1])}`, leaves: leaves.join('') });
    }
  }

  const nuts = detail
    ? Array.from({ length: 7 }, (_, i) => {
        const ang = (i / 7) * Math.PI * 2;
        return [T[0] + Math.cos(ang) * w0 * 0.9 + (r() - 0.5) * 4, T[1] + w0 * 0.55 + Math.sin(ang) * w0 * 0.45 + r() * 3, w0 * (0.42 + r() * 0.12), r()];
      })
    : [];
  return { trunk, lit, rings: rings.join(''), fronds, dry, nuts, top: T, w0 };
}

/** Simple string hash → seed, so each palm has its own stable randomness */
const palmSeed = (p, variant) => Math.abs(Math.round(p.x * 7.13 + p.y * 3.71 + p.h * 1.37 + (variant === 'mobile' ? 977 : 0))) + 11;

/** Build all geometry for a composition once (cached) */
const cache = new Map();
function buildScene(variant) {
  if (cache.has(variant)) return cache.get(variant);
  const C = LAKE[variant];
  const { w, h, horizon } = C;
  const rnd = seeded(C.seed);

  // Distant vegetation: overlapping canopy blobs in two depths
  const canopyFar = Array.from({ length: Math.round(w / 18) }, (_, i) => {
    const r = 14 + rnd() * 22;
    return [i * 18 + rnd() * 10, horizon - r * 0.55 - rnd() * 10, r];
  });
  const canopyNear = Array.from({ length: Math.round(w / 34) }, (_, i) => {
    const r = 18 + rnd() * 26;
    return [i * 34 + rnd() * 20, horizon - r * 0.35 + 4, r];
  });

  const farPalms = Array.from({ length: C.farPalms }, (_, i) => {
    const x = (i + rnd() * 0.9) * (w / C.farPalms);
    const ph = 70 + rnd() * 90;
    const args = { x, y: horizon - 6, h: ph, lean: (rnd() - 0.5) * 50, frond: ph * 0.45, detail: false };
    buildPalm({ ...args, rnd }); // consume the shared random stream exactly as before (keeps the lake layout)
    return buildCoconutPalm(args, seeded(palmSeed(args, variant)));
  });

  const nearPalms = C.nearPalms.map((p) => {
    buildPalm({ ...p, detail: true, rnd }); // keep the shared random stream unchanged
    return buildCoconutPalm({ ...p, detail: true }, seeded(palmSeed(p, variant)));
  });

  // Lotus pads in perspective
  const pads = Array.from({ length: C.pads }, () => {
    const t = Math.pow(rnd(), 1.55);
    const y = horizon + 10 + t * (h - horizon);
    return {
      x: rnd() * (w + 160) - 80,
      y,
      r: 5 + t * (variant === 'mobile' ? 120 : 105) + rnd() * 10,
      n: rnd() * Math.PI * 2,
      g: Math.floor(rnd() * 3),
      tilt: 0.3 + t * 0.12,
    };
  }).sort((a, b) => a.y - b.y);

  // Upright (emergent) lotus leaves standing above the water
  const emergent = Array.from({ length: C.emergent }, () => {
    const t = 0.25 + rnd() * 0.6;
    const y = horizon + t * (h - horizon);
    return { x: rnd() * w, y, r: 14 + t * 60, stem: 20 + t * 70, rot: (rnd() - 0.5) * 50, g: Math.floor(rnd() * 3) };
  });

  const blooms = Array.from({ length: C.blooms }, () => {
    const t = Math.pow(rnd(), 1.25);
    const y = horizon + 14 + t * (h - horizon) * 0.9;
    const kind = rnd();
    return {
      x: rnd() * w,
      y,
      s: 0.12 + t * 0.6,
      type: kind < 0.5 ? 'pink' : kind < 0.82 ? 'white' : 'bud',
      stem: 20 + t * 80,
    };
  }).sort((a, b) => a.y - b.y);

  // Keep clear water around the boat so the couple stays fully visible
  const { boat } = C;
  const clear = (x, y, pad = 0) =>
    Math.abs(x - boat.x) < boat.len * 0.58 + pad && y > boat.y - boat.len * 0.05 && y < boat.y + boat.len * 0.16;
  // …and off the earthen banks and islets
  const lands = landPolys(variant);
  const onLand = (x, y) => lands.some((p) => insidePoly(x, y, p) || insidePoly(x, y + 8, p));
  const scene = {
    C,
    canopyFar,
    canopyNear,
    farPalms,
    nearPalms,
    pads: pads.filter((p) => !clear(p.x, p.y, p.r * 0.6) && !onLand(p.x, p.y)),
    emergent: emergent.filter((e) => !clear(e.x, e.y, e.r) && !(Math.abs(e.x - boat.x) < boat.len * 0.6 && e.y > boat.y) && !onLand(e.x, e.y)),
    blooms: blooms.filter((b) => !clear(b.x, b.y) && !onLand(b.x, b.y)),
  };
  cache.set(variant, scene);
  return scene;
}

/* ------------------------------------------------------------------ */
/* Drawing components                                                  */
/* ------------------------------------------------------------------ */
function Palm({ palm, far, id }) {
  if (far) {
    return (
      <g>
        <path d={palm.trunk} fill="#8f9a84" />
        {palm.fronds.map((fr, i) => (
          <g key={i} fill={fr.tone > 0.5 ? '#8c9c80' : '#7f9174'}>
            <path d={fr.upper} />
            <path d={fr.lower} />
          </g>
        ))}
      </g>
    );
  }
  // two-tone painted greens: [upper side, under side, rachis]
  const tones = [
    ['#86ad55', '#3f6332', '#c4bd7a'],
    ['#79a14c', '#36592c', '#b5b06c'],
    ['#94b862', '#476d37', '#cdc485'],
  ];
  const frond = (fr, i, dim) => {
    const [up, low, rib] = tones[Math.floor(fr.tone * 3) % 3];
    return (
      <g key={i} opacity={dim ? 0.92 : 1}>
        <path d={fr.lower} fill={dim ? '#46633a' : low} stroke="#22381f" strokeWidth=".55" strokeOpacity=".45" />
        <path d={fr.upper} fill={dim ? '#6f8f4f' : up} stroke="#22381f" strokeWidth=".55" strokeOpacity=".4" />
        <path d={fr.rachis} stroke={rib} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      {palm.fronds.filter((fr) => fr.back).map((fr, i) => frond(fr, `b${i}`, true))}
      {palm.dry.map((d, i) => (
        <g key={`d${i}`}>
          <path d={d.leaves} fill="#9a8556" stroke="#5e4c2c" strokeWidth=".4" strokeOpacity=".4" />
          <path d={d.rachis} stroke="#7d6a45" strokeWidth="2" fill="none" />
        </g>
      ))}
      <path d={palm.trunk} fill={`url(#${id('trunk')})`} />
      <path d={palm.lit} fill="#d8c9a8" opacity=".28" />
      <path d={palm.rings} stroke="#4e4030" strokeWidth="1.1" fill="none" opacity=".5" />
      {palm.nuts.map(([x, y, rr, t], i) => (
        <g key={`n${i}`}>
          <circle cx={x} cy={y} r={rr} fill={t > 0.6 ? '#a08a3e' : t > 0.3 ? '#7f8a3a' : '#6d7a33'} stroke="#4a4a22" strokeWidth=".8" />
          <circle cx={x - rr * 0.3} cy={y - rr * 0.35} r={rr * 0.35} fill="#e8dda0" opacity=".35" />
        </g>
      ))}
      {palm.fronds.filter((fr) => !fr.back).map((fr, i) => frond(fr, `f${i}`, false))}
    </g>
  );
}

function Pad({ p, id }) {
  const ry = p.r * p.tilt;
  const a = p.n;
  const x1 = p.x + Math.cos(a - 0.17) * p.r;
  const y1 = p.y + Math.sin(a - 0.17) * ry;
  const x2 = p.x + Math.cos(a + 0.17) * p.r;
  const y2 = p.y + Math.sin(a + 0.17) * ry;
  const d = `M${f(p.x)} ${f(p.y)}L${f(x1)} ${f(y1)}A${f(p.r)} ${f(ry)} 0 1 0 ${f(x2)} ${f(y2)}Z`;
  return (
    <g>
      {p.r > 12 && <ellipse cx={p.x + p.r * 0.04} cy={p.y + ry * 0.28} rx={p.r * 1.02} ry={ry} fill="#2f4536" opacity=".28" />}
      <path d={d} fill={`url(#${id(`pad${p.g}`)})`} />
      {p.r > 26 && (
        <g stroke="#e4ecd6" strokeWidth={Math.max(0.6, p.r / 90)} opacity=".18">
          {Array.from({ length: 9 }, (_, i) => {
            const ang = a + 0.4 + (i / 9) * (Math.PI * 2 - 0.8);
            return <path key={i} d={`M${f(p.x)} ${f(p.y)}L${f(p.x + Math.cos(ang) * p.r * 0.9)} ${f(p.y + Math.sin(ang) * ry * 0.9)}`} />;
          })}
        </g>
      )}
      {p.r > 40 && (
        <path
          d={`M${f(p.x - p.r * 0.9)} ${f(p.y - ry * 0.25)}A${f(p.r * 0.95)} ${f(ry * 0.95)} 0 0 1 ${f(p.x + p.r * 0.9)} ${f(p.y - ry * 0.25)}`}
          stroke="#c8d6b2"
          strokeWidth="1.4"
          fill="none"
          opacity=".35"
        />
      )}
    </g>
  );
}

function Emergent({ e, id }) {
  return (
    <g>
      <path d={`M${f(e.x)} ${f(e.y)}q${f(e.r * 0.1)} ${f(-e.stem * 0.5)} 0 ${f(-e.stem)}`} stroke="#4f6a43" strokeWidth={Math.max(1.5, e.r / 22)} fill="none" />
      <g transform={`translate(${f(e.x)} ${f(e.y - e.stem)}) rotate(${f(e.rot)})`}>
        <ellipse rx={e.r} ry={e.r * 0.5} fill={`url(#${id(`pad${e.g}`)})`} />
        <ellipse rx={e.r * 0.82} ry={e.r * 0.32} cy={-e.r * 0.06} fill="#3f5a38" opacity=".35" />
        <path d={`M${-e.r} 0Q0 ${-e.r * 0.62} ${e.r} 0`} stroke="#cddbb6" strokeWidth="1.2" fill="none" opacity=".45" />
      </g>
    </g>
  );
}

/** Lotus bloom with gradient petals (pink / white) or a closed bud */
export function LakeBloom({ x, y, s, type, stem, id }) {
  const fill = type === 'white' ? `url(#${id('petalW')})` : `url(#${id('petalP')})`;
  const back = type === 'white' ? '#e6e8d9' : '#c98089';
  const line = type === 'white' ? 'rgba(160,170,140,.55)' : 'rgba(150,70,80,.35)';
  return (
    <g transform={`translate(${f(x)} ${f(y)})`}>
      <path d={`M0 0q${f(3 * s)} ${f(stem * 0.5)} 0 ${f(stem)}`} stroke="#4f6a43" strokeWidth={Math.max(1.2, 5 * s)} fill="none" />
      <g transform={`scale(${s}) translate(-60 -70)`} stroke={line} strokeWidth="1" strokeLinejoin="round">
        {type === 'bud' ? (
          <>
            <path d="M60 72C44 60 46 30 60 4c14 26 16 56 0 68Z" fill={`url(#${id('petalP')})`} />
            <path d="M60 72C52 60 52 34 60 14" fill="none" stroke="rgba(150,70,80,.4)" />
            <path d="M48 70c4 6 20 6 24 0" fill="#5b7a4c" stroke="none" />
          </>
        ) : (
          <>
            <path d="M60 66C40 62 16 60 2 64c12 10 38 12 58 2Z" fill={back} />
            <path d="M60 66c20-4 44-6 58-2-12 10-38 12-58 2Z" fill={back} />
            <path d="M60 66C44 50 28 40 12 36c2 18 22 30 48 30Z" fill={fill} />
            <path d="M60 66c16-16 32-26 48-30-2 18-22 30-48 30Z" fill={fill} />
            <ellipse cx="60" cy="58" rx="12" ry="5" fill="#e3c25e" stroke="#c6a03f" />
            <path d="M60 66C48 52 44 34 47 16c9 9 15 24 13 50Z" fill={fill} />
            <path d="M60 66c12-14 16-32 13-50-9 9-15 24-13 50Z" fill={fill} />
            <path d="M60 68C53 50 53 28 60 8c7 20 7 42 0 60Z" fill={fill} />
            <path d="M42 70c10 5 26 5 36 0" fill="#5b7a4c" stroke="none" />
          </>
        )}
      </g>
    </g>
  );
}

/** Shared <defs> for one layer (ids are namespaced per variant + layer) */
function Defs({ id, C }) {
  return (
    <defs>
      <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bccdc9" />
        <stop offset=".35" stopColor="#dfe3d7" />
        <stop offset=".7" stopColor="#f3e5cd" />
        <stop offset="1" stopColor="#f8dcbc" />
      </linearGradient>
      <radialGradient id={id('sun')} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#fffdf6" />
        <stop offset=".18" stopColor="#fff3d9" stopOpacity=".95" />
        <stop offset=".55" stopColor="#f9e2bf" stopOpacity=".45" />
        <stop offset="1" stopColor="#f8dcbc" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id('water')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ece2cb" />
        <stop offset=".12" stopColor="#c9cfb9" />
        <stop offset=".5" stopColor="#8fa28f" />
        <stop offset="1" stopColor="#5f7566" />
      </linearGradient>
      <linearGradient id={id('haze')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f8efe0" stopOpacity="0" />
        <stop offset=".6" stopColor="#f8efe0" stopOpacity=".55" />
        <stop offset="1" stopColor="#f8efe0" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={id('trunk')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5a4b3b" />
        <stop offset=".3" stopColor="#8d7c63" />
        <stop offset=".55" stopColor="#b09f82" />
        <stop offset="1" stopColor="#4f4132" />
      </linearGradient>
      {[
        ['#86a271', '#56723f'],
        ['#7a9866', '#48633a'],
        ['#93ab7c', '#5f7b4b'],
      ].map(([c0, c1], i) => (
        <radialGradient key={i} id={id(`pad${i}`)} cx=".45" cy=".4" r=".65">
          <stop offset="0" stopColor={c0} />
          <stop offset="1" stopColor={c1} />
        </radialGradient>
      ))}
      <linearGradient id={id('petalP')} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#f7e7e3" />
        <stop offset=".5" stopColor="#ebbcbc" />
        <stop offset="1" stopColor="#d68a93" />
      </linearGradient>
      <linearGradient id={id('petalW')} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#e3ead6" />
        <stop offset=".45" stopColor="#fbfaf4" />
        <stop offset="1" stopColor="#ffffff" />
      </linearGradient>
      <linearGradient id={id('hull')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7a5537" />
        <stop offset=".55" stopColor="#5a3d26" />
        <stop offset="1" stopColor="#3a2616" />
      </linearGradient>
      <linearGradient id={id('reflFade')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".55" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id={id('reflMask')}>
        <rect x="0" y={C.horizon} width={C.w} height={C.h - C.horizon} fill={`url(#${id('reflFade')})`} />
      </mask>
      <filter id={id('blur2')} x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2" />
      </filter>
      <filter id={id('blur8')} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>
  );
}


/* ------------------------------------------------------------------ */
/* Natural land: earthen banks, pond islets, distant land & groves     */
/* ------------------------------------------------------------------ */
/** Smooth curve through points (Catmull-Rom → cubic); returns the "C…" segments */
function smoothPath(pts) {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
/** Closed land shape: top edge left→right, then the waterline back right→left */
const landPath = (top, water) => `M${f(top[0][0])} ${f(top[0][1])}${smoothPath(top)}L${f(water[0][0])} ${f(water[0][1])}${smoothPath(water)}Z`;

function insidePoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/* Earthen banks the foreground palms grow from — drawn with the palms (same screen pinning).
   top: upper edge left→right; water: waterline right→left; mounds: [x, y, rx] soil at trunk
   bases; shrubs: [x, y, size] small tropical plants */
const BANKS = {
  desktop: {
    left: {
      top: [[-60, 574], [0, 583], [62, 593], [130, 601], [200, 612], [262, 625], [316, 643], [342, 656]],
      water: [[314, 664], [262, 669], [206, 664], [150, 672], [90, 676], [20, 680], [-60, 683]],
      mounds: [[192, 615, 30], [90, 621, 22]],
      shrubs: [[250, 624, 0.8], [306, 645, 0.7], [20, 588, 1]],
    },
    front: {
      /* the bank starts just past the leaning palm's crown, so its coconut drops into open water */
      top: [[1412, 654], [1438, 630], [1474, 610], [1520, 600], [1570, 594], [1660, 590]],
      water: [[1660, 694], [1602, 688], [1546, 693], [1496, 683], [1456, 672], [1424, 662]],
      mounds: [[1480, 623, 28], [1532, 631, 24], [1580, 637, 22]],
      shrubs: [[1452, 632, 0.8], [1606, 598, 1]],
    },
  },
  mobile: {
    left: {
      top: [[-30, 905], [40, 900], [110, 907], [180, 915], [240, 926], [286, 940], [308, 953]],
      water: [[284, 959], [230, 957], [170, 956], [100, 956], [-30, 957]],
      mounds: [[250, 941, 15], [168, 949, 13]],
      shrubs: [[52, 902, 0.9], [104, 906, 0.7]],
    },
    front: {
      /* starts past the leaning palm's crown, so its coconut drops into open water */
      top: [[800, 952], [826, 930], [858, 916], [900, 909], [940, 905]],
      water: [[940, 993], [890, 987], [850, 978], [818, 966]],
      mounds: [[870, 945, 16], [850, 939, 13]],
      shrubs: [[918, 912, 0.8]],
    },
  },
};

/* Small raised islets of earth in the pond, with a few coconut trees: [art, x, ground y, height] */
const ISLETS = {
  desktop: [],
  mobile: [],
};

/* Groves on the distant land: [centre x, trees] per cluster, spaced so each palm reads on
   its own (trunk + crown), with open sky between clusters */
const GROVES = {
  desktop: {
    far: {
      /* clusters, then single palms filling the open stretches of shore */
      clusters: [[40, 2], [200, 3], [380, 2], [560, 3], [740, 2], [930, 3], [1110, 2], [1290, 3], [1470, 2], [1590, 1], [150, 1], [284, 1], [482, 1], [683, 1], [833, 1], [1059, 1], [1240, 1], [1408, 1]],
      gap: 30,
      h: [52, 84],
    },
    mid: { clusters: [[60, 2], [300, 1], [470, 2], [640, 1], [1000, 2], [1180, 1], [1340, 2], [1540, 1]], gap: 58, h: [110, 158] },
  },
  mobile: {
    far: { clusters: [[40, 2], [210, 2], [390, 2], [570, 2], [750, 2], [880, 1]], gap: 22, h: [40, 62] },
    mid: { clusters: [[30, 1], [200, 2], [470, 1], [640, 2], [820, 1]], gap: 40, h: [66, 100] },
  },
};

const groveCache = new Map();
function grove(variant, depth) {
  const key = `${variant}-${depth}`;
  if (groveCache.has(key)) return groveCache.get(key);
  const { clusters, gap, h } = GROVES[variant][depth];
  const { horizon } = LAKE[variant];
  const rnd = seeded(depth === 'far' ? 71 : 83);
  const trees = [];
  clusters.forEach(([cx, n], c) => {
    for (let k = 0; k < n; k++) {
      /* [art, x, ground y, height, mirrored] — every other palm leans the other way */
      trees.push([(c + k) % 3, cx + (k - (n - 1) / 2) * gap + (rnd() - 0.5) * gap * 0.3, horizon - (depth === 'far' ? 9 : 4) - rnd() * 3, h[0] + rnd() * (h[1] - h[0]), (c + k) % 2 === 1]);
    }
  });
  groveCache.set(key, trees);
  return trees;
}

/* Distant land strips: a gently rolling top edge (no blobs) */
function ridge(variant, base, amp, step, ph) {
  const { w } = LAKE[variant];
  return Array.from({ length: Math.ceil((w + 160) / step) + 1 }, (_, i) => {
    const x = -80 + i * step;
    return [x, base - amp * (0.5 + 0.5 * Math.sin(x * 0.011 + ph) * Math.cos(x * 0.0047 + ph * 2))];
  });
}

/** Where land sits in the lake's own coordinates — the lotus field keeps clear of it */
function landPolys(variant) {
  const B = BANKS[variant];
  return [B.left, B.front, ...ISLETS[variant]].map((l) => [...l.top, ...l.water]);
}

/** Gradients for the land, in a few distance tones */
function LandDefs({ id }) {
  const tones = {
    near: ['#b49b76', '#8c7255', '#9db182', '#7d9566'],
    isle: ['#bcaa88', '#a08b6c', '#a9b990', '#93a67c'],
  };
  return (
    <defs>
      {Object.entries(tones).map(([k, [s0, s1, g0, g1]]) => (
        <g key={k}>
          <linearGradient id={id(`soil-${k}`)} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={s0} />
            <stop offset="1" stopColor={s1} />
          </linearGradient>
          <linearGradient id={id(`grass-${k}`)} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={g0} />
            <stop offset="1" stopColor={g1} />
          </linearGradient>
        </g>
      ))}
      <linearGradient id={id('land-far')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bcc5ae" />
        <stop offset="1" stopColor="#aeb99f" />
      </linearGradient>
      <linearGradient id={id('land-mid')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a5b392" />
        <stop offset="1" stopColor="#93a47f" />
      </linearGradient>
      <filter id={id('soft')} x="-5%" y="-20%" width="110%" height="140%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      {/* distance: softer colour for the background palms */}
      <filter id={id('dist')}>
        <feColorMatrix type="saturate" values=".72" />
      </filter>
    </defs>
  );
}

/** A patch of raised earth: soil body with a visible lip at the water, a grass cap,
    tufts along the top, soil mounds where trunks emerge and small tropical plants */
function Land({ land, id, tone = 'near', lip = 9, seed = 1 }) {
  const { top, water, mounds = [], shrubs = [] } = land;
  const rnd = seeded(seed);
  const cap = water.map(([x, y]) => [x, y - lip]);
  const tufts = [];
  for (let i = 0; i < top.length - 1; i++) {
    const [x0, y0] = top[i];
    const [x1, y1] = top[i + 1];
    for (let t = 0.15; t < 1; t += 0.32) {
      const p = [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 2];
      for (let k = 0; k < 3; k++) tufts.push(blade(p, -Math.PI / 2 + (k - 1) * 0.45 + (rnd() - 0.5) * 0.3, 5 + rnd() * 6, 1.4, 0));
    }
  }
  return (
    <g>
      {/* soft reflection of the bank on the water */}
      <path d={landPath([...water].reverse(), water.map(([x, y]) => [x, y + lip * 1.6]))} fill="#4f5b3e" opacity=".22" filter={`url(#${id('soft')})`} />
      <path d={landPath(top, water)} fill={`url(#${id(`soil-${tone}`)})`} />
      <path d={landPath(top, cap)} fill={`url(#${id(`grass-${tone}`)})`} />
      {/* damp earth where the bank meets the water */}
      <path d={`M${f(water[0][0])} ${f(water[0][1])}${smoothPath(water)}`} fill="none" stroke="#5e4b36" strokeWidth="1.6" opacity=".45" />
      <path d={`M${f(cap[0][0])} ${f(cap[0][1] + 3)}${smoothPath(cap.map(([x, y]) => [x, y + 3]))}`} fill="none" stroke="#7a6148" strokeWidth="1" opacity=".35" />
      <g fill={tone === 'near' ? '#6f8858' : '#849a6c'} opacity=".75">
        {tufts.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {mounds.map(([x, y, r]) => (
        <g key={x}>
          <ellipse cx={x} cy={y + 2} rx={r} ry={r * 0.24} fill="#9c835f" />
          <ellipse cx={x} cy={y} rx={r * 0.7} ry={r * 0.16} fill="#ae9672" />
        </g>
      ))}
      {shrubs.map(([x, y, s], j) => (
        <g key={j} fill={j % 2 ? '#6b8653' : '#5f7a4a'}>
          {Array.from({ length: 9 }, (_, k) => {
            const a = -Math.PI / 2 + (k - 4) * 0.32 + (rnd() - 0.5) * 0.2;
            return <path key={k} d={blade([x, y], a, (14 + rnd() * 14) * s, 3.4 * s, (Math.abs(k - 4) * 2.2 + 1) * s)} />;
          })}
        </g>
      ))}
    </g>
  );
}

function GroveTrees({ trees, images }) {
  return trees.map(([a, x, y, h, flip], i) =>
    flip ? (
      <g key={i} transform={`translate(${f(2 * x)} 0) scale(-1 1)`}>
        <PalmImage src={images[a]} art={PALM_FRONT[a]} x={x} y={y} h={h} />
      </g>
    ) : (
      <PalmImage key={i} src={images[a]} art={PALM_FRONT[a]} x={x} y={y} h={h} />
    ),
  );
}

/* ------------------------------------------------------------------ */
/* Layers                                                              */
/* ------------------------------------------------------------------ */
/* Coconut-tree artwork: [pixel width, pixel height, x of the trunk base] */
const PALM_BACK = [[420, 560, 215], [420, 600, 255], [420, 480, 185]];
const PALM_FRONT = [[900, 1150, 600], [900, 1300, 480], [900, 960, 520]];
const PALM_CROWN = [[405, 400], [445, 400], [430, 400]];

/* [artwork, trunk x, ground y, height]. The distant trees run along the whole
   shore; they stay pale so the names and the couple remain clear. */
const PALMS = {
  desktop: {
    back: [
      [1, 6, 584, 132], [0, 30, 584, 172], [2, 62, 584, 112], [2, 92, 584, 126],
      [1, 196, 584, 136], [0, 238, 584, 172], [2, 280, 584, 124],
      [2, 418, 584, 134], [0, 462, 584, 164], [1, 516, 584, 186], [0, 566, 584, 150], [2, 606, 584, 122],
      [0, 642, 584, 160], [1, 690, 584, 128],
      [2, 738, 584, 112], [1, 784, 584, 174], [0, 830, 584, 122], [2, 874, 584, 152], [0, 918, 584, 182], [1, 950, 584, 104],
      [2, 1042, 584, 140], [0, 1084, 584, 180], [1, 1128, 584, 158], [2, 1166, 584, 128], [0, 1200, 584, 148],
      [1, 1238, 584, 114], [0, 1276, 584, 170], [2, 1318, 584, 126], [1, 1356, 584, 154], [0, 1402, 584, 180], [2, 1444, 584, 130], [1, 1488, 584, 162], [2, 1534, 584, 138], [0, 1576, 584, 172],
    ],
    front: [[1, 1532, 630, 600], [0, 1480, 622, 500], [2, 1580, 636, 350]],
    // left: fronds hanging in from the top corner, and a palm on the bank
    left: [[1, -112, 640, 890], [0, 192, 614, 430], [2, 90, 620, 290]],
  },
  mobile: {
    back: [[0, 142, 902, 124], [2, 186, 902, 96], [1, 232, 902, 112], [0, 282, 902, 100], [2, 330, 902, 120], [1, 384, 902, 96], [0, 440, 902, 122], [2, 492, 902, 100], [1, 546, 902, 114], [0, 600, 902, 98], [2, 652, 902, 118], [0, 716, 902, 110]],
    front: [[1, 870, 944, 420], [0, 850, 938, 300], [2, 905, 950, 230]],
    /* phones: two palms on the left bank, set in from the edge so both crowns show in full */
    left: [[0, 250, 940, 410], [2, 168, 948, 280]],
  },
};

function PalmImage({ src, art, x, y, h }) {
  const [w0, h0, base] = art;
  const k = h / h0;
  return <image className="lake-palm" href={src} x={x - base * k} y={y - h} width={w0 * k} height={h} />;
}

/** A foreground palm in three layers: back fronds, trunk, front fronds and coconuts.
    The two frond layers sway together around the crown; the trunk stays still. */
function SwayingPalm({ layers, a, x, y, h, i }) {
  const [w0, h0, base] = PALM_FRONT[a];
  const k = h / h0;
  const left = x - base * k;
  const top = y - h;
  const [cx, cy] = PALM_CROWN[a];
  const style = {
    transformOrigin: `${(left + cx * k).toFixed(1)}px ${(top + cy * k).toFixed(1)}px`,
    animationDuration: `${(6.2 + i * 1.3).toFixed(1)}s`,
    animationDelay: `${(-i * 2.1).toFixed(1)}s`,
  };
  const img = (src) => <image href={src} x={left} y={top} width={w0 * k} height={h} />;
  return (
    <g className="lake-palm">
      <g className="palm-crown" style={style}>
        {img(layers[a][0])}
      </g>
      {img(layers[a][1])}
      <g className="palm-crown" style={style}>
        {img(layers[a][2])}
      </g>
    </g>
  );
}

/** Foreground coconut trees, pinned to the right (or left) edge at every screen width */
/* The coconut that drops straight down from the first (leaning) front palm
   into the pond: start = a coconut in its crown, end = the water below it */
const DROP = {
  desktop: { from: [1386, 320], to: [1386, 646], r: 9.4 },
  mobile: { from: [768, 727], to: [768, 988], r: 6.6 },
};

function FallingCoconut({ variant }) {
  const uid = useId().replace(/:/g, '');
  const { from, to, r } = DROP[variant];
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  return (
    <g className="coconut-drop" style={{ '--dx': `${dx}px`, '--dy': `${dy}px` }}>
      <defs>
        <radialGradient id={`cn-${uid}`} cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor="#c6c97a" />
          <stop offset=".55" stopColor="#97a04e" />
          <stop offset="1" stopColor="#5f6a30" />
        </radialGradient>
      </defs>
      {/* sideways drift (steady) and the fall (accelerating) run on separate groups */}
      <g transform={`translate(${from[0]} ${from[1]})`}>
        <g className="coconut-drop__x">
          <g className="coconut-drop__y">
            <g className="coconut-drop__spin">
              <circle r={r} fill={`url(#cn-${uid})`} stroke="#5f6a30" strokeWidth={r * 0.08} />
              <ellipse cx={-r * 0.32} cy={-r * 0.36} rx={r * 0.26} ry={r * 0.17} fill="#eef0c0" opacity=".55" transform={`rotate(-38 ${-r * 0.32} ${-r * 0.36})`} />
              <path d={`M${-r * 0.4} ${-r * 0.82}Q0 ${-r * 1.18} ${r * 0.4} ${-r * 0.82}Z`} fill="#9c8a55" />
            </g>
          </g>
        </g>
      </g>
      {/* splash where it meets the water */}
      <g transform={`translate(${to[0]} ${to[1]})`} className="coconut-drop__splash">
        {[0, 1, 2].map((i) => (
          <ellipse key={i} className={`coconut-drop__ring coconut-drop__ring--${i}`} rx={r * 1.9} ry={r * 0.5} fill="none" stroke="#fbf9ef" strokeWidth={r * 0.24} />
        ))}
        {[-1.4, -0.6, 0.5, 1.3].map((k, i) => (
          <circle key={k} className="coconut-drop__drop" style={{ '--kx': `${k * r * 2.2}px`, '--ky': `${-r * (2.4 + (i % 2) * 1.4)}px` }} r={r * 0.2} fill="#f7f4e8" />
        ))}
      </g>
    </g>
  );
}

export function LakePalms({ variant, images, layers, side = 'front', drop = false, banks = false, className = '' }) {
  const { w, h } = LAKE[variant];
  const uid = useId().replace(/:/g, '');
  const id = (k) => `bank-${uid}-${k}`;
  const bank = banks && BANKS[variant][side];
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={side === 'left' ? 'xMinYMid slice' : 'xMaxYMid slice'} aria-hidden="true" focusable="false">
      {/* the earthen bank these palms grow from */}
      {bank && (
        <>
          <LandDefs id={id} />
          <Land land={bank} id={id} lip={variant === 'mobile' ? 13 : 16} seed={side === 'left' ? 5 : 9} />
        </>
      )}
      <g>
        {(PALMS[variant][side] ?? []).map(([a, x, y, ht], i) =>
          layers ? (
            <SwayingPalm key={x} layers={layers} a={a} x={x} y={y} h={ht} i={i + (side === 'left' ? 3 : 0)} />
          ) : (
            <PalmImage key={x} src={images[a]} art={PALM_FRONT[a]} x={x} y={y} h={ht} />
          ),
        )}
        {drop && side === 'front' && <FallingCoconut variant={variant} />}
      </g>
    </svg>
  );
}

/** A small soaring bird: slim body, swept wings that beat slowly (faces right; flip faces left) */
function Bird({ x, y, s = 1, d = 0, flip = false }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) scale(${flip ? -s : s} ${s})`} fill="#5d6658">
      <g className="bird" style={{ animationDelay: `${-d}s` }}>
        <path className="bird__wing" d="M-1 0C-4 -2 -8 -8 -15 -8.6C-10.5 -6.2 -6.5 -2.6 -2.4 1.2Z" />
        <path className="bird__wing" d="M1 0C3.6 -2.6 7.6 -9 14.6 -10C10 -7 6.6 -2.8 2.6 1.2Z" />
        <path d="M-6.5 0.6C-4 -0.6 0 -1.2 3.6 -0.8C5.4 -0.8 6.6 -1.6 7.4 -1C7 0 5.8 0.6 4 1.2C0 2 -3.6 1.6 -6.5 0.6Z" />
        <path d="M-6 0.5L-9.2 -0.6L-8.6 1.6Z" />
      </g>
    </g>
  );
}

/** The pond's current: soft, wide bands of light that ripple and drift slowly across the water.
    Each band is a gentle wave; two copies side by side loop without a seam. */
export function FlowingWater({ variant, className = '' }) {
  const { w, h, horizon } = LAKE[variant];
  const uid = useId().replace(/:/g, '');
  const rnd = seeded(variant === 'mobile' ? 31 : 13);
  const count = variant === 'mobile' ? 11 : 16;
  const bands = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.3 + rnd() * 0.5) / count; // 0 at the horizon → 1 at the front
    const waves = 3 + Math.floor(rnd() * 3); // whole waves per tile so the loop is seamless
    const amp = 1.2 + t * 6;
    const phase = rnd() * Math.PI * 2;
    const y0 = horizon + 10 + Math.pow(t, 1.2) * (h - horizon - 30);
    let d = '';
    for (let k = 0; k <= 96; k++) {
      const x = (k / 96) * w * 2;
      const y = y0 + Math.sin((x / w) * Math.PI * 2 * waves + phase) * amp;
      d += `${k ? 'L' : 'M'}${f(x)} ${f(y)}`;
    }
    return { d, wid: 2 + t * 9, op: 0.05 + t * 0.07 + rnd() * 0.03, bob: 3.5 + rnd() * 3, delay: -rnd() * 6 };
  });
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`flow-fade-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".1" stopColor="#fff" />
        </linearGradient>
        <mask id={`flow-mask-${uid}`} maskUnits="userSpaceOnUse" x="0" y={horizon} width={w} height={h - horizon}>
          <rect x="0" y={horizon} width={w} height={h - horizon} fill={`url(#flow-fade-${uid})`} />
        </mask>
      </defs>
      <g mask={`url(#flow-mask-${uid})`} fill="none" stroke="#fffdf4" strokeLinecap="round" strokeLinejoin="round">
        <g className="lake-flow" style={{ '--flow-w': `${w}px` }}>
          {bands.map((b, i) => (
            <g key={i} className="lake-flow__band" style={{ animationDuration: `${b.bob}s`, animationDelay: `${b.delay}s` }}>
              <path d={b.d} strokeWidth={b.wid} opacity={b.op} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

/* [x, y, radius] — open water, clear of the boat and the text */
const RIPPLES = {
  desktop: [[330, 640, 34], [610, 700, 42], [1060, 690, 38], [1210, 760, 46], [450, 800, 40], [240, 720, 26], [900, 640, 24], [1340, 690, 30], [700, 610, 20], [1120, 820, 34]],
  mobile: [[170, 960, 22], [700, 1010, 24], [380, 1280, 28], [560, 940, 16], [260, 1120, 20], [760, 1180, 22]],
};

/** Sky, sun, clouds, rays and birds */
function SkyPart({ S, id }) {
  const { w, h, horizon, sun } = S.C;
  return (
      <g>
      <rect y="-520" width={w} height={horizon + 550} fill={`url(#${id('sky')})`} />
      <circle cx={sun.x} cy={sun.y} r={w * 0.3} fill={`url(#${id('sun')})`} />
      <g className="lake-clouds" fill="#ffffff" opacity=".55" filter={`url(#${id('blur8')})`}>
        <ellipse cx={w * 0.18} cy={h * 0.12} rx={w * 0.18} ry="26" />
        <ellipse cx={w * 0.55} cy={h * 0.08} rx={w * 0.22} ry="20" />
        <ellipse cx={w * 0.82} cy={h * 0.2} rx={w * 0.14} ry="18" />
        <ellipse cx={w * 0.4} cy={h * 0.27} rx={w * 0.12} ry="12" />
      </g>
      {/* Sun rays */}
      <g fill="#fffaf0" opacity=".14" filter={`url(#${id('blur8')})`}>
        {[-0.5, -0.2, 0.15, 0.45].map((k, i) => (
          <path key={i} d={`M${sun.x} ${sun.y}L${sun.x + k * w - 60} ${h}L${sun.x + k * w + 40} ${h}Z`} />
        ))}
      </g>
      {/* Distant birds, gliding slowly across */}
      {/* three birds fly right from the left; three mirror them flying left */}
      <g className="lake-birds lake-birds--l">
        <Bird x={w * 0.3 + 12} y={h * 0.2} s={1.15} d={0} />
        <Bird x={w * 0.34 + 10} y={h * 0.17} s={0.95} d={0.35} />
        <Bird x={w * 0.27 + 8} y={h * 0.16} s={0.8} d={0.7} />
      </g>
      <g className="lake-birds lake-birds--r">
        <Bird x={w - (w * 0.3 + 12)} y={h * 0.2} s={1.15} d={0.2} flip />
        <Bird x={w - (w * 0.34 + 10)} y={h * 0.17} s={0.95} d={0.55} flip />
        <Bird x={w - (w * 0.27 + 8)} y={h * 0.16} s={0.8} d={0.9} flip />
      </g>
      </g>
        );
}

/** Animated water details: shimmer under the sun and slow ripple rings */
function WaterFx({ C, variant }) {
  const { horizon, sun } = C;
  return (
      <g>
      <g className="lake-shimmer" stroke="#fffaf0" strokeLinecap="round">
        {Array.from({ length: 14 }, (_, i) => {
          const y = horizon + 8 + i * 7;
          const len = 90 - i * 4;
          return <path key={i} d={`M${sun.x - len / 2 + ((i * 37) % 50) - 25} ${y}h${len}`} strokeWidth={1.6 - i * 0.06} opacity={0.7 - i * 0.03} />;
        })}
      </g>
      {/* a few slow ripple rings on the open water */}
      <g className="lake-ripple-spots" fill="none" stroke="#f6f2e4" strokeWidth="1.1">
        {RIPPLES[variant].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.22} style={{ animationDelay: `${-i * 1.7}s` }} />
        ))}
      </g>
      </g>
        );
}

/** The hero's landscape: far land + small pale groves, nearer land + groves under haze,
    the water with their reflection and two islets of earth with coconut trees */
function NaturalBackground({ S, id, variant, art, show }) {
  const { C } = S;
  const { w, h, horizon, sun } = C;
  const mob = variant === 'mobile';
  const farTop = ridge(variant, horizon - 8, mob ? 10 : 14, mob ? 50 : 60, 0.4);
  const farLand = landPath(farTop, [[w + 80, horizon + 2], [-80, horizon + 2]]);
  const midTop = ridge(variant, horizon - 1, mob ? 8 : 11, mob ? 56 : 70, 1.7);
  const midWater = Array.from({ length: Math.ceil((w + 160) / 110) + 1 }, (_, i) => {
    const x = w + 80 - i * 110;
    return [x, horizon + 4 + 2.5 * Math.sin(x * 0.02)];
  });
  const midLand = landPath(midTop, midWater);
  const far = (
    <>
      <path d={farLand} fill={`url(#${id('land-far')})`} />
      {/* phones skip the colour filter: SVG filters are costly to redraw in iPhone Safari */}
      <g opacity=".72" filter={mob ? undefined : `url(#${id('dist')})`}>
        <GroveTrees trees={grove(variant, 'far')} images={art} />
      </g>
    </>
  );
  const mid = (
    <>
      <g opacity={mob ? 0.82 : 0.9} filter={mob ? undefined : `url(#${id('dist')})`}>
        <GroveTrees trees={grove(variant, 'mid')} images={art} />
      </g>
      <path d={midLand} fill={`url(#${id('land-mid')})`} />
      {/* a thin earthen shore along the distant bank */}
      <path d={`M${f(midWater[0][0])} ${f(midWater[0][1])}${smoothPath(midWater)}`} fill="none" stroke="#a8946f" strokeWidth="2.4" opacity=".55" />
    </>
  );
  const islets = ISLETS[variant].map((l, i) => (
    <g key={i}>
      <Land land={l} id={id} tone="isle" lip={7} seed={20 + i} />
      <g opacity=".92" filter={`url(#${id('dist')})`}>
        <GroveTrees trees={l.trees} images={art} />
      </g>
    </g>
  ));
  return (
    <>
      <LandDefs id={id} />
      {show('sky') && <SkyPart S={S} id={id} />}
      {show('far') && <g>{far}</g>}
      {show('hills') && (
        <g>
          {mid}
          <rect y={horizon - 150} width={w} height="170" fill={`url(#${id('haze')})`} />
        </g>
      )}
      {show('water') && (
        <g>
          <rect y={horizon} width={w} height={h - horizon} fill={`url(#${id('water')})`} />
          <g mask={`url(#${id('reflMask')})`}>
            <g transform={`translate(0 ${2 * horizon}) scale(1 -1)`} opacity={mob ? 0.3 : 0.42} filter={mob ? undefined : `url(#${id('blur2')})`}>
              {far}
              {mid}
            </g>
          </g>
          <ellipse cx={sun.x} cy={horizon + 40} rx={w * 0.08} ry="60" fill="#fff6e2" opacity=".35" filter={`url(#${id('blur8')})`} />
          {islets}
        </g>
      )}
      {show('waterfx') && <WaterFx C={C} variant={variant} />}
    </>
  );
}

/** part: draw one depth slice of the background ('sky' | 'far' | 'hills' | 'water' | 'waterfx' | 'near'),
    or everything when omitted. The hero stacks the slices and moves them at different speeds. */
function BackgroundLayer({ S, id, variant, palms, grove: groveArt, part }) {
  const show = (p) => !part || part === p;
  const { C, canopyFar, canopyNear, farPalms, nearPalms } = S;
  const { w, h, horizon, sun } = C;
  /* Natural landscape (hero): layered distant land with coconut groves drawn from the
     foreground palm artwork, smaller and paler with distance, and islets of earth in the pond */
  if (groveArt) return <NaturalBackground S={S} id={id} variant={variant} art={groveArt} show={show} />;
  const farBank = (
    <>
      {canopyFar.map(([x, y, r], i) => (
        <circle key={`cf${i}`} cx={x} cy={y} r={r} fill={i % 3 ? '#a3ae94' : '#97a389'} />
      ))}
      {palms
        ? PALMS[variant].back.map(([a, x, y, ht]) => <PalmImage key={x} src={palms[a]} art={PALM_BACK[a]} x={x} y={y} h={ht} />)
        : farPalms.map((p, i) => <Palm key={`fp${i}`} palm={p} far />)}
    </>
  );
  const hillsBank = (
    <>
      {canopyNear.map(([x, y, r], i) => (
        <circle key={`cn${i}`} cx={x} cy={y} r={r} fill={i % 2 ? '#7d8f6c' : '#71845f'} />
      ))}
    </>
  );
  const banks = (
    <>
      {farBank}
      {hillsBank}
    </>
  );
  return (
    <>
      {show('sky') && <SkyPart S={S} id={id} />}

      {/* Palm-lined far bank, then the nearer hills under a soft haze */}
      {show('far') && <g>{farBank}</g>}
      {show('hills') && (
        <g>
          {hillsBank}
          <rect y={horizon - 150} width={w} height="170" fill={`url(#${id('haze')})`} />
        </g>
      )}

      {show('water') && (
      <g>
      {/* Water */}
      <rect y={horizon} width={w} height={h - horizon} fill={`url(#${id('water')})`} />
      {/* Reflections of the bank */}
      <g mask={`url(#${id('reflMask')})`}>
        <g transform={`translate(0 ${2 * horizon}) scale(1 -1)`} opacity=".42" filter={`url(#${id('blur2')})`}>
          {banks}
          {!palms && nearPalms.map((p, i) => <Palm key={`rp${i}`} palm={p} id={id} />)}
        </g>
      </g>
      {/* Sun glitter on the water */}
      <ellipse cx={sun.x} cy={horizon + 40} rx={w * 0.08} ry="60" fill="#fff6e2" opacity=".35" filter={`url(#${id('blur8')})`} />
      </g>
      )}
      {show('waterfx') && <WaterFx C={C} variant={variant} />}

      {/* Near-bank greenery & framing coconut palms */}
      {show('near') && (
      <g>
      <path
        d={`M-20 ${horizon + 40}Q${w * 0.08} ${horizon - 40} ${w * 0.2} ${horizon + 10}L${w * 0.2} ${horizon + 40}Z`}
        fill="#4b6342"
      />
      <path
        d={`M${w + 20} ${horizon + 50}Q${w * 0.9} ${horizon - 50} ${w * 0.76} ${horizon + 8}L${w * 0.76} ${horizon + 40}Z`}
        fill="#4b6342"
      />
      {!palms && nearPalms.map((p, i) => <Palm key={`np${i}`} palm={p} id={id} />)}
      </g>
      )}
    </>
  );
}

function PadsLayer({ S, id, front }) {
  const { C, pads, emergent, blooms } = S;
  const cut = C.boat.y + 6;
  const sel = (y) => (front ? y > cut : y <= cut);
  return (
    <>
      {pads.filter((p) => sel(p.y)).map((p, i) =>
        i % 6 === 0 ? (
          <g key={i} className="lake-pad-drift" style={{ animationDelay: `${(-(i * 0.73) % 8).toFixed(2)}s` }}>
            <Pad p={p} id={id} />
          </g>
        ) : (
          <Pad key={i} p={p} id={id} />
        ),
      )}
      {emergent.filter((e) => sel(e.y)).map((e, i) => (
        <Emergent key={`e${i}`} e={e} id={id} />
      ))}
      {blooms.filter((b) => sel(b.y)).map((b, i) => (
        <LakeBloom key={`b${i}`} x={b.x} y={b.y - b.stem * 0.2} s={b.s} type={b.type} stem={b.stem * 0.2} id={id} />
      ))}
    </>
  );
}

/** Traditional Kerala vallam with a draped Kasavu cloth (seat for the couple) */
function BoatLayer({ S, id, image }) {
  const { x, y, len } = S.C.boat;
  const h = len * 0.085;
  const L = -len / 2;
  const R = len / 2;
  const hull = `M${L} ${-h * 1.5}C${L + len * 0.09} ${h * 0.25} ${L + len * 0.25} ${h} 0 ${h}S${R - len * 0.09} ${h * 0.25} ${R} ${-h * 1.5}C${R - len * 0.07} ${-h * 0.55} ${R - len * 0.2} ${-h * 0.25} 0 ${-h * 0.25}S${L + len * 0.07} ${-h * 0.55} ${L} ${-h * 1.5}Z`;
  const rim = `M${L} ${-h * 1.5}C${L + len * 0.07} ${-h * 0.55} ${L + len * 0.2} ${-h * 0.25} 0 ${-h * 0.25}S${R - len * 0.07} ${-h * 0.55} ${R} ${-h * 1.5}`;
  const inner = `M${L + len * 0.06} ${-h * 0.9}C${L + len * 0.2} ${-h * 0.45} ${L + len * 0.32} ${-h * 0.62} 0 ${-h * 0.62}S${R - len * 0.2} ${-h * 0.45} ${R - len * 0.06} ${-h * 0.9}C${R - len * 0.2} ${-h * 0.2} ${R - len * 0.32} ${-h * 0.15} 0 ${-h * 0.15}S${L + len * 0.2} ${-h * 0.2} ${L + len * 0.06} ${-h * 0.9}Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* ripples */}
      <g className="lake-ripples" fill="none" stroke="#f4efe0">
        <ellipse rx={len * 0.56} ry={h * 1.1} cy={h * 0.9} strokeWidth="1.4" opacity=".35" />
        <ellipse rx={len * 0.66} ry={h * 1.5} cy={h * 1.1} strokeWidth="1" opacity=".22" />
      </g>
      {/* reflection */}
      <path d={hull} transform={`translate(0 ${h * 2.2}) scale(1 -0.7)`} fill="#2f2316" opacity=".25" filter={`url(#${id('blur2')})`} />
      {image ? (
        /* Supplied artwork: boat + couple (transparent PNG, ~2.16:1), hull resting on the waterline */
        <g className="lake-boat">
          <image href={image} x={-len * 0.6} y={h - (len * 1.2) / 2.16 * 0.97} width={len * 1.2} height={(len * 1.2) / 2.16} preserveAspectRatio="xMidYMax meet" />
        </g>
      ) : (
      <g className="lake-boat">
        <path d={hull} fill={`url(#${id('hull')})`} />
        <path d={inner} fill="#3b2817" />
        {/* draped Kasavu cloth on the seat */}
        <path
          d={`M${-len * 0.14} ${-h * 0.55}Q0 ${-h * 1.1} ${len * 0.14} ${-h * 0.55}L${len * 0.12} ${-h * 0.2}Q0 ${-h * 0.45} ${-len * 0.12} ${-h * 0.2}Z`}
          fill="#f6f0e2"
        />
        <path d={`M${-len * 0.12} ${-h * 0.24}Q0 ${-h * 0.48} ${len * 0.12} ${-h * 0.24}`} stroke="#b89a62" strokeWidth="3" fill="none" />
        {/* plank lines */}
        <path d={`M${L + len * 0.05} ${-h * 0.95}C${L + len * 0.2} ${h * 0.25} ${R - len * 0.2} ${h * 0.25} ${R - len * 0.05} ${-h * 0.95}`} stroke="#8a6646" strokeWidth="1.4" fill="none" opacity=".7" />
        <path d={`M${L + len * 0.12} ${-h * 0.4}C${L + len * 0.25} ${h * 0.6} ${R - len * 0.25} ${h * 0.6} ${R - len * 0.12} ${-h * 0.4}`} stroke="#2e1f12" strokeWidth="1.2" fill="none" opacity=".5" />
        <path d={rim} stroke="#b48d62" strokeWidth="3" fill="none" />
        {/* prow & stern posts */}
        <path d={`M${L + 4} ${-h * 1.5}l-6 ${-h * 0.9}`} stroke="#4a3220" strokeWidth="5" strokeLinecap="round" />
        <path d={`M${R - 4} ${-h * 1.5}l6 ${-h * 0.9}`} stroke="#4a3220" strokeWidth="5" strokeLinecap="round" />
        {/* Placeholder label marking where the 3D couple will sit */}
        <g className="lake-ph" transform={`translate(0 ${-h * 3.4})`}>
          <rect x={-S.C.phW / 2} y={-S.C.phH / 2} width={S.C.phW} height={S.C.phH} rx={S.C.phH / 2} fill="rgba(248,245,235,.88)" stroke="#b89a62" strokeDasharray="4 3" />
          <circle cx={-S.C.phW / 2 + S.C.phH * 0.55} r={S.C.phH * 0.12} fill="#c48b83" />
          <text x={S.C.phH * 0.2} y={S.C.phH * 0.12} textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize={S.C.phFont} fill="#2f4331">
            Placeholder · 3D couple artwork
          </text>
        </g>
        {/* lotus garland along the rim */}
        {[-0.36, -0.27, 0.27, 0.36].map((t, i) => (
          <LakeBloom key={t} x={t * len} y={-h * 0.75} s={0.2} type={i % 2 ? 'white' : 'pink'} stem={0} id={id} />
        ))}
      </g>
      )}
    </g>
  );
}

/**
 * One layer of the lake scene.
 * @param {'desktop'|'mobile'} variant
 * @param {'bg'|'back'|'boat'|'front'} layer
 * @param {string[]} [palms] distant coconut-tree artwork; replaces the drawn palms
 * @param {string} [boatImage] optional boat-and-couple artwork that replaces the drawn boat
 */
export function LotusLakeLayer({ variant, layer, part, className = '', boatImage, palms, grove: groveArt }) {
  const S = buildScene(variant);
  const { w, h } = S.C;
  const id = (k) => `lake-${variant}-${layer}${part ? `-${part}` : ''}-${k}`;
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Defs id={id} C={S.C} />
      {layer === 'bg' && <BackgroundLayer S={S} id={id} variant={variant} palms={palms} grove={groveArt} part={part} />}
      {layer === 'back' && <PadsLayer S={S} id={id} />}
      {layer === 'boat' && <BoatLayer S={S} id={id} image={boatImage} />}
      {layer === 'front' && <PadsLayer S={S} id={id} front />}
    </svg>
  );
}

/** Where the boat sits, as % of the composition — used to place the placeholder tag */
export function boatPosition(variant) {
  const { boat, w, h } = LAKE[variant];
  return { left: (boat.x / w) * 100, top: ((boat.y - boat.len * 0.2) / h) * 100 };
}

/** Soft-focus foreground lotuses for depth (separate parallax layer) */
export function LakeForeground({ className = '' }) {
  const id = (k) => `lake-fg-${k}`;
  const C = { w: 1600, h: 380, horizon: 0 };
  return (
    <svg className={className} viewBox="0 0 1600 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <Defs id={id} C={C} />
      <g filter={`url(#${id('blur2')})`}>
        <g style={{ filter: 'blur(3px)' }}>
          <Pad p={{ x: 140, y: 370, r: 260, n: 4.3, g: 1, tilt: 0.42 }} id={id} />
          <Pad p={{ x: 1490, y: 380, r: 280, n: 5.2, g: 0, tilt: 0.42 }} id={id} />
          <Pad p={{ x: 1150, y: 395, r: 170, n: 3.7, g: 2, tilt: 0.42 }} id={id} />
          <g className="lake-sway">
            <LakeBloom x={70} y={250} s={1.5} type="pink" stem={140} id={id} />
          </g>
          <g className="lake-sway lake-sway--alt">
            <LakeBloom x={1420} y={210} s={1.3} type="white" stem={170} id={id} />
          </g>
          <g className="lake-sway">
            <LakeBloom x={1555} y={260} s={0.9} type="bud" stem={140} id={id} />
          </g>
        </g>
      </g>
      <g className="lake-sway lake-sway--alt">
        <LakeBloom x={300} y={300} s={0.85} type="white" stem={90} id={id} />
      </g>
    </svg>
  );
}
