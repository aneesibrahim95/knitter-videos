// General 05 "Words that hit": night living room, faceless figures, kinetic Malayalam words.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';

export const W = 1920, H = 1080;
export const heavy = '"Noto Sans Malayalam", sans-serif';
export const font = 'Manjari, sans-serif';

// habit colours
export const HC = {
  crit: '#ff5a36',     // criticism: hot red-orange
  def: '#4aa3ff',      // defensiveness: steel blue
  con: '#c6f03a',      // contempt: acid lime
  stone: '#9aa7b4',    // stonewalling: cold grey
  warm: '#ffb547',     // antidote amber
  cream: '#fff3dc',
};
export type Mood = 'night' | 'cold' | 'warm';
const sky: Record<Mood, [string, string, string]> = {
  night: ['#0b1230', '#141c45', '#231a3f'],
  cold: ['#070c16', '#0e1726', '#1a2433'],
  warm: ['#2a1410', '#4a2414', '#6b3317'],
};

// seeded random
export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Room: React.FC<{mood: Mood; lamp?: number; children?: React.ReactNode}> = ({mood, lamp = 1, children}) => {
  const [a, b, c] = sky[mood];
  const lampCol = mood === 'warm' ? '#ffcf7a' : mood === 'cold' ? '#a9c4dd' : '#ffd99a';
  const floor = mood === 'warm' ? '#3a1a0e' : mood === 'cold' ? '#0a1018' : '#0d1128';
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)`, overflow: 'hidden'}}>
      {/* back wall panels */}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="lampglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={lampCol} stopOpacity={0.55 * lamp} />
            <stop offset="100%" stopColor={lampCol} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="win" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={mood === 'warm' ? '#ff9a4d' : '#1d3a7a'} />
            <stop offset="100%" stopColor={mood === 'warm' ? '#ffcf8a' : '#3b62b0'} />
          </linearGradient>
        </defs>
        {/* window with grill + moon/coconut palm */}
        <rect x={1120} y={190} width={330} height={420} rx={6} fill="url(#win)" opacity={0.9} />
        {mood !== 'warm' && <circle cx={1370} cy={270} r={38} fill="#f4f1e0" opacity={0.9} />}
        <path d="M1160 610 C1200 490 1220 420 1250 350" stroke="#060a18" strokeWidth={12} fill="none" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M1250 350 q ${-90 + i * 36} ${-40 + Math.abs(i - 2.5) * 22} ${-150 + i * 60} ${30 + Math.abs(i - 2.5) * 18}`} stroke="#060a18" strokeWidth={9} fill="none" strokeLinecap="round" />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={1120 + i * 110 - 3} y={190} width={6} height={420} fill="#0a0f22" />)}
        {[0, 1, 2].map((i) => <rect key={i} x={1120} y={190 + i * 140 - 3} width={330} height={6} fill="#0a0f22" />)}
        <rect x={1120} y={190} width={330} height={420} rx={6} fill="none" stroke="#0a0f22" strokeWidth={18} />
        {/* wall clock */}
        <circle cx={300} cy={230} r={62} fill="#0a0f22" opacity={0.85} />
        <circle cx={300} cy={230} r={52} fill={mood === 'warm' ? '#f5d9a8' : '#c9d2e6'} opacity={0.85} />
        <line x1={300} y1={230} x2={300} y2={192} stroke="#0a0f22" strokeWidth={6} strokeLinecap="round" />
        <line x1={300} y1={230} x2={330} y2={230} stroke="#0a0f22" strokeWidth={6} strokeLinecap="round" />
        {/* lamp glow + standing lamp */}
        <ellipse cx={560} cy={420} rx={520} ry={420} fill="url(#lampglow)" />
        <path d="M520 360 L600 360 L585 300 L535 300 Z" fill={lampCol} opacity={0.95} />
        <rect x={556} y={360} width={8} height={540} fill="#05070f" />
        <rect x={520} y={896} width={80} height={10} rx={5} fill="#05070f" />
        {/* floor */}
        <rect x={0} y={900} width={W} height={H - 900} fill={floor} />
        <rect x={0} y={896} width={W} height={6} fill="#000" opacity={0.4} />
        {/* sofa */}
        <path d="M720 900 L720 760 Q720 720 760 720 L1160 720 Q1200 720 1200 760 L1200 900 Z" fill="#05070f" />
        <rect x={690} y={790} width={70} height={110} rx={24} fill="#05070f" />
        <rect x={1160} y={790} width={70} height={110} rx={24} fill="#05070f" />
      </svg>
      {children}
      {/* vignette + grain */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

// faceless figure: shaped silhouette (head, hair, shoulders, arms, legs) with coloured rim light
export const Figure: React.FC<{x: number; y?: number; s?: number; rim: string; female?: boolean; flip?: boolean; lean?: number; turn?: boolean; armUp?: boolean}> = ({x, y = 900, s = 1.15, rim, female, flip, lean = 0, turn, armUp}) => {
  const k = '#04060c';
  return (
  <svg width={300 * s} height={620 * s} viewBox="0 0 300 620" style={{position: 'absolute', left: x - 150 * s, top: y - 620 * s, transform: `${flip ? 'scaleX(-1) ' : ''}rotate(${lean}deg)`, transformOrigin: '50% 100%', filter: `drop-shadow(5px 0 0 ${rim}) drop-shadow(0 0 26px ${rim}77)`}}>
    {/* head (slight profile: nose bump toward +x) */}
    <path d="M150 28 C186 28 204 56 204 88 C204 96 212 104 210 110 C208 116 202 116 202 122 C200 146 184 160 160 162 L140 162 C116 158 100 136 100 96 C100 56 118 28 150 28 Z" fill={k} />
    {female ? <path d="M98 96 C92 40 130 18 160 22 C196 24 214 52 206 84 C196 60 170 52 150 56 C132 60 116 80 118 120 C118 160 112 200 96 226 C84 190 90 140 98 96 Z" fill={k} />
            : <path d="M100 92 C98 48 128 22 160 24 C188 26 206 46 206 70 C190 54 160 50 140 60 C120 70 110 84 104 104 Z" fill={k} />}
    {turn && <path d="M120 70 C110 120 130 150 160 160 L140 162 C112 150 100 120 106 80 Z" fill={k} />}
    {/* neck */}
    <path d="M136 156 L168 156 L172 186 L132 186 Z" fill={k} />
    {/* torso */}
    {female
      ? <path d="M84 206 C110 186 190 186 216 206 C226 250 226 300 220 340 L232 470 L68 470 L80 340 C74 300 74 250 84 206 Z" fill={k} />
      : <path d="M76 206 C104 184 196 184 224 206 C234 260 230 320 224 380 L220 430 L80 430 L76 380 C70 320 66 260 76 206 Z" fill={k} />}
    {/* arms */}
    <path d={armUp ? 'M220 212 C250 220 262 170 268 120 C272 104 286 104 286 120 C282 180 270 250 232 262 Z' : 'M222 212 C240 250 246 320 240 400 C238 414 222 414 222 400 C222 330 214 280 206 250 Z'} fill={k} />
    <path d="M78 212 C60 250 54 320 60 400 C62 414 78 414 78 400 C78 330 86 280 94 250 Z" fill={k} />
    {/* legs */}
    {female
      ? <path d="M96 468 L204 468 L200 610 L176 610 L152 500 L128 610 L104 610 Z" fill={k} />
      : <path d="M82 428 L218 428 L212 610 L172 610 L152 480 L132 610 L90 610 Z" fill={k} />}
    <path d={female ? 'M98 606 L136 606 L136 620 L92 620 Z M168 606 L206 606 L212 620 L168 620 Z' : 'M84 604 L134 604 L136 620 L78 620 Z M168 604 L216 604 L224 620 L168 620 Z'} fill={k} />
  </svg>
  );
};

// a word block: big Malayalam phrase on a coloured slab, can be tilted / cracked
export const Word: React.FC<{text: string; x: number; y: number; size?: number; col: string; rot?: number; slab?: boolean; crack?: boolean; op?: number; blur?: number}> = ({text, x, y, size = 72, col, rot = 0, slab = true, crack, op = 1, blur = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg)`, opacity: op, filter: blur ? `blur(${blur}px)` : undefined}}>
    <div style={{position: 'relative', fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.25, whiteSpace: 'nowrap', padding: slab ? `${size * 0.12}px ${size * 0.35}px ${size * 0.04}px` : 0,
      color: slab ? '#0b0b10' : col, background: slab ? col : 'transparent', borderRadius: 6,
      boxShadow: slab ? `0 18px 40px rgba(0,0,0,0.55), 0 0 60px ${col}55` : undefined, textShadow: slab ? undefined : `0 0 30px ${col}aa, 0 6px 18px rgba(0,0,0,0.7)`}}>
      {text}
      {crack && (
        <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M38 0 L44 30 L36 52 L47 74 L42 100" stroke="#0b0b10" strokeWidth={1.4} fill="none" vectorEffect="non-scaling-stroke" style={{strokeWidth: 5}} />
          <path d="M44 30 L60 40" stroke="#0b0b10" fill="none" vectorEffect="non-scaling-stroke" style={{strokeWidth: 4}} />
        </svg>
      )}
    </div>
  </div>
);

export const Tag: React.FC<{n: string; label: string; col: string}> = ({n, label, col}) => (
  <div style={{position: 'absolute', left: 80, top: 70, display: 'flex', alignItems: 'center', gap: 22}}>
    <div style={{width: 92, height: 92, borderRadius: 46, background: col, color: '#0b0b10', fontFamily: heavy, fontWeight: 900, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${col}88`}}>{n}</div>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 64, color: HC.cream, textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>{label}</div>
  </div>
);

// speed streaks behind a flying word
export const Streaks: React.FC<{x1: number; y1: number; x2: number; y2: number; col: string; n?: number; seed?: number}> = ({x1, y1, x2, y2, col, n = 9, seed = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    {Array.from({length: n}).map((_, i) => {
      const o = (rnd(seed + i) - 0.5) * 90;
      const len = 0.35 + rnd(seed + i * 3) * 0.5;
      return <line key={i} x1={x1} y1={y1 + o} x2={x1 + (x2 - x1) * len} y2={y1 + o + (y2 - y1) * len} stroke={col} strokeOpacity={0.25 + rnd(seed + i * 7) * 0.4} strokeWidth={3 + rnd(i) * 5} strokeLinecap="round" />;
    })}
  </svg>
);
