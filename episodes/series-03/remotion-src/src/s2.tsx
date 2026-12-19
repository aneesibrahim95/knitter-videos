// Series 02 primitives: rooms, bubbles, dial, glasses, seesaw, notepad, boat, cards.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W, H, font, heavy, clamp, Paper, Layer, Ink, D, Wash, rectD, Fig, T, Num, Cam} from './kit';

export const GREY = 'rgba(70,92,125,0.50)';
export const WARM = 'rgba(245,165,40,0.42)';
export const WIFE = '#e9d6c9';
export const HUS = '#d3dfdd';

export const Shot: React.FC<{cam: Cam; tint?: string; dark?: number; over?: React.ReactNode; children: React.ReactNode}> = ({cam, tint, dark, over, children}) => (
  <AbsoluteFill>
    <Paper cam={cam} tint={tint} dark={dark} />
    <Layer cam={cam}>{children}</Layer>
    {over}
  </AbsoluteFill>
);

/** clock face; hh/mm drive the hands */
export const Clock: React.FC<{x: number; y: number; r?: number; h?: number; m?: number; p?: number}> = ({x, y, r = 42, h = 7, m = 40, p = 1}) => {
  const ma = (m / 60) * 360 - 90;
  const ha = ((h % 12) / 12 + m / 720) * 360 - 90;
  const rad = (a: number) => (a * Math.PI) / 180;
  return (
    <g transform={`translate(${x},${y})`} opacity={p}>
      <circle r={r} fill={C.card} />
      <Ink w={3.5}>
        <D p={p} d={`M${r},0 a${r},${r} 0 1,1 -${2 * r},0 a${r},${r} 0 1,1 ${2 * r},0`} />
        <path d={`M0,0 L${Math.cos(rad(ha)) * r * 0.5},${Math.sin(rad(ha)) * r * 0.5}`} strokeWidth={6} />
        <path d={`M0,0 L${Math.cos(rad(ma)) * r * 0.78},${Math.sin(rad(ma)) * r * 0.78}`} />
      </Ink>
    </g>
  );
};

/** a flat interior in a box; floor at y + 0.78h */
export const Room: React.FC<{x: number; y: number; w: number; h: number; wash: string; p?: number; washP?: number; clock?: [number, number]; sofa?: boolean}> = ({x, y, w, h, wash, p = 1, washP, clock = [7, 40], sofa = true}) => (
  <g transform={`translate(${x},${y})`}>
    <Wash d={rectD(10, 10, w - 20, h - 20)} fill={wash} p={washP ?? p} />
    <Ink w={3.5}>
      <D p={p} d={`M0,${h * 0.78} L${w},${h * 0.78}`} />
      <path d={rectD(w * 0.08, h * 0.12, w * 0.22, h * 0.26)} fill="rgba(20,38,75,0.75)" stroke="none" opacity={p} />
      <D p={p} d={rectD(w * 0.08, h * 0.12, w * 0.22, h * 0.26) + ` M${w * 0.19},${h * 0.12} L${w * 0.19},${h * 0.38}`} />
      <D p={p} d={`M${w * 0.82},${h * 0.78} L${w * 0.82},${h * 0.22} L${w * 0.96},${h * 0.22} L${w * 0.96},${h * 0.78} M${w * 0.84},${h * 0.5} L${w * 0.86},${h * 0.5}`} />
      {sofa ? (
        <>
          <path d={`M${w * 0.06},${h * 0.62} L${w * 0.4},${h * 0.62} L${w * 0.4},${h * 0.78} L${w * 0.06},${h * 0.78} Z`} fill={C.warm} stroke="none" opacity={0.8 * p} />
          <D p={p} d={`M${w * 0.06},${h * 0.78} L${w * 0.06},${h * 0.56} Q${w * 0.23},${h * 0.52} ${w * 0.4},${h * 0.56} L${w * 0.4},${h * 0.78} M${w * 0.06},${h * 0.66} L${w * 0.4},${h * 0.66}`} />
        </>
      ) : null}
    </Ink>
    <Clock x={w * 0.55} y={h * 0.2} h={clock[0]} m={clock[1]} p={p} />
  </g>
);

export const Bubble: React.FC<{x: number; y: number; text: string; w: number; tail?: [number, number]; rot?: number; p?: number; color?: string; size?: number}> = ({x, y, text, w, tail = [0, 80], rot = 0, p = 1, color = C.ink, size = 34}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${0.6 + 0.4 * p})`} opacity={Math.min(1, p * 2)}>
    <ellipse cx={0} cy={0} rx={w / 2} ry={48} fill={C.card} />
    <Ink w={3}>
      <path d={`M${w / 2},0 a${w / 2},48 0 1,1 -${w},0 a${w / 2},48 0 1,1 ${w},0`} />
    </Ink>
    <circle cx={tail[0] * 0.5} cy={tail[1] * 0.5 + 30} r={9} fill={C.card} stroke={C.ink} strokeWidth={3} />
    <circle cx={tail[0] * 0.8} cy={tail[1] * 0.8 + 30} r={5} fill={C.card} stroke={C.ink} strokeWidth={3} />
    <text x={0} y={12} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={size} fill={color}>{text}</text>
  </g>
);

export const Speech: React.FC<{x: number; y: number; text: string; w: number; p?: number; size?: number; flip?: boolean}> = ({x, y, text, w, p = 1, size = 34, flip}) => (
  <g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * p})`} opacity={Math.min(1, p * 2)}>
    <rect x={-w / 2} y={-46} width={w} height={92} rx={30} fill={C.card} />
    <Ink w={3}><path d={`M${-w / 2 + 30},-46 L${w / 2 - 30},-46 Q${w / 2},-46 ${w / 2},-16 L${w / 2},16 Q${w / 2},46 ${w / 2 - 30},46 L${flip ? w / 2 - 60 : -w / 2 + 90},46 L${flip ? w / 2 - 40 : -w / 2 + 50},86 L${flip ? w / 2 - 100 : -w / 2 + 60},46 L${-w / 2 + 30},46 Q${-w / 2},46 ${-w / 2},16 L${-w / 2},-16 Q${-w / 2},-46 ${-w / 2 + 30},-46`} /></Ink>
    <text x={0} y={12} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={size} fill={C.ink}>{text}</text>
  </g>
);

export const Steam: React.FC<{x: number; y: number; t: number; p?: number}> = ({x, y, t, p = 1}) => {
  const s = Math.sin(t * 2.4) * 8;
  return (
    <g opacity={p} stroke={C.inkSoft} strokeWidth={3} fill="none" strokeLinecap="round">
      <path d={`M${x},${y} q${-12 + s},-20 0,-40 q${12 - s},-20 0,-40`} />
      <path d={`M${x + 22},${y + 4} q${-12 - s},-20 0,-40 q${12 + s},-20 0,-40`} />
    </g>
  );
};

export const Cup: React.FC<{x: number; y: number; p?: number}> = ({x, y, p = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={p}>
    <path d="M-18,-34 L18,-34 L14,0 L-14,0 Z" fill={C.card} />
    <Ink w={3}><path d="M-18,-34 L18,-34 L14,0 L-14,0 Z M18,-26 q14,4 0,18" /></Ink>
  </g>
);

export const Phone: React.FC<{x: number; y: number; p?: number; glow?: number}> = ({x, y, p = 1, glow = 1}) => (
  <g opacity={p}>
    <rect x={x - 10} y={y - 14} width={44} height={60} rx={10} fill="#bfe9ff" opacity={0.5 * glow} filter="url(#soft)" />
    <rect x={x} y={y} width={22} height={36} rx={4} fill="#bfe9ff" stroke={C.ink} strokeWidth={3} />
  </g>
);

/** the inner "alarm sensitivity" dial: v 0..1 */
export const Dial: React.FC<{x: number; y: number; r?: number; v: number; p?: number; label?: boolean}> = ({x, y, r = 160, v, p = 1, label = true}) => {
  const a = Math.PI * (1 - v);
  const segs = [C.greenW, C.amberW, 'rgba(217,52,43,0.55)'];
  return (
    <g transform={`translate(${x},${y})`} opacity={p}>
      {segs.map((c, i) => {
        const a0 = Math.PI * (1 - i / 3), a1 = Math.PI * (1 - (i + 1) / 3);
        return <path key={i} d={`M0,0 L${Math.cos(a0) * r},${-Math.sin(a0) * r} A${r},${r} 0 0,1 ${Math.cos(a1) * r},${-Math.sin(a1) * r} Z`} fill={c} />;
      })}
      <Ink w={4}>
        <path d={`M${-r},0 A${r},${r} 0 0,1 ${r},0 Z`} />
        <path d={`M0,0 L${Math.cos(a) * r * 0.85},${-Math.sin(a) * r * 0.85}`} strokeWidth={9} />
      </Ink>
      <circle r={14} fill={C.ink} />
      {label ? (
        <>
          <T x={-r} y={44} size={28} anchor="middle" color={C.inkSoft}>കുറവ്</T>
          <T x={r} y={44} size={28} anchor="middle" color={C.inkSoft}>കൂടുതൽ</T>
        </>
      ) : null}
    </g>
  );
};

export const Glasses: React.FC<{x: number; y: number; s?: number; p?: number; rot?: number}> = ({x, y, s = 1, p = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={p} filter="url(#wobble)">
    <ellipse cx={-230} cy={0} rx={220} ry={180} fill="rgba(40,55,85,0.45)" stroke={C.ink} strokeWidth={20} />
    <ellipse cx={230} cy={0} rx={220} ry={180} fill="rgba(40,55,85,0.45)" stroke={C.ink} strokeWidth={20} />
    <path d="M-20,-20 q20,-30 40,0" stroke={C.ink} strokeWidth={16} fill="none" />
    <path d="M-450,-40 L-620,-90 M450,-40 L620,-90" stroke={C.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
    <ellipse cx={-310} cy={-110} rx={56} ry={18} fill="#fff" opacity={0.3} transform="rotate(-20 -310 -110)" />
    <ellipse cx={150} cy={-110} rx={56} ry={18} fill="#fff" opacity={0.3} transform="rotate(-20 150 -110)" />
  </g>
);

export const Cloud: React.FC<{x: number; y: number; s?: number; p?: number; bolt?: boolean; fill?: string}> = ({x, y, s = 1, p = 1, bolt = true, fill = 'rgba(70,92,125,0.85)'}) => (
  <g transform={`translate(${x},${y}) scale(${s * (0.7 + 0.3 * p)})`} opacity={p}>
    <Ink w={4}>
      <path d="M-90,20 q-40,0 -30,-40 q10,-40 60,-30 q20,-50 80,-30 q50,-10 60,40 q50,10 30,60 Z" fill={fill} />
      {bolt ? <path d="M0,30 l-22,44 l32,0 l-22,48" stroke={C.amber} strokeWidth={7} /> : null}
    </Ink>
  </g>
);

export const Card: React.FC<{x: number; y: number; w: number; h: number; p?: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, h, p = 1, rot = 0, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${0.85 + 0.15 * p})`} opacity={p}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="rgba(60,40,20,0.18)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.card} stroke={C.ink} strokeWidth={3} />
    {children}
  </g>
);

export const Notepad: React.FC<{x: number; y: number; p?: number; lines?: string[]; lp?: number[]; title?: string}> = ({x, y, p = 1, lines = [], lp = [], title = 'ഈ ആഴ്ച ചെയ്തുനോക്കാൻ'}) => (
  <g transform={`translate(${x},${y}) rotate(-2)`} opacity={p}>
    <rect x={-380} y={-300} width={760} height={600} fill="#fff7c9" stroke={C.ink} strokeWidth={4} />
    {Array.from({length: 7}).map((_, i) => <line key={i} x1={-350} x2={350} y1={-170 + i * 64} y2={-170 + i * 64} stroke="rgba(60,110,200,0.35)" strokeWidth={2} />)}
    <line x1={-300} x2={-300} y1={-300} y2={300} stroke="rgba(217,52,43,0.45)" strokeWidth={3} />
    {Array.from({length: 8}).map((_, i) => <circle key={i} cx={-300 + i * 90} cy={-290} r={12} fill={C.paper} stroke={C.ink} strokeWidth={3} />)}
    <text x={-270} y={-200} fontFamily={heavy} fontWeight={900} fontSize={46} fill={C.ink}>{title}</text>
    {lines.map((l, i) => (
      <text key={i} x={-270} y={-110 + i * 96} fontFamily={font} fontWeight={700} fontSize={44} fill={C.ink} opacity={lp[i] ?? 1}>{l}</text>
    ))}
  </g>
);

export const Boat: React.FC<{x: number; y: number; s?: number; p?: number; rock?: number}> = ({x, y, s = 1, p = 1, rock = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rock}) scale(${s})`} opacity={p}>
    <Ink w={4}>
      <path d="M-120,0 L120,0 L80,60 L-80,60 Z" fill="#fff7c9" />
      <path d="M-10,0 L-10,-120 L90,0 Z" fill={C.card} />
      <path d="M-24,0 L-24,-80 L-90,0 Z" fill="#fff7c9" />
    </Ink>
  </g>
);

export const Water: React.FC<{y: number; t: number; color?: string}> = ({y, t, color = 'rgba(246,240,227,0.6)'}) => (
  <g stroke={color} strokeWidth={4} fill="none" strokeLinecap="round">
    {[0, 1, 2, 3].map((i) => {
      const off = ((t * 30 + i * 140) % 280) - 140;
      return <path key={i} d={`M${-200 + off},${y + i * 50} q60,-16 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0`} opacity={0.8 - i * 0.15} />;
    })}
  </g>
);

export const BigWord: React.FC<{x: number; y: number; text: string; p?: number; size?: number; color?: string}> = ({x, y, text, p = 1, size = 96, color = C.ink}) => (
  <text x={x} y={y + (1 - p) * 20} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={size} fill={color} opacity={p} stroke={C.paper} strokeWidth={10} paintOrder="stroke">{text}</text>
);
export {interpolate, clamp, C, W, H, font, heavy, Ink, D, Wash, rectD, Fig, T, Num};
