import React from 'react';
import {random} from 'remotion';

export const W = 1920;
export const H = 1080;

// ---------- People (profile silhouettes, feet at y=0, ~100 units tall) ----------
export type PersonKind = 'manMundu' | 'manPants' | 'womanSaree' | 'womanChuridar' | 'child';

type PersonProps = {
  kind: PersonKind;
  x: number;
  y: number;
  h?: number; // height in px
  fill: string;
  dir?: 1 | -1;
  phase?: number; // walk phase radians
  walk?: number; // 0 = standing, 1 = full walk
  opacity?: number;
};

const limb = (x1: number, y1: number, x2: number, y2: number, w: number, fill: string, key?: string) => (
  <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={fill} strokeWidth={w} strokeLinecap="round" />
);

export const Person: React.FC<PersonProps> = ({kind, x, y, h = 100, fill, dir = 1, phase = 0, walk = 0, opacity = 1}) => {
  const isChild = kind === 'child';
  const s = (isChild ? h * 0.62 : h) / 100;
  const sw = Math.sin(phase) * walk;
  const bob = -Math.abs(Math.cos(phase)) * 1.6 * walk;
  const legA = 0.38 * sw; // radians
  const armA = 0.45 * sw;
  const hipY = -50;
  const legL = 46;
  const female = kind === 'womanSaree' || kind === 'womanChuridar';
  const footAt = (a: number) => [Math.sin(a) * legL, hipY + Math.cos(a) * legL];
  const [f1x, f1y] = footAt(legA);
  const [f2x, f2y] = footAt(-legA);
  const shoulder = {x: 0.5, y: -77};
  const armLen = 31;
  const hand = (a: number) => [shoulder.x + Math.sin(a) * armLen, shoulder.y + Math.cos(a) * armLen];
  const [h1x, h1y] = hand(-armA);
  const [h2x, h2y] = hand(armA);

  const parts: React.ReactNode[] = [];
  // back arm
  parts.push(limb(shoulder.x, shoulder.y, h2x, h2y, 5.2, fill, 'ab'));
  // legs
  const legW = female ? 5.8 : 6.6;
  parts.push(limb(0, hipY, f2x, f2y, legW, fill, 'l2'));
  parts.push(limb(0, hipY, f1x, f1y, legW, fill, 'l1'));
  // feet
  parts.push(limb(f2x - 1, f2y, f2x + 6, f2y, 4, fill, 'ft2'));
  parts.push(limb(f1x - 1, f1y, f1x + 6, f1y, 4, fill, 'ft1'));
  // torso
  parts.push(
    <path
      key="torso"
      fill={fill}
      d={
        female
          ? 'M-5,-81 Q2,-83 5,-79 Q9,-72 8,-66 Q6,-62 5.5,-58 L6.5,-48 L-6.5,-48 Q-7,-60 -6.5,-70 Q-7,-78 -5,-81 Z'
          : 'M-6,-81 Q3,-84 6.5,-79 Q9,-72 8,-62 L7,-48 L-7,-48 Q-8.5,-62 -8,-72 Q-8,-79 -6,-81 Z'
      }
    />,
  );
  // lower garments
  if (kind === 'manMundu') {
    const hem = -9;
    parts.push(
      <path key="mundu" fill={fill} d={`M-7.5,-52 L7.5,-52 L${9 + sw * 2},${hem} L${-8.5 + sw * 2},${hem} Z`} />,
    );
  }
  if (kind === 'womanSaree') {
    parts.push(
      <path key="saree" fill={fill} d={`M-7,-52 L7,-52 Q10,-25 ${12 + sw * 2},-1 L${-9 + sw},-1 Q-9,-25 -7,-52 Z`} />,
    );
    // pallu falling behind shoulder
    parts.push(<path key="pallu" fill={fill} d="M-5,-81 Q-14,-70 -13,-52 L-8,-52 Q-8,-68 -3,-79 Z" />);
  }
  if (kind === 'womanChuridar') {
    parts.push(
      <path key="kurta" fill={fill} d={`M-7,-56 L7,-56 L${10 + sw * 1.5},-27 L${-9 + sw * 1.5},-27 Z`} />,
    );
    parts.push(<path key="dupatta" fill={fill} d="M-4,-80 Q-15,-62 -12,-40 L-9,-41 Q-10,-62 -2,-78 Z" />);
  }
  // neck + head
  parts.push(<rect key="neck" x={-2.6} y={-87} width={5.6} height={8} fill={fill} />);
  parts.push(<ellipse key="head" cx={0.5} cy={-92} rx={7} ry={8.2} fill={fill} />);
  parts.push(<path key="nose" fill={fill} d="M6.5,-94 L9.2,-89.5 L6.5,-88.5 Z" />);
  if (female) {
    parts.push(<circle key="bun" cx={-7} cy={-90} r={4.6} fill={fill} />);
    parts.push(<path key="hair" fill={fill} d="M-7,-94 Q-4,-102 3,-100 L-3,-86 Z" />);
  }
  // front arm
  parts.push(limb(shoulder.x, shoulder.y, h1x, h1y, 5.2, fill, 'af'));

  return (
    <g transform={`translate(${x},${y + bob * s}) scale(${s * dir},${s})`} opacity={opacity}>
      {parts}
    </g>
  );
};

// ---------- Coconut palm ----------
export const Palm: React.FC<{x: number; y: number; h: number; lean: number; fill: string; seed: string; sway?: number}> = ({
  x,
  y,
  h,
  lean,
  fill,
  seed,
  sway = 0,
}) => {
  // trunk as tapered polygon along quadratic curve
  const top = {x: x + lean, y: y - h};
  const ctrl = {x: x + lean * 0.15, y: y - h * 0.55};
  const N = 20;
  const left: string[] = [];
  const right: string[] = [];
  const w0 = h * 0.03;
  const w1 = h * 0.016;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * ctrl.x + t * t * top.x;
    const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * ctrl.y + t * t * top.y;
    const w = w0 + (w1 - w0) * t;
    left.push(`${px - w},${py}`);
    right.unshift(`${px + w},${py}`);
  }
  const trunk = `M${left.join(' L')} L${right.join(' L')} Z`;
  const fronds: React.ReactNode[] = [];
  const n = 11;
  for (let i = 0; i < n; i++) {
    const baseAng = -Math.PI / 2 + (i / (n - 1) - 0.5) * Math.PI * 1.55 + (random(seed + i) - 0.5) * 0.25;
    const ang = baseAng + sway * Math.sin(i * 1.7) * 0.06;
    const len = h * (0.36 + random(seed + 'l' + i) * 0.12);
    const droop = len * (0.42 + 0.3 * Math.abs(Math.cos(baseAng)));
    const ex = top.x + Math.cos(ang) * len;
    const ey = top.y + Math.sin(ang) * len + droop;
    const cx = top.x + Math.cos(ang) * len * 0.55;
    const cy = top.y + Math.sin(ang) * len * 0.55 - len * 0.12;
    // leaflets
    let leaf = '';
    const L = 16;
    for (let k = 1; k <= L; k++) {
      const t = k / (L + 1);
      const px = (1 - t) * (1 - t) * top.x + 2 * (1 - t) * t * cx + t * t * ex;
      const py = (1 - t) * (1 - t) * top.y + 2 * (1 - t) * t * cy + t * t * ey;
      const ll = len * 0.22 * Math.sin(Math.PI * Math.min(1, t * 1.1));
      const dx = 2 * (1 - t) * (cx - top.x) + 2 * t * (ex - cx);
      const dy = 2 * (1 - t) * (cy - top.y) + 2 * t * (ey - cy);
      const d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d;
      const ny = dx / d;
      for (const sgn of [1, -1]) {
        const lx = px + (nx * sgn * 0.5 + (dx / d) * 0.45) * ll;
        const ly = py + (ny * sgn * 0.5 + (dy / d) * 0.45) * ll + ll * 0.6;
        leaf += `M${px},${py} L${lx},${ly} `;
      }
    }
    fronds.push(
      <g key={i}>
        <path d={`M${top.x},${top.y} Q${cx},${cy} ${ex},${ey}`} stroke={fill} strokeWidth={h * 0.012} fill="none" strokeLinecap="round" />
        <path d={leaf} stroke={fill} strokeWidth={h * 0.007} fill="none" strokeLinecap="round" />
      </g>,
    );
  }
  return (
    <g>
      <path d={trunk} fill={fill} />
      {fronds}
      <circle cx={top.x} cy={top.y + h * 0.01} r={h * 0.03} fill={fill} />
    </g>
  );
};

// ---------- Grass / paddy blades ----------
export const Grass: React.FC<{
  y: number;
  x0: number;
  x1: number;
  hMin: number;
  hMax: number;
  density: number;
  fill: string;
  seed: string;
  t: number;
  wind?: number;
  heads?: boolean;
}> = ({y, x0, x1, hMin, hMax, density, fill, seed, t, wind = 1, heads = false}) => {
  let d = '';
  let hd = '';
  const n = Math.floor((x1 - x0) * density);
  for (let i = 0; i < n; i++) {
    const x = x0 + random(seed + 'x' + i) * (x1 - x0);
    const hh = hMin + random(seed + 'h' + i) * (hMax - hMin);
    const w = 2 + random(seed + 'w' + i) * 4;
    const sway = Math.sin(t * 1.3 + x * 0.01) * hh * 0.06 * wind;
    const bend = (random(seed + 'b' + i) - 0.5) * hh * 0.5 + sway;
    d += `M${x - w},${y} Q${x + bend * 0.3},${y - hh * 0.55} ${x + bend},${y - hh} Q${x + bend * 0.3 + w * 0.3},${y - hh * 0.5} ${x + w},${y} Z `;
    if (heads && random(seed + 'k' + i) < 0.25) {
      const tx = x + bend;
      const ty = y - hh;
      // drooping seed head
      hd += `M${tx},${ty} q${6 + bend * 0.1},${-4} ${14},${10} `;
    }
  }
  return (
    <g>
      <path d={d} fill={fill} />
      {heads ? <path d={hd} stroke={fill} strokeWidth={3} fill="none" strokeLinecap="round" /> : null}
      <rect x={x0} y={y - 1} width={x1 - x0} height={2000} fill={fill} />
    </g>
  );
};

// ---------- Hills ----------
export const Hills: React.FC<{y: number; amp: number; fill: string; seed: string; x0?: number; x1?: number; freq?: number}> = ({
  y,
  amp,
  fill,
  seed,
  x0 = -1500,
  x1 = W + 3500,
  freq = 1,
}) => {
  const pts: string[] = [];
  const p1 = random(seed + 'a') * 10;
  const p2 = random(seed + 'b') * 10;
  for (let x = x0; x <= x1; x += 20) {
    const yy =
      y - amp * (0.55 * Math.sin((x / 700) * freq + p1) + 0.3 * Math.sin((x / 260) * freq + p2) + 0.15 * Math.sin((x / 90) * freq));
    pts.push(`${x},${yy}`);
  }
  return <path d={`M${x0},${H + 1500} L${pts.join(' L')} L${x1},${H + 1500} Z`} fill={fill} />;
};

// ---------- Stylised streak clouds ----------
export const Clouds: React.FC<{t: number; color: string; seed: string; y0: number; y1: number; count: number; speed?: number}> = ({
  t,
  color,
  seed,
  y0,
  y1,
  count,
  speed = 8,
}) => {
  const items: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const baseX = random(seed + 'x' + i) * (W + 1200) - 600;
    const y = y0 + random(seed + 'y' + i) * (y1 - y0);
    const w = 220 + random(seed + 'w' + i) * 420;
    const hgt = 14 + random(seed + 'h' + i) * 18;
    const x = baseX + t * speed * (0.6 + random(seed + 's' + i));
    items.push(
      <g key={i} opacity={0.55 + random(seed + 'o' + i) * 0.35}>
        <rect x={x} y={y} width={w} height={hgt} rx={hgt / 2} fill={color} />
        <rect x={x + w * 0.2} y={y - hgt * 0.9} width={w * 0.55} height={hgt} rx={hgt / 2} fill={color} />
      </g>,
    );
  }
  return <g>{items}</g>;
};

// ---------- Birds ----------
export const Birds: React.FC<{t: number; color: string; x: number; y: number; n: number; seed: string}> = ({t, color, x, y, n, seed}) => {
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const bx = x + i * 38 + random(seed + i) * 30 + t * 40;
    const by = y + Math.sin(i * 1.3) * 14 + random(seed + 'y' + i) * 20;
    const flap = Math.sin(t * 9 + i * 1.7) * 5;
    items.push(
      <path
        key={i}
        d={`M${bx - 9},${by - flap} Q${bx - 4},${by - 2} ${bx},${by + 2} Q${bx + 4},${by - 2} ${bx + 9},${by - flap}`}
        stroke={color}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />,
    );
  }
  return <g>{items}</g>;
};

// ---------- Kerala tiled-roof hall ----------
export const Hall: React.FC<{x: number; y: number; w: number; fill: string; light: string}> = ({x, y, w, fill, light}) => {
  const wallH = w * 0.28;
  const roofH = w * 0.22;
  const over = w * 0.08;
  return (
    <g>
      <rect x={x} y={y - wallH} width={w} height={wallH} fill={fill} />
      {/* hip roof */}
      <path
        d={`M${x - over},${y - wallH + 4} L${x + w * 0.22},${y - wallH - roofH} L${x + w * 0.78},${y - wallH - roofH} L${x + w + over},${y - wallH + 4} Z`}
        fill={fill}
      />
      {/* gable vent */}
      <path d={`M${x + w * 0.42},${y - wallH - roofH} L${x + w * 0.5},${y - wallH - roofH - w * 0.05} L${x + w * 0.58},${y - wallH - roofH} Z`} fill={fill} />
      {/* lit windows */}
      {[0.15, 0.32, 0.62, 0.79].map((p, i) => (
        <rect key={i} x={x + w * p} y={y - wallH * 0.68} width={w * 0.07} height={wallH * 0.32} fill={light} opacity={0.85} />
      ))}
      <rect x={x + w * 0.46} y={y - wallH * 0.75} width={w * 0.09} height={wallH * 0.75} fill={light} opacity={0.5} />
    </g>
  );
};

// ---------- Pandal (event tent) with banner ----------
export const Pandal: React.FC<{x: number; y: number; w: number; h: number; fill: string; canopy: string; banner?: string; bannerColor: string; textColor: string}> = ({
  x,
  y,
  w,
  h,
  fill,
  canopy,
  banner,
  bannerColor,
  textColor,
}) => {
  const top = y - h;
  const sc = 14;
  let scallop = `M${x - 10},${top + 40}`;
  const n = Math.round(w / 60);
  for (let i = 0; i < n; i++) {
    const sx = x - 10 + (i * (w + 20)) / n;
    const ex = x - 10 + ((i + 1) * (w + 20)) / n;
    scallop += ` Q${(sx + ex) / 2},${top + 40 + sc * 2} ${ex},${top + 40}`;
  }
  return (
    <g>
      {[0, 0.33, 0.66, 1].map((p, i) => (
        <rect key={i} x={x + p * w - 4} y={top + 30} width={8} height={h - 30} fill={fill} />
      ))}
      <path d={`M${x - 30},${top + 40} L${x + w * 0.1},${top} L${x + w * 0.9},${top} L${x + w + 30},${top + 40} Z`} fill={canopy} />
      <path d={scallop + ` L${x + w + 10},${top + 40} Z`} fill={canopy} />
      {banner ? (
        <g>
          <rect x={x + w * 0.08} y={top + 62} width={w * 0.84} height={46} rx={4} fill={bannerColor} />
          <text
            x={x + w / 2}
            y={top + 94}
            textAnchor="middle"
            fontFamily="Manjari"
            fontWeight={700}
            fontSize={26}
            fill={textColor}
          >
            {banner}
          </text>
        </g>
      ) : null}
    </g>
  );
};

// ---------- Kerala house (tiled roof, verandah pillars) ----------
export const KeralaHouse: React.FC<{x: number; y: number; w: number; fill: string; light?: string; lit?: number}> = ({x, y, w, fill, light = '#ffd79a', lit = 1}) => {
  const wallH = w * 0.32;
  const roofH = w * 0.26;
  const over = w * 0.1;
  const top = y - wallH;
  return (
    <g>
      <rect x={x} y={top} width={w} height={wallH} fill={fill} />
      <path d={`M${x - over},${top + 6} L${x + w * 0.5},${top - roofH} L${x + w + over},${top + 6} Z`} fill={fill} />
      <path d={`M${x + w * 0.38},${top - roofH * 0.62} L${x + w * 0.5},${top - roofH - w * 0.05} L${x + w * 0.62},${top - roofH * 0.62} Z`} fill={fill} />
      {[0.05, 0.3, 0.7, 0.95].map((p, i) => (
        <rect key={i} x={x + w * p - 5} y={top + 8} width={10} height={wallH - 8} fill={fill} />
      ))}
      <rect x={x + w * 0.12} y={top + wallH * 0.3} width={w * 0.12} height={wallH * 0.38} fill={light} opacity={0.85 * lit} />
      <rect x={x + w * 0.44} y={top + wallH * 0.22} width={w * 0.12} height={wallH * 0.78} fill={light} opacity={0.6 * lit} />
      <rect x={x + w * 0.76} y={top + wallH * 0.3} width={w * 0.12} height={wallH * 0.38} fill={light} opacity={0.85 * lit} />
      <rect x={x - over * 0.6} y={y - 6} width={w + over * 1.2} height={10} fill={fill} />
    </g>
  );
};

// ---------- Vallam (country boat) with rower; reusable relationship/journey metaphor ----------
export const Vallam: React.FC<{x: number; y: number; w: number; fill: string; t: number; rowers?: number}> = ({x, y, w, fill, t, rowers = 1}) => {
  const bob = Math.sin(t * 1.6) * 3;
  const tilt = Math.sin(t * 1.1) * 1.2;
  const h = w * 0.09;
  const people: React.ReactNode[] = [];
  for (let i = 0; i < rowers; i++) {
    const px = rowers === 1 ? w * 0.6 : w * (0.3 + (0.45 * i) / Math.max(1, rowers - 1));
    const oar = Math.sin(t * 1.8 + i) * 0.5;
    people.push(
      <g key={i}>
        <Person kind={i % 2 ? 'womanSaree' : 'manMundu'} x={px} y={-h * 0.4} h={w * 0.22} fill={fill} dir={-1} />
        <line x1={px - 8} y1={-h * 0.4 - w * 0.1} x2={px - 8 - Math.sin(oar) * w * 0.12} y2={h * 1.6} stroke={fill} strokeWidth={4} strokeLinecap="round" />
      </g>,
    );
  }
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${tilt})`}>
      <path d={`M0,${-h} Q${w * 0.05},${h} ${w * 0.25},${h} L${w * 0.75},${h} Q${w * 0.95},${h} ${w},${-h * 1.4} Q${w * 0.5},${-h * 0.2} 0,${-h} Z`} fill={fill} />
      {people}
    </g>
  );
};

// ---------- Water with drifting light streaks (backwaters) ----------
export const Water: React.FC<{y: number; fill: string; streak: string; t: number; seed: string}> = ({y, fill, streak, t, seed}) => {
  const lines: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const yy = y + 12 + random(seed + 'y' + i) * 260;
    const w = 40 + random(seed + 'w' + i) * 160;
    const x = ((random(seed + 'x' + i) * (W + 800) + t * 14 * (0.5 + random(seed + 's' + i))) % (W + 800)) - 400;
    lines.push(<rect key={i} x={x} y={yy} width={w} height={3} rx={1.5} fill={streak} opacity={0.25 + 0.35 * ((yy - y) / 270)} />);
  }
  return (
    <g>
      <rect x={-1500} y={y} width={W + 3000} height={1200} fill={fill} />
      {lines}
    </g>
  );
};

// ---------- Monsoon rain ----------
export const Rain: React.FC<{t: number; color: string; seed: string; density?: number; angle?: number}> = ({t, color, seed, density = 220, angle = 0.18}) => {
  let d = '';
  for (let i = 0; i < density; i++) {
    const speed = 900 + random(seed + 's' + i) * 500;
    const len = 18 + random(seed + 'l' + i) * 30;
    const x0 = random(seed + 'x' + i) * (W + 400) - 200;
    const y = ((random(seed + 'y' + i) * (H + 200) + t * speed) % (H + 200)) - 100;
    const x = x0 + y * angle;
    d += `M${x},${y} l${len * angle},${len} `;
  }
  return <path d={d} stroke={color} strokeWidth={1.6} opacity={0.55} strokeLinecap="round" />;
};

// ---------- Night sky ----------
export const Stars: React.FC<{t: number; color: string; seed: string; n?: number; maxY?: number}> = ({t, color, seed, n = 140, maxY = 620}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + random(seed + 'f' + i)) + i));
      return <circle key={i} cx={random(seed + 'x' + i) * (W + 600) - 300} cy={random(seed + 'y' + i) * maxY} r={0.8 + random(seed + 'r' + i) * 1.8} fill={color} opacity={tw} />;
    })}
  </g>
);

// ---------- Nilavilakku (brass lamp) with flicker: channel motif for openings/chapters ----------
export const Nilavilakku: React.FC<{x: number; y: number; h: number; fill: string; flame: string; t: number; lit?: number}> = ({x, y, h, fill, flame, t, lit = 1}) => {
  const s = h / 100;
  const fl = 1 + Math.sin(t * 13) * 0.06 + Math.sin(t * 7.3) * 0.05;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-22,0 Q-24,-6 -14,-8 L14,-8 Q24,-6 22,0 Z" fill={fill} />
      <rect x={-3} y={-70} width={6} height={64} fill={fill} />
      {[-30, -48].map((yy, i) => (
        <ellipse key={i} cx={0} cy={yy} rx={6 + i * 2} ry={3} fill={fill} />
      ))}
      <path d="M-20,-72 Q0,-62 20,-72 L16,-76 L-16,-76 Z" fill={fill} />
      <path d="M-4,-76 L0,-92 L4,-76 Z" fill={fill} />
      {lit > 0
        ? [-14, 0, 14].map((fx, i) => (
            <g key={i} opacity={lit}>
              <ellipse cx={fx} cy={-82} rx={5 * fl} ry={8 * fl} fill={flame} opacity={0.18} />
              <path d={`M${fx - 3},-77 Q${fx},${-92 * fl} ${fx + 3},-77 Z`} fill={flame} />
            </g>
          ))
        : null}
    </g>
  );
};

// ---------- Phone glow held by a seated figure (modern-life motif) ----------
export const PhoneGlow: React.FC<{x: number; y: number; h: number; fill: string; glow: string; t: number; dir?: 1 | -1}> = ({x, y, h, fill, glow, t, dir = 1}) => {
  const s = h / 100;
  const pulse = 0.85 + Math.sin(t * 2) * 0.08;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {/* seated figure: torso, head bowed, legs forward */}
      <path d="M-8,-50 Q0,-54 6,-48 L8,-22 L-8,-22 Z" fill={fill} />
      <ellipse cx={6} cy={-56} rx={7} ry={8} fill={fill} />
      <line x1={-4} y1={-22} x2={22} y2={-20} stroke={fill} strokeWidth={8} strokeLinecap="round" />
      <line x1={22} y1={-20} x2={24} y2={0} stroke={fill} strokeWidth={6} strokeLinecap="round" />
      <line x1={2} y1={-44} x2={16} y2={-36} stroke={fill} strokeWidth={4.5} strokeLinecap="round" />
      <rect x={14} y={-42} width={6} height={10} rx={1} fill={glow} />
      <ellipse cx={14} cy={-44} rx={11} ry={9} fill={glow} opacity={0.10 * pulse} />
      <ellipse cx={15} cy={-43} rx={6} ry={5} fill={glow} opacity={0.18 * pulse} />
    </g>
  );
};

// ---------- Road with KSRTC-style bus silhouette ----------
export const Bus: React.FC<{x: number; y: number; w: number; fill: string; window: string}> = ({x, y, w, fill, window}) => {
  const h = w * 0.34;
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h * 0.86} rx={10} fill={fill} />
      {Array.from({length: 7}, (_, i) => (
        <rect key={i} x={x + w * 0.06 + i * w * 0.125} y={y - h * 0.86} width={w * 0.09} height={h * 0.3} fill={window} opacity={0.8} />
      ))}
      <circle cx={x + w * 0.2} cy={y - h * 0.12} r={h * 0.14} fill={fill} />
      <circle cx={x + w * 0.8} cy={y - h * 0.12} r={h * 0.14} fill={fill} />
    </g>
  );
};
