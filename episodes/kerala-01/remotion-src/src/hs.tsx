// Kerala 01 kit: "Lit rooms". Night Kerala sky, palms, two-storey house (outside + cut-away), elder figure, street of houses, hostels.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, Figure, rnd, heavy, INK, clamp} from './k';

export const C = {
  warm: '#ffc46b', warmHi: '#ffe2a8', cream: '#fff3dc', cold: '#7fb2ff', mint: '#7af0c8', red: '#ff6a5a', gold: '#ffd166',
  sky: ['#050816', '#0c1430', '#1b1f45'] as const, wall: '#141a33', wallLit: '#2a2440', ink: '#04060c', roof: '#2a1414',
};
const K = C.ink;

/** night sky with moon, stars and a ground line */
export const Sky: React.FC<{t: number; moon?: [number, number]; ground?: number; tint?: string; children?: React.ReactNode}> = ({t, moon = [1580, 170], ground = 900, tint, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.sky[0]} 0%, ${C.sky[1]} 60%, ${tint ?? C.sky[2]} 100%)`, overflow: 'hidden'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 70}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 99) * ground * 0.7} r={0.8 + rnd(i * 5) * 1.8} fill="#fff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 0.8 + i))} />)}
      <circle cx={moon[0]} cy={moon[1]} r={120} fill="#f6efd6" opacity={0.06} />
      <circle cx={moon[0]} cy={moon[1]} r={54} fill="#f6efd6" opacity={0.92} />
      <rect x={0} y={ground} width={W} height={H - ground} fill="#03050c" />
    </svg>
    {children}
  </AbsoluteFill>
);

export const Palm: React.FC<{x: number; y: number; s?: number; t: number; seed?: number}> = ({x, y, s = 1, t, seed = 1}) => {
  const sw = Math.sin(t * 0.9 + seed) * 4;
  return (
    <svg width={500 * s} height={760 * s} viewBox="0 0 500 760" style={{position: 'absolute', left: x - 250 * s, top: y - 760 * s}}>
      <path d={`M250 760 C262 560 ${262 + sw} 360 ${280 + sw * 2} 170`} stroke={K} strokeWidth={22} fill="none" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = -170 + i * 52 + sw * 2; const r = 210;
        const ex = 280 + sw * 2 + Math.cos((a * Math.PI) / 180) * r, ey = 170 + Math.sin((a * Math.PI) / 180) * r * 0.55 + 60;
        return <path key={i} d={`M${280 + sw * 2} 170 Q ${(280 + ex) / 2} ${Math.min(170, ey) - 120} ${ex} ${ey + 30}`} stroke={K} strokeWidth={24} fill="none" strokeLinecap="round" />; })}
    </svg>
  );
};

/** window light helper */
const win = (lit: number) => (lit > 0.02 ? `rgba(255,${180 + 30 * lit},${90 + 40 * lit},${0.25 + 0.75 * lit})` : '#0a0f22');

/** two-storey Kerala house, outside view. lit: 7 window lights (upper 3, ground 4) */
export const KHouse: React.FC<{x: number; y: number; s?: number; lit?: number[]; glow?: boolean}> = ({x, y, s = 1, lit = [], glow = true}) => {
  const L = (i: number) => lit[i] ?? 0;
  return (
    <svg width={900 * s} height={640 * s} viewBox="0 0 900 640" style={{position: 'absolute', left: x - 450 * s, top: y - 640 * s, overflow: 'visible'}}>
      <defs>
        <radialGradient id="wg" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={C.warm} stopOpacity={0.55} /><stop offset="100%" stopColor={C.warm} stopOpacity={0} /></radialGradient>
      </defs>
      {/* upper roof */}
      <path d="M150 120 L450 20 L750 120 L700 128 L200 128 Z" fill={C.roof} />
      <rect x={200} y={128} width={500} height={190} fill={C.wall} />
      {/* lower roof skirt */}
      <path d="M40 330 L160 300 L740 300 L860 330 L820 338 L80 338 Z" fill={C.roof} />
      <rect x={90} y={338} width={720} height={262} fill={C.wall} />
      {/* portico */}
      <rect x={330} y={338} width={240} height={262} fill="#0d1226" />
      <rect x={340} y={338} width={16} height={262} fill="#232a4a" /><rect x={544} y={338} width={16} height={262} fill="#232a4a" />
      <rect x={60} y={600} width={780} height={22} fill="#1c2340" />
      {/* upper windows */}
      {[0, 1, 2].map((i) => { const wx = 250 + i * 150, l = L(i);
        return <g key={i}>{glow && l > 0.02 && <ellipse cx={wx + 40} cy={225} rx={140} ry={110} fill="url(#wg)" opacity={l} />}<rect x={wx} y={180} width={80} height={95} rx={4} fill={win(l)} /><rect x={wx + 38} y={180} width={4} height={95} fill={K} opacity={0.6} /></g>; })}
      {/* ground windows */}
      {[0, 1, 2, 3].map((i) => { const wx = [130, 230, 610, 710][i], l = L(i + 3);
        return <g key={i}>{glow && l > 0.02 && <ellipse cx={wx + 30} cy={450} rx={120} ry={100} fill="url(#wg)" opacity={l} />}<rect x={wx} y={400} width={60} height={110} rx={4} fill={win(l)} /><rect x={wx + 28} y={400} width={4} height={110} fill={K} opacity={0.6} /></g>; })}
      <rect x={415} y={430} width={70} height={170} rx={4} fill={'#06080f'} />
    </svg>
  );
};

/** small generic house for the street view; on = 0..1 lit */
export const MiniHouse: React.FC<{x: number; y: number; s?: number; on?: number; tall?: boolean}> = ({x, y, s = 1, on = 0, tall}) => (
  <svg width={200 * s} height={170 * s} viewBox="0 0 200 170" style={{position: 'absolute', left: x - 100 * s, top: y - 170 * s}}>
    {tall && <><path d="M45 40 L100 8 L155 40 Z" fill={C.roof} /><rect x={55} y={40} width={90} height={55} fill={C.wall} /><rect x={88} y={55} width={24} height={26} fill={win(on)} /></>}
    <path d="M10 100 L100 66 L190 100 Z" fill={C.roof} />
    <rect x={25} y={100} width={150} height={70} fill={C.wall} />
    <rect x={45} y={115} width={28} height={30} fill={win(on)} /><rect x={127} y={115} width={28} height={30} fill={win(on * 0.8)} />
    <rect x={86} y={120} width={28} height={50} fill="#06080f" />
  </svg>
);

/** cut-away layout: 9 rooms. ids: u1 u2 u3 (upper bedrooms), uh (upper hall); g1 (Leela's bedroom), g2 (bedroom 5), lv (living), dn (dining), kt (kitchen) */
export const ROOMS: Record<string, {x: number; y: number; w: number; h: number; kind: 'bed' | 'hall' | 'kit' | 'dine' | 'live'}> = {
  u1: {x: 360, y: 250, w: 280, h: 250, kind: 'bed'}, u2: {x: 640, y: 250, w: 280, h: 250, kind: 'bed'},
  uh: {x: 920, y: 250, w: 300, h: 250, kind: 'hall'}, u3: {x: 1220, y: 250, w: 340, h: 250, kind: 'bed'},
  g1: {x: 260, y: 500, w: 300, h: 300, kind: 'bed'}, lv: {x: 560, y: 500, w: 380, h: 300, kind: 'live'},
  dn: {x: 940, y: 500, w: 280, h: 300, kind: 'dine'}, g2: {x: 1220, y: 500, w: 220, h: 300, kind: 'bed'}, kt: {x: 1440, y: 500, w: 220, h: 300, kind: 'kit'},
};
export const BEDS4 = ['u1', 'u2', 'u3', 'g2'];
const Furn: React.FC<{kind: string; w: number; h: number}> = ({kind, w, h}) => {
  const f = '#05070e';
  if (kind === 'bed') return <><rect x={w * 0.18} y={h - 78} width={w * 0.64} height={44} rx={6} fill={f} /><rect x={w * 0.18} y={h - 112} width={22} height={78} fill={f} /><rect x={w * 0.24} y={h - 96} width={60} height={20} rx={8} fill="#1a2038" /></>;
  if (kind === 'kit') return <><rect x={20} y={h - 110} width={w - 40} height={76} fill={f} /><rect x={40} y={h - 128} width={50} height={18} fill={f} /><circle cx={w - 70} cy={h - 120} r={12} fill={f} /></>;
  if (kind === 'dine') return <><rect x={w * 0.2} y={h - 100} width={w * 0.6} height={14} fill={f} /><rect x={w * 0.25} y={h - 86} width={10} height={52} fill={f} /><rect x={w * 0.72} y={h - 86} width={10} height={52} fill={f} /></>;
  if (kind === 'live') return <><rect x={w * 0.12} y={h - 92} width={w * 0.44} height={58} rx={10} fill={f} /><rect x={w * 0.7} y={h - 150} width={70} height={46} fill={f} /><rect x={w * 0.74} y={h - 104} width={10} height={70} fill={f} /></>;
  return <path d={`M20 ${h - 34} L${w * 0.5} ${h - 34} L${w * 0.5} ${h - 70} L${w * 0.62} ${h - 70}`} stroke={f} strokeWidth={10} fill="none" />;
};
/** cut-away house. lights: room id -> 0..1. dust: 0..1 greys out unused rooms. */
export const Cutaway: React.FC<{lights: Record<string, number>; t: number; dust?: Record<string, number>; children?: React.ReactNode; labels?: boolean}> = ({lights, t, dust = {}, children}) => (
  <AbsoluteFill>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="rl" cx="50%" cy="20%" r="80%"><stop offset="0%" stopColor={C.warmHi} /><stop offset="60%" stopColor={C.warm} /><stop offset="100%" stopColor="#b8682a" /></radialGradient>
      </defs>
      {/* roof */}
      <path d="M300 250 L960 70 L1620 250 Z" fill={C.roof} /><path d="M300 250 L960 70 L1620 250" stroke="#3a1c1c" strokeWidth={10} fill="none" />
      <path d="M200 505 L1700 505" stroke={C.roof} strokeWidth={14} />
      {Object.entries(ROOMS).map(([id, r]) => { const l = lights[id] ?? 0; const d = dust[id] ?? 0;
        const flick = l > 0 && l < 1 ? l : l * (0.97 + 0.03 * Math.sin(t * 9 + r.x));
        return (
          <g key={id} transform={`translate(${r.x},${r.y})`}>
            <rect width={r.w} height={r.h} fill="#0c1024" />
            <rect width={r.w} height={r.h} fill="url(#rl)" opacity={flick * 0.92} />
            {d > 0 && <rect width={r.w} height={r.h} fill="#5b6078" opacity={d * 0.35} />}
            <rect x={r.w * 0.5 - 10} y={0} width={20} height={14} fill={l > 0.05 ? '#fff6d8' : '#2a3050'} />
            <Furn kind={r.kind} w={r.w} h={r.h} />
            <rect width={r.w} height={r.h} fill="none" stroke="#05070e" strokeWidth={14} />
          </g>
        );
      })}
      {/* stairs inside living */}
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={860 - i * 26} y={790 - i * 40} width={80} height={12} fill="#05070e" />)}
      <rect x={180} y={800} width={1560} height={24} fill="#1c2340" />
    </svg>
    {children}
  </AbsoluteFill>
);

/** older woman: female silhouette + hair bun, slight stoop (bun drawn in the same transform as the figure) */
export const Elder: React.FC<{x: number; y?: number; s?: number; rim?: string; flip?: boolean; armUp?: boolean; op?: number; lean?: number}> = ({x, y = 900, s = 1.15, rim = C.warm, flip, armUp, op = 1, lean = 5}) => (
  <>
    <Figure x={x} y={y} s={s} rim={rim} female flip={flip} armUp={armUp} op={op} lean={flip ? -lean : lean} />
    <svg width={300 * s} height={620 * s} viewBox="0 0 300 620" style={{position: 'absolute', left: x - 150 * s, top: y - 620 * s, opacity: op, transform: `${flip ? 'scaleX(-1) ' : ''}rotate(${flip ? -lean : lean}deg)`, transformOrigin: '50% 100%', filter: `drop-shadow(-4px 0 0 ${rim})`}}>
      <circle cx={104} cy={70} r={26} fill={K} />
    </svg>
  </>
);

/** hostel building: fancy = old brick with clock tower, plain = concrete block */
export const Hostel: React.FC<{x: number; y: number; fancy?: boolean; p?: number; col?: string}> = ({x, y, fancy, p = 1, col = C.warm}) => (
  <svg width={560} height={520} viewBox="0 0 560 520" style={{position: 'absolute', left: x - 280, top: y - 520, opacity: p}}>
    {fancy ? (<>
      <rect x={250} y={40} width={60} height={140} fill="#3a1e18" /><path d="M240 40 L280 0 L320 40 Z" fill="#2a1414" /><circle cx={280} cy={90} r={18} fill={C.cream} opacity={0.8} />
      <rect x={40} y={170} width={480} height={350} fill="#4a2620" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M${70 + (i % 6) * 76} ${300 + Math.floor(i / 6) * 120} v-54 a22 22 0 0 1 44 0 v54 Z`} fill={i % 3 === 0 ? col : '#160c0a'} opacity={0.9} />)}
      <path d="M20 170 L280 120 L540 170 Z" fill="#2a1414" />
    </>) : (<>
      <rect x={110} y={30} width={340} height={490} fill="#2b3040" />
      {Array.from({length: 24}).map((_, i) => <rect key={i} x={140 + (i % 4) * 76} y={60 + Math.floor(i / 4) * 74} width={44} height={42} fill={i % 5 === 0 ? col : '#11141e'} opacity={0.9} />)}
    </>)}
  </svg>
);

/** smiley-meter: a vertical bar showing happiness */
export const Meter: React.FC<{x: number; y: number; v: number; col: string; label?: string}> = ({x, y, v, col, label}) => (
  <div style={{position: 'absolute', left: x - 40, top: y - 320, width: 80, height: 320}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#0b0f1e', border: `3px solid ${col}66`}} />
    <div style={{position: 'absolute', left: 6, right: 6, bottom: 6, height: (320 - 12) * v, borderRadius: 8, background: col, boxShadow: `0 0 30px ${col}88`}} />
    {label && <div style={{position: 'absolute', top: 336, left: -80, width: 240, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 34, color: col}}>{label}</div>}
  </div>
);

/** light switch flick icon */
export const Switch: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => (
  <div style={{position: 'absolute', left: x - 22, top: y - 34, width: 44, height: 68, borderRadius: 8, background: '#d8d2c0', boxShadow: '0 0 20px #0008'}}>
    <div style={{position: 'absolute', left: 14, top: on > 0.5 ? 10 : 34, width: 16, height: 24, borderRadius: 4, background: on > 0.5 ? '#ff9a3c' : '#6a665c'}} />
  </div>
);

export const fade = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
export {INK};
