// General 06 kit: "Two time zones". Dubai room (cool) | Kerala verandah (warm), split line, clocks, call line, airport, home.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {W, H, heavy, font, rnd, INK} from './k';

export const Z = {
  dxb: '#4fc3ff', dxbBg: ['#040b1c', '#0a1a38', '#12264a'] as const, dxbDeep: '#06101f',
  ker: '#ffb547', kerBg: ['#120a1e', '#2a1530', '#4a2418'] as const, kerDeep: '#1a0d08',
  cream: '#fff3dc', mint: '#7af0c8', red: '#ff5a5a', gold: '#ffd166', grey: '#8a93a6',
};
const K = '#03050b';

/** Dubai shared room at night: bunk beds, AC unit with LED, window of tower lights, tube light */
export const DubaiRoom: React.FC<{t: number; zoom?: number; dim?: number; children?: React.ReactNode}> = ({t, zoom = 1, dim = 0, children}) => {
  const [a, b, c] = Z.dxbBg;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b} 60%, ${c})`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 65%'}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <linearGradient id="dwin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b2a5a" /><stop offset="100%" stopColor="#1d4f8f" /></linearGradient>
            <radialGradient id="dtube" cx="50%" cy="0%" r="80%"><stop offset="0%" stopColor="#bfe8ff" stopOpacity={0.35} /><stop offset="100%" stopColor="#bfe8ff" stopOpacity={0} /></radialGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#dtube)" />
          {/* window with towers */}
          <rect x={760} y={170} width={400} height={330} fill="url(#dwin)" />
          {Array.from({length: 7}).map((_, i) => { const x = 770 + i * 56, h = 120 + rnd(i + 3) * 200; return (
            <g key={i}><rect x={x} y={500 - h} width={44} height={h} fill="#06142c" />
              {Array.from({length: Math.floor(h / 22)}).map((__, j) => <rect key={j} x={x + 8 + (j % 2) * 18} y={500 - h + 10 + j * 22} width={8} height={8} fill="#ffd98a" opacity={rnd(i * 31 + j) > 0.45 ? 0.75 : 0.1} />)}</g>); })}
          <rect x={950} y={140} width={10} height={60} fill="#06142c" />
          <rect x={760} y={170} width={400} height={330} fill="none" stroke={K} strokeWidth={16} />
          <rect x={956} y={170} width={8} height={330} fill={K} />
          {/* AC unit */}
          <rect x={1240} y={150} width={300} height={90} rx={10} fill="#d9e6f2" opacity={0.18} />
          <rect x={1240} y={226} width={300} height={8} fill="#000" opacity={0.3} />
          <circle cx={1510} cy={180} r={6} fill={Z.mint} opacity={0.6 + 0.4 * Math.sin(t * 3)} />
          {/* bunk beds left */}
          {[0, 1].map((k) => { const x = 120 + k * 1180; return (
            <g key={k}>
              <rect x={x} y={300} width={16} height={600} fill={K} /><rect x={x + 484} y={300} width={16} height={600} fill={K} />
              <rect x={x} y={470} width={500} height={34} fill={K} /><rect x={x} y={760} width={500} height={34} fill={K} />
              <rect x={x + 10} y={440} width={480} height={32} rx={12} fill="#0d2240" /><rect x={x + 10} y={730} width={480} height={32} rx={12} fill="#0d2240" />
              <rect x={x + 30} y={420} width={110} height={28} rx={12} fill="#1a3560" /><rect x={x + 30} y={710} width={110} height={28} rx={12} fill="#1a3560" />
            </g>); })}
          <rect x={0} y={900} width={W} height={H - 900} fill="#050c1a" />
          <rect x={0} y={896} width={W} height={6} fill="#000" opacity={0.5} />
          {/* suitcases under bed */}
          <rect x={700} y={830} width={150} height={70} rx={8} fill="#0b1830" /><rect x={870} y={845} width={120} height={55} rx={8} fill="#0d1d3a" />
        </svg>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

const Palm: React.FC<{x: number; y: number; s?: number; lean?: number; t: number}> = ({x, y, s = 1, lean = 0, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 0 C${10 + lean} -200 ${30 + lean * 2} -380 ${40 + lean * 3} -520`} stroke={K} strokeWidth={22} fill="none" />
    <g transform={`translate(${40 + lean * 3} -520) rotate(${Math.sin(t * 0.8 + x) * 3})`}>
      {Array.from({length: 8}).map((_, i) => { const a = -170 + i * 45; const r = (a * Math.PI) / 180; return <path key={i} d={`M0 0 Q${Math.cos(r) * 120} ${Math.sin(r) * 120 - 60} ${Math.cos(r) * 230} ${Math.sin(r) * 230 + 30}`} stroke={K} strokeWidth={18} fill="none" strokeLinecap="round" />; })}
    </g>
  </g>
);

/** Kerala verandah at night: tiled roof edge, pillars, palms, warm hanging bulb, plastic chair */
export const Verandah: React.FC<{t: number; zoom?: number; day?: boolean; dim?: number; children?: React.ReactNode}> = ({t, zoom = 1, day, dim = 0, children}) => {
  const [a, b, c] = day ? ['#ff9a5a', '#ffc37a', '#ffe0a8'] : Z.kerBg;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b} 60%, ${c})`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 65%'}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs><radialGradient id="kbulb" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffcf7a" stopOpacity={day ? 0.1 : 0.55} /><stop offset="100%" stopColor="#ffcf7a" stopOpacity={0} /></radialGradient></defs>
          {!day && Array.from({length: 40}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 9) * 420} r={1.5 + rnd(i * 2) * 2} fill="#fff" opacity={0.3 + 0.4 * Math.sin(t * 1.5 + i)} />)}
          {!day && <circle cx={1500} cy={170} r={50} fill="#fff1cf" opacity={0.85} />}
          <Palm x={260} y={900} s={1.1} lean={-6} t={t} /><Palm x={1650} y={900} s={1.25} lean={8} t={t} /><Palm x={1420} y={900} s={0.8} lean={4} t={t} />
          {/* roof */}
          <path d={`M0 0 L${W} 0 L${W} 120 L0 120 Z`} fill="#2a0f08" />
          {Array.from({length: 48}).map((_, i) => <path key={i} d={`M${i * 41} 120 q20 26 40 0`} fill="#4a1c10" stroke={K} strokeWidth={3} />)}
          <ellipse cx={960} cy={300} rx={520} ry={360} fill="url(#kbulb)" />
          <line x1={960} y1={120} x2={960} y2={230} stroke={K} strokeWidth={4} />
          <circle cx={960} cy={244} r={16} fill="#ffe2a0" opacity={day ? 0.4 : 1} />
          {/* pillars */}
          {[180, 1740].map((x) => <g key={x}><rect x={x - 28} y={120} width={56} height={700} fill="#1c0b06" /><rect x={x - 44} y={800} width={88} height={40} fill="#1c0b06" /></g>)}
          {/* half wall and floor */}
          <rect x={0} y={820} width={W} height={80} fill="#3a1608" /><rect x={0} y={816} width={W} height={10} fill="#5a2410" />
          <rect x={0} y={900} width={W} height={H - 900} fill={day ? '#7a3a18' : '#1a0b06'} />
          {Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 170} y={900} width={2} height={180} fill="#000" opacity={0.25} />)}
        </svg>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)'}} />
    </AbsoluteFill>
  );
};

/** split screen: left = Dubai, right = Kerala. split = x of divider (0..1). crack 0..1 draws a crack through the divider */
export const Split: React.FC<{L: React.ReactNode; R: React.ReactNode; split?: number; gapOp?: number; crack?: number}> = ({L, R, split = 0.5, gapOp = 1, crack = 0}) => {
  const x = split * W;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(0 ${W - x}px 0 0)`}}><AbsoluteFill style={{transform: `translateX(${(x - W / 2) * 0.5 - W / 4}px)`}}>{L}</AbsoluteFill></AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${x}px)`}}><AbsoluteFill style={{transform: `translateX(${(x - W / 2) * 0.5 + W / 4}px)`}}>{R}</AbsoluteFill></AbsoluteFill>
      <div style={{position: 'absolute', left: x - 3, top: 0, width: 6, height: H, background: 'linear-gradient(180deg, #4fc3ff, #fff3dc 50%, #ffb547)', opacity: gapOp, boxShadow: '0 0 30px rgba(255,255,255,0.45)'}} />
      {crack > 0 && <Crack x={x} p={crack} />}
    </AbsoluteFill>
  );
};
export const Crack: React.FC<{x: number; p: number}> = ({x, p}) => {
  const pts: string[] = []; let y = 0;
  for (let i = 0; i <= 14; i++) { pts.push(`${x + (rnd(i * 7) - 0.5) * 120},${y}`); y += H / 14; }
  const len = 2600;
  return (
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <polyline points={pts.join(' ')} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray={len} strokeDashoffset={len * (1 - p)} style={{filter: 'drop-shadow(0 0 10px #fff)'}} />
      {[3, 7, 10].map((i) => <line key={i} x1={pts[i].split(',')[0]} y1={pts[i].split(',')[1]} x2={Number(pts[i].split(',')[0]) + (i % 2 ? 90 : -90)} y2={Number(pts[i].split(',')[1]) + 50} stroke="#fff" strokeWidth={3} opacity={Math.max(0, p * 2 - 1)} />)}
    </svg>
  );
};

export const Clock: React.FC<{time: string; place: string; x: number; y: number; col: string; p?: number}> = ({time, place, x, y, col, p = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) translateY(${(1 - p) * -20}px)`, opacity: p, textAlign: 'center'}}>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 84, color: col, letterSpacing: 2, textShadow: `0 0 30px ${col}aa`}}>{time}</div>
    <div style={{fontFamily: heavy, fontWeight: 700, fontSize: 40, color: Z.cream, marginTop: -6}}>{place}</div>
  </div>
);

/** glowing phone in hand: rectangle with light spill */
export const Phone: React.FC<{x: number; y: number; col?: string; on?: number; s?: number}> = ({x, y, col = '#cfeeff', on = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x - 22 * s, top: y - 38 * s, width: 44 * s, height: 76 * s, borderRadius: 8 * s, background: col, opacity: 0.25 + 0.75 * on, boxShadow: `0 0 ${60 * on}px ${30 * on}px ${col}66`}} />
);

/** call line across the divider: dotted pulse */
export const CallLine: React.FC<{x1: number; x2: number; y: number; t: number; p?: number; col?: string}> = ({x1, x2, y, t, p = 1, col = Z.cream}) => (
  <svg width={W} height={H} style={{position: 'absolute', opacity: p}}>
    <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y - 160} ${x2} ${y}`} fill="none" stroke={col} strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={-t * 60} opacity={0.8} />
  </svg>
);

/** airport hall: glass wall, departures board, plane outside */
export const Airport: React.FC<{t: number; plane?: number; children?: React.ReactNode}> = ({t, plane = 0, children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a1430, #1a2a5a 55%, #3a3a6a)', overflow: 'hidden'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={0} y={560} width={W} height={60} fill="#0a1230" />
      {Array.from({length: 30}).map((_, i) => <circle key={i} cx={i * 70 + 20} cy={590} r={4} fill={i % 2 ? '#ffd166' : '#4fc3ff'} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />)}
      <g transform={`translate(${-300 + plane * 2600} ${470 - plane * 380}) rotate(${-12 * Math.min(1, plane * 3)})`} opacity={plane > 0 ? 1 : 0}>
        <path d="M0 0 L260 -10 Q300 -10 300 0 Q300 10 260 10 L0 6 Z" fill="#dfe6f5" /><path d="M120 0 L80 -70 L110 -70 L170 0 Z" fill="#c9d2e6" /><path d="M120 4 L80 60 L110 60 L170 4 Z" fill="#c9d2e6" /><path d="M10 0 L-10 -50 L20 -50 L40 0 Z" fill="#c9d2e6" />
      </g>
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 300 - 10} y={100} width={14} height={800} fill="#05091a" />)}
      <rect x={0} y={90} width={W} height={20} fill="#05091a" />
      <rect x={0} y={880} width={W} height={200} fill="#2a2f45" /><rect x={0} y={876} width={W} height={8} fill="#000" opacity={0.4} />
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={i * 200} y={880} width={2} height={200} fill="#fff" opacity={0.06} />)}
    </svg>
    <div style={{position: 'absolute', left: 1180, top: 160, width: 620, padding: '18px 26px', background: '#05070f', border: '3px solid #222a44', borderRadius: 8}}>
      <div style={{fontFamily: 'monospace', fontWeight: 700, fontSize: 30, color: '#ffd166', letterSpacing: 3}}>DEPARTURES</div>
      {[['DUBAI', 'EK 531', 'BOARDING'], ['DOHA', 'QR 517', '23:40'], ['MUSCAT', 'WY 296', '00:15']].map(([c, f, s], i) => (
        <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontWeight: 700, fontSize: 32, color: i === 0 ? '#fff' : '#9aa7c4', marginTop: 10, letterSpacing: 2}}>
          <span>{c}</span><span>{f}</span><span style={{color: i === 0 ? (Math.floor(t * 2) % 2 ? '#7af0c8' : '#2a6a5a') : '#9aa7c4'}}>{s}</span></div>))}
    </div>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)'}} />
  </AbsoluteFill>
);

/** suitcase silhouette */
export const Suitcase: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = '#0a0d18'}) => (
  <svg width={140 * s} height={200 * s} viewBox="0 0 140 200" style={{position: 'absolute', left: x - 70 * s, top: y - 200 * s}}>
    <rect x={56} y={0} width={8} height={50} fill={col} /><rect x={76} y={0} width={8} height={50} fill={col} /><rect x={50} y={0} width={40} height={10} rx={4} fill={col} />
    <rect x={10} y={46} width={120} height={140} rx={14} fill={col} />
    {[40, 70, 100].map((xx) => <rect key={xx} x={xx} y={56} width={6} height={120} fill="#fff" opacity={0.08} />)}
    <circle cx={30} cy={192} r={8} fill={col} /><circle cx={110} cy={192} r={8} fill={col} />
  </svg>
);

/** label card in the scene */
export const Label: React.FC<{text: string; x: number; y: number; col: string; size?: number; p?: number; ink?: string}> = ({text, x, y, col, size = 52, p = 1, ink = INK}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p})`, opacity: p, fontFamily: heavy, fontWeight: 900, fontSize: size, color: ink, background: col, padding: `${size * 0.14}px ${size * 0.4}px ${size * 0.04}px`, borderRadius: 8, whiteSpace: 'nowrap', boxShadow: `0 14px 30px rgba(0,0,0,0.5), 0 0 50px ${col}55`}}>{text}</div>
);

/** simple person icon for counts */
export const Person: React.FC<{x: number; y: number; s?: number; col: string; op?: number; ring?: number}> = ({x, y, s = 1, col, op = 1, ring = 0}) => (
  <svg width={60 * s} height={120 * s} viewBox="0 0 60 120" style={{position: 'absolute', left: x - 30 * s, top: y - 120 * s, opacity: op}}>
    <circle cx={30} cy={20} r={16} fill={col} /><path d="M6 118 L10 56 Q12 40 30 40 Q48 40 50 56 L54 118 Z" fill={col} />
    {ring > 0 && <circle cx={52} cy={70} r={9 * ring} fill="none" stroke={Z.gold} strokeWidth={4} />}
  </svg>
);
export const fontUI = font;
