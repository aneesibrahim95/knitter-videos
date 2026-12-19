import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
import {Figure, Room} from './k';
import {Z, DubaiRoom, Phone, Suitcase, Crack} from './zones';
const F = '"Noto Sans Malayalam", sans-serif';
const W = 1920, H = 1080;
const T: React.FC<{t: string; size: number; col: string; x: number; y: number; w?: number; center?: boolean}> = ({t, size, col, x, y, w = 16, center}) => (
  <div style={{position: 'absolute', left: center ? x - 1000 : x, width: center ? 2000 : undefined, textAlign: center ? 'center' : 'left', top: y, fontFamily: F, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: col, WebkitTextStroke: `${w}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 30px rgba(0,0,0,0.7)', whiteSpace: 'pre'}}>{t}</div>
);
const Shout: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => {
  const pts: string[] = []; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const r = i % 2 ? 70 : 120; pts.push(`${Math.cos(a) * r * 1.3},${Math.sin(a) * r}`); }
  return (
    <svg width={340 * s} height={280 * s} viewBox="-170 -140 340 280" style={{position: 'absolute', left: x - 170 * s, top: y - 140 * s, transform: flip ? 'scaleX(-1)' : undefined}}>
      <polygon points={pts.join(' ')} fill="#ff2d2d" stroke="#fff" strokeWidth={8} />
      <text x={0} y={30} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill="#fff" transform={flip ? 'scale(-1,1)' : undefined}>!!</text>
    </svg>
  );
};
export const ThumbC: React.FC = () => {
  const split = 0.36 * W;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* right: Kerala home, the fight */}
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${split}px)`}}>
        <Room mood="warm" zoom={1.0}>
          <AbsoluteFill style={{background: 'radial-gradient(circle at 65% 55%, rgba(255,150,60,0.35), rgba(0,0,0,0) 60%)'}} />
          <Suitcase x={900} y={900} s={1.25} col="#120a06" />
          <Figure x={1170} y={900} s={1.25} rim={Z.dxb} armUp lean={8} />
          <Figure x={1640} y={900} s={1.25} rim={Z.ker} female flip lean={-8} />
          <Shout x={1330} y={330} s={0.8} />
          <Shout x={1560} y={300} s={0.8} flip />
          <div style={{position: 'absolute', left: 800, top: 620, width: 200, height: 300, borderRadius: '50%', border: '10px solid #ff2d2d', boxShadow: '0 0 20px #ff2d2d'}} />
        </Room>
      </AbsoluteFill>
      {/* left: Dubai room, the loving call */}
      <AbsoluteFill style={{clipPath: `inset(0 ${W - split}px 0 0)`}}>
        <DubaiRoom t={0.3}>
          <div style={{position: 'absolute', left: 120, top: 150, width: 440, height: 760, borderRadius: 60, background: '#05070d', border: '10px solid #2a3448', boxShadow: '0 0 120px rgba(79,195,255,0.55)', transform: 'rotate(-6deg)'}}>
            <div style={{position: 'absolute', inset: 18, borderRadius: 44, background: 'linear-gradient(180deg, #ff9a6a, #ff5a8a 55%, #7a3aa8)', overflow: 'hidden'}}>
              <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 54, color: '#fff'}}>ഭാര്യ ❤</div>
              <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, fontSize: 40, color: '#fff'}}>02:14:35</div>
              <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center', fontSize: 230, color: '#fff', lineHeight: 1}}>♥</div>
              {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 40 + i * 70, top: 520 - (i % 2) * 40, fontSize: 50, color: '#fff', opacity: 0.8}}>♥</div>)}
              <div style={{position: 'absolute', bottom: 40, left: 145, width: 110, height: 110, borderRadius: 55, background: '#ff3b30'}} />
            </div>
          </div>
        </DubaiRoom>
      </AbsoluteFill>
      <Crack x={split} p={1} />
      <div style={{position: 'absolute', left: split - 4, top: 0, width: 8, height: H, background: '#fff', boxShadow: '0 0 40px #fff'}} />
      {/* labels */}
      <div style={{position: 'absolute', left: 40, top: 40, padding: '8px 26px 0', background: Z.dxb, fontFamily: F, fontWeight: 900, fontSize: 58, color: '#000', borderRadius: 10}}>ഫോണിൽ ❤</div>
      <div style={{position: 'absolute', left: split + 40, top: 40, padding: '8px 26px 0', background: '#ff2d2d', fontFamily: F, fontWeight: 900, fontSize: 58, color: '#fff', borderRadius: 10}}>ലീവിന് വന്നപ്പോൾ</div>
      {/* headline */}
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.0) 28%)'}} />
      <T t="ഒരാഴ്ച കൊണ്ട് ഇങ്ങനെയായി!" size={98} col="#ffe600" x={W / 2} y={880} center w={16} />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="ThumbC" component={ThumbC} width={1920} height={1080} fps={30} durationInFrames={1} />);
