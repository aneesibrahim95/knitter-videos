import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
import {Figure, Room} from './k';
import {Z, Suitcase} from './zones';
const F = '"Noto Sans Malayalam", sans-serif';
const W = 1920;
const T: React.FC<{t: string; size: number; col: string; y: number; w?: number}> = ({t, size, col, y, w = 16}) => (
  <div style={{position: 'absolute', left: 0, width: W, textAlign: 'center', top: y, fontFamily: F, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: col, WebkitTextStroke: `${w}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 30px rgba(0,0,0,0.7)', whiteSpace: 'pre'}}>{t}</div>
);
const Shout: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const pts: string[] = []; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const r = i % 2 ? 70 : 120; pts.push(`${Math.cos(a) * r * 1.3},${Math.sin(a) * r}`); }
  return (<svg width={340 * s} height={280 * s} viewBox="-170 -140 340 280" style={{position: 'absolute', left: x - 170 * s, top: y - 140 * s}}>
    <polygon points={pts.join(' ')} fill="#ff2d2d" stroke="#fff" strokeWidth={8} /><text x={0} y={32} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill="#fff">!!</text></svg>);
};
const Pill: React.FC<{t: string; x: number; y: number; bg: string; ink: string}> = ({t, x, y, bg, ink}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,0)', padding: '8px 30px 0', background: bg, color: ink, fontFamily: F, fontWeight: 900, fontSize: 64, borderRadius: 12, border: '5px solid #000', boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}}>{t}</div>
);
export const ThumbD: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{background: `linear-gradient(90deg, #0a2a55 0%, #0a2a55 50%, #5a2408 50%, #5a2408 100%)`}} />
    <AbsoluteFill style={{opacity: 0.55}}><Room mood="warm" bare /></AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 25% 55%, rgba(79,195,255,0.45), rgba(0,0,0,0) 45%), radial-gradient(circle at 75% 55%, rgba(255,160,60,0.5), rgba(0,0,0,0) 45%)'}} />
    <div style={{position: 'absolute', left: W / 2 - 5, top: 0, width: 10, height: 1080, background: '#fff', boxShadow: '0 0 40px #fff'}} />
    <Suitcase x={300} y={930} s={1.3} col="#06101f" />
    <Figure x={640} y={960} s={1.3} rim={Z.dxb} armUp lean={6} />
    <Figure x={1300} y={960} s={1.3} rim={Z.ker} female flip lean={-6} />
    <Shout x={820} y={330} s={0.75} /><Shout x={1130} y={310} s={0.75} />
    <div style={{position: 'absolute', left: 840, top: 360, width: 240, height: 180, fontFamily: F, fontWeight: 900, fontSize: 170, color: '#ffe600', WebkitTextStroke: '12px #000', paintOrder: 'stroke fill', textAlign: 'center', lineHeight: 1}}>VS</div>
    <Pill t="ഭർത്താവ്" x={560} y={190} bg={Z.dxb} ink="#000" />
    <Pill t="ഭാര്യ" x={1390} y={190} bg={Z.ker} ink="#000" />
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0) 34%)'}} />
    <T t="ലീവിന് വന്ന ഭർത്താവും ഭാര്യയും തമ്മിൽ" size={62} col="#ffe600" y={770} w={12} />
    <T t="തെറ്റ് ആരുടെ ഭാഗത്ത്?" size={124} col="#fff" y={860} w={18} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="ThumbD" component={ThumbD} width={1920} height={1080} fps={30} durationInFrames={1} />);
