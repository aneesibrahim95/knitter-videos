// Series 02 redo kit: "Storm cloud in a Kochi flat". Bedroom with towel, office, traffic, smoke alarm, grey lens, storm cloud.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {W, H, heavy, rnd, INK} from './k';

export const C = {
  lamp: '#ffb547', warm: '#ffd08a', screen: '#9ad8ff', cream: '#fff3dc', red: '#ff5a5a', mint: '#7af0c8', gold: '#ffd166', grey: '#8a93a6', storm: '#2a2f45',
};
const K = '#03050b';
const vig = <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />;

/** Kochi window: city lights + rain */
const CityWindow: React.FC<{x: number; y: number; w: number; h: number; t: number; rain?: number}> = ({x, y, w, h, t, rain = 1}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#0b1630" />
    {Array.from({length: 9}).map((_, i) => { const bx = x + 10 + i * (w / 9), bh = 60 + rnd(i + 2) * (h * 0.6); return <g key={i}><rect x={bx} y={y + h - bh} width={w / 9 - 8} height={bh} fill="#08112a" />
      {Array.from({length: Math.floor(bh / 26)}).map((_, j) => <rect key={j} x={bx + 6} y={y + h - bh + 8 + j * 26} width={8} height={8} fill="#ffd98a" opacity={rnd(i * 13 + j) > 0.5 ? 0.7 : 0.08} />)}</g>; })}
    {Array.from({length: 40}).map((_, i) => { const u = (t * 1.6 + rnd(i)) % 1; const rx = x + rnd(i * 3) * w; return <line key={i} x1={rx} y1={y + u * h} x2={rx - 6} y2={y + u * h + 26} stroke="#bcd6ff" strokeWidth={2} opacity={0.35 * rain} />; })}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={K} strokeWidth={16} /><rect x={x + w / 2 - 3} y={y} width={6} height={h} fill={K} />
  </g>
);

/** bedroom: bed with towel (towel 0..1 visibility), window, lamp. dark 0..1 = 2 am */
export const Bedroom: React.FC<{t: number; towel?: number; dark?: number; zoom?: number; ox?: number; children?: React.ReactNode}> = ({t, towel = 1, dark = 0, zoom = 1, ox = 50, children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #14101f, #22182c 60%, #2a1c22)', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: `${ox}% 62%`}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="blp" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={C.lamp} stopOpacity={0.55} /><stop offset="100%" stopColor={C.lamp} stopOpacity={0} /></radialGradient></defs>
        <CityWindow x={1280} y={170} w={440} h={400} t={t} />
        <ellipse cx={300} cy={520} rx={460} ry={380} fill="url(#blp)" opacity={1 - dark} />
        <path d="M260 470 L340 470 L325 410 L275 410 Z" fill={C.lamp} opacity={1 - dark * 0.9} /><rect x={296} y={470} width={8} height={430} fill={K} />
        <rect x={0} y={900} width={W} height={H - 900} fill="#140c10" /><rect x={0} y={896} width={W} height={6} fill="#000" opacity={0.4} />
        {/* bed */}
        <rect x={520} y={560} width={60} height={340} rx={10} fill="#0d0912" />
        <rect x={560} y={720} width={760} height={120} rx={14} fill="#3a2a44" />
        <rect x={560} y={690} width={760} height={50} rx={18} fill="#4a3858" />
        <rect x={590} y={650} width={170} height={60} rx={24} fill="#e9dfd2" opacity={0.85} />
        <rect x={560} y={840} width={760} height={60} fill="#0d0912" />
        {/* towel */}
        <g opacity={towel}>
          <path d="M880 690 Q960 670 1060 692 L1080 740 Q980 724 870 744 Z" fill="#cfe6ff" />
          <path d="M880 690 Q960 670 1060 692" stroke="#9cc3ea" strokeWidth={6} fill="none" />
          {[0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return <ellipse key={i} cx={940 + i * 50} cy={744 + u * 90} rx={5} ry={8} fill="#9cc3ea" opacity={1 - u} />; })}
          <ellipse cx={980} cy={742} rx={110} ry={14} fill="#1c2a44" opacity={0.6} />
        </g>
      </svg>
      {children}
    </AbsoluteFill>
    <AbsoluteFill style={{background: `rgba(4,6,20,${dark * 0.55})`}} />
    {vig}
  </AbsoluteFill>
);

/** office: monitor with email (bad 0..1 shows red X) */
export const Office: React.FC<{t: number; bad?: number; children?: React.ReactNode}> = ({t, bad = 0, children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0c1a24, #12262f 60%, #18303a)', overflow: 'hidden'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 6}).map((_, i) => <rect key={i} x={i * 340} y={0} width={180} height={40} fill="#dff4ff" opacity={0.12} />)}
      {[0, 1, 2].map((i) => <g key={i} opacity={0.45}><rect x={120 + i * 560} y={620} width={420} height={20} fill="#06121a" /><rect x={240 + i * 560} y={480} width={180} height={120} rx={6} fill="#06121a" /><rect x={250 + i * 560} y={490} width={160} height={100} fill={C.screen} opacity={0.25} /></g>)}
      <rect x={0} y={900} width={W} height={H - 900} fill="#081218" />
      <rect x={560} y={740} width={800} height={24} fill="#050c10" />
      <rect x={720} y={420} width={480} height={300} rx={10} fill="#050c10" />
      <rect x={736} y={436} width={448} height={268} fill="#eef4f8" />
      <rect x={736} y={436} width={448} height={44} fill="#2a4a6a" />
      <text x={760} y={466} fontFamily="monospace" fontSize={22} fontWeight={700} fill="#fff">Re: Q3 report</text>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={760} y={505 + i * 34} width={360 - (i % 2) * 120} height={14} rx={6} fill="#b9c4cf" />)}
      <g opacity={bad} transform={`translate(1100 620) scale(${0.6 + 0.4 * bad})`}><circle r={52} fill={C.red} /><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>
      <rect x={940} y={720} width={40} height={20} fill="#050c10" />
    </svg>
    {children}
    {vig}
  </AbsoluteFill>
);

/** traffic from inside a car: tail lights, wipers */
export const Traffic: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a0a18, #1a1020 70%, #2a1414)', overflow: 'hidden'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 26}).map((_, i) => { const x = rnd(i) * W, y = 420 + rnd(i + 5) * 260, r = 14 + rnd(i * 2) * 30; return <circle key={i} cx={x} cy={y} r={r} fill={i % 5 === 0 ? '#ffd98a' : C.red} opacity={(0.25 + 0.35 * Math.sin(t * 2 + i)) * 0.9} style={{filter: 'blur(6px)'}} />; })}
      {Array.from({length: 4}).map((_, i) => <g key={i}><rect x={160 + i * 450} y={560} width={300} height={140} rx={30} fill="#0a0a14" /><circle cx={190 + i * 450} cy={640} r={14} fill={C.red} /><circle cx={430 + i * 450} cy={640} r={14} fill={C.red} /></g>)}
      <path d="M0 0 L1920 0 L1920 220 Q960 120 0 220 Z" fill="#05050b" />
      <path d="M0 1080 L0 780 Q960 700 1920 780 L1920 1080 Z" fill="#05050b" />
      <line x1={500} y1={780} x2={500 + 600 * Math.cos(-0.4 - Math.abs(Math.sin(t * 1.4)) * 1.6)} y2={780 + 600 * Math.sin(-0.4 - Math.abs(Math.sin(t * 1.4)) * 1.6)} stroke="#05050b" strokeWidth={14} strokeLinecap="round" />
      <circle cx={760} cy={930} r={150} fill="none" stroke="#0e0e1a" strokeWidth={34} />
    </svg>
    {children}
    {vig}
  </AbsoluteFill>
);

/** living room / tea table */
export const Living: React.FC<{t: number; tea?: number; children?: React.ReactNode; zoom?: number}> = ({t, tea = 0, children, zoom = 1}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #1c1420, #2c1c22 60%, #3a2216)', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 60%'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="lpd" cx="50%" cy="0%" r="90%"><stop offset="0%" stopColor={C.lamp} stopOpacity={0.6} /><stop offset="100%" stopColor={C.lamp} stopOpacity={0} /></radialGradient></defs>
        <rect x={0} y={0} width={W} height={H} fill="url(#lpd)" />
        <CityWindow x={150} y={180} w={360} h={340} t={t} rain={0.5} />
        <line x1={960} y1={0} x2={960} y2={200} stroke={K} strokeWidth={4} /><path d="M900 200 L1020 200 L990 160 L930 160 Z" fill={C.lamp} />
        <rect x={0} y={900} width={W} height={H - 900} fill="#140c0a" />
        <rect x={560} y={720} width={800} height={26} fill="#3a2214" /><rect x={600} y={746} width={18} height={154} fill="#2a180e" /><rect x={1300} y={746} width={18} height={154} fill="#2a180e" />
        {tea > 0 && [860, 1060].map((x, i) => <g key={i} opacity={tea}><rect x={x - 24} y={680} width={48} height={40} rx={8} fill="#e8e1d0" />
          {[0, 1].map((j) => { const u = (t * 0.5 + j / 2 + i * 0.3) % 1; return <path key={j} d={`M${x - 6 + j * 12} ${670 - u * 80} q10 -14 0 -28`} stroke="#fff" strokeWidth={3} fill="none" opacity={(1 - u) * 0.5} />; })}</g>)}
      </svg>
      {children}
    </AbsoluteFill>
    {vig}
  </AbsoluteFill>
);

/** dark storm cloud over a head. s = size, rain 0..1, bolt flashes */
export const Cloud: React.FC<{x: number; y: number; s?: number; t: number; rain?: number; bolt?: boolean; op?: number}> = ({x, y, s: s0 = 1, t, rain = 0.6, bolt = false, op = 1}) => {
  const s = s0 * 1.3;
  const flash = bolt && Math.sin(t * 5) > 0.96;
  return (
    <svg width={520 * s} height={520 * s} viewBox="-260 -200 520 520" style={{position: 'absolute', left: x - 260 * s, top: y - 160 * s, opacity: op, overflow: 'visible'}}>
      {Array.from({length: 22}).map((_, i) => { const u = (t * 1.8 + rnd(i)) % 1; const rx = -150 + rnd(i * 5) * 300; return <line key={i} x1={rx} y1={40 + u * 240} x2={rx - 8} y2={70 + u * 240} stroke="#9fb6e0" strokeWidth={4} opacity={rain * (1 - u) * 0.8} />; })}
      {flash && <path d="M10 30 L-30 120 L10 110 L-20 210" stroke={C.gold} strokeWidth={10} fill="none" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 16px ${C.gold})`}} />}
      <g transform={`translate(${Math.sin(t * 0.7) * 6} 0)`}>
        <ellipse cx={-110} cy={10} rx={110} ry={70} fill={C.storm} /><ellipse cx={0} cy={-40} rx={140} ry={100} fill="#323854" />
        <ellipse cx={120} cy={0} rx={120} ry={80} fill={C.storm} /><rect x={-200} y={0} width={400} height={60} rx={30} fill="#262a3e" />
        <ellipse cx={-20} cy={-70} rx={70} ry={30} fill="#4a5274" opacity={0.6} />
      </g>
    </svg>
  );
};

/** ceiling smoke alarm; on = beeping */
export const Alarm: React.FC<{x: number; y: number; t: number; on: number; s?: number}> = ({x, y, t, on, s = 1}) => {
  const blink = Math.floor(t * 4) % 2 === 0 ? on : on * 0.2;
  return (
    <svg width={400 * s} height={400 * s} viewBox="-200 -200 400 400" style={{position: 'absolute', left: x - 200 * s, top: y - 200 * s, overflow: 'visible'}}>
      {on > 0 && [0, 1, 2].map((i) => { const u = (t * 1.5 + i / 3) % 1; return <circle key={i} r={90 + u * 150} fill="none" stroke={C.red} strokeWidth={6} opacity={(1 - u) * on} />; })}
      <ellipse cx={0} cy={0} rx={110} ry={110} fill="#e8e4dc" /><circle r={80} fill="#d4cfc4" />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-4} y={-70} width={8} height={30} fill="#b4aea2" transform={`rotate(${i * 30})`} />)}
      <circle r={18} fill={C.red} opacity={0.3 + 0.7 * blink} style={{filter: `drop-shadow(0 0 ${20 * blink}px ${C.red})`}} />
    </svg>
  );
};

/** grey glasses lens: children seen through two dark lenses */
export const Glasses: React.FC<{p: number; tint: number}> = ({p, tint}) => (
  <svg width={W} height={H} style={{position: 'absolute', opacity: p}}>
    <defs><mask id="gm"><rect width={W} height={H} fill="black" /><ellipse cx={640} cy={540} rx={380} ry={300} fill="white" /><ellipse cx={1280} cy={540} rx={380} ry={300} fill="white" /></mask><mask id="gmo"><rect width={W} height={H} fill="white" /><ellipse cx={640} cy={540} rx={380} ry={300} fill="black" /><ellipse cx={1280} cy={540} rx={380} ry={300} fill="black" /></mask></defs>
    <rect width={W} height={H} fill="#1a1c22" opacity={0.75 * tint} mask="url(#gm)" />
    <rect width={W} height={H} fill="#05060a" opacity={0.85} mask="url(#gmo)" />
    <ellipse cx={640} cy={540} rx={380} ry={300} fill="none" stroke="#0a0b10" strokeWidth={40} />
    <ellipse cx={1280} cy={540} rx={380} ry={300} fill="none" stroke="#0a0b10" strokeWidth={40} />
    <path d="M1010 480 Q960 430 910 480" stroke="#0a0b10" strokeWidth={34} fill="none" />
  </svg>
);

export const Stage: React.FC<{col?: string; children?: React.ReactNode}> = ({col = C.lamp, children}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${col}22, #06070f 72%)`}}>{children}</AbsoluteFill>
);

export const Bubble: React.FC<{text: string; x: number; y: number; p?: number; col?: string; size?: number; tail?: 'l' | 'r'}> = ({text, x, y, p = 1, col = C.cream, size = 42, tail = 'l'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p})`, opacity: p}}>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, color: INK, background: col, padding: `${size * 0.2}px ${size * 0.5}px ${size * 0.06}px`, borderRadius: size * 0.6, whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>{text}</div>
    <div style={{position: 'absolute', [tail === 'l' ? 'left' : 'right']: size * 0.6, bottom: -size * 0.3, width: size * 0.5, height: size * 0.5, background: col, transform: 'rotate(45deg)'}} />
  </div>
);
