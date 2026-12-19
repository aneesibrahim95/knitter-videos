import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Room, Figure, HC, INK, heavy, rnd} from './k';

const TW = 1920, TH = 1080; // rendered at 1920x1080, exported 1280x720 + 4K
const T: React.FC<{size: number; col: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size, col, children, style}) => (
  <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: col, whiteSpace: 'nowrap', WebkitTextStroke: `${Math.round(size / 6)}px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.6)', ...style}}>{children}</div>
);
const S: React.FC<{text: string; x: number; y: number; size: number; col: string; rot: number}> = ({text, x, y, size, col, rot}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg)`, fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.22, padding: `${size * 0.1}px ${size * 0.3}px 0`, background: col, color: INK, borderRadius: 10, whiteSpace: 'nowrap', border: `6px solid ${INK}`, boxShadow: `0 22px 44px rgba(0,0,0,0.55), 0 0 80px ${col}88`}}>{text}</div>
);
const Streak: React.FC<{x: number; y: number; dir: number; col: string; seed: number}> = ({x, y, dir, col, seed}) => (
  <svg width={TW} height={TH} style={{position: 'absolute'}}>{Array.from({length: 6}).map((_, i) => { const o = (rnd(seed + i) - 0.5) * 80; return <line key={i} x1={x} y1={y + o} x2={x + dir * (120 + rnd(seed * 3 + i) * 160)} y2={y + o} stroke={col} strokeWidth={8 + rnd(i) * 8} strokeOpacity={0.55} strokeLinecap="round" />; })}</svg>
);

// A: the four habits as four sentences flying in one living room
export const TA: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Room mood="dusk" lamp={1.3} zoom={1.0}>
      <Figure x={250} y={1180} s={1.75} rim={HC.crit} female armUp />
      <Figure x={1690} y={1180} s={1.75} rim={HC.def} flip armUp />
    </Room>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.25))'}} />
    <Streak x={640} y={420} dir={-1} col={HC.crit} seed={1} />
    <Streak x={1290} y={560} dir={1} col={HC.def} seed={5} />
    <S text="എപ്പോഴും ഇങ്ങനെ!" x={870} y={430} size={104} col={HC.crit} rot={-6} />
    <S text="ഞാനല്ല, നീയാ!" x={1070} y={600} size={100} col={HC.def} rot={4} />
    <S text="ഓ, തുടങ്ങി" x={810} y={770} size={104} col={HC.con} rot={-3} />
    <S text="..." x={1230} y={890} size={100} col={HC.stone} rot={5} />
    <div style={{position: 'absolute', left: 0, width: TW, top: 40, textAlign: 'center'}}>
      <T size={128} col={HC.yellow}>വീട്ടിൽ ഇതിൽ ഏതുണ്ട്?</T>
    </div>
  </AbsoluteFill>
);

// B: the wall of silence between them
const bricks = ['ഓ', 'ശരി', 'വേണ്ട', 'ഹും', '...', 'മതി'];
export const TB: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Room mood="cold" lamp={0.9}>
      <Figure x={330} y={1150} s={1.6} rim={HC.warm} female turn flip />
      <Figure x={1600} y={1150} s={1.6} rim={HC.def} flip />
    </Room>
    <div style={{position: 'absolute', left: 690, top: 470, width: 540, display: 'flex', flexWrap: 'wrap', gap: 10}}>
      {bricks.map((b, i) => <div key={i} style={{flex: '1 0 240px', height: 160, background: `hsl(210,8%,${54 + rnd(i * 3) * 14}%)`, borderRadius: 6, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 72, color: INK}}>{b}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, width: TW, top: 40, textAlign: 'center'}}>
      <T size={130} col="#ffffff">രണ്ട് ദിവസം</T>
      <T size={150} col={HC.yellow} style={{marginTop: -10}}>മിണ്ടിയില്ല</T>
    </div>
  </AbsoluteFill>
);
export const ThumbComps: React.FC = () => (
  <>
    <Composition id="TA" component={TA} durationInFrames={1} fps={30} width={TW} height={TH} />
    <Composition id="TB" component={TB} durationInFrames={1} fps={30} width={TW} height={TH} />
  </>
);
