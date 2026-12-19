// Series kit: timing context, camera, draw-on ink, chart paper, overlays, finish.
// Look: chart-paper line art (Series 01, chosen by Anees 7 Dec 2026).
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/400.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';

export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const font = 'Manjari, sans-serif';
export const heavy = '"Noto Sans Malayalam", sans-serif';
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const C = {
  paper: '#f6f0e3',
  paperDeep: '#ece3d0',
  card: '#fffdf7',
  gridFine: 'rgba(200,100,100,0.20)',
  gridBold: 'rgba(190,80,80,0.38)',
  ink: '#0e2a33',
  inkSoft: 'rgba(23,59,69,0.55)',
  inkFaint: 'rgba(23,59,69,0.25)',
  teal: 'rgba(30,140,150,0.42)',
  blue: 'rgba(60,110,200,0.38)',
  amberW: 'rgba(245,165,40,0.55)',
  orange: 'rgba(240,110,40,0.50)',
  rose: 'rgba(220,80,95,0.38)',
  greenW: 'rgba(40,160,95,0.40)',
  sepia: 'rgba(170,115,50,0.40)',
  night: 'rgba(20,38,75,0.70)',
  green: '#1f9a52',
  amber: '#f0a10a',
  red: '#d9342b',
  men: '#2a8c96',
  skin: '#d3dfdd',
  warm: '#f3dca8',
};

// ---------- timing ----------
export type Timings = Record<string, {start: number; dur: number}> & {end?: any};
export const TimingCtx = createContext<{tm: Timings; shotStart: number}>({tm: {} as Timings, shotStart: 0});
export const useShot = () => {
  const f = useCurrentFrame();
  const {tm, shotStart} = useContext(TimingCtx);
  const t = f / FPS;
  const at = (id: string, frac = 0) => (tm[id] ? tm[id].start + tm[id].dur * frac - shotStart : 9999);
  const end = (id: string) => (tm[id] ? tm[id].start + tm[id].dur - shotStart : 9999);
  const ramp = (a: number, d = 0.8) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: ease});
  return {f, t, at, end, ramp};
};
export const count = (t: number, a: number, target: number, d = 1.0) => Math.round(interpolate(t, [a, a + d], [0, target], {...clamp, easing: ease}));
export const fmtIN = (n: number) => {
  // Indian grouping: 3,08,849
  const s = String(n);
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return rest + ',' + last3;
};

// ---------- camera ----------
export type Cam = {x: number; y: number; z: number};
export const camAt = (t: number, keys: [number, number, number, number][]): Cam => {
  if (t <= keys[0][0]) return {x: keys[0][1], y: keys[0][2], z: keys[0][3]};
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t <= b[0]) {
      const p = ease((t - a[0]) / Math.max(0.001, b[0] - a[0]));
      return {x: a[1] + (b[1] - a[1]) * p, y: a[2] + (b[2] - a[2]) * p, z: a[3] + (b[3] - a[3]) * p};
    }
  }
  const l = keys[keys.length - 1];
  return {x: l[1], y: l[2], z: l[3]};
};
/** slow drift so no shot is ever static */
export const drift = (t: number, dx = 16, dz = 0.05): Cam => ({x: Math.sin(t * 0.13) * dx + t * 3, y: Math.cos(t * 0.11) * 6, z: 1 + Math.min(t, 20) * (dz / 10)});
export const Layer: React.FC<{cam: Cam; depth?: number; children: React.ReactNode}> = ({cam, depth = 1, children}) => (
  <svg
    width={W}
    height={H}
    viewBox={`0 0 ${W} ${H}`}
    style={{position: 'absolute', inset: 0, overflow: 'visible', transformOrigin: `${W / 2}px ${H / 2}px`, transform: `translate(${-cam.x * depth}px, ${-cam.y * depth}px) scale(${1 + (cam.z - 1) * depth})`}}
  >
    {children}
  </svg>
);
export const HLayer: React.FC<{cam: Cam; depth?: number; children: React.ReactNode}> = ({cam, depth = 1, children}) => (
  <AbsoluteFill style={{transformOrigin: `${W / 2}px ${H / 2}px`, transform: `translate(${-cam.x * depth}px, ${-cam.y * depth}px) scale(${1 + (cam.z - 1) * depth})`}}>{children}</AbsoluteFill>
);

// ---------- ink ----------
/** global defs; seed changes every few frames for a light hand-drawn "boil" */
export const InkDefs: React.FC<{seed: number}> = ({seed}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="washEdge" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={7} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
      <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
  </svg>
);

/** group of ink strokes with hand wobble */
export const Ink: React.FC<{children: React.ReactNode; w?: number; color?: string; o?: number}> = ({children, w = 4, color = C.ink, o = 1}) => (
  <g filter="url(#wobble)" stroke={color} strokeWidth={w * 1.4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    {children}
  </g>
);
/** a path that draws itself as p goes 0 → 1; optional fill fades in after the line */
export const D: React.FC<{d: string; p?: number; fill?: string; w?: number; color?: string; dash?: string}> = ({d, p = 1, fill, w, color, dash}) => (
  <>
    {fill ? <path d={d} fill={fill} stroke="none" opacity={interpolate(p, [0.6, 1], [0, 1], clamp)} /> : null}
    {dash ? (
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeDasharray={dash} opacity={interpolate(p, [0, 0.3], [0, 1], clamp)} />
    ) : (
      <path d={d} fill="none" stroke={color} strokeWidth={w} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0.0001, p)} opacity={p <= 0 ? 0 : 1} />
    )}
  </>
);
export const Wash: React.FC<{d: string; fill: string; p?: number}> = ({d, fill, p = 1}) => <path d={d} fill={fill} filter="url(#washEdge)" opacity={p} />;
export const rectD = (x: number, y: number, w: number, h: number) => `M${x},${y} L${x + w},${y} L${x + w},${y + h} L${x},${y + h} Z`;

// ---------- chart paper (moves with camera at depth 1) ----------
export const Paper: React.FC<{cam: Cam; tint?: string; dark?: number}> = ({cam, tint, dark = 0}) => {
  const lines: React.ReactNode[] = [];
  for (let x = -480; x <= W + 480; x += 16) lines.push(<line key={'v' + x} x1={x} y1={-480} x2={x} y2={H + 480} stroke={x % 80 === 0 ? C.gridBold : C.gridFine} strokeWidth={x % 80 === 0 ? 1.4 : 0.8} />);
  for (let y = -480; y <= H + 480; y += 16) lines.push(<line key={'h' + y} x1={-480} y1={y} x2={W + 480} y2={y} stroke={y % 80 === 0 ? C.gridBold : C.gridFine} strokeWidth={y % 80 === 0 ? 1.4 : 0.8} />);
  return (
    <>
      <AbsoluteFill style={{background: C.paper}} />
      <Layer cam={cam}>
        {lines}
        {tint ? <rect x={-480} y={-480} width={W + 960} height={H + 960} fill={tint} /> : null}
        {dark ? <rect x={-480} y={-480} width={W + 960} height={H + 960} fill="#0d1a2a" opacity={dark} /> : null}
      </Layer>
    </>
  );
};

// ---------- figures ----------
/** faceless line figure; p draws it on */
export const Fig: React.FC<{x: number; y: number; s?: number; pose?: 'stand' | 'sit' | 'walk' | 'lie'; fill?: string; p?: number; flip?: boolean; step?: number; arm?: 'down' | 'hold' | 'phone' | 'reach' | 'shoulder'; o?: number}> = ({x, y, s = 1, pose = 'stand', fill = C.skin, p = 1, flip, step = 0, arm = 'down', o = 1}) => {
  const sw = Math.sin(step) * 14;
  const fp = interpolate(p, [0.5, 1], [0, 1], clamp);
  const armD = {
    down: 'M-26,-116 L-40,-50 M26,-116 L40,-50',
    hold: 'M-24,-112 L-6,-70 L40,-78 M24,-112 L36,-80',
    phone: 'M-26,-116 L-40,-50 M24,-112 L34,-150 L14,-158',
    reach: 'M-26,-116 L-40,-50 M24,-112 L90,-100',
    shoulder: 'M-26,-116 L-40,-50 M24,-114 L70,-120',
  }[arm];
  let body: React.ReactNode;
  if (pose === 'sit') {
    body = (
      <>
        <D p={p} d="M-24,-120 Q0,-128 24,-120 L28,-44 L-28,-44 Z" fill={fill} />
        <D p={p} d="M-20,-44 L40,-44 L44,20 M10,-44 L60,-40 L62,20" />
        <D p={p} d={armD} />
      </>
    );
  } else if (pose === 'lie') {
    body = (
      <>
        <D p={p} d="M-10,-30 L110,-30 L110,0 L-10,0 Z" fill={fill} />
        <D p={p} d="M110,-22 L190,-20 M110,-8 L190,-6" />
      </>
    );
  } else {
    body = (
      <>
        <D p={p} d="M-26,-120 Q0,-128 26,-120 L32,-40 L-32,-40 Z" fill={fill} />
        <D p={p} d={`M-18,-40 L${-20 + sw},40 M18,-40 L${20 - sw},40`} />
        <D p={p} d={pose === 'walk' ? `M-26,-116 L${-40 - sw},-50 M26,-116 L${40 + sw},-50` : armD} />
      </>
    );
  }
  const headY = pose === 'lie' ? -15 : -150;
  const headX = pose === 'lie' ? -34 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <Ink w={4 / s}>
        <circle cx={headX} cy={headY} r={22} fill={fill} stroke="none" opacity={fp} />
        <D p={p} d={`M${headX + 22},${headY} a22,22 0 1,1 -44,0 a22,22 0 1,1 44,0`} />
        {body}
      </Ink>
    </g>
  );
};

// ---------- data & overlays ----------
export const Lamp: React.FC<{x: number; y: number; grade: 'green' | 'amber' | 'red'; label?: string; p?: number; r?: number; size?: number}> = ({x, y, grade, label, p = 1, r = 22, size = 30}) => {
  const col = C[grade];
  const R = r * 1.35;
  const fs = size * 1.15;
  const burst = p > 0 && p < 1 ? p : 0;
  const lw = label ? [...label].length * fs * 0.7 + 40 : 0;
  return (
    <g transform={`translate(${x},${y})`} opacity={Math.min(1, p * 1.5)}>
      <circle r={R * 3} fill={col} opacity={0.5 * p} filter="url(#glow)" />
      {burst ? <circle r={R * (1 + 2.2 * burst)} fill="none" stroke={col} strokeWidth={6 * (1 - burst)} opacity={1 - burst} /> : null}
      <circle r={R * (0.6 + 0.4 * p)} fill={col} stroke={C.ink} strokeWidth={4} />
      <circle r={R * 0.4} cx={-R * 0.3} cy={-R * 0.3} fill="#fff" opacity={0.6} />
      {label ? (
        <g transform={`translate(${R + 14},0)`} opacity={p}>
          <rect x={0} y={-fs * 0.78} width={lw} height={fs * 1.5} rx={fs * 0.75} fill={col} stroke={C.ink} strokeWidth={3} />
          <text x={18} y={fs * 0.32} fontFamily={font} fontWeight={700} fontSize={fs} fill="#fff" stroke={C.ink} strokeWidth={0.6}>{label}</text>
        </g>
      ) : null}
    </g>
  );
};
export const T: React.FC<{x: number; y: number; children: React.ReactNode; size?: number; color?: string; p?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; f?: string}> = ({x, y, children, size = 40, color = C.ink, p = 1, anchor = 'start', weight = 700, f = font}) => (
  <text x={x} y={y + (1 - p) * 14} fontFamily={f} fontWeight={weight} fontSize={size} fill={color} textAnchor={anchor} opacity={p}>{children}</text>
);
export const Num: React.FC<{x: number; y: number; text: string; color?: string; p?: number; size?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, text, color = C.ink, p = 1, size = 120, anchor = 'middle'}) => (
  <text x={x} y={y} fontFamily={heavy} fontWeight={900} fontSize={size * (0.88 + 0.12 * p)} fill={color} textAnchor={anchor} opacity={p} stroke={C.paper} strokeWidth={8} paintOrder="stroke">{text}</text>
);
export const SourceTag: React.FC<{text: string; p?: number}> = ({text, p = 1}) => (
  <div style={{position: 'absolute', left: 64, bottom: 48, opacity: p, padding: '7px 16px', background: 'rgba(23,59,69,0.88)', color: '#f6f0e3', fontFamily: 'sans-serif', fontSize: 22, letterSpacing: 0.3, borderRadius: 3}}>{text}</div>
);
export const Stamp: React.FC<{text?: string; p?: number}> = ({text = 'ഒരു ഉദാഹരണം', p = 1}) => (
  <div style={{position: 'absolute', left: 64, top: 44, opacity: p, padding: '8px 20px 4px', border: `3px solid ${C.red}`, color: C.red, fontFamily: font, fontWeight: 700, fontSize: 28, transform: `rotate(-3deg) scale(${1.25 - 0.25 * p})`, background: 'rgba(246,240,227,0.85)'}}>{text}</div>
);
/** the series mark (Series 02+): paper-boat glyph + SERIES NN/30. No grade lamps (Anees, 10 Dec 2026). */
export const EP = '02';
export const SeriesBadge: React.FC<{scale?: number; p?: number; style?: React.CSSProperties; lit?: number}> = ({scale = 1, p = 1, style, lit = 1}) => (
  <div
    style={{
      display: 'flex', alignItems: 'center', gap: 22 * scale, padding: `${14 * scale}px ${30 * scale}px ${14 * scale}px ${22 * scale}px`,
      background: C.ink, border: `${5 * scale}px solid ${C.paper}`, borderRadius: 22 * scale,
      boxShadow: `0 ${8 * scale}px ${26 * scale}px rgba(0,0,0,0.35)`, opacity: p, ...style,
    }}
  >
    <svg width={86 * scale} height={86 * scale} viewBox="-50 -50 100 100" style={{opacity: interpolate(lit, [0, 1], [0.3, 1], clamp)}}>
      <path d="M-42,4 L42,4 L28,26 L-28,26 Z" fill={C.amber} stroke={C.paper} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-4,4 L-4,-38 L30,0 Z" fill={C.paper} stroke={C.paper} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-8,4 L-8,-26 L-30,0 Z" fill="rgba(246,240,227,0.6)" />
      <path d="M-46,36 Q-30,30 -15,36 T15,36 T46,36" stroke="rgba(246,240,227,0.55)" strokeWidth={4} fill="none" />
    </svg>
    <div style={{display: 'flex', flexDirection: 'column', lineHeight: 1}}>
      <div style={{fontFamily: 'sans-serif', fontWeight: 800, fontSize: 30 * scale, letterSpacing: 8 * scale, color: C.paper}}>SERIES</div>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 92 * scale, color: C.paper, marginTop: 2 * scale}}>
        {EP}<span style={{fontSize: 34 * scale, color: 'rgba(246,240,227,0.55)', marginLeft: 8 * scale}}>/30</span>
      </div>
    </div>
  </div>
);
export const EpisodeTag: React.FC<{p?: number}> = ({p = 1}) => (
  <div style={{position: 'absolute', right: 40, top: 34, opacity: p}}>
    <SeriesBadge scale={0.5} />
  </div>
);

export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(60,40,20,0.30) 100%)', pointerEvents: 'none'}} />
      <Img src={staticFile('grain.png')} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: 0.07, mixBlendMode: 'multiply', transform: `translate(${(Math.floor(f / 2) * 37) % 13}px, ${(Math.floor(f / 2) * 53) % 11}px) scale(1.02)`}} />
    </>
  );
};
