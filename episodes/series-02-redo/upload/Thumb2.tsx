import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bedroom, Cloud, C} from './flat';
import {Figure, heavy} from './k';
const INK = '#0b0b10';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.8)`});
export const ThumbS02: React.FC<{line: string; hi: string}> = ({line, hi}) => (
  <AbsoluteFill>
    <Bedroom t={0.15} towel={1} zoom={1.45} ox={62}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs><radialGradient id="tg" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#dff0ff" stopOpacity={0.7} /><stop offset="100%" stopColor="#dff0ff" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={975} cy={712} rx={230} ry={110} fill="url(#tg)" />
        <path d="M985 400 L920 520 L995 510 L950 680" stroke={C.gold} strokeWidth={18} fill="none" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 22px ${C.gold})`}} />
        <path d="M985 400 L920 520 L995 510 L950 680" stroke="#fff6c8" strokeWidth={6} fill="none" strokeLinejoin="round" />
      </svg>
      <Cloud x={990} y={330} s={1.1} t={0.2} rain={0.4} />
      <Figure x={1480} y={905} s={0.95} rim={'#ff7a45'} flip armUp lean={-4} />
    </Bedroom>
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', fontSize: 124, lineHeight: 1.1, ...st(18)}}>
      {line} <span style={{color: '#ffd166'}}>{hi}</span>
    </div>
  </AbsoluteFill>
);
