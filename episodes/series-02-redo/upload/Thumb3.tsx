import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bedroom, Cloud} from './flat';
import {Figure, heavy} from './k';
const INK = '#0b0b10';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.85)`});
export const ThumbS02C: React.FC = () => (
  <AbsoluteFill>
    <Bedroom t={0.15} towel={1} zoom={1.18} ox={58} dark={0.35}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs><radialGradient id="tg3" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#dff0ff" stopOpacity={0.55} /><stop offset="100%" stopColor="#dff0ff" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={975} cy={712} rx={200} ry={90} fill="url(#tg3)" />
      </svg>
      <Figure x={470} y={905} s={1.0} rim={'#ff7a45'} armUp lean={3} />
      <Figure x={1540} y={905} s={0.95} rim={'#c9a0ff'} female turn />
    </Bedroom>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0) 38%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', lineHeight: 1.08, ...st(18)}}>
      <div style={{fontSize: 100}}>ബെഡിൽ തോർത്ത് ഇട്ടതിന്റെ</div>
      <div style={{fontSize: 132, color: '#ffd166'}}>പേരിൽ വഴക്ക്</div>
    </div>
  </AbsoluteFill>
);
