// General 05 kit: "Words that hit". Timing, room, figures, word slabs, chapter cards.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';

export const W = 1920, H = 1080, FPS = 30;
export const heavy = '"Noto Sans Malayalam", sans-serif';
export const font = 'Manjari, sans-serif';
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const back = Easing.bezier(0.34, 1.56, 0.64, 1);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const INK = '#0b0b10';
export const HC = {crit: '#ff5a36', def: '#4aa3ff', con: '#c6f03a', stone: '#9aa7b4', warm: '#ffb547', cream: '#fff3dc', heart: '#ff4d6d', yellow: '#ffe14d'};
export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type Timings = Record<string, {start: number; dur: number}> & {end?: any};
export const TimingCtx = createContext<{tm: Timings; shotStart: number}>({tm: {} as Timings, shotStart: 0});
export const useShot = () => {
  const f = useCurrentFrame();
  const {tm, shotStart} = useContext(TimingCtx);
  const t = f / FPS;
  const at = (id: string, frac = 0) => (tm[id] ? tm[id].start + tm[id].dur * frac - shotStart : 9999);
  const ramp = (a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: ease});
  const pop = (a: number, d = 0.45) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: back});
  return {f, t, at, ramp, pop};
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export type Mood = 'night' | 'cold' | 'warm' | 'dusk' | 'lab';
const SKY: Record<Mood, [string, string, string]> = {
  night: ['#0d1638', '#18225a', '#2a1d4a'],
  cold: ['#0a1220', '#121e30', '#1c2838'],
  warm: ['#3a1a10', '#5a2a14', '#7a3a18'],
  dusk: ['#24305e', '#5a3a6a', '#b0584a'],
  lab: ['#0e2a30', '#123840', '#1a4a50'],
};
export const Room: React.FC<{mood: Mood; lamp?: number; zoom?: number; px?: number; children?: React.ReactNode; bare?: boolean}> = ({mood, lamp = 1, zoom = 1, px = 0, children, bare}) => {
  const [a, b, c] = SKY[mood];
  const warm = mood === 'warm';
  const lampCol = warm ? '#ffcf7a' : mood === 'cold' ? '#a9c4dd' : '#ffd99a';
  const floor = warm ? '#3a1a0e' : mood === 'cold' ? '#0a1018' : mood === 'lab' ? '#0b1f24' : '#0e1330';
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${px}px) scale(${zoom})`, transformOrigin: '50% 62%'}}>
        {!bare && (
          <svg width={W} height={H} style={{position: 'absolute'}}>
            <defs>
              <radialGradient id={`lg${mood}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={lampCol} stopOpacity={0.5 * lamp} />
                <stop offset="100%" stopColor={lampCol} stopOpacity={0} />
              </radialGradient>
              <linearGradient id={`wn${mood}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={warm ? '#ff9a4d' : '#1d3a7a'} />
                <stop offset="100%" stopColor={warm ? '#ffcf8a' : '#3b62b0'} />
              </linearGradient>
            </defs>
            <rect x={1120} y={190} width={330} height={420} rx={6} fill={`url(#wn${mood})`} opacity={0.9} />
            {!warm && <circle cx={1370} cy={270} r={38} fill="#f4f1e0" opacity={0.9} />}
            <path d="M1160 610 C1200 490 1220 420 1250 350" stroke="#060a18" strokeWidth={12} fill="none" />
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M1250 350 q ${-90 + i * 36} ${-40 + Math.abs(i - 2.5) * 22} ${-150 + i * 60} ${30 + Math.abs(i - 2.5) * 18}`} stroke="#060a18" strokeWidth={9} fill="none" strokeLinecap="round" />)}
            {[0, 1, 2, 3].map((i) => <rect key={i} x={1120 + i * 110 - 3} y={190} width={6} height={420} fill="#0a0f22" />)}
            {[0, 1, 2].map((i) => <rect key={i} x={1120} y={190 + i * 140 - 3} width={330} height={6} fill="#0a0f22" />)}
            <rect x={1120} y={190} width={330} height={420} rx={6} fill="none" stroke="#0a0f22" strokeWidth={18} />
            <circle cx={300} cy={230} r={62} fill="#0a0f22" opacity={0.85} />
            <circle cx={300} cy={230} r={52} fill={warm ? '#f5d9a8' : '#c9d2e6'} opacity={0.85} />
            <line x1={300} y1={230} x2={300} y2={192} stroke="#0a0f22" strokeWidth={6} strokeLinecap="round" />
            <line x1={300} y1={230} x2={330} y2={230} stroke="#0a0f22" strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={560} cy={420} rx={520} ry={420} fill={`url(#lg${mood})`} />
            <path d="M520 360 L600 360 L585 300 L535 300 Z" fill={lampCol} opacity={0.95} />
            <rect x={556} y={360} width={8} height={540} fill="#05070f" />
            <rect x={520} y={896} width={80} height={10} rx={5} fill="#05070f" />
            <rect x={0} y={900} width={W} height={H - 900} fill={floor} />
            <rect x={0} y={896} width={W} height={6} fill="#000" opacity={0.4} />
            <path d="M720 900 L720 760 Q720 720 760 720 L1160 720 Q1200 720 1200 760 L1200 900 Z" fill="#05070f" />
            <rect x={690} y={790} width={70} height={110} rx={24} fill="#05070f" />
            <rect x={1160} y={790} width={70} height={110} rx={24} fill="#05070f" />
          </svg>
        )}
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

export const Figure: React.FC<{x: number; y?: number; s?: number; rim: string; female?: boolean; flip?: boolean; lean?: number; turn?: boolean; armUp?: boolean; op?: number; child?: boolean}> = ({x, y = 900, s = 1.15, rim, female, flip, lean = 0, turn, armUp, op = 1, child}) => {
  const k = '#04060c';
  const sc = child ? s * 0.55 : s;
  return (
    <svg width={300 * sc} height={620 * sc} viewBox="0 0 300 620" style={{position: 'absolute', left: x - 150 * sc, top: y - 620 * sc, opacity: op, transform: `${flip ? 'scaleX(-1) ' : ''}rotate(${lean}deg)`, transformOrigin: '50% 100%', filter: `drop-shadow(5px 0 0 ${rim}) drop-shadow(0 0 22px ${rim}77)`}}>
      <path d="M150 28 C186 28 204 56 204 88 C204 96 212 104 210 110 C208 116 202 116 202 122 C200 146 184 160 160 162 L140 162 C116 158 100 136 100 96 C100 56 118 28 150 28 Z" fill={k} />
      {female ? <path d="M98 96 C92 40 130 18 160 22 C196 24 214 52 206 84 C196 60 170 52 150 56 C132 60 116 80 118 120 C118 160 112 200 96 226 C84 190 90 140 98 96 Z" fill={k} />
              : <path d="M100 92 C98 48 128 22 160 24 C188 26 206 46 206 70 C190 54 160 50 140 60 C120 70 110 84 104 104 Z" fill={k} />}
      {turn && <path d="M120 70 C110 120 130 150 160 160 L140 162 C112 150 100 120 106 80 Z" fill={k} />}
      <path d="M136 156 L168 156 L172 186 L132 186 Z" fill={k} />
      {female ? <path d="M84 206 C110 186 190 186 216 206 C226 250 226 300 220 340 L232 470 L68 470 L80 340 C74 300 74 250 84 206 Z" fill={k} />
              : <path d="M76 206 C104 184 196 184 224 206 C234 260 230 320 224 380 L220 430 L80 430 L76 380 C70 320 66 260 76 206 Z" fill={k} />}
      <path d={armUp ? 'M220 212 C250 220 262 170 268 120 C272 104 286 104 286 120 C282 180 270 250 232 262 Z' : 'M222 212 C240 250 246 320 240 400 C238 414 222 414 222 400 C222 330 214 280 206 250 Z'} fill={k} />
      <path d="M78 212 C60 250 54 320 60 400 C62 414 78 414 78 400 C78 330 86 280 94 250 Z" fill={k} />
      {female ? <path d="M96 468 L204 468 L200 610 L176 610 L152 500 L128 610 L104 610 Z" fill={k} /> : <path d="M82 428 L218 428 L212 610 L172 610 L152 480 L132 610 L90 610 Z" fill={k} />}
      <path d={female ? 'M98 606 L136 606 L136 620 L92 620 Z M168 606 L206 606 L212 620 L168 620 Z' : 'M84 604 L134 604 L136 620 L78 620 Z M168 604 L216 604 L224 620 L168 620 Z'} fill={k} />
    </svg>
  );
};

/** word slab; p = 0..1 entrance, from = direction it flies from */
export const Slab: React.FC<{text: string; x: number; y: number; size?: number; col: string; rot?: number; p?: number; from?: [number, number]; ink?: string; op?: number; glow?: boolean; strike?: number}> = ({text, x, y, size = 64, col, rot = 0, p = 1, from = [0, 0], ink = INK, op = 1, glow = true, strike = 0}) => {
  const dx = (1 - p) * from[0], dy = (1 - p) * from[1];
  return (
    <div style={{position: 'absolute', left: x + dx, top: y + dy, transform: `translate(-50%,-50%) rotate(${rot * p + (1 - p) * rot * 3}deg) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2) * op}}>
      <div style={{position: 'relative', fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.25, whiteSpace: 'nowrap', padding: `${size * 0.12}px ${size * 0.35}px ${size * 0.03}px`, color: ink, background: col, borderRadius: 6,
        boxShadow: glow ? `0 18px 40px rgba(0,0,0,0.5), 0 0 60px ${col}55` : '0 12px 26px rgba(0,0,0,0.45)'}}>
        {text}
        {strike > 0 && <div style={{position: 'absolute', left: -10, top: '52%', height: size * 0.12, width: `calc(${strike * 100}% + 20px)`, background: HC.crit, borderRadius: 4, transform: 'rotate(-4deg)'}} />}
      </div>
    </div>
  );
};
export const Txt: React.FC<{text: string; x: number; y: number; size?: number; col?: string; p?: number; center?: boolean; f?: string}> = ({text, x, y, size = 64, col = HC.cream, p = 1, center = true, f = heavy}) => (
  <div style={{position: 'absolute', left: center ? x - 900 : x, width: center ? 1800 : undefined, top: y, textAlign: center ? 'center' : 'left', opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: f, fontWeight: 900, fontSize: size, color: col, textShadow: '0 4px 22px rgba(0,0,0,0.65)', whiteSpace: 'pre-line', lineHeight: 1.25}}>{text}</div>
);
export const Tag: React.FC<{n: string; label: string; col: string; p?: number}> = ({n, label, col, p = 1}) => (
  <div style={{position: 'absolute', left: 80, top: 70, display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
    <div style={{width: 84, height: 84, borderRadius: 42, background: col, color: INK, fontFamily: heavy, fontWeight: 900, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${col}88`}}>{n}</div>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 54, color: HC.cream, textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>{label}</div>
  </div>
);
export const Example: React.FC<{p?: number}> = ({p = 1}) => (
  <div style={{position: 'absolute', right: 80, top: 66, opacity: p, padding: '8px 22px 2px', border: `2px solid ${HC.cream}`, color: HC.cream, fontFamily: font, fontWeight: 700, fontSize: 30, background: 'rgba(5,7,15,0.4)'}}>ഒരു ഉദാഹരണം</div>
);
export const Streaks: React.FC<{x1: number; y1: number; x2: number; y2: number; col: string; p: number; seed?: number}> = ({x1, y1, x2, y2, col, p, seed = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute', opacity: Math.sin(Math.min(1, p) * Math.PI)}}>
    {Array.from({length: 9}).map((_, i) => { const o = (rnd(seed + i) - 0.5) * 90; const len = 0.35 + rnd(seed + i * 3) * 0.5;
      return <line key={i} x1={x1} y1={y1 + o} x2={x1 + (x2 - x1) * len} y2={y1 + o + (y2 - y1) * len} stroke={col} strokeOpacity={0.3 + rnd(seed + i * 7) * 0.4} strokeWidth={3 + rnd(i) * 5} strokeLinecap="round" />; })}
  </svg>
);
export const Heart: React.FC<{x: number; y: number; t: number; amp?: number; w?: number; col?: string; speed?: number}> = ({x, y, t, amp = 1, w = 300, col = HC.heart, speed = 1.6}) => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) { const u = i / 120; const ph = (u * 3 - t * speed) % 1; const q = ph < 0 ? ph + 1 : ph;
    const v = q > 0.42 && q < 0.5 ? -Math.sin((q - 0.42) / 0.08 * Math.PI) * 90 : q > 0.5 && q < 0.56 ? Math.sin((q - 0.5) / 0.06 * Math.PI) * 40 : 0;
    pts.push(`${x + u * w},${y + v * amp}`); }
  return <svg width={W} height={H} style={{position: 'absolute'}}><polyline points={pts.join(' ')} stroke={col} strokeWidth={7} fill="none" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 12px ${col})`}} /></svg>;
};
/** chapter card: number, name, colour */
export const Chapter: React.FC<{n: string; title: string; sub?: string; col: string; at0: number}> = ({n, title, sub, col, at0}) => {
  const {t, ramp, pop} = useShot();
  const p = pop(at0 - 0.2, 0.6); const q = ramp(at0 + 0.4, 0.6);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${col}33, #070a14 70%)`}}>
      <svg width={W} height={H} style={{position: 'absolute', opacity: 0.35}}>{Array.from({length: 24}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 40) * H} r={2 + rnd(i * 3) * 3} fill={col} opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}</svg>
      <div style={{position: 'absolute', left: W / 2 - 110, top: 300, width: 220, height: 220, borderRadius: 110, background: col, color: INK, fontFamily: heavy, fontWeight: 900, fontSize: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: `0 0 90px ${col}aa`}}>{n}</div>
      <Txt text={title} x={W / 2} y={570} size={96} p={q} />
      {sub && <Txt text={sub} x={W / 2} y={title.length > 18 ? 850 : 700} size={48} col={col} p={ramp(at0 + 0.8, 0.6)} f={heavy} />}
    </AbsoluteFill>
  );
};
export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: 0.05, mixBlendMode: 'overlay', transform: `translate(${(Math.floor(f / 2) * 37) % 13}px, ${(Math.floor(f / 2) * 53) % 11}px) scale(1.02)`}} />;
};
export const Dots: React.FC<{n: number; cols: (i: number) => string; x: number; y: number; perRow: number; size?: number; gap?: number; p?: number; op?: (i: number) => number; dy?: (i: number) => number}> = ({n, cols, x, y, perRow, size = 26, gap = 14, p = 1, op, dy}) => (
  <>{Array.from({length: n}).map((_, i) => { const r = Math.floor(i / perRow), c = i % perRow; const vis = interpolate(p * n, [i, i + 3], [0, 1], clamp);
    return <div key={i} style={{position: 'absolute', left: x + c * (size + gap), top: y + r * (size + gap) + (dy ? dy(i) : 0), width: size, height: size, borderRadius: size / 2, background: cols(i), opacity: vis * (op ? op(i) : 1), transform: `scale(${vis})`}} />; })}</>
);
