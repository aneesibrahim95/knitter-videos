// Mind Toolkit 01 world: Bindu's night bedroom (fan, moon window, grill), top-down bed camera,
// worry slips (glowing paper notes), notepad page with write-on / tick / circle, countdown ring, Kerala house.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, heavy, font, rnd, clamp, INK, Figure} from './k';

export const M = {
  amber: '#ffb547', moon: '#a9c4ff', cream: '#fff3dc', paper: '#f6ecd6', ink: '#1d2a4a', red: '#ff5a5a',
  mint: '#7af0c8', gold: '#ffd166', violet: '#8f7cff', grey: '#8a93a6', blue: '#4fc3ff', rose: '#ff8fa3',
};
const K = '#03050b';

/** ceiling fan seen from below-side: hub + 3 blades with motion blur, speed in rev/s */
export const Fan: React.FC<{x: number; y: number; t: number; speed?: number; s?: number}> = ({x, y, t, speed = 2.2, s = 1}) => {
  const a = t * speed * 360;
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-6} y={-140} width={12} height={110} fill={K} />
        <ellipse cx={0} cy={-20} rx={46} ry={20} fill={K} />
        {[0, 120, 240].map((d) => { const r = ((a + d) * Math.PI) / 180; const bx = Math.cos(r) * 300, by = Math.sin(r) * 34;
          return <g key={d}>
            <path d={`M0 -18 L${bx} ${by - 18 - 10} L${bx} ${by - 18 + 10} Z`} fill={K} opacity={0.9} />
            <path d={`M0 -18 L${Math.cos(r - 0.35) * 300} ${Math.sin(r - 0.35) * 34 - 18} L${bx} ${by - 18} Z`} fill={K} opacity={0.25} />
          </g>; })}
      </g>
    </svg>
  );
};

/** wall clock with hands set by h:m */
export const WallClock: React.FC<{x: number; y: number; r?: number; h: number; m: number; glow?: string}> = ({x, y, r = 70, h, m, glow = M.moon}) => {
  const ma = (m / 60) * 360, ha = ((h % 12) / 12) * 360 + m / 2;
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={x} cy={y} r={r + 10} fill={K} />
      <circle cx={x} cy={y} r={r} fill="#d8deef" opacity={0.85} style={{filter: `drop-shadow(0 0 18px ${glow}66)`}} />
      {Array.from({length: 12}).map((_, i) => { const q = (i / 12) * Math.PI * 2; return <line key={i} x1={x + Math.sin(q) * r * 0.82} y1={y - Math.cos(q) * r * 0.82} x2={x + Math.sin(q) * r * 0.94} y2={y - Math.cos(q) * r * 0.94} stroke={K} strokeWidth={i % 3 ? 3 : 6} />; })}
      <line x1={x} y1={y} x2={x + Math.sin((ha * Math.PI) / 180) * r * 0.5} y2={y - Math.cos((ha * Math.PI) / 180) * r * 0.5} stroke={K} strokeWidth={9} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.sin((ma * Math.PI) / 180) * r * 0.78} y2={y - Math.cos((ma * Math.PI) / 180) * r * 0.78} stroke={K} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={7} fill={M.red} />
    </svg>
  );
};

/** Bindu's bedroom, side view: moonlit grilled window, fan, clock, bed. children are placed in front of the back wall, bedFront drawn over them */
export const Bedroom: React.FC<{t: number; zoom?: number; px?: number; fan?: number; clock?: [number, number]; lamp?: number; dim?: number; children?: React.ReactNode; front?: React.ReactNode; origin?: string}> = ({t, zoom = 1, px = 0, fan = 2.2, clock = [1, 45], lamp = 0, dim = 0, children, front, origin = '50% 60%'}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0b1030 0%, #151a44 55%, #1d1838 100%)', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `translateX(${px}px) scale(${zoom})`, transformOrigin: origin}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="bmw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1b2f6e" /><stop offset="100%" stopColor="#3a5aa8" /></linearGradient>
          <radialGradient id="bmb" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={M.moon} stopOpacity={0.32} /><stop offset="100%" stopColor={M.moon} stopOpacity={0} /></radialGradient>
          <radialGradient id="blamp" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffcf7a" stopOpacity={0.55} /><stop offset="100%" stopColor="#ffcf7a" stopOpacity={0} /></radialGradient>
        </defs>
        {/* moon beam on floor/bed */}
        <path d="M1180 210 L1500 210 L1250 1080 L560 1080 Z" fill={M.moon} opacity={0.06} />
        <ellipse cx={1340} cy={360} rx={420} ry={320} fill="url(#bmb)" />
        <rect x={1180} y={200} width={320} height={330} fill="url(#bmw)" />
        <circle cx={1420} cy={270} r={34} fill="#f4f1e0" opacity={0.92} />
        {/* coconut fronds outside */}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M1500 ${420 + i * 8} q ${-60 - i * 30} ${-40 + Math.sin(t * 0.7 + i) * 6} ${-170 - i * 20} ${10 + i * 22}`} stroke="#0a1230" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {/* Kerala window grill: vertical bars + diamond pattern */}
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={1180 + i * 53} y={200} width={6} height={330} fill={K} />)}
        <path d={Array.from({length: 6}).map((_, i) => `M${1180 + i * 53} 365 l26 -26 l26 26 l-26 26 Z`).join(' ')} fill="none" stroke={K} strokeWidth={5} />
        <rect x={1180} y={200} width={320} height={330} fill="none" stroke={K} strokeWidth={20} />
        <rect x={1150} y={530} width={380} height={16} fill={K} />
        {lamp > 0 && <ellipse cx={420} cy={600} rx={420} ry={360} fill="url(#blamp)" opacity={lamp} />}
        {/* bedside table + lamp */}
        <rect x={330} y={700} width={170} height={200} fill={K} />
        <path d="M370 700 L460 700 L445 640 L385 640 Z" fill={lamp > 0 ? '#ffcf7a' : '#1a1f40'} opacity={lamp > 0 ? 0.9 : 1} />
        <rect x={410} y={600} width={8} height={40} fill={K} />
        <rect x={0} y={900} width={W} height={H - 900} fill="#0a0c22" />
        <rect x={0} y={896} width={W} height={6} fill="#000" opacity={0.4} />
      </svg>
      <WallClock x={330} y={260} r={62} h={clock[0]} m={clock[1]} />
      {children}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {/* bed: headboard left, mattress, sheet */}
        <rect x={560} y={600} width={36} height={300} rx={8} fill={K} />
        <rect x={580} y={760} width={760} height={90} rx={16} fill="#121637" />
        <path d="M700 770 Q900 730 1100 760 Q1250 770 1330 790 L1330 850 L700 850 Z" fill="#232a5c" />
        <rect x={580} y={846} width={760} height={56} fill={K} />
      </svg>
      {front}
    </AbsoluteFill>
    <Fan x={W / 2 + px * 0.3} y={130} t={t} speed={fan} />
    <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)'}} />
  </AbsoluteFill>
);

/** Bindu sitting up in bed (figure stands behind mattress so only upper body shows) */
export const BinduInBed: React.FC<{x?: number; lean?: number; armUp?: boolean}> = ({x = 760, lean = 0, armUp}) => <Figure x={x} y={900} s={1.05} rim={M.amber} female lean={lean} armUp={armUp} />;

/** lying figure (side view) under the sheet */
export const Lying: React.FC<{x: number; y: number; s?: number; rim?: string; op?: number}> = ({x, y, s = 1, rim = M.amber, op = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: op, filter: `drop-shadow(0 -3px 0 ${rim}) drop-shadow(0 0 18px ${rim}66)`}}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-40} rx={52} ry={46} fill={K} />
      <path d="M-50 -60 C-70 -10 -40 10 -20 10 L-60 10 Z" fill={K} />
      <path d="M40 -30 C120 -70 300 -70 520 -40 C600 -30 640 -10 640 10 L40 10 Z" fill={K} />
    </g>
  </svg>
);

/** top-down camera over the bed: sheet, pillow, Bindu's head + shoulders from above, fan blades sweeping over the lens */
export const TopDown: React.FC<{t: number; fan?: number; light?: number; zoom?: number; children?: React.ReactNode}> = ({t, fan = 2.2, light = 0, zoom = 1, children}) => {
  const a = t * fan * 360;
  return (
    <AbsoluteFill style={{background: '#070a1e', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom}) rotate(${t * 0.6}deg)`, transformOrigin: '50% 50%'}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <radialGradient id="tdl" cx="50%" cy="45%" r="60%"><stop offset="0%" stopColor={light > 0.5 ? '#ffcf7a' : '#8aa4ff'} stopOpacity={0.35} /><stop offset="100%" stopColor="#000" stopOpacity={0} /></radialGradient>
          </defs>
          <rect x={560} y={60} width={800} height={1000} rx={24} fill="#141a44" />
          <rect x={600} y={100} width={720} height={200} rx={40} fill="#232b62" />
          <path d="M580 420 Q960 360 1340 420 L1340 1040 L580 1040 Z" fill="#2c3577" />
          {Array.from({length: 7}).map((_, i) => <path key={i} d={`M600 ${480 + i * 80} Q960 ${440 + i * 80} 1320 ${480 + i * 80}`} stroke="#3a4590" strokeWidth={3} fill="none" opacity={0.5} />)}
          {/* Bindu from above: hair, face oval, shoulders under sheet */}
          <ellipse cx={960} cy={250} rx={96} ry={108} fill={K} />
          <path d="M880 220 C870 120 1050 120 1040 220 C1060 300 1020 360 960 360 C900 360 860 300 880 220 Z" fill="#0b0d1c" />
          <ellipse cx={960} cy={262} rx={58} ry={74} fill="#2b2140" />
          <path d="M800 420 Q960 330 1120 420 L1120 470 L800 470 Z" fill={K} opacity={0.85} />
          <rect x={0} y={0} width={W} height={H} fill="url(#tdl)" />
        </svg>
      </AbsoluteFill>
      {children}
      {/* fan blades sweeping over the lens */}
      <svg width={W} height={H} style={{position: 'absolute', opacity: 0.55}}>
        {[0, 120, 240].map((d) => { const r = ((a + d) * Math.PI) / 180; const x2 = 960 + Math.cos(r) * 1300, y2 = 540 + Math.sin(r) * 1300;
          const xa = 960 + Math.cos(r + 0.16) * 1300, ya = 540 + Math.sin(r + 0.16) * 1300;
          return <path key={d} d={`M960 540 L${x2} ${y2} L${xa} ${ya} Z`} fill="#000" style={{filter: 'blur(14px)'}} />; })}
        <circle cx={960} cy={540} r={70} fill="#000" style={{filter: 'blur(6px)'}} />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%)'}} />
    </AbsoluteFill>
  );
};

/** a worry slip: torn paper note, glowing edge. p entrance 0..1 */
export const Slip: React.FC<{text: string; x: number; y: number; rot?: number; s?: number; p?: number; glow?: string; op?: number; ink?: string; bg?: string}> = ({text, x, y, rot = 0, s = 1, p = 1, glow = M.amber, op = 1, ink = M.ink, bg = M.paper}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s * (0.4 + 0.6 * p)})`, opacity: Math.min(1, p * 1.6) * op}}>
    <div style={{fontFamily: font, fontWeight: 700, fontSize: 46, color: ink, background: bg, padding: '16px 30px 6px', whiteSpace: 'nowrap',
      clipPath: 'polygon(0 6%, 8% 0, 20% 5%, 35% 0, 52% 4%, 70% 0, 86% 5%, 100% 1%, 98% 94%, 84% 100%, 66% 95%, 48% 100%, 30% 96%, 14% 100%, 2% 95%)',
      boxShadow: `0 0 0 3px ${glow}`, filter: `drop-shadow(0 0 22px ${glow})`}}>{text}</div>
  </div>
);

/** slips orbiting a centre; n visible from list, speed rad/s */
export const Orbit: React.FC<{items: string[]; cx: number; cy: number; rx: number; ry: number; t: number; speed?: number; vis?: (i: number) => number; glow?: string; s?: number}> = ({items, cx, cy, rx, ry, t, speed = 0.35, vis = () => 1, glow, s = 0.9}) => (
  <>{items.map((it, i) => { const a = t * speed + (i / items.length) * Math.PI * 2; const depth = (Math.sin(a) + 1) / 2;
    return <Slip key={i} text={it} x={cx + Math.cos(a) * rx} y={cy + Math.sin(a) * ry + Math.sin(t * 1.3 + i) * 10} rot={Math.sin(t * 0.8 + i * 2) * 8} s={s * (0.75 + 0.35 * depth)} p={vis(i)} glow={glow} op={0.55 + 0.45 * depth} />; })}</>
);

/** notepad page. lines: text with write-on progress (0..1). marks drawn by children */
export const Notepad: React.FC<{x?: number; y?: number; w?: number; h?: number; rot?: number; p?: number; fold?: number; title?: string; children?: React.ReactNode}> = ({x = 960, y = 560, w = 1000, h = 760, rot = -1.5, p = 1, fold = 0, title, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `translateY(${(1 - p) * 500}px) rotate(${rot}deg) scaleY(${1 - fold * 0.5}) scale(${1 - fold * 0.35})`, opacity: Math.min(1, p * 2) * (1 - Math.max(0, fold - 0.7) * 2), transformOrigin: '50% 100%'}}>
    <div style={{position: 'absolute', inset: 0, background: M.paper, borderRadius: 6, boxShadow: '0 30px 70px rgba(0,0,0,0.6), 0 0 80px rgba(255,200,120,0.12)'}} />
    <svg width={w} height={h} style={{position: 'absolute'}}>
      {Array.from({length: Math.floor((h - 120) / 70)}).map((_, i) => <line key={i} x1={30} x2={w - 30} y1={140 + i * 70} y2={140 + i * 70} stroke="#9fb4d8" strokeWidth={2} opacity={0.6} />)}
      <line x1={110} x2={110} y1={20} y2={h - 20} stroke="#e98a8a" strokeWidth={3} opacity={0.7} />
      {Array.from({length: 9}).map((_, i) => <circle key={i} cx={40 + i * ((w - 80) / 8)} cy={22} r={9} fill="#1a1a2a" />)}
    </svg>
    {title && <div style={{position: 'absolute', left: 130, top: 50, fontFamily: font, fontWeight: 700, fontSize: 46, color: '#7a4a2a'}}>{title}</div>}
    {children}
  </div>
);
/** handwritten line inside notepad; row index -> y. p = write-on */
export const Line: React.FC<{row: number; text: string; p: number; col?: string; x?: number; size?: number}> = ({row, text, p, col = M.ink, x = 130, size = 50}) => (
  <div style={{position: 'absolute', left: x, top: 140 + row * 70 - size * 1.05, fontFamily: font, fontWeight: 700, fontSize: size, color: col, whiteSpace: 'nowrap', clipPath: `inset(-20px ${100 - p * 100}% -20px -20px)`}}>{text}</div>
);
/** pen-drawn tick at (x,y) in notepad coords */
export const Tick: React.FC<{x: number; y: number; p: number; col?: string}> = ({x, y, p, col = '#1f9a62'}) => (
  <svg width={140} height={120} style={{position: 'absolute', left: x, top: y - 80, overflow: 'visible'}}>
    <path d="M10 60 L45 95 L120 10" fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - p)} />
  </svg>
);
/** pen circle around a box */
export const Ring: React.FC<{x: number; y: number; w: number; h: number; p: number; col?: string}> = ({x, y, w, h, p, col = '#d0342c'}) => {
  const len = Math.PI * (w + h) * 1.1;
  return <svg width={w + 60} height={h + 60} style={{position: 'absolute', left: x - 30, top: y - 30, overflow: 'visible'}}>
    <path d={`M${w * 0.55 + 30} 32 C${w + 50} 20 ${w + 60} ${h + 30} ${w / 2 + 30} ${h + 36} C10 ${h + 40} 0 30 ${w * 0.5} 26`} fill="none" stroke={col} strokeWidth={8} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
  </svg>;
};

/** countdown ring for "your turn" pauses */
export const Countdown: React.FC<{x: number; y: number; t: number; t0: number; secs: number; col?: string; r?: number}> = ({x, y, t, t0, secs, col = M.mint, r = 80}) => {
  const u = interpolate(t, [t0, t0 + secs], [0, 1], clamp); const left = Math.max(0, Math.ceil(secs - (t - t0)));
  const op = interpolate(t, [t0 - 0.4, t0, t0 + secs, t0 + secs + 0.5], [0, 1, 1, 0], clamp);
  const c = 2 * Math.PI * r;
  return (
    <div style={{position: 'absolute', left: x - r - 20, top: y - r - 20, width: 2 * r + 40, height: 2 * r + 40, opacity: op}}>
      <svg width={2 * r + 40} height={2 * r + 40}>
        <circle cx={r + 20} cy={r + 20} r={r} fill="rgba(5,8,20,0.7)" stroke="#ffffff22" strokeWidth={12} />
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * u} transform={`rotate(-90 ${r + 20} ${r + 20})`} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: heavy, fontWeight: 900, fontSize: r * 0.8, color: M.cream}}>{left}</div>
    </div>
  );
};

/** Kerala house exterior at night, tiled roof, one lit window */
export const House: React.FC<{t: number; lit?: number; children?: React.ReactNode}> = ({t, lit = 1, children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #070b26, #141a4a 60%, #22204a)', overflow: 'hidden'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 60}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 9) * 500} r={1.4 + rnd(i * 2) * 2} fill="#fff" opacity={0.25 + 0.4 * Math.sin(t * 1.4 + i)} />)}
      <circle cx={1560} cy={180} r={56} fill="#f4f1e0" opacity={0.9} />
      {[[180, 1.2, -6], [1720, 1.35, 8], [1460, 0.85, 4]].map(([x, s, l], i) => (
        <g key={i} transform={`translate(${x} 900) scale(${s})`}>
          <path d={`M0 0 C${10 + l} -200 ${30 + l * 2} -380 ${40 + l * 3} -520`} stroke={K} strokeWidth={22} fill="none" />
          <g transform={`translate(${40 + l * 3} -520) rotate(${Math.sin(t * 0.8 + i) * 3})`}>{Array.from({length: 8}).map((_, j) => { const r = ((-170 + j * 45) * Math.PI) / 180; return <path key={j} d={`M0 0 Q${Math.cos(r) * 120} ${Math.sin(r) * 120 - 60} ${Math.cos(r) * 230} ${Math.sin(r) * 230 + 30}`} stroke={K} strokeWidth={18} fill="none" strokeLinecap="round" />; })}</g>
        </g>))}
      {/* house */}
      <path d="M520 520 L960 300 L1400 520 L1340 520 L1340 900 L580 900 L580 520 Z" fill={K} />
      <path d="M470 540 L960 290 L1450 540 L1420 556 L960 322 L500 556 Z" fill="#1a0e0a" />
      <rect x={880} y={700} width={110} height={200} fill="#0b0a12" />
      <rect x={660} y={600} width={150} height={130} fill={`rgba(255,190,110,${0.85 * lit})`} style={{filter: `drop-shadow(0 0 40px rgba(255,180,90,${lit}))`}} />
      {[0, 1, 2].map((i) => <rect key={i} x={660 + i * 50 + 22} y={600} width={6} height={130} fill={K} />)}
      <rect x={1110} y={600} width={150} height={130} fill="#10142e" />
      <rect x={0} y={900} width={W} height={H - 900} fill="#05060f" />
    </svg>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)'}} />
  </AbsoluteFill>
);

/** Big head profile silhouette (for "inside the mind" shots), facing right */
export const Head: React.FC<{x: number; y: number; s?: number; rim?: string; fill?: string}> = ({x, y, s = 1, rim = M.amber, fill = K}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: `drop-shadow(4px 0 0 ${rim}) drop-shadow(0 0 30px ${rim}55)`}}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-60 300 L-60 200 C-170 160 -200 40 -180 -60 C-160 -190 -40 -260 80 -240 C200 -220 260 -120 250 -10 C250 20 280 50 290 80 C296 96 270 100 262 108 C270 130 262 150 248 156 C252 176 240 196 210 196 C160 196 140 210 140 250 L140 300 Z" fill={fill} />
      <path d="M-190 -20 C-200 -170 -80 -270 70 -250 C200 -230 240 -140 230 -80 C180 -150 60 -170 -40 -130 C-110 -100 -140 -40 -150 40 C-170 20 -185 0 -190 -20 Z" fill={fill} />
    </g>
  </svg>
);
