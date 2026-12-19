import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Figure, HC, INK, heavy, rnd} from './k';
const TW = 1920, TH = 1080;
const T: React.FC<{size: number; col: string; children: React.ReactNode; style?: React.CSSProperties; sw?: number}> = ({size, col, children, style, sw}) => (
  <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.08, color: col, whiteSpace: 'nowrap', WebkitTextStroke: `${sw ?? Math.round(size / 6)}px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);
const Burst: React.FC<{cx: number; cy: number; c1: string; c2: string}> = ({cx, cy, c1, c2}) => (
  <svg width={TW} height={TH} style={{position: 'absolute'}}>
    <rect width={TW} height={TH} fill={c1} />
    {Array.from({length: 28}).map((_, i) => { const a = (i / 28) * Math.PI * 2, b = ((i + 0.5) / 28) * Math.PI * 2, R = 2600;
      return <path key={i} d={`M${cx} ${cy} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R} L${cx + Math.cos(b) * R} ${cy + Math.sin(b) * R} Z`} fill={c2} opacity={i % 2 ? 0 : 0.5} />; })}
  </svg>
);
const Arrow: React.FC<{d: string; col?: string}> = ({d, col = '#e8141c'}) => (
  <svg width={TW} height={TH} style={{position: 'absolute'}}>
    <defs><marker id="ah" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5 Z" fill={col} /></marker></defs>
    <path d={d} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d={d} stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" markerEnd="url(#ah)" />
  </svg>
);
// E: huge 4 + couple + red-circled sneer
export const TE: React.FC = () => (
  <AbsoluteFill>
    <Burst cx={1400} cy={560} c1="#ffd21a" c2="#ffe97a" />
    <div style={{position: 'absolute', left: 40, top: 150}}><T size={720} col="#e8141c" sw={36} style={{lineHeight: 0.9}}>4</T></div>
    <div style={{position: 'absolute', left: 470, top: 70}}>
      <T size={112} col="#ffffff">ഡിവോഴ്സിന്</T>
      <T size={112} col="#ffffff">മുമ്പ് കാണുന്ന</T>
      <T size={132} col={HC.yellow} style={{WebkitTextStroke: `22px ${INK}`}}>ലക്ഷണങ്ങൾ</T>
    </div>
    <Figure x={1060} y={1160} s={1.25} rim="#ffffff" female />
    <Figure x={1720} y={1160} s={1.35} rim="#ffffff" flip armUp />
    <div style={{position: 'absolute', left: 1390, top: 640, transform: 'translate(-50%,-50%) rotate(-5deg)', background: HC.con, border: `8px solid ${INK}`, borderRadius: 12, padding: '14px 34px 2px', fontFamily: heavy, fontWeight: 900, fontSize: 86, color: INK, whiteSpace: 'nowrap', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>ഓ, തുടങ്ങി!</div>
    <svg width={TW} height={TH} style={{position: 'absolute'}}><ellipse cx={1390} cy={645} rx={300} ry={120} fill="none" stroke="#e8141c" strokeWidth={20} transform="rotate(-6 1390 645)" /></svg>
  </AbsoluteFill>
);
// F: the 94% claim, is it true?
export const TF: React.FC = () => (
  <AbsoluteFill>
    <Burst cx={700} cy={600} c1="#1b3aa8" c2="#2e57d6" />
    <div style={{position: 'absolute', left: 60, top: 40}}><T size={104} col="#ffffff">ഡിവോഴ്സ് മുൻകൂട്ടി അറിയാം?</T></div>
    <div style={{position: 'absolute', left: 60, top: 210}}><T size={500} col={HC.yellow} sw={30} style={{lineHeight: 1}}>94%</T></div>
    <div style={{position: 'absolute', left: 420, top: 760, transform: 'rotate(-8deg)', border: '16px solid #e8141c', borderRadius: 18, padding: '10px 40px 0', background: '#fff', fontFamily: heavy, fontWeight: 900, fontSize: 130, color: '#e8141c', boxShadow: '0 20px 40px rgba(0,0,0,0.45)'}}>സത്യമോ?</div>
    <Figure x={1420} y={1140} s={1.3} rim={HC.yellow} female flip turn />
    <Figure x={1760} y={1140} s={1.3} rim={HC.yellow} flip />
  </AbsoluteFill>
);
export const ThumbComps2: React.FC = () => (
  <>
    <Composition id="TE" component={TE} durationInFrames={1} fps={30} width={TW} height={TH} />
    <Composition id="TF" component={TF} durationInFrames={1} fps={30} width={TW} height={TH} />
  </>
);
