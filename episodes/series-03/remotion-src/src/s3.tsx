// Series 03 primitives: big phone + chat, alarm bell, sarees, mood meter, loop, scale, ball game, desk, building.
import React from 'react';
import {interpolate} from 'remotion';
import {C, font, heavy, clamp, Ink, D, Wash, rectD, Fig, T} from './kit';

export const SNEHA = '#e9d6c9';
export const RAHUL = '#d3dfdd';
export const RED = '#d9342b';
export const REDW = 'rgba(217,52,43,0.30)';
export const BLUEW = 'rgba(60,110,200,0.28)';
export const TEALW = 'rgba(30,140,150,0.30)';
export const WARMW = 'rgba(245,165,40,0.36)';
export const NIGHTW = 'rgba(20,38,75,0.42)';
export const GREEN_CHAT = '#d4f5c9';
export const SCREEN = '#eaf6ff';

const wrapText = (text: string, max: number) => {
  const words = text.split(' ');
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  }
  if (cur) out.push(cur);
  return out;
};

/** chat bubble; me = green on the right. text or scribble lines. */
export const Chat: React.FC<{x: number; y: number; w: number; text?: string; scribble?: number; me?: boolean; p?: number; size?: number; ticks?: 0 | 1 | 2; blue?: boolean; max?: number}> = ({x, y, w, text, scribble = 0, me, p = 1, size = 40, ticks = 0, blue, max = 22}) => {
  const lines = text ? wrapText(text, max) : [];
  const lh = size * 1.3;
  const h = text ? lines.length * lh + 40 : scribble * 30 + 40;
  const sc = 0.7 + 0.3 * interpolate(p, [0, 1], [0, 1], clamp);
  return (
    <g transform={`translate(${x},${y}) scale(${sc})`} opacity={Math.min(1, p * 2.5)}>
      <rect x={me ? -w : 0} y={0} width={w} height={h} rx={22} fill={me ? GREEN_CHAT : '#ffffff'} stroke={C.ink} strokeWidth={3} />
      <path d={me ? `M-14,${h - 26} l22,26 l-30,-6` : `M14,${h - 26} l-22,26 l30,-6`} fill={me ? GREEN_CHAT : '#fff'} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
      {lines.map((l, i) => (
        <text key={i} x={me ? -w + 24 : 24} y={22 + lh * (i + 0.8)} fontFamily={font} fontWeight={700} fontSize={size} fill={C.ink}>{l}</text>
      ))}
      {Array.from({length: scribble}).map((_, i) => (
        <path key={i} d={`M${(me ? -w : 0) + 26},${32 + i * 30} q30,-8 60,0 t60,0 t60,0 ${i === scribble - 1 ? '' : 't60,0 t60,0'}`} stroke={C.inkSoft} strokeWidth={6} fill="none" strokeLinecap="round" />
      ))}
      {ticks ? (
        <g transform={`translate(${me ? -40 : w - 40},${h - 16})`} stroke={blue ? '#3a8ee6' : C.inkSoft} strokeWidth={4} fill="none" strokeLinecap="round">
          <path d="M0,0 l6,6 l12,-14" />
          {ticks === 2 ? <path d="M10,0 l6,6 l12,-14" /> : null}
        </g>
      ) : null}
    </g>
  );
};

/** big phone; screen origin (0,0) at top-left of screen; children in screen coords. sw 460 x sh 820 at s=1 */
export const BigPhone: React.FC<{x: number; y: number; s?: number; p?: number; glow?: number; name?: string; children?: React.ReactNode}> = ({x, y, s = 1, p = 1, glow = 0.7, name = 'രാഹുൽ', children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={p}>
    <rect x={-290} y={-470} width={580} height={940} rx={80} fill="#bfe9ff" opacity={0.45 * glow} filter="url(#glow)" />
    <rect x={-250} y={-450} width={500} height={900} rx={60} fill={C.ink} />
    <rect x={-230} y={-410} width={460} height={820} rx={20} fill={SCREEN} />
    <rect x={-230} y={-410} width={460} height={90} fill="#1f6f5c" />
    <circle cx={-170} cy={-365} r={28} fill={RAHUL} stroke="#fff" strokeWidth={3} />
    <text x={-125} y={-354} fontFamily={font} fontWeight={700} fontSize={36} fill="#fff">{name}</text>
    <rect x={-60} y={-438} width={120} height={14} rx={7} fill="#2c4a55" />
    <g transform="translate(-230,-320)">{children}</g>
  </g>
);

/** red alarm bell; ring 0..1 shakes it and adds shock lines */
export const Alarm: React.FC<{x: number; y: number; s?: number; ring?: number; p?: number; t?: number; color?: string}> = ({x, y, s = 1, ring = 0, p = 1, t = 0, color = RED}) => {
  const rot = ring * Math.sin(t * 40) * 14;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.4 * p)})`} opacity={Math.min(1, p * 2)}>
      {ring > 0.05 ? <circle r={150} fill={color} opacity={0.25 * ring} filter="url(#glow)" /> : null}
      <g transform={`rotate(${rot})`}>
        <Ink w={5}>
          <path d="M-70,40 Q-70,-80 0,-84 Q70,-80 70,40 L90,62 L-90,62 Z" fill={color} />
          <path d="M-20,62 a20,20 0 0,0 40,0" fill={C.ink} />
          <path d="M0,-84 L0,-100" />
        </Ink>
        <ellipse cx={-30} cy={-30} rx={12} ry={28} fill="#fff" opacity={0.45} />
      </g>
      {ring > 0.05 ? (
        <g stroke={color} strokeWidth={8} strokeLinecap="round" opacity={ring}>
          <path d="M-110,-60 l-30,-20 M-120,0 l-36,0 M-110,60 l-30,20" />
          <path d="M110,-60 l30,-20 M120,0 l36,0 M110,60 l30,20" />
        </g>
      ) : null}
    </g>
  );
};

/** folded saree swatch */
export const Saree: React.FC<{x: number; y: number; color: string; border: string; p?: number; rot?: number; s?: number; hi?: number}> = ({x, y, color, border, p = 1, rot = 0, s = 1, hi = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={p}>
    {hi > 0 ? <rect x={-110} y={-90} width={220} height={180} rx={18} fill="none" stroke={C.amber} strokeWidth={10} opacity={hi} /> : null}
    <rect x={-90} y={-70} width={180} height={140} fill={color} stroke={C.ink} strokeWidth={4} />
    <rect x={-90} y={40} width={180} height={30} fill={border} stroke={C.ink} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={-60 + i * 30} cy={-20 + (i % 2) * 22} r={6} fill={border} />
    ))}
  </g>
);

/** vertical mood meter, v 0..1 */
export const Meter: React.FC<{x: number; y: number; v: number; p?: number; label?: string; h?: number}> = ({x, y, v, p = 1, label, h = 300}) => {
  const col = v > 0.6 ? C.green : v > 0.35 ? C.amber : RED;
  return (
    <g transform={`translate(${x},${y})`} opacity={p}>
      <rect x={-30} y={-h} width={60} height={h} rx={14} fill={C.card} stroke={C.ink} strokeWidth={4} />
      <rect x={-22} y={-h * v + 8 - 8} width={44} height={Math.max(0, h * v - 8)} rx={10} fill={col} />
      {label ? <T x={0} y={50} size={32} anchor="middle">{label}</T> : null}
    </g>
  );
};

/** loop of labelled nodes with arrows drawn on as p goes 0→1 */
export const Loop: React.FC<{x: number; y: number; r: number; labels: string[]; p?: number; hot?: number; size?: number; rot?: number}> = ({x, y, r, labels, p = 1, hot = -1, size = 40, rot = 0}) => {
  const n = labels.length;
  return (
    <g transform={`translate(${x},${y})`}>
      {labels.map((l, i) => {
        const a0 = rot + (i / n) * Math.PI * 2 - Math.PI / 2;
        const a1 = rot + ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
        const lp = interpolate(p, [i / n, (i + 1) / n], [0, 1], clamp);
        const am0 = a0 + 0.42, am1 = a1 - 0.42;
        const arc = `M${Math.cos(am0) * r},${Math.sin(am0) * r} A${r},${r} 0 0,1 ${Math.cos(am1) * r},${Math.sin(am1) * r}`;
        const tip = [Math.cos(am1) * r, Math.sin(am1) * r];
        const ta = am1 + Math.PI / 2;
        const w = [...l].length * size * 0.62 + 50;
        return (
          <g key={i}>
            <Ink w={5} color={i === hot ? RED : C.ink}>
              <D p={lp} d={arc} />
              {lp > 0.95 ? <path d={`M${tip[0]},${tip[1]} l${Math.cos(ta + 2.6) * 26},${Math.sin(ta + 2.6) * 26} M${tip[0]},${tip[1]} l${Math.cos(ta - 2.6) * 26},${Math.sin(ta - 2.6) * 26}`} /> : null}
            </Ink>
            <g transform={`translate(${Math.cos(a0) * r},${Math.sin(a0) * r})`} opacity={interpolate(p, [i / n - 0.05, i / n + 0.05], [0, 1], clamp)}>
              <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.7} rx={size * 0.5} fill={i === hot ? '#ffe3df' : C.card} stroke={i === hot ? RED : C.ink} strokeWidth={4} />
              <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={size} fill={C.ink}>{l}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
};

/** balance scale; tilt -1 (left down) .. 1 (right down) */
export const Scale: React.FC<{x: number; y: number; tilt: number; p?: number; left?: string; right?: string; lItems?: string[]; rItems?: string[]; lp?: number[]; rp?: number[]}> = ({x, y, tilt, p = 1, left, right, lItems = [], rItems = [], lp = [], rp = []}) => {
  const a = tilt * 12;
  const rad = (a * Math.PI) / 180;
  const L = [-360 * Math.cos(rad), -360 * Math.sin(rad)];
  const R = [360 * Math.cos(rad), 360 * Math.sin(rad)];
  const Pan: React.FC<{cx: number; cy: number; label?: string; items: string[]; ip: number[]}> = ({cx, cy, label, items, ip}) => (
    <g transform={`translate(${cx},${cy})`}>
      <Ink w={4}><path d="M0,0 L-130,170 M0,0 L130,170" /><path d="M-170,170 Q0,240 170,170 Z" fill={C.card} /></Ink>
      {items.map((it, i) => (
        <g key={i} opacity={ip[i] ?? 1} transform={`translate(0,${150 - i * 62 - (1 - (ip[i] ?? 1)) * 60})`}>
          <rect x={-150} y={-30} width={300} height={56} rx={10} fill="#fff7c9" stroke={C.ink} strokeWidth={3} />
          <text x={0} y={10} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={30} fill={C.ink}>{it}</text>
        </g>
      ))}
      {label ? <T x={0} y={300} size={42} anchor="middle">{label}</T> : null}
    </g>
  );
  return (
    <g transform={`translate(${x},${y})`} opacity={p}>
      <Ink w={6}>
        <path d="M0,-30 L0,420 M-120,420 L120,420" />
        <path d={`M${L[0]},${L[1]} L${R[0]},${R[1]}`} strokeWidth={10} />
      </Ink>
      <circle cy={0} r={16} fill={C.ink} />
      <Pan cx={L[0]} cy={L[1]} label={left} items={lItems} ip={lp} />
      <Pan cx={R[0]} cy={R[1]} label={right} items={rItems} ip={rp} />
    </g>
  );
};

/** simple table with legs */
export const Table: React.FC<{x: number; y: number; w: number; p?: number}> = ({x, y, w, p = 1}) => (
  <g opacity={p}>
    <path d={`M${x - w / 2},${y} L${x + w / 2},${y} L${x + w / 2},${y + 20} L${x - w / 2},${y + 20} Z`} fill={C.warm} />
    <Ink w={4}><D p={p} d={`M${x - w / 2},${y} L${x + w / 2},${y} M${x - w / 2 + 30},${y} L${x - w / 2 + 30},${y + 150} M${x + w / 2 - 30},${y} L${x + w / 2 - 30},${y + 150}`} /></Ink>
  </g>
);
export const Chair: React.FC<{x: number; y: number; flip?: boolean; p?: number}> = ({x, y, flip, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`} opacity={p}>
    <Ink w={4}><path d="M-40,0 L40,0 M-34,0 L-34,80 M34,0 L34,80 M-40,0 L-46,-110" /></Ink>
  </g>
);

/** classic university building */
export const Building: React.FC<{x: number; y: number; p?: number; s?: number}> = ({x, y, p = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Wash d="M-330,0 L330,0 L330,-260 L0,-400 L-330,-260 Z" fill={BLUEW} p={p} />
    <Ink w={4}>
      <D p={p} d="M-340,0 L340,0 M-330,-260 L0,-400 L330,-260 Z M-330,-260 L330,-260" />
      {[-260, -150, -40, 70, 180, 290].map((cx, i) => <D key={i} p={p} d={`M${cx - 20},-250 L${cx - 20},-10 M${cx + 20},-250 L${cx + 20},-10`} />)}
      <D p={p} d="M-40,0 L-40,-120 Q0,-160 40,-120 L40,0" />
    </Ink>
  </g>
);

/** computer monitor frame */
export const Monitor: React.FC<{x: number; y: number; w: number; h: number; p?: number; children?: React.ReactNode}> = ({x, y, w, h, p = 1, children}) => (
  <g transform={`translate(${x},${y})`} opacity={p}>
    <rect x={-w / 2 - 24} y={-h / 2 - 24} width={w + 48} height={h + 48} rx={20} fill={C.ink} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={SCREEN} />
    <path d={`M-80,${h / 2 + 24} L80,${h / 2 + 24} L120,${h / 2 + 100} L-120,${h / 2 + 100} Z`} fill={C.ink} />
    {children}
  </g>
);

/** stick player icon for the ball game */
export const Player: React.FC<{x: number; y: number; label?: string; fill?: string; sad?: number; s?: number}> = ({x, y, label, fill = C.card, sad = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Ink w={5}>
      <circle cx={0} cy={-120} r={36} fill={fill} />
      <path d={`M0,-84 L0,${-10 + sad * 10} M0,-60 L${-44},${-30 + sad * 30} M0,-60 L44,${-30 + sad * 30} M0,${-10 + sad * 10} L-30,60 M0,${-10 + sad * 10} L30,60`} />
    </Ink>
    {label ? <T x={0} y={110} size={36} anchor="middle">{label}</T> : null}
  </g>
);

export const Ball: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 22}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.amber} stroke={C.ink} strokeWidth={4} />
    <path d={`M${x - r},${y} q${r},${-r * 0.6} ${2 * r},0`} stroke={C.ink} strokeWidth={3} fill="none" />
  </g>
);
/** position of a ball thrown from a to b at progress u (0..1) with arc height hgt */
export const arcPos = (a: [number, number], b: [number, number], u: number, hgt = 160): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(Math.PI * u) * hgt];

/** simple globe with dots appearing (n of total) */
export const Globe: React.FC<{x: number; y: number; r: number; n: number; p?: number; t?: number}> = ({x, y, r, n, p = 1, t = 0}) => {
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < 62; i++) {
    const lat = Math.sin(i * 12.9898) * 0.8;
    const lon = (i * 0.618 * Math.PI * 2 + t * 0.25) % (Math.PI * 2);
    const vis = Math.cos(lon);
    if (vis < 0 || i >= n) continue;
    dots.push(<circle key={i} cx={x + Math.sin(lon) * r * Math.cos(lat)} cy={y + lat * r} r={9 + vis * 5} fill={RED} opacity={0.5 + vis * 0.5} />);
  }
  return (
    <g opacity={p}>
      <Wash d={`M${x + r},${y} a${r},${r} 0 1,1 -${2 * r},0 a${r},${r} 0 1,1 ${2 * r},0`} fill={TEALW} />
      <Ink w={4}>
        <path d={`M${x + r},${y} a${r},${r} 0 1,1 -${2 * r},0 a${r},${r} 0 1,1 ${2 * r},0`} />
        <path d={`M${x - r},${y} L${x + r},${y} M${x},${y - r} Q${x + r * 0.6},${y} ${x},${y + r} M${x},${y - r} Q${x - r * 0.6},${y} ${x},${y + r}`} opacity={0.5} />
      </Ink>
      {dots}
    </g>
  );
};

/** heavy block labelled (thought turned into certainty) */
export const Block: React.FC<{x: number; y: number; text: string; p?: number; w?: number; color?: string}> = ({x, y, text, p = 1, w = 320, color = '#9aa3ad'}) => (
  <g transform={`translate(${x},${y - (1 - p) * 200})`} opacity={Math.min(1, p * 3)}>
    <rect x={-w / 2 + 10} y={-60 + 12} width={w} height={120} fill="rgba(0,0,0,0.2)" />
    <rect x={-w / 2} y={-60} width={w} height={120} fill={color} stroke={C.ink} strokeWidth={5} />
    <text x={0} y={18} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={56} fill={C.ink}>{text}</text>
  </g>
);

/** red "X" over something */
export const Cross: React.FC<{x: number; y: number; s?: number; p?: number}> = ({x, y, s = 1, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Ink w={10} color={RED}><D p={interpolate(p, [0, 0.5], [0, 1], clamp)} d="M-60,-60 L60,60" /><D p={interpolate(p, [0.5, 1], [0, 1], clamp)} d="M60,-60 L-60,60" /></Ink>
  </g>
);
export const Tick: React.FC<{x: number; y: number; s?: number; p?: number}> = ({x, y, s = 1, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Ink w={10} color={C.green}><D p={p} d="M-50,0 L-15,40 L60,-50" /></Ink></g>
);

/** Kochi skyline line strip */
export const Skyline: React.FC<{y: number; p?: number; wash?: string}> = ({y, p = 1, wash = BLUEW}) => {
  const b = [[-60, 200], [80, 320], [210, 250], [330, 420], [470, 300], [600, 360], [740, 240], [880, 460], [1020, 280], [1160, 380], [1300, 260], [1440, 340], [1580, 220], [1720, 400], [1860, 280], [2000, 320]].map(([x, h]) => [x, h * 0.6]);
  const d = b.map(([x, h], i) => `M${x},${y} L${x},${y - h} L${x + (i % 2 ? 120 : 110)},${y - h} L${x + (i % 2 ? 120 : 110)},${y}`).join(' ');
  return (
    <g>
      <Wash d={b.map(([x, h], i) => rectD(x, y - h, i % 2 ? 120 : 110, h)).join(' ')} fill={wash} p={p * 0.5} />
      <Ink w={3} o={0.8}><D p={p} d={d + ` M-100,${y} L2100,${y}`} /></Ink>
    </g>
  );
};

/** small clock-hand day indicator: sun → moon */
export const SunMoon: React.FC<{x: number; y: number; u: number}> = ({x, y, u}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={-u * 300} cy={-Math.sin(u * Math.PI) * 60} r={44} fill={C.amber} opacity={1 - u} stroke={C.ink} strokeWidth={3} />
    <path d="M40,-30 a40,40 0 1,0 30,60 a32,32 0 1,1 -30,-60" fill="#f3e9c6" opacity={u} stroke={C.ink} strokeWidth={3} transform={`translate(${200 - u * 200},0)`} />
  </g>
);

export {Fig};
