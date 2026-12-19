// Series 01 redo kit: "Big house at night". Gulf-money Thrissur house, lamp-lit hall, clinic report, lab props.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {W, H, heavy, font, rnd, INK} from './k';

export const C = {
  lamp: '#ffb547', warm: '#ffd08a', tv: '#6fb8ff', cream: '#fff3dc', red: '#ff5a5a', mint: '#7af0c8', gold: '#ffd166', grey: '#8a93a6',
  night: ['#070b1e', '#111a3a', '#1d1f42'] as const, dawn: ['#3a3f7a', '#c9786a', '#ffc98a'] as const,
};
const K = '#03050b';

const Palm: React.FC<{x: number; y: number; s?: number; lean?: number; t: number; col?: string}> = ({x, y, s = 1, lean = 0, t, col = K}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 0 C${10 + lean} -200 ${30 + lean * 2} -380 ${40 + lean * 3} -520`} stroke={col} strokeWidth={22} fill="none" />
    <g transform={`translate(${40 + lean * 3} -520) rotate(${Math.sin(t * 0.8 + x) * 3})`}>
      {Array.from({length: 8}).map((_, i) => { const a = -170 + i * 45; const r = (a * Math.PI) / 180; return <path key={i} d={`M0 0 Q${Math.cos(r) * 120} ${Math.sin(r) * 120 - 60} ${Math.cos(r) * 230} ${Math.sin(r) * 230 + 30}`} stroke={col} strokeWidth={18} fill="none" strokeLinecap="round" />; })}
    </g>
  </g>
);

/** Big two-storey house at night. lit[i] 0..1 for 6 windows: 0,1,2 upstairs (son, daughter, spare), 3,4,5 downstairs (hall, kitchen, bedroom) */
export const BigHouse: React.FC<{t: number; lit: number[]; zoom?: number; ox?: number; oy?: number; dawn?: number; people?: number[]; children?: React.ReactNode}> = ({t, lit, zoom = 1, ox = 50, oy = 60, dawn = 0, people = [], children}) => {
  const [a, b, c] = C.night;
  const win = [[700, 330], [900, 330], [1100, 330], [700, 560], [900, 560], [1100, 560]];
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b} 55%, ${c})`, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.dawn[0]}, ${C.dawn[1]} 60%, ${C.dawn[2]})`, opacity: dawn}} />
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: `${ox}% ${oy}%`}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <radialGradient id="hwg" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={C.lamp} stopOpacity={0.55} /><stop offset="100%" stopColor={C.lamp} stopOpacity={0} /></radialGradient>
          </defs>
          {Array.from({length: 50}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 9) * 380} r={1.2 + rnd(i * 2) * 2} fill="#fff" opacity={(0.25 + 0.35 * Math.sin(t * 1.3 + i)) * (1 - dawn)} />)}
          <circle cx={1560} cy={150} r={46} fill="#fff1cf" opacity={0.85 * (1 - dawn)} />
          <Palm x={250} y={900} s={1.15} lean={-6} t={t} /><Palm x={1700} y={900} s={1.25} lean={8} t={t} /><Palm x={1480} y={900} s={0.8} lean={4} t={t} />
          {/* house body */}
          <rect x={600} y={250} width={720} height={650} fill="#141526" />
          <path d="M560 260 L960 120 L1360 260 Z" fill="#2a1410" />
          {Array.from({length: 20}).map((_, i) => <line key={i} x1={580 + i * 40} y1={260} x2={960} y2={128} stroke={K} strokeWidth={2} opacity={0.35} />)}
          <rect x={570} y={470} width={780} height={22} fill="#1d1e34" />
          {/* balcony rail */}
          {Array.from({length: 19}).map((_, i) => <rect key={i} x={610 + i * 38} y={440} width={6} height={30} fill="#262842" />)}
          <rect x={600} y={436} width={720} height={6} fill="#262842" />
          {/* windows */}
          {win.map(([x, y], i) => { const l = lit[i] ?? 0; return (
            <g key={i}>
              {l > 0.02 && <ellipse cx={x + 60} cy={y + 60} rx={150} ry={130} fill="url(#hwg)" opacity={l} />}
              <rect x={x} y={y} width={120} height={i < 3 ? 100 : 140} fill="#0a0b14" />
              <rect x={x} y={y} width={120} height={i < 3 ? 100 : 140} fill={C.warm} opacity={l * 0.92} />
              <rect x={x + 57} y={y} width={6} height={i < 3 ? 100 : 140} fill={K} /><rect x={x} y={y + (i < 3 ? 47 : 67)} width={120} height={6} fill={K} />
              {people.includes(i) && <g opacity={0.95}><circle cx={x + 60 + (i % 2 ? 14 : -14)} cy={y + 62} r={18} fill={K} /><path d={`M${x + 28 + (i % 2 ? 14 : -14)} ${y + 140} Q${x + 30 + (i % 2 ? 14 : -14)} ${y + 84} ${x + 60 + (i % 2 ? 14 : -14)} ${y + 84} Q${x + 90 + (i % 2 ? 14 : -14)} ${y + 84} ${x + 92 + (i % 2 ? 14 : -14)} ${y + 140} Z`} fill={K} /></g>}
              <rect x={x - 6} y={y - 6} width={132} height={(i < 3 ? 100 : 140) + 12} fill="none" stroke="#2a2c48" strokeWidth={8} />
            </g>); })}
          {/* door + porch */}
          <rect x={1240} y={720} width={60} height={180} fill="#0b0c16" />
          <rect x={540} y={880} width={840} height={24} fill="#1d1e34" />
          {/* compound wall + gate */}
          <rect x={0} y={860} width={W} height={50} fill="#0d0e1c" />
          <rect x={860} y={830} width={200} height={80} fill="none" stroke="#2a2c48" strokeWidth={6} />
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={870 + i * 24} y={836} width={4} height={70} fill="#2a2c48" />)}
          <rect x={0} y={900} width={W} height={H - 900} fill="#070812" />
        </svg>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

/** lamp-lit hall: TV glow (tv 0..1), ceiling fan, wall clock, family photo, sofa */
export const Hall: React.FC<{t: number; tv?: number; zoom?: number; ox?: number; warmth?: number; children?: React.ReactNode}> = ({t, tv = 1, zoom = 1, ox = 50, warmth = 0.5, children}) => {
  const flick = 0.75 + 0.25 * Math.sin(t * 7) * Math.sin(t * 2.3);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #120d1c, #22162a 60%, #2e1a1c)', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: `${ox}% 60%`}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <radialGradient id="htv" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={C.tv} stopOpacity={0.5} /><stop offset="100%" stopColor={C.tv} stopOpacity={0} /></radialGradient>
            <radialGradient id="hlp" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={C.lamp} stopOpacity={0.6} /><stop offset="100%" stopColor={C.lamp} stopOpacity={0} /></radialGradient>
          </defs>
          <ellipse cx={1500} cy={420} rx={520} ry={420} fill="url(#hlp)" opacity={warmth} />
          {/* lamp */}
          <path d="M1460 380 L1540 380 L1525 320 L1475 320 Z" fill={C.lamp} opacity={0.4 + warmth} /><rect x={1496} y={380} width={8} height={520} fill={K} />
          {/* window */}
          <rect x={160} y={200} width={300} height={380} fill="#0e1838" /><circle cx={390} cy={270} r={30} fill="#f4f1e0" opacity={0.8} />
          <rect x={160} y={200} width={300} height={380} fill="none" stroke={K} strokeWidth={16} /><rect x={307} y={200} width={6} height={380} fill={K} />
          {/* family photo: 4 figures */}
          <rect x={860} y={180} width={260} height={180} fill="#2a1e2e" stroke="#7a5a3a" strokeWidth={10} />
          {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={905 + i * 57} cy={250 - (i > 1 ? -18 : 0)} r={i > 1 ? 14 : 18} fill="#5a4048" /><rect x={890 + i * 57} y={268 - (i > 1 ? -18 : 0)} width={30} height={i > 1 ? 40 : 70} rx={10} fill="#5a4048" /></g>)}
          {/* clock */}
          <circle cx={1250} cy={240} r={52} fill="#0a0d18" /><circle cx={1250} cy={240} r={44} fill="#e9dcc0" opacity={0.85} />
          <line x1={1250} y1={240} x2={1250 + 30 * Math.sin(t * 0.6)} y2={240 - 30 * Math.cos(t * 0.6)} stroke={K} strokeWidth={5} strokeLinecap="round" />
          <line x1={1250} y1={240} x2={1250 + 20 * Math.sin(t * 0.05)} y2={240 - 20 * Math.cos(t * 0.05)} stroke={K} strokeWidth={7} strokeLinecap="round" />
          {/* ceiling fan */}
          <rect x={956} y={0} width={8} height={70} fill={K} />
          <g transform={`translate(960 78) scale(1 0.25) rotate(${t * 420})`}>{[0, 120, 240].map((a) => <rect key={a} x={0} y={-14} width={260} height={28} rx={12} fill={K} transform={`rotate(${a})`} />)}</g>
          {/* TV */}
          {tv > 0.01 && <ellipse cx={360} cy={760} rx={460} ry={300} fill="url(#htv)" opacity={tv * flick} />}
          <rect x={190} y={640} width={340} height={200} rx={8} fill={K} />
          <rect x={204} y={654} width={312} height={172} fill={C.tv} opacity={tv * (0.55 + 0.35 * flick)} />
          <rect x={240} y={840} width={240} height={60} fill={K} />
          {/* floor + sofa */}
          <rect x={0} y={900} width={W} height={H - 900} fill="#1a0f12" /><rect x={0} y={896} width={W} height={6} fill="#000" opacity={0.4} />
          <path d="M700 900 L700 770 Q700 730 740 730 L1260 730 Q1300 730 1300 770 L1300 900 Z" fill="#0a0710" />
          <rect x={670} y={800} width={70} height={100} rx={24} fill="#0a0710" /><rect x={1260} y={800} width={70} height={100} rx={24} fill="#0a0710" />
        </svg>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

/** dining table with two plates, two pill strips */
export const Dining: React.FC<{t: number; children?: React.ReactNode; zoom?: number}> = ({t, children, zoom = 1}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1220, #2a1a22 60%, #3a2016)', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 60%'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="dpend" cx="50%" cy="0%" r="90%"><stop offset="0%" stopColor={C.lamp} stopOpacity={0.6} /><stop offset="100%" stopColor={C.lamp} stopOpacity={0} /></radialGradient></defs>
        <rect x={0} y={0} width={W} height={H} fill="url(#dpend)" />
        <line x1={960} y1={0} x2={960} y2={200} stroke={K} strokeWidth={4} /><path d="M900 200 L1020 200 L990 160 L930 160 Z" fill={C.lamp} />
        <rect x={0} y={900} width={W} height={H - 900} fill="#140c0a" />
        <rect x={520} y={700} width={880} height={30} fill="#3a2214" /><rect x={560} y={730} width={20} height={170} fill="#2a180e" /><rect x={1340} y={730} width={20} height={170} fill="#2a180e" />
        <ellipse cx={760} cy={698} rx={70} ry={12} fill="#e8e1d0" /><ellipse cx={1160} cy={698} rx={70} ry={12} fill="#e8e1d0" />
        <rect x={930} y={684} width={60} height={14} rx={4} fill="#d0e4ff" opacity={0.7} />
      </svg>
      {children}
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
  </AbsoluteFill>
);

/** health report card. rows: [label, value, state] state: ok | hi | blank | lit | good */
export type Row = [string, string, 'ok' | 'hi' | 'blank' | 'lit' | 'good'];
export const Report: React.FC<{rows: Row[]; x: number; y: number; p?: number[]; s?: number; title?: string; glow?: number}> = ({rows, x, y, p = [], s = 1, title = 'MASTER HEALTH CHECKUP', glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 760 * s, transform: `translate(-50%,0) rotate(-1.5deg)`, background: '#f4efe4', borderRadius: 10 * s, padding: `${30 * s}px ${40 * s}px`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
    <div style={{fontFamily: 'monospace', fontWeight: 700, fontSize: 28 * s, color: '#4a5468', letterSpacing: 3, borderBottom: `${3 * s}px solid #c9c1b0`, paddingBottom: 10 * s}}>{title}</div>
    {rows.map(([l, v, st], i) => { const q = p[i] ?? 1; const col = st === 'hi' ? '#d9822b' : st === 'ok' || st === 'good' ? '#2a9d6a' : st === 'lit' ? '#d93a3a' : '#9aa1ad';
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18 * s, opacity: q, transform: `translateX(${(1 - q) * -30}px)`,
          background: st === 'lit' ? `rgba(255,90,90,${0.12 + 0.18 * glow})` : st === 'good' ? 'rgba(42,157,106,0.15)' : 'transparent', borderRadius: 6, padding: `${4 * s}px ${8 * s}px`,
          border: st === 'blank' || st === 'lit' ? `${3 * s}px dashed ${st === 'lit' ? '#d93a3a' : '#b9b2a2'}` : 'none'}}>
          <span style={{fontFamily: heavy, fontWeight: 900, fontSize: 44 * s, color: st === 'blank' ? '#b9b2a2' : INK}}>{l}</span>
          <span style={{fontFamily: heavy, fontWeight: 900, fontSize: 40 * s, color: col}}>{v}</span>
        </div>); })}
  </div>
);

/** doctor desk scene background */
export const Clinic: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e2228, #14323a 60%, #1a3a3e)', overflow: 'hidden'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={0} y={0} width={W} height={H} fill="#bfe8ff" opacity={0.04} />
      <rect x={140} y={140} width={6} height={760} fill="#0a1a1e" /><rect x={140} y={140} width={320} height={6} fill="#0a1a1e" />
      <rect x={1500} y={180} width={260} height={340} rx={10} fill="#0a1a1e" opacity={0.6} />
      <path d="M1630 260 L1630 440 M1540 350 L1720 350" stroke="#7af0c8" strokeWidth={26} opacity={0.35} />
      <rect x={0} y={900} width={W} height={H - 900} fill="#0a1a1e" />
      <rect x={300} y={780} width={1320} height={30} fill="#08161a" />
    </svg>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)'}} />
  </AbsoluteFill>
);

/** plain dark stage for data shots */
export const Stage: React.FC<{col?: string; children?: React.ReactNode}> = ({col = C.lamp, children}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${col}22, #06070f 72%)`}}>{children}</AbsoluteFill>
);

/** MRI ring with a lying figure; calm 0..1 shifts brain glow red->teal */
export const Scanner: React.FC<{t: number; calm: number; hand?: number}> = ({t, calm, hand = 0}) => {
  const col = calm > 0.5 ? C.mint : C.red;
  return (
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={400} y={620} width={1120} height={40} rx={20} fill="#1c2436" />
      <ellipse cx={1180} cy={520} rx={250} ry={300} fill="none" stroke="#2c3650" strokeWidth={110} />
      <ellipse cx={1180} cy={520} rx={250} ry={300} fill="none" stroke="#3c4868" strokeWidth={8} />
      {/* lying figure */}
      <ellipse cx={1170} cy={580} rx={52} ry={46} fill="#04060c" />
      <rect x={600} y={560} width={520} height={60} rx={30} fill="#04060c" />
      {/* brain glow */}
      <circle cx={1170} cy={575} r={34 + 6 * Math.sin(t * (calm > 0.5 ? 2 : 8))} fill={col} opacity={0.55} style={{filter: `drop-shadow(0 0 30px ${col})`}} />
      {/* hand from outside */}
      <g opacity={hand}><path d={`M${700 - (1 - hand) * 200} 760 C760 700 800 660 840 620`} stroke="#04060c" strokeWidth={34} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.lamp})`}} />
        <circle cx={850} cy={612} r={26} fill="#04060c" style={{filter: `drop-shadow(0 0 14px ${C.lamp})`}} /></g>
    </svg>
  );
};

/** pressure cooker with steam whistle; w 0..1 whistle burst */
export const Cooker: React.FC<{x: number; y: number; t: number; w: number; s?: number}> = ({x, y, t, w, s = 1}) => (
  <svg width={600 * s} height={700 * s} viewBox="0 0 600 700" style={{position: 'absolute', left: x - 300 * s, top: y - 700 * s}}>
    {Array.from({length: 8}).map((_, i) => { const u = (t * 0.8 + i / 8) % 1; return <circle key={i} cx={300 + Math.sin(u * 9 + i) * 40 * u} cy={250 - u * 240 * (0.6 + w)} r={18 + u * 40} fill="#fff" opacity={(1 - u) * (0.15 + 0.5 * w)} />; })}
    <rect x={285} y={230} width={30} height={60} rx={6} fill="#2a2e3a" />
    <path d="M120 320 Q300 260 480 320 L480 340 L120 340 Z" fill="#9aa3b4" />
    <rect x={110} y={340} width={380} height={300} rx={40} fill="#b8c0cc" />
    <rect x={110} y={360} width={380} height={20} fill="#000" opacity={0.15} />
    <rect x={470} y={330} width={180} height={34} rx={14} fill="#1a1d26" />
    <ellipse cx={300} cy={650} rx={210} ry={18} fill="#000" opacity={0.4} />
  </svg>
);

/** ring of relationship types around a centre; n = how many filled */
export const TIES = ['പങ്കാളി', 'കുടുംബം', 'കൂട്ടുകാർ', 'സഹപ്രവർത്തകർ', 'അയൽക്കാർ', 'കൂട്ടായ്മ'];
export const TieRing: React.FC<{cx: number; cy: number; r: number; show: number[]; col?: string; labels?: string[]; fly?: number[]}> = ({cx, cy, r, show, col = C.lamp, labels = TIES, fly = []}) => (
  <>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {labels.map((_, i) => { const a = (-90 + i * (360 / labels.length)) * Math.PI / 180; const f = fly[i] ?? 0; const x = cx + Math.cos(a) * r * (1 + f * 2), y = cy + Math.sin(a) * r * (1 + f * 2);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={col} strokeWidth={5} strokeDasharray="6 12" opacity={(show[i] ?? 0) * (1 - f)} />; })}
    </svg>
    {labels.map((l, i) => { const a = (-90 + i * (360 / labels.length)) * Math.PI / 180; const f = fly[i] ?? 0; const x = cx + Math.cos(a) * r * (1 + f * 2), y = cy + Math.sin(a) * r * (1 + f * 2); const q = (show[i] ?? 0) * (1 - f);
      return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * q})`, opacity: q, fontFamily: heavy, fontWeight: 900, fontSize: 40, color: INK, background: col, padding: '6px 22px 0', borderRadius: 30, whiteSpace: 'nowrap', boxShadow: `0 0 30px ${col}66`}}>{l}</div>; })}
  </>
);

/** simple text bubble */
export const Bubble: React.FC<{text: string; x: number; y: number; p?: number; col?: string; size?: number; tail?: 'l' | 'r'}> = ({text, x, y, p = 1, col = C.cream, size = 42, tail = 'l'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p})`, opacity: p}}>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, color: INK, background: col, padding: `${size * 0.2}px ${size * 0.5}px ${size * 0.06}px`, borderRadius: size * 0.6, whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>{text}</div>
    <div style={{position: 'absolute', [tail === 'l' ? 'left' : 'right']: size * 0.6, bottom: -size * 0.3, width: size * 0.5, height: size * 0.5, background: col, transform: 'rotate(45deg)'}} />
  </div>
);
export const fontUI = font;
