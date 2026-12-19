import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {heavy, rnd} from './words';

const TW = 1280, TH = 720;
const INK = '#120a0a';
// head + shoulders profile facing LEFT, 600x800 box
const MALE = 'M330 86 C250 84 188 136 180 216 C178 246 172 262 160 282 L130 344 C126 352 134 358 150 362 C150 372 140 382 146 392 C140 402 146 412 158 416 C150 432 150 452 172 472 C192 490 232 494 252 502 L262 600 C230 640 120 690 40 800 L600 800 L600 712 C520 650 472 604 452 522 C472 452 484 380 474 300 C470 200 430 96 330 86 Z';
const FEMALE = 'M330 96 C252 94 192 144 184 222 C182 250 176 266 164 284 L138 340 C134 348 142 354 156 358 C156 368 148 376 152 386 C148 396 154 404 164 408 C158 424 160 442 178 460 C196 476 230 482 248 490 L256 600 C226 640 130 690 60 800 L600 800 L600 700 C540 660 500 620 482 560 C520 520 560 440 560 360 C560 250 520 150 450 120 C420 104 378 96 330 96 Z';

const Bokeh: React.FC<{col: string; n?: number; seed?: number}> = ({col, n = 14, seed = 3}) => (
  <>{Array.from({length: n}).map((_, i) => { const r = 20 + rnd(seed + i) * 60; return (
    <div key={i} style={{position: 'absolute', left: rnd(seed + i * 2) * TW, top: rnd(seed + i * 5) * TH, width: r * 2, height: r * 2, marginLeft: -r, marginTop: -r, borderRadius: '50%', background: col, opacity: 0.08 + rnd(i * 9) * 0.14, filter: 'blur(6px)'}} />); })}</>
);
const Head: React.FC<{d: string; x: number; y: number; s: number; rot: number; rim: string; flip?: boolean}> = ({d, x, y, s, rot, rim, flip}) => (
  <svg width={600 * s} height={800 * s} viewBox="0 0 600 800" style={{position: 'absolute', left: x, top: y, transform: `${flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg)`, transformOrigin: '50% 80%', filter: `drop-shadow(${flip ? 7 : -7}px -3px 0 ${rim}) drop-shadow(0 0 40px ${rim}aa)`}}>
    <path d={d} fill={INK} />{d === FEMALE && <circle cx={548} cy={236} r={62} fill={INK} />}
  </svg>
);
const T: React.FC<{size: number; col: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size, col, children, style}) => (
  <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.12, color: col, whiteSpace: 'nowrap', WebkitTextStroke: `${Math.round(size / 7)}px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 28px rgba(0,0,0,0.6)', ...style}}>{children}</div>
);
const Slab: React.FC<{size: number; bg: string; rot: number; children: React.ReactNode; crack?: boolean}> = ({size, bg, rot, children, crack}) => (
  <div style={{display: 'inline-block', position: 'relative', transform: `rotate(${rot}deg)`, background: bg, padding: `${size * 0.1}px ${size * 0.28}px 0`, borderRadius: 8, boxShadow: `0 20px 40px rgba(0,0,0,0.5), 0 0 70px ${bg}88`}}>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.22, color: INK, whiteSpace: 'nowrap'}}>{children}</div>
    {crack && <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M72 0 L76 34 L68 55 L80 78 L74 100 M76 34 L90 44" stroke={INK} fill="none" vectorEffect="non-scaling-stroke" style={{strokeWidth: 6}} /></svg>}
  </div>
);
const Streaks: React.FC<{y: number; col: string}> = ({y, col}) => (
  <svg width={TW} height={TH} style={{position: 'absolute'}}>{Array.from({length: 8}).map((_, i) => (
    <line key={i} x1={20} y1={y + (rnd(i + 4) - 0.5) * 220} x2={140 + rnd(i) * 160} y2={y + (rnd(i + 4) - 0.5) * 220} stroke={col} strokeOpacity={0.35 + rnd(i * 3) * 0.4} strokeWidth={6 + rnd(i * 7) * 8} strokeLinecap="round" />))}</svg>
);
const Vig = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55) 100%)'}} />;

// A: the sentence that starts the fight hits him
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(115deg, #2b3f8f 0%, #3a2a7a 45%, #7a2a3a 100%)', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 78% 35%, rgba(255,140,90,0.55), rgba(0,0,0,0) 45%)'}} />
    <Bokeh col="#ffd0a0" />
    <Head d={MALE} x={760} y={40} s={0.95} rot={10} rim="#ff9a5a" />
    <Streaks y={360} col="#ff5a36" />
    <div style={{position: 'absolute', left: 60, top: 70}}>
      <T size={78} col="#ffe14d">നിങ്ങൾ</T>
    </div>
    <div style={{position: 'absolute', left: 70, top: 175}}><Slab size={128} bg="#ff5a36" rot={-5}>എപ്പോഴും</Slab></div>
    <div style={{position: 'absolute', left: 110, top: 380}}><Slab size={128} bg="#ff5a36" rot={3}>ഇങ്ങനെയാ!</Slab></div>
    <Vig />
  </AbsoluteFill>
);

// B: the "joke" line (contempt), she lowers her head
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(245deg, #10606a 0%, #1d3f6e 50%, #4a2766 100%)', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 22% 30%, rgba(255,200,120,0.5), rgba(0,0,0,0) 45%)'}} />
    <Bokeh col="#d8ff9a" seed={11} />
    <Head d={FEMALE} x={-60} y={90} s={0.88} rot={12} rim="#ffc46b" flip />
    <div style={{position: 'absolute', right: 70, top: 120, textAlign: 'right'}}>
      <T size={74} col="#ffe14d">ഇത് തമാശയല്ല</T>
    </div>
    <div style={{position: 'absolute', right: 40, top: 280}}><Slab size={124} bg="#c6f03a" rot={-4}>ഓ, തുടങ്ങി!</Slab></div>
    <Vig />
  </AbsoluteFill>
);

export const ThumbComps: React.FC = () => (
  <>
    <Composition id="TA" component={ThumbA} durationInFrames={1} fps={30} width={TW} height={TH} />
    <Composition id="TB" component={ThumbB} durationInFrames={1} fps={30} width={TW} height={TH} />
  </>
);
