// G04 click-hook variant (14 Dec 2026): the lived moment "Amma and wife ring at the same time".
// Phone call-waiting screen = instant conflict, no hand-drawn faces. Plain question, red arrow + circle.
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';

const HF = '"Noto Sans Malayalam", sans-serif';
const UI = '"Noto Sans Malayalam", "Inter", "Helvetica Neue", Arial, sans-serif';

const CallIcon: React.FC<{x: number; y: number; r: number; color: string; down?: boolean}> = ({x, y, r, color, down}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill={color} />
    <g transform={`rotate(${down ? 135 : 0}) scale(${r / 60})`}>
      <path d="M-26,-20 C-30,-8 -22,10 -8,22 C6,32 20,34 28,28 L30,18 C30,14 18,8 14,10 L8,14 C2,12 -10,2 -14,-6 L-10,-12 C-8,-16 -14,-28 -18,-28 L-26,-26 Z" fill="#fff" transform="scale(1.3)" />
    </g>
  </g>
);

const Phone: React.FC = () => (
  <g transform="translate(1260,535) rotate(-7) scale(0.95)">
    {/* glow + vibration */}
    <rect x={-300} y={-470} width={600} height={940} rx={80} fill="#fff6d0" opacity={0.25} filter="url(#xb40)" />
    {[0, 1, 2].map((i) => (
      <g key={i} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75 - i * 0.2}>
        <path d={`M${-330 - i * 40},-140 C${-360 - i * 40},-60 ${-360 - i * 40},60 ${-330 - i * 40},140`} />
        <path d={`M${330 + i * 40},-140 C${360 + i * 40},-60 ${360 + i * 40},60 ${330 + i * 40},140`} />
      </g>
    ))}
    {/* body */}
    <rect x={-270} y={-450} width={540} height={900} rx={70} fill="#0b0b0f" />
    <rect x={-252} y={-432} width={504} height={864} rx={56} fill="url(#xscreen)" />
    <rect x={-60} y={-418} width={120} height={30} rx={15} fill="#000" />
    {/* call-waiting banner: wife */}
    <rect x={-228} y={-360} width={456} height={150} rx={34} fill="#ffffff" />
    <circle cx={-160} cy={-285} r={44} fill="#e6487a" />
    <text x={-160} y={-268} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={48} fill="#fff">W</text>
    <text x={-98} y={-300} fontFamily={UI} fontWeight={800} fontSize={44} fill="#16161a">Wife ❤️</text>
    <text x={-98} y={-250} fontFamily={UI} fontWeight={600} fontSize={30} fill="#d6336c">calling…</text>
    <CallIcon x={170} y={-285} r={34} color="#22c55e" />
    {/* main incoming: Amma */}
    <circle cx={0} cy={-60} r={110} fill="#f59e0b" />
    <text x={0} y={-24} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={110} fill="#fff">A</text>
    <text x={0} y={120} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={84} fill="#fff">Amma</text>
    <text x={0} y={180} textAnchor="middle" fontFamily={UI} fontWeight={600} fontSize={36} fill="#c9d2e0">incoming call…</text>
    <CallIcon x={-140} y={330} r={62} color="#ef4444" down />
    <CallIcon x={140} y={330} r={62} color="#22c55e" />
  </g>
);

const Word: React.FC<{children: React.ReactNode; size: number; style?: React.CSSProperties}> = ({children, size, style}) => (
  <div style={{position: 'absolute', fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 6)}px #120f18`, paintOrder: 'stroke fill', textShadow: '0 10px 34px rgba(0,0,0,0.8)', ...style}}>{children}</div>
);

export const ThumbX: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="xb40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <filter id="xb12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12" /></filter>
        <linearGradient id="xbg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7a2e0e" />
          <stop offset="45%" stopColor="#24141a" />
          <stop offset="100%" stopColor="#0d4a46" />
        </linearGradient>
        <linearGradient id="xscreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a3550" />
          <stop offset="100%" stopColor="#0f1424" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#xbg)" />
      {[[200, 180, 110, '#ffb064', 0.25], [520, 900, 90, '#ffb064', 0.18], [1780, 160, 100, '#7fe0d2', 0.25], [1700, 820, 80, '#7fe0d2', 0.18]].map(([cx, cy, r, c, o], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} opacity={o as number} filter="url(#xb12)" />
      ))}
      <Phone />
      {/* red circle round the two callers + arrow from the question */}
      <g transform="translate(1260,535) rotate(-7) scale(0.95)">
        <ellipse cx={0} cy={-110} rx={320} ry={360} fill="none" stroke="#ff2d2d" strokeWidth={16} strokeDasharray="1900 300" transform="rotate(-20,0,-110)" />
      </g>
      <path d="M760,640 C860,640 900,560 960,480" fill="none" stroke="#ff2d2d" strokeWidth={26} strokeLinecap="round" />
      <path d="M915,470 L985,445 L975,525 Z" fill="#ff2d2d" stroke="#ff2d2d" strokeWidth={10} strokeLinejoin="round" />
    </svg>
    <Word size={150} style={{left: 70, top: 250, color: '#ffd23f'}}>ആദ്യം</Word>
    <Word size={150} style={{left: 70, top: 420}}>ആരുടെ</Word>
    <Word size={150} style={{left: 70, top: 590}}>കോൾ?</Word>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)'}} />
  </AbsoluteFill>
);
export const ThumbXComps: React.FC = () => <Composition id="ThumbX" component={ThumbX} durationInFrames={1} fps={30} width={1920} height={1080} />;
