import React from 'react';
import {random} from 'remotion';
import {Person, PersonKind} from './art';

// Ink-wash backwater kit (General 03). Watercolour washes with bleeding edges,
// wobbly ink lines, cold-press paper. All code-built SVG.
export const W = 1920;
export const H = 1080;

export const INK = {
  paper: '#efe6d2',
  paperShade: '#d9cdb3',
  indigo: '#18264a',
  indigoDeep: '#0d1530',
  slate: '#34507a',
  blue: '#4f78a8',
  mist: '#a9bdd4',
  mistLight: '#d6dfe8',
  ink: '#101626',
  amber: '#f2a03d',
  amberHot: '#ffcf73',
  rust: '#c4562b',
  green: '#2f5d55',
  greenLight: '#5e8f74',
};

// Filters: wash = displaced, mottled, edge-darkened colour; inkline = wobbly line
export const InkDefs: React.FC<{seed?: number}> = ({seed = 3}) => (
  <defs>
    <filter id="wash" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="3" seed={seed} result="n1" />
      <feDisplacementMap in="SourceGraphic" in2="n1" scale="22" xChannelSelector="R" yChannelSelector="G" result="disp" />
      <feGaussianBlur in="disp" stdDeviation="1.2" result="soft" />
      <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="2" seed={seed + 7} result="n2" />
      <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.35" result="bloom" />
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed={seed + 9} result="n3" />
      <feColorMatrix in="n3" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.35 1.12" result="gran" />
      <feComposite in="soft" in2="bloom" operator="in" result="b1" />
      <feComposite in="b1" in2="gran" operator="in" result="mottled" />
      <feMorphology in="soft" operator="erode" radius="4" result="inner" />
      <feGaussianBlur in="inner" stdDeviation="2" result="innerB" />
      <feComposite in="soft" in2="innerB" operator="out" result="rim" />
      <feColorMatrix in="rim" type="matrix" values="0.6 0 0 0 0  0 0.6 0 0 0  0 0 0.65 0 0  0 0 0 0.6 0" result="rimDark" />
      <feMerge>
        <feMergeNode in="mottled" />
        <feMergeNode in="rimDark" />
      </feMerge>
    </filter>
    <filter id="washCloud" x="-30%" y="-30%" width="160%" height="160%">
      <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="4" seed={seed + 5} result="n1" />
      <feDisplacementMap in="SourceGraphic" in2="n1" scale="90" xChannelSelector="R" yChannelSelector="G" result="disp" />
      <feGaussianBlur in="disp" stdDeviation="3" result="soft" />
      <feMorphology in="soft" operator="erode" radius="6" result="inner" />
      <feGaussianBlur in="inner" stdDeviation="8" result="innerB" />
      <feComposite in="soft" in2="innerB" operator="out" result="rim" />
      <feComponentTransfer in="soft" result="body"><feFuncA type="linear" slope="0.55" /></feComponentTransfer>
      <feMerge><feMergeNode in="body" /><feMergeNode in="rim" /></feMerge>
    </filter>
    <filter id="washSoft" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed={seed + 2} result="n1" />
      <feDisplacementMap in="SourceGraphic" in2="n1" scale="60" xChannelSelector="R" yChannelSelector="G" result="disp" />
      <feGaussianBlur in="disp" stdDeviation="9" />
    </filter>
    <filter id="inkline" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed={seed + 4} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="glowF" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="28" />
    </filter>
    <filter id="tealOrange" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0" result="l" />
      <feComponentTransfer in="l" result="m">
        <feFuncR type="table" tableValues="0.024 0.059 0.165 0.957 1" />
        <feFuncG type="table" tableValues="0.086 0.298 0.616 0.635 0.91" />
        <feFuncB type="table" tableValues="0.122 0.361 0.561 0.38 0.76" />
      </feComponentTransfer>
      <feComposite in="m" in2="SourceGraphic" operator="arithmetic" k2="0.82" k3="0.18" />
    </filter>
  </defs>
);

// Cold-press paper: fibre noise + uneven tone. Rendered over everything with multiply.
export const PaperTexture: React.FC<{strength?: number}> = ({strength = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
    <filter id="paperF">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="21" result="f" />
      <feColorMatrix in="f" type="matrix" values={`0 0 0 0 0.86  0 0 0 0 0.82  0 0 0 0 0.74  0 0 0 ${0.55 * strength} 0`} />
    </filter>
    <filter id="paperBlot">
      <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="2" seed="5" result="b" />
      <feColorMatrix in="b" type="matrix" values={`0 0 0 0 0.8  0 0 0 0 0.74  0 0 0 0 0.66  0 0 0 ${0.5 * strength} -0.12`} />
    </filter>
    <rect width={W} height={H} filter="url(#paperF)" />
    <rect width={W} height={H} filter="url(#paperBlot)" />
  </svg>
);

// A wash band: irregular horizontal shape filled with a colour, through the wash filter
export const WashBand: React.FC<{y0: number; y1: number; fill: string; seed: string; amp?: number; opacity?: number; soft?: boolean}> = ({
  y0, y1, fill, seed, amp = 30, opacity = 0.9, soft = false,
}) => {
  const pts: string[] = [];
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const x = -100 + ((W + 200) * i) / n;
    const y = y0 + (random(seed + i) - 0.5) * amp * 2;
    pts.push(`${x.toFixed(0)},${y.toFixed(0)}`);
  }
  const d = `M-100,${y1} L${pts.join(' L')} L${W + 100},${y1} Z`;
  return <path d={d} fill={fill} opacity={opacity} filter={soft ? 'url(#washSoft)' : 'url(#wash)'} />;
};

// Sky gradient wash (soft vertical bleed)
export const SkyWash: React.FC<{top: string; mid: string; bottom: string; horizon: number}> = ({top, mid, bottom, horizon}) => (
  <g>
    <defs>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="0.55" stopColor={mid} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={-60} y={-60} width={W + 120} height={horizon + 80} fill="url(#skyG)" filter="url(#washSoft)" />
  </g>
);

// Clouds as soft wash blobs
export const WashClouds: React.FC<{t: number; fill: string; seed: string; n: number; y0: number; y1: number; size?: number; opacity?: number}> = ({
  t, fill, seed, n, y0, y1, size = 220, opacity = 0.55,
}) => (
  <g filter="url(#washCloud)" opacity={opacity}>
    {Array.from({length: n}).map((_, i) => {
      const x = ((random(seed + 'x' + i) * (W + 600) + t * 6 * (0.5 + random(seed + 's' + i))) % (W + 600)) - 300;
      const y = y0 + random(seed + 'y' + i) * (y1 - y0);
      const r = size * (0.6 + random(seed + 'r' + i) * 0.8);
      return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.32} fill={fill} />;
    })}
  </g>
);

// Coconut palm in ink: wobbly trunk stroke + frond strokes
export const InkPalm: React.FC<{x: number; y: number; h: number; lean: number; color: string; seed: string; t?: number}> = ({x, y, h, lean, color, seed, t = 0}) => {
  const tx = x + lean * h;
  const ty = y - h;
  const sway = Math.sin(t * 0.9 + random(seed) * 6) * 6;
  const fronds = Array.from({length: 9}).map((_, i) => {
    const a = (i / 9) * Math.PI * 2 + random(seed + i) * 0.4;
    const len = h * (0.28 + random(seed + 'l' + i) * 0.12);
    const ex = tx + Math.cos(a) * len + sway;
    const ey = ty + Math.sin(a) * len * 0.45 + len * 0.35;
    const cx = tx + Math.cos(a) * len * 0.5;
    const cy = ty - len * 0.18;
    return <path key={i} d={`M${tx},${ty} Q${cx},${cy} ${ex},${ey}`} stroke={color} strokeWidth={h * 0.022} fill="none" strokeLinecap="round" />;
  });
  return (
    <g filter="url(#inkline)">
      <path d={`M${x},${y} Q${x + lean * h * 0.2},${y - h * 0.55} ${tx},${ty}`} stroke={color} strokeWidth={h * 0.03} fill="none" strokeLinecap="round" />
      {fronds}
    </g>
  );
};

// Kerala backwater house with lit windows (wash body + ink outline)
export const InkHouse: React.FC<{x: number; y: number; w: number; wall: string; roof: string; line: string; lit?: number; light?: string}> = ({
  x, y, w, wall, roof, line, lit = 1, light = INK.amberHot,
}) => {
  const wallH = w * 0.34;
  const roofH = w * 0.3;
  const over = w * 0.12;
  const top = y - wallH;
  const roofD = `M${x - over},${top + 8} L${x + w * 0.22},${top - roofH} L${x + w * 0.78},${top - roofH} L${x + w + over},${top + 8} Z`;
  return (
    <g>
      <rect x={x} y={top} width={w} height={wallH} fill={wall} filter="url(#wash)" />
      <path d={roofD} fill={roof} filter="url(#wash)" />
      {/* windows */}
      {[0.1, 0.62].map((p, i) => (
        <rect key={i} x={x + w * p} y={top + wallH * 0.25} width={w * 0.26} height={wallH * 0.45} fill={light} opacity={lit} />
      ))}
      <g filter="url(#inkline)" stroke={line} strokeWidth={3} fill="none">
        <path d={roofD} />
        <rect x={x} y={top} width={w} height={wallH} />
        {[0.1, 0.62].map((p, i) => (
          <rect key={i} x={x + w * p} y={top + wallH * 0.25} width={w * 0.26} height={wallH * 0.45} />
        ))}
        {[0.1, 0.62].map((p, i) => (
          <line key={'m' + i} x1={x + w * (p + 0.13)} y1={top + wallH * 0.25} x2={x + w * (p + 0.13)} y2={top + wallH * 0.7} />
        ))}
        {Array.from({length: 7}).map((_, i) => (
          <line key={'r' + i} x1={x + w * 0.22 + (w * 0.56 * i) / 6} y1={top - roofH} x2={x - over + ((w + over * 2) * i) / 6} y2={top + 8} strokeWidth={1.5} opacity={0.6} />
        ))}
      </g>
    </g>
  );
};

// Country boat (vallam) in wash + ink, optional crack marks and water inside
export const InkVallam: React.FC<{
  x: number; y: number; w: number; hull: string; line: string; t: number;
  people?: PersonKind[]; personFill?: string; cracks?: number; crackColor?: string; water?: number; rowing?: number; apart?: number;
}> = ({x, y, w, hull, line, t, people = [], personFill = INK.ink, cracks = 0, crackColor = INK.amber, water = 0, rowing = 1, apart = 0}) => {
  const bob = Math.sin(t * 1.4) * 3;
  const tilt = Math.sin(t * 0.9) * 1.1;
  const h = w * 0.085;
  const hullD = `M0,${-h * 1.3} Q${w * 0.06},${h} ${w * 0.24},${h} L${w * 0.76},${h} Q${w * 0.94},${h} ${w},${-h * 1.5} Q${w * 0.5},${-h * 0.25} 0,${-h * 1.3} Z`;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${tilt})`}>
      {people.map((k, i) => {
        const px = w * (people.length === 1 ? 0.55 : 0.32 + (0.36 * i) / (people.length - 1));
        const dir = (i === 0 ? 1 : -1) as 1 | -1;
        const oar = Math.sin(t * 1.7 + i * Math.PI * apart) * 0.5 * rowing;
        const ox = px + (i === 0 ? 14 : -14);
        return (
          <g key={i}>
            <Person kind={k} x={px} y={-h * 0.5} h={w * 0.2} fill={personFill} dir={dir} />
            <line x1={ox} y1={-h * 0.5 - w * 0.1} x2={ox + (i === 0 ? 1 : -1) * (w * 0.08 + Math.sin(oar) * w * 0.07)} y2={h * 2.2}
              stroke={personFill} strokeWidth={w * 0.009} strokeLinecap="round" filter="url(#inkline)" />
          </g>
        );
      })}
      <path d={hullD} fill={hull} filter="url(#wash)" />
      {water > 0 && (
        <path d={`M${w * 0.18},${h * (0.9 - water * 1.4)} L${w * 0.82},${h * (0.9 - water * 1.4)} L${w * 0.76},${h} L${w * 0.24},${h} Z`} fill={"#2c5a8c"} opacity={0.92} filter="url(#wash)" />
      )}
      <path d={hullD} fill="none" stroke={line} strokeWidth={3.2} filter="url(#inkline)" />
      <path d={`M${w * 0.04},${-h * 0.5} Q${w * 0.5},${h * 0.35} ${w * 0.96},${-h * 0.7}`} fill="none" stroke={line} strokeWidth={1.6} opacity={0.6} filter="url(#inkline)" />
      {Array.from({length: cracks}).map((_, i) => {
        const cx = w * (0.3 + 0.4 * random('crack' + i));
        const zig = `M${cx},${h * 0.95} l${6},${-h * 0.4} l${-8},${-h * 0.35} l${7},${-h * 0.4}`;
        return <path key={i} d={zig} stroke={crackColor} strokeWidth={3} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

// Water surface: wash bands + ink ripple strokes + optional reflection light
export const InkWater: React.FC<{y: number; top: string; deep: string; line: string; t: number; seed: string; glints?: string}> = ({y, top, deep, line, t, seed, glints}) => (
  <g>
    <WashBand y0={y} y1={H + 60} fill={top} seed={seed + 'a'} amp={6} opacity={0.95} />
    <WashBand y0={y + 120} y1={H + 60} fill={deep} seed={seed + 'b'} amp={16} opacity={0.6} />
    <g filter="url(#inkline)">
      {Array.from({length: 30}).map((_, i) => {
        const yy = y + 14 + random(seed + 'ry' + i) ** 1.4 * (H - y);
        const ww = 30 + random(seed + 'rw' + i) * 140 * (0.5 + (yy - y) / (H - y));
        const xx = ((random(seed + 'rx' + i) * (W + 400) + t * 10 * (0.4 + random(seed + 'rs' + i))) % (W + 400)) - 200;
        return <path key={i} d={`M${xx},${yy} q${ww / 2},${-3} ${ww},0`} stroke={line} strokeWidth={1.4 + (yy - y) / 300} fill="none" opacity={0.55} />;
      })}
      {glints &&
        Array.from({length: 18}).map((_, i) => {
          const yy = y + 10 + random(seed + 'gy' + i) * 200;
          const xx = ((random(seed + 'gx' + i) * (W + 400) + t * 8) % (W + 400)) - 200;
          return <rect key={'g' + i} x={xx} y={yy} width={20 + random(seed + 'gw' + i) * 70} height={3} rx={1.5} fill={glints} opacity={0.75} />;
        })}
    </g>
  </g>
);

export const Lamp: React.FC<{x: number; y: number; r?: number; color?: string; t?: number}> = ({x, y, r = 120, color = INK.amber, t = 0}) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} opacity={0.45 * fl} filter="url(#glowF)" />
      <circle cx={x} cy={y} r={r * 0.12} fill={INK.amberHot} opacity={0.95} />
    </g>
  );
};

export const InkRain: React.FC<{t: number; color: string; seed: string; n?: number; angle?: number; opacity?: number}> = ({t, color, seed, n = 260, angle = 0.15, opacity = 0.35}) => (
  <g opacity={opacity} filter="url(#inkline)">
    {Array.from({length: n}).map((_, i) => {
      const x = random(seed + 'x' + i) * (W + 300) - 150;
      const len = 26 + random(seed + 'l' + i) * 40;
      const y = ((random(seed + 'y' + i) * (H + 200) + t * 900 * (0.8 + random(seed + 's' + i) * 0.4)) % (H + 200)) - 100;
      return <line key={i} x1={x} y1={y} x2={x - angle * len} y2={y + len} stroke={color} strokeWidth={1.4} />;
    })}
  </g>
);

// Seated figure seen in profile from the waist up (y = seat/table line). Faceless.
export const Bust: React.FC<{x: number; y: number; h: number; fill: string; dir?: 1 | -1; lean?: number; head?: number; phone?: number; arm?: number; bob?: number; female?: boolean; glow?: string}> = ({
  x, y, h, fill, dir = 1, lean = 0, head = 0, phone = 0, arm = 0, bob = 0, female = false, glow = '#bfe3ff',
}) => {
  const s = h / 100;
  // torso from (0,0) up to shoulders (0,-62); head centre (4,-80)
  const hx = 4 + head * 6;
  const hy = -80 + head * 6;
  const handX = 22 + arm * 14 - phone * 2;
  const handY = -34 - phone * 22 - arm * 14;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s * dir},${s}) rotate(${lean * 57.3},0,0)`}>
      <path d={`M-14,0 Q-17,-34 -11,-58 Q-3,-66 9,-60 Q15,-40 14,0 Z`} fill={fill} />
      {female && <path d="M-9,-60 Q-22,-40 -18,-8 L-12,-6 Q-15,-38 -4,-58 Z" fill={fill} />}
      <rect x={-1} y={-71} width={8} height={10} fill={fill} transform={`rotate(${head * 18},3,-62)`} />
      <ellipse cx={hx} cy={hy} rx={10.5} ry={12} fill={fill} />
      {female && <circle cx={hx - 10} cy={hy + 2} r={6} fill={fill} />}
      <path d={`M4,-56 Q${10 + arm * 6},-40 ${handX},${handY}`} stroke={fill} strokeWidth={7} fill="none" strokeLinecap="round" />
      {phone > 0 && (
        <g opacity={phone}>
          <circle cx={handX + 3} cy={handY - 6} r={22} fill={glow} opacity={0.5} filter="url(#glowF)" />
          <rect x={handX} y={handY - 12} width={6} height={11} rx={1} fill="#e8f6ff" />
        </g>
      )}
    </g>
  );
};

// Simple wash plate/cup objects for the table
export const Plate: React.FC<{x: number; y: number; w: number; steam?: number; t?: number}> = ({x, y, w, steam = 0, t = 0}) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.12} fill="#f4efe4" stroke={INK.ink} strokeWidth={2} filter="url(#inkline)" />
    <ellipse cx={x} cy={y - 2} rx={w * 0.3} ry={w * 0.06} fill="#e8c27a" opacity={0.9} />
    {steam > 0 &&
      [0, 1, 2].map((i) => (
        <path key={i} d={`M${x - 14 + i * 14},${y - 8} q${6 * Math.sin(t * 2 + i)},-14 0,-28 q${-6 * Math.sin(t * 2 + i)},-14 0,-28`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.45 * steam} />
      ))}
  </g>
);
