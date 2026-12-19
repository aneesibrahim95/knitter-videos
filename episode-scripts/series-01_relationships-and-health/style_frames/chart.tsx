// Chart-paper line-art primitives (Series look, introduced in Series 01).
// Ink line drawings with flat colour washes on ECG-style chart paper.
import React from 'react';
import {AbsoluteFill} from 'remotion';

export const W = 1920;
export const H = 1080;

export const C = {
  paper: '#f6f0e3',
  paperDeep: '#ece3d0',
  gridFine: 'rgba(214,120,120,0.16)',
  gridBold: 'rgba(205,95,95,0.30)',
  ink: '#173b45',
  inkSoft: 'rgba(23,59,69,0.55)',
  wash: {
    teal: 'rgba(42,140,150,0.20)',
    blue: 'rgba(70,120,190,0.18)',
    amber: 'rgba(240,170,60,0.30)',
    orange: 'rgba(235,120,50,0.28)',
    rose: 'rgba(215,90,100,0.18)',
  },
  green: '#2f9e5e',
  amber: '#e9a116',
  red: '#d6443a',
};

export const font = 'Manjari, sans-serif';
export const heavy = '"Noto Sans Malayalam", sans-serif';

// SVG defs: hand-drawn wobble for ink, soft glow
export const InkDefs: React.FC<{seed?: number}> = ({seed = 3}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="washEdge" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={seed + 4} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
    </defs>
  </svg>
);

export const ChartPaper: React.FC<{tint?: string}> = ({tint}) => {
  const fine: React.ReactNode[] = [];
  for (let x = 0; x <= W; x += 16) fine.push(<line key={'v' + x} x1={x} y1={0} x2={x} y2={H} stroke={x % 80 === 0 ? C.gridBold : C.gridFine} strokeWidth={x % 80 === 0 ? 1.4 : 0.8} />);
  for (let y = 0; y <= H; y += 16) fine.push(<line key={'h' + y} x1={0} y1={y} x2={W} y2={y} stroke={y % 80 === 0 ? C.gridBold : C.gridFine} strokeWidth={y % 80 === 0 ? 1.4 : 0.8} />);
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <svg width={W} height={H}>
        {fine}
        {tint ? <rect width={W} height={H} fill={tint} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

export const Finish: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={W} height={H}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="21" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.12 0" />
      </filter>
      <rect width={W} height={H} filter="url(#grain)" />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(60,40,20,0.30) 100%)'}} />
  </AbsoluteFill>
);

// A loose watercolour-like wash blob behind line art
export const Wash: React.FC<{d: string; fill: string}> = ({d, fill}) => <path d={d} fill={fill} filter="url(#washEdge)" />;

// Ink group: strokes go through the wobble filter
export const Ink: React.FC<{children: React.ReactNode; w?: number; color?: string}> = ({children, w = 4, color = C.ink}) => (
  <g filter="url(#wobble)" stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </g>
);

// Faceless line figure. pose: stand | sit
export const LineFigure: React.FC<{x: number; y: number; s?: number; pose?: 'stand' | 'sit'; fill?: string; holding?: boolean; flip?: boolean}> = ({x, y, s = 1, pose = 'stand', fill = 'none', holding, flip}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <Ink w={4 / s}>
      <circle cx={0} cy={-150} r={22} fill={fill === 'none' ? C.paper : fill} />
      {pose === 'stand' ? (
        <>
          <path d="M-26,-120 Q0,-128 26,-120 L32,-40 L-32,-40 Z" fill={fill === 'none' ? C.paper : fill} />
          <path d="M-18,-40 L-20,40 M18,-40 L20,40" />
          <path d="M-26,-116 L-40,-50 M26,-116 L40,-50" />
        </>
      ) : (
        <>
          <path d="M-24,-120 Q0,-128 24,-120 L28,-44 L-28,-44 Z" fill={fill === 'none' ? C.paper : fill} />
          <path d="M-20,-44 L40,-44 L44,20 M10,-44 L60,-40 L62,20" />
          {holding ? <path d="M-24,-112 L-6,-70 L40,-78 M24,-112 L36,-80" /> : <path d="M-24,-112 L-32,-56 M24,-112 L30,-58" />}
        </>
      )}
    </Ink>
  </g>
);

export const GradeLamp: React.FC<{x: number; y: number; grade: 'green' | 'amber' | 'red'; label?: string; r?: number}> = ({x, y, grade, label, r = 22}) => {
  const col = C[grade];
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * 2.6} fill={col} opacity={0.35} filter="url(#glow)" />
      <circle r={r} fill={col} stroke={C.ink} strokeWidth={3} />
      <circle r={r * 0.4} cx={-r * 0.3} cy={-r * 0.3} fill="#fff" opacity={0.55} />
      {label ? (
        <text x={r + 18} y={10} fontFamily={font} fontWeight={700} fontSize={30} fill={C.ink}>{label}</text>
      ) : null}
    </g>
  );
};

// HTML overlays (never wobbled, always legible)
export const SourceTag: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 64, bottom: 48, padding: '7px 16px', background: 'rgba(23,59,69,0.88)', color: '#f6f0e3', fontFamily: 'sans-serif', fontSize: 22, letterSpacing: 0.3, borderRadius: 3}}>{text}</div>
);
export const EpisodeTag: React.FC = () => (
  <div style={{position: 'absolute', right: 54, top: 40, display: 'flex', gap: 10, alignItems: 'center', fontFamily: 'sans-serif', fontSize: 20, letterSpacing: 2, color: C.inkSoft}}>
    <span style={{width: 10, height: 10, borderRadius: 5, background: C.green}} />
    <span style={{width: 10, height: 10, borderRadius: 5, background: C.amber}} />
    <span style={{width: 10, height: 10, borderRadius: 5, background: C.red}} />
    <span style={{marginLeft: 6}}>SERIES · 01</span>
  </div>
);
export const Stamp: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 64, top: 44, padding: '8px 20px 4px', border: `3px solid ${C.red}`, color: C.red, fontFamily: font, fontWeight: 700, fontSize: 28, transform: 'rotate(-3deg)', background: 'rgba(246,240,227,0.85)'}}>{text}</div>
);
