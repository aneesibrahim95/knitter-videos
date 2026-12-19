import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
import {Figure, Finish} from './k';
import {M, Slip, Fan} from './w';

const F = '"Noto Sans Malayalam", sans-serif';
const T: React.FC<{t: string; size: number; col: string; x: number; y: number; w?: number}> = ({t, size, col, x, y, w = 14}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: F, fontWeight: 900, fontSize: size, lineHeight: 1.15, color: col, WebkitTextStroke: `${w}px #000`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.7)', whiteSpace: 'pre'}}>{t}</div>
);
const K = '#03050b';

export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a0f34 0%, #18205a 60%, #1d1838 100%)', overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="moon" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#a9c4ff" stopOpacity={0.45} /><stop offset="100%" stopColor="#a9c4ff" stopOpacity={0} /></radialGradient>
        <radialGradient id="red" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ff3b30" stopOpacity={0.45} /><stop offset="100%" stopColor="#ff3b30" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={1560} cy={330} rx={520} ry={420} fill="url(#moon)" />
      <rect x={1380} y={120} width={380} height={400} fill="#2a4a9a" />
      <circle cx={1650} cy={210} r={44} fill="#f4f1e0" />
      {Array.from({length: 8}).map((_, i) => <rect key={i} x={1380 + i * 54} y={120} width={7} height={400} fill={K} />)}
      <path d={Array.from({length: 7}).map((_, i) => `M${1380 + i * 54} 320 l27 -27 l27 27 l-27 27 Z`).join(' ')} fill="none" stroke={K} strokeWidth={6} />
      <rect x={1380} y={120} width={380} height={400} fill="none" stroke={K} strokeWidth={22} />
      <path d="M1380 520 L1760 520 L1500 1080 L900 1080 Z" fill="#a9c4ff" opacity={0.07} />
      {/* bedside table + alarm clock */}
      <ellipse cx={330} cy={830} rx={420} ry={260} fill="url(#red)" />
      <rect x={90} y={900} width={520} height={200} fill={K} />
      <rect x={110} y={700} width={470} height={210} rx={34} fill="#0c0d14" stroke="#2a2d3a" strokeWidth={6} />
      <rect x={140} y={730} width={410} height={150} rx={16} fill="#1a0505" />
    </svg>
    <div style={{position: 'absolute', left: 140, top: 724, width: 410, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, fontSize: 150, color: '#ff3b30', letterSpacing: 4, textShadow: '0 0 30px #ff3b30, 0 0 60px #ff3b3099'}}>1:45</div>
    <Fan x={1060} y={60} t={0.13} speed={2} s={1.2} />
    {/* Bindu sitting up, big */}
    <Figure x={1120} y={1420} s={1.95} rim={M.amber} female />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <path d="M700 960 Q1100 900 1500 940 Q1700 960 1920 990 L1920 1080 L700 1080 Z" fill="#232a5c" />
      <rect x={700} y={1040} width={1220} height={40} fill={K} />
    </svg>
    <Slip text="ലോൺ?" x={860} y={640} rot={-10} s={1.25} />
    <Slip text="ഫീസ്?" x={1420} y={600} rot={8} s={1.2} />
    <Slip text="ജോലി?" x={800} y={860} rot={6} s={1.15} />
    <Slip text="അസുഖം?" x={1430} y={380} rot={-6} s={1.15} />
    <T t="ഉറങ്ങാൻ കിടന്നാൽ" size={92} col="#ffd400" x={60} y={40} w={12} />
    <T t={'ടെൻഷൻ\nതുടങ്ങും!'} size={170} col="#fff" x={50} y={160} w={18} />
    <Finish />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="ThumbA" component={ThumbA} width={1920} height={1080} fps={30} durationInFrames={1} />);
