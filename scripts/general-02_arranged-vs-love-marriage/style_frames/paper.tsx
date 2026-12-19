// Paper-cut collage primitives (General 02). Reusable: torn strips, paper houses, doors,
// padlocks, paper slips, paper figures. All shapes are drawn in SVG and get a cut-paper
// finish from PaperDefs (fibre grain + slightly rough edges + layered drop shadow).
import React from 'react';
import {random} from 'remotion';

export const W = 1920;
export const H = 1080;

// Warm paper palette (native look). Data colours live in DATA and stay outside any grade.
export const P = {
  cream: '#f2e4c6',
  cream2: '#e8d3ab',
  sand: '#d8bd8c',
  terracotta: '#b9533a',
  terracottaDk: '#8e3a28',
  green: '#2f6b4f',
  greenDk: '#1f4a37',
  leaf: '#3f7d55',
  ink: '#1e2328',
  ink2: '#2c3138',
  duskTop: '#1b3550',
  dusk2: '#2f5f73',
  dusk3: '#d98b5f',
  dusk4: '#f0bf7f',
  night: '#101b2c',
  night2: '#1c2d45',
  lamp: '#ffcf7a',
  phone: '#cfe8ff',
};
export const DATA = {
  teal: '#00a7b8',
  amber: '#ff8c00',
  self: '#d7362b', // red door = self-chosen
  parents: '#6b7a8c', // locked = parents alone
  joint: '#e6b23a', // two hands = joint
  greenDoor: '#2e8a5c',
  redDoor: '#c9352a',
};

export const PaperDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {/* cut paper: rough edge + fibre grain + soft shadow beneath */}
      <filter id="cut" x="-10%" y="-10%" width="120%" height="130%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale="4" result="edge" />
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0.16 0" result="fib" />
        <feComposite in="fib" in2="edge" operator="in" result="fib2" />
        <feGaussianBlur in="edge" stdDeviation="7" result="b" />
        <feOffset in="b" dx="5" dy="9" result="o" />
        <feColorMatrix in="o" type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 0.42 0" result="sh" />
        <feMerge>
          <feMergeNode in="sh" />
          <feMergeNode in="edge" />
          <feMergeNode in="fib2" />
        </feMerge>
      </filter>
      <filter id="cutFlat" x="-5%" y="-5%" width="110%" height="115%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="5" result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale="3" result="edge" />
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="2" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0.14 0" result="fib" />
        <feComposite in="fib" in2="edge" operator="in" result="fib2" />
        <feMerge>
          <feMergeNode in="edge" />
          <feMergeNode in="fib2" />
        </feMerge>
      </filter>
    </defs>
  </svg>
);

// Torn horizontal strip: jagged top edge at y, filled to bottom (or to yBottom)
export const tornStrip = (y: number, amp: number, seed: string, yBottom = H + 40, step = 28, x0 = -60, x1 = W + 60) => {
  let d = `M${x0},${yBottom} L${x0},${y}`;
  let i = 0;
  for (let x = x0; x <= x1; x += step) {
    const r1 = random(`${seed}-a-${i}`);
    const r2 = random(`${seed}-b-${i}`);
    const yy = y + Math.sin(x / 260 + r1 * 0.6) * amp + (r2 - 0.5) * amp * 0.5;
    d += ` L${x},${yy.toFixed(1)}`;
    i++;
  }
  d += ` L${x1},${yBottom} Z`;
  return d;
};

export const Strip: React.FC<{y: number; amp: number; seed: string; fill: string; flat?: boolean; yBottom?: number}> = ({y, amp, seed, fill, flat, yBottom}) => (
  <path d={tornStrip(y, amp, seed, yBottom)} fill={fill} filter={flat ? 'url(#cutFlat)' : 'url(#cut)'} />
);

// Paper palm: curved trunk + frond fans
export const PaperPalm: React.FC<{x: number; y: number; h: number; fill: string; lean?: number; sway?: number}> = ({x, y, h, fill, lean = 0.12, sway = 0}) => {
  const tx = x + h * lean;
  const ty = y - h;
  const fronds = Array.from({length: 9}, (_, i) => {
    const a = -Math.PI + (i / 8) * Math.PI + sway * 0.05;
    const len = h * (0.36 + 0.06 * Math.sin(i * 1.7));
    const ex = tx + Math.cos(a) * len;
    const ey = ty + Math.sin(a) * len * 0.55 + len * 0.28;
    const mx = tx + Math.cos(a) * len * 0.5;
    const my = ty + Math.sin(a) * len * 0.55 - len * 0.08;
    return <path key={i} d={`M${tx},${ty} Q${mx},${my - 18} ${ex},${ey} Q${mx},${my + 10} ${tx},${ty + 6} Z`} fill={fill} />;
  });
  return (
    <g filter="url(#cut)">
      <path d={`M${x - h * 0.025},${y} Q${x + h * lean * 0.2},${y - h * 0.5} ${tx - h * 0.012},${ty} L${tx + h * 0.012},${ty} Q${x + h * lean * 0.25 + h * 0.03},${y - h * 0.5} ${x + h * 0.025},${y} Z`} fill={fill} />
      {fronds}
    </g>
  );
};

// Kerala house in paper: walls, sloped tiled roof (strips), veranda pillars, door, two windows
export const PaperHouse: React.FC<{
  x: number; y: number; w: number;
  wall: string; roof: string; roofDk: string; door: string;
  windowLight?: string; phoneGlow?: number; doorOpen?: number; trim?: string; noDoor?: boolean;
}> = ({x, y, w, wall, roof, roofDk, door, windowLight = P.lamp, phoneGlow = 0, doorOpen = 0, trim = '#f7ecd6', noDoor}) => {
  const wallH = w * 0.4;
  const top = y - wallH;
  const roofH = w * 0.3;
  const over = w * 0.12;
  const dw = w * 0.17;
  const dh = wallH * 0.68;
  const dx = x + w * 0.5 - dw / 2;
  const dy = y - dh - 4;
  const tiles = Array.from({length: 6}, (_, i) => {
    const t0 = i / 6;
    const yy = top - roofH + roofH * (t0 + 0.08);
    const inset = (1 - t0) * (w * 0.5 + over) * 0.92;
    return <path key={i} d={`M${x + w / 2 - (w / 2 + over) * (t0 + 0.12)},${yy} L${x + w / 2 + (w / 2 + over) * (t0 + 0.12)},${yy}`} stroke={roofDk} strokeWidth={3} opacity={0.5} data-i={inset} />;
  });
  const win = (wx: number) => (
    <g>
      <rect x={wx} y={top + wallH * 0.28} width={w * 0.13} height={wallH * 0.36} fill={P.ink} />
      <rect x={wx + 4} y={top + wallH * 0.28 + 4} width={w * 0.13 - 8} height={wallH * 0.36 - 8} fill={windowLight} opacity={0.92} />
      <line x1={wx + w * 0.065} y1={top + wallH * 0.28} x2={wx + w * 0.065} y2={top + wallH * 0.64} stroke={P.ink} strokeWidth={4} />
    </g>
  );
  return (
    <g>
      {/* back wall + roof as one cut piece */}
      <g filter="url(#cut)">
        <rect x={x} y={top} width={w} height={wallH} fill={wall} />
        <path d={`M${x - over},${top + 8} L${x + w * 0.22},${top - roofH} L${x + w * 0.78},${top - roofH} L${x + w + over},${top + 8} Z`} fill={roof} />
        <path d={`M${x + w * 0.22},${top - roofH} L${x + w * 0.5},${top - roofH - w * 0.1} L${x + w * 0.78},${top - roofH} Z`} fill={roofDk} />
        {tiles}
      </g>
      {/* windows */}
      <g filter="url(#cutFlat)">
        {win(x + w * 0.1)}
        {win(x + w * 0.77)}
      </g>
      {phoneGlow > 0 && (
        <g>
          <circle cx={x + w * 0.165} cy={top + wallH * 0.46} r={w * 0.11} fill={P.phone} opacity={0.28 * phoneGlow} />
          <rect x={x + w * 0.155} y={top + wallH * 0.4} width={w * 0.022} height={w * 0.04} rx={2} fill={P.phone} opacity={phoneGlow} />
        </g>
      )}
      {/* door: frame, then leaf (opening = scaleX) */}
      {!noDoor && <g filter="url(#cutFlat)">
        <rect x={dx - 8} y={dy - 8} width={dw + 16} height={dh + 8} fill={trim} />
        <rect x={dx} y={dy} width={dw} height={dh} fill={P.ink} />
        <rect x={dx} y={dy} width={dw * (1 - doorOpen * 0.75)} height={dh} fill={door} />
        <circle cx={dx + dw * (1 - doorOpen * 0.75) - 10} cy={dy + dh * 0.55} r={4} fill={'#f2d27a'} />
      </g>}
      {/* veranda pillars + step */}
      <g filter="url(#cut)">
        {[0.04, 0.3, 0.7, 0.96].map((p, i) => (
          <rect key={i} x={x + w * p - 7} y={top + 10} width={14} height={wallH - 10} fill={trim} />
        ))}
        <rect x={x - over * 0.5} y={y - 6} width={w + over} height={16} fill={P.sand} />
      </g>
    </g>
  );
};

// Small facade door unit for the 100-doors data street
export const DoorUnit: React.FC<{x: number; y: number; s: number; kind: 'self' | 'parents' | 'joint'; wall: string}> = ({x, y, s, kind, wall}) => {
  const dw = s * 0.5;
  const dh = s * 0.78;
  const col = kind === 'self' ? DATA.self : kind === 'parents' ? DATA.parents : DATA.joint;
  return (
    <g>
      <rect x={x} y={y - s} width={s} height={s} fill={wall} />
      <path d={`M${x - s * 0.08},${y - s + 4} L${x + s / 2},${y - s * 1.32} L${x + s * 1.08},${y - s + 4} Z`} fill={P.terracotta} />
      <rect x={x + (s - dw) / 2} y={y - dh} width={dw} height={dh} fill={col} />
      {kind === 'joint' && <rect x={x + (s - dw) / 2 + dw * 0.55} y={y - dh} width={dw * 0.45} height={dh} fill={P.lamp} opacity={0.9} />}
      {kind === 'parents' && (
        <g>
          <path d={`M${x + s / 2 - s * 0.07},${y - dh * 0.5} a${s * 0.07},${s * 0.08} 0 0 1 ${s * 0.14},0`} stroke={P.ink} strokeWidth={s * 0.03} fill="none" />
          <rect x={x + s / 2 - s * 0.1} y={y - dh * 0.5} width={s * 0.2} height={s * 0.14} rx={2} fill={P.ink} />
        </g>
      )}
    </g>
  );
};

// Padlock with a hanging paper tag (Malayalam label)
export const Padlock: React.FC<{x: number; y: number; s: number; label: string; font: string; open?: number}> = ({x, y, s, label, font, open = 0}) => (
  <g>
    <g filter="url(#cutFlat)">
      <path d={`M${x - s * 0.28},${y - open * s * 0.25} v${-s * 0.25} a${s * 0.28},${s * 0.3} 0 0 1 ${s * 0.56},0 v${s * 0.25}`} stroke="#3a3f46" strokeWidth={s * 0.11} fill="none" />
      <rect x={x - s * 0.45} y={y} width={s * 0.9} height={s * 0.75} rx={s * 0.1} fill="#c99a3b" />
      <circle cx={x} cy={y + s * 0.3} r={s * 0.08} fill={P.ink} />
    </g>
    <line x1={x} y1={y + s * 0.75} x2={x + s * 0.2} y2={y + s * 1.25} stroke={P.cream} strokeWidth={2} />
    <g transform={`rotate(-6 ${x + s * 0.2} ${y + s * 1.25})`} filter="url(#cut)">
      <rect x={x + s * 0.2 - (label.length * 17 + 50) / 2} y={y + s * 1.25} width={label.length * 17 + 50} height={58} fill={P.cream} />
    </g>
    <text x={x + s * 0.2} y={y + s * 1.25 + 40} fontFamily={font} fontSize={30} fontWeight={700} fill={P.ink} textAnchor="middle" transform={`rotate(-6 ${x + s * 0.2} ${y + s * 1.25})`}>
      {label}
    </text>
  </g>
);

// Paper figure: faceless, flat colour, built from rounded cut shapes
export const PaperFigure: React.FC<{x: number; y: number; h: number; fill: string; kind?: 'man' | 'woman' | 'elder'; arm?: number; flip?: boolean}> = ({x, y, h, fill, kind = 'man', arm = 0, flip}) => {
  const s = h / 100;
  const body =
    kind === 'woman'
      ? `M${-15},-10 L${-12},-60 Q0,-70 12,-60 L17,-10 Q0,-4 -15,-10 Z`
      : `M${-13},-44 L${-12},-62 Q0,-70 12,-62 L13,-44 Z M-12,-46 L-11,0 L-3,0 L0,-30 L3,0 L11,0 L12,-46 Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} filter="url(#cut)">
      <path d={body} fill={fill} />
      {kind === 'woman' && <path d="M-16,-10 L-14,0 L16,0 L17,-10 Z" fill={fill} />}
      <circle cx={0} cy={kind === 'elder' ? -76 : -78} r={9} fill={fill} />
      {kind === 'elder' && <path d="M-9,-80 Q0,-90 9,-80 Q0,-84 -9,-80 Z" fill="#d9d4c7" />}
      <path d={`M11,-60 L${11 + 20 * Math.cos(-0.6 - arm)},${-60 + 24 * Math.sin(1.2 - arm * 1.8)}`} stroke={fill} strokeWidth={6} strokeLinecap="round" />
      <path d="M-11,-60 L-16,-36" stroke={fill} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// A paper slip (the forward), folded, with a crease and a few lines of text
export const PaperSlip: React.FC<{x: number; y: number; w: number; rot?: number; lines: string[]; font: string}> = ({x, y, w, rot = -4, lines, font}) => {
  const h = 60 + lines.length * w * 0.075;
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <g filter="url(#cut)">
        <rect x={x} y={y} width={w} height={h} fill="#fbf6ea" />
        <path d={`M${x + w * 0.5},${y} L${x + w * 0.5},${y + h}`} stroke="#d8ccb4" strokeWidth={2} />
        <rect x={x} y={y} width={w * 0.5} height={h} fill="#000" opacity={0.035} />
        <circle cx={x + 26} cy={y + 26} r={9} fill="#25a35a" />
      </g>
      {lines.map((l, i) => (
        <text key={i} x={x + 46} y={y + 34 + i * w * 0.075} fontFamily={font} fontSize={w * 0.05} fontWeight={i === lines.length - 1 ? 700 : 400} fill={P.ink}>
          {l}
        </text>
      ))}
    </g>
  );
};

// Teal & orange grade from General 01, unchanged
const TO = ['#06161f', '#0f4c5c', '#2a9d8f', '#f4a261', '#ffe8c2'];
const ch = (k: number) => TO.map((c) => (parseInt(c.slice(1 + k * 2, 3 + k * 2), 16) / 255).toFixed(3)).join(' ');
export const GradeDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="tealOrange" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" result="l" />
      <feComponentTransfer in="l" result="m">
        <feFuncR type="table" tableValues={ch(0)} />
        <feFuncG type="table" tableValues={ch(1)} />
        <feFuncB type="table" tableValues={ch(2)} />
      </feComponentTransfer>
      <feComposite in="m" in2="SourceGraphic" operator="arithmetic" k1={0} k2={0.82} k3={0.18} k4={0} />
    </filter>
  </svg>
);

// Door drawn on its own (ungraded data layer), same geometry as PaperHouse's door
export const PaperDoor: React.FC<{x: number; y: number; w: number; door: string; doorOpen?: number; trim?: string}> = ({x, y, w, door, doorOpen = 0, trim = '#f7ecd6'}) => {
  const wallH = w * 0.4;
  const dw = w * 0.17;
  const dh = wallH * 0.68;
  const dx = x + w * 0.5 - dw / 2;
  const dy = y - dh - 4;
  return (
    <g filter="url(#cutFlat)">
      <rect x={dx - 8} y={dy - 8} width={dw + 16} height={dh + 8} fill={trim} />
      <rect x={dx} y={dy} width={dw} height={dh} fill={P.ink} />
      <rect x={dx} y={dy} width={dw * (1 - doorOpen * 0.75)} height={dh} fill={door} />
      <circle cx={dx + dw * (1 - doorOpen * 0.75) - 10} cy={dy + dh * 0.55} r={4} fill={'#f2d27a'} />
    </g>
  );
};
