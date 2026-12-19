import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BigHouse, Report, Row} from './house';
import {heavy} from './k';
const INK = '#0b0b10';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.8)`});
const rows: Row[] = [['ഷുഗർ', 'നോർമൽ ✓', 'ok'], ['ബിപി', 'നോർമൽ ✓', 'ok'], ['കൊളസ്ട്രോൾ', 'നോർമൽ ✓', 'ok'], ['ഇത് ???', '', 'lit']];
export const ThumbS01: React.FC<{line: string; hi: string}> = ({line, hi}) => (
  <AbsoluteFill>
    <BigHouse t={0} lit={[0, 0, 0, 1, 0, 1]} people={[3, 5]} zoom={1.3} ox={30} oy={92} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.55), rgba(0,0,0,0) 45%)'}} />
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'rotate(-4deg)', transformOrigin: '0 0'}}>
      <Report rows={rows} x={500} y={340} s={1.12} glow={1} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', fontSize: 128, lineHeight: 1.1, ...st(18)}}>
      {line} <span style={{color: '#ff5a5a'}}>{hi}</span>
    </div>
  </AbsoluteFill>
);
