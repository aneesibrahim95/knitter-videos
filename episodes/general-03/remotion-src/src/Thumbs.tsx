// General 03 thumbnails: three variants from the video's own ink-wash kit
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import '@fontsource/noto-sans-malayalam/800.css';
import '@fontsource/noto-sans-malayalam/900.css';
import {INK, InkDefs, Bust, InkVallam, InkHouse, Lamp} from './ink';
import {Finish} from './kit';
import {Backwater, Room} from './scenes';
import {Couple} from './shotsA';

const HF = '"Noto Sans Malayalam", sans-serif';
const Head: React.FC<{children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties}> = ({children, size, color = '#fff', style}) => (
  <div style={{fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.12, color, WebkitTextStroke: `${Math.round(size / 16)}px #0d1530`, paintOrder: 'stroke fill', textShadow: '0 6px 26px rgba(0,0,0,0.6)', ...style}}>{children}</div>
);
const Slip: React.FC<{children: React.ReactNode; size: number; rot?: number; bg?: string; style?: React.CSSProperties}> = ({children, size, rot = -2, bg = INK.paper, style}) => (
  <div style={{display: 'inline-block', fontFamily: HF, fontWeight: 900, fontSize: size, color: INK.ink, background: bg, padding: `${size * 0.18}px ${size * 0.4}px ${size * 0.06}px`, transform: `rotate(${rot}deg)`, boxShadow: '8px 12px 28px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);
const Defs = () => <svg width={0} height={0} style={{position: 'absolute'}}><InkDefs /></svg>;

// A: the silent dinner table
export const ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Defs />
    <Room cam={{x: -900, y: 40, z: 1.45}} t={1} mood={1} rain={0.8} lamp={1}>
      <Couple t={1} cold={1} />
    </Room>
    <AbsoluteFill style={{background: 'linear-gradient(to right, rgba(8,12,30,0.92) 0%, rgba(8,12,30,0.65) 40%, rgba(8,12,30,0) 62%)'}} />
    <div style={{position: 'absolute', left: 80, top: 150}}>
      <Head size={230} color={INK.amberHot}>വഴക്കല്ല</Head>
      <Slip size={72} rot={-2} style={{marginTop: 30}}>ഡിവോഴ്സിന്റെ ആദ്യ ലക്ഷണം</Slip>
    </div>
    <Finish />
  </AbsoluteFill>
);

// B: split, a fighting boat vs a silent boat
export const ThumbB: React.FC = () => (
  <AbsoluteFill>
    <Defs />
    <AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)'}}>
      <Backwater cam={{x: 0, y: 80, z: 1.1}} t={2} tod="storm" rain={0.8} horizon={520} palms={false}
        mid={<g>
          <InkVallam x={180} y={860} w={600} hull={INK.rust} line={INK.ink} t={0} />
          <Bust x={360} y={845} h={210} fill={INK.ink} dir={1} female arm={0.9} />
          <Bust x={600} y={845} h={225} fill={INK.ink} dir={-1} arm={0.8} />
          <g stroke="#ff5a3c" strokeWidth={9} fill="none">
            <path d="M470,560 l24,-26 l-20,-18 l26,-24" />
            <path d="M520,590 l24,-26 l-20,-18 l26,-24" />
          </g>
        </g>} />
    </AbsoluteFill>
    <AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)'}}>
      <Backwater cam={{x: 0, y: 80, z: 1.1}} t={2} tod="night" horizon={520} palms={false}
        mid={<g>
          <InkVallam x={1140} y={860} w={600} hull={INK.slate} line={INK.ink} t={0} />
          <Bust x={1270} y={845} h={210} fill={INK.ink} dir={-1} female head={0.9} phone={1} />
          <Bust x={1610} y={845} h={225} fill={INK.ink} dir={1} head={0.9} phone={1} />
        </g>} />
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 955, top: 0, width: 10, height: 1080, background: INK.paper}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center'}}>
      <Head size={124}>ആരാണ് പിരിയുക?</Head>
    </div>
    <div style={{position: 'absolute', left: 810, top: 360, width: 300, height: 300, borderRadius: '50%', background: INK.amberHot, border: '10px solid #0d1530', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: HF, fontWeight: 900, fontSize: 220, color: '#0d1530', marginTop: 20}}>?</div>
    </div>
    <div style={{position: 'absolute', left: 140, bottom: 50}}><Slip size={70} rot={-2}>വഴക്ക്</Slip></div>
    <div style={{position: 'absolute', right: 140, bottom: 50}}><Slip size={70} rot={2} bg={INK.mistLight}>നിശ്ശബ്ദത</Slip></div>
    <Finish />
  </AbsoluteFill>
);

// C: the 30,000 headline
export const ThumbC: React.FC = () => (
  <AbsoluteFill>
    <Defs />
    <Backwater cam={{x: -380, y: 40, z: 1.2}} t={2} tod="night" rain={0.7} horizon={600}
      mid={<g>
        <InkHouse x={1000} y={660} w={700} wall={INK.slate} roof={INK.rust} line={INK.ink} />
        <Lamp x={1780} y={600} r={140} t={0} />
      </g>} />
    <AbsoluteFill style={{background: 'linear-gradient(to right, rgba(8,12,30,0.92) 0%, rgba(8,12,30,0.6) 45%, rgba(8,12,30,0) 66%)'}} />
    <div style={{position: 'absolute', left: 80, top: 110}}>
      <Head size={84} color={INK.paper}>കേരളത്തിൽ വർഷം</Head>
      <Head size={250} color={INK.amberHot}>30,000</Head>
      <Head size={110}>ഡിവോഴ്സ്?</Head>
      <Slip size={56} rot={-2} style={{marginTop: 24}}>കണക്കിന് പിന്നിലെ സത്യം</Slip>
    </div>
    <Finish />
  </AbsoluteFill>
);

export const ThumbComps: React.FC = () => (
  <>
    <Composition id="ThumbA" component={ThumbA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="ThumbB" component={ThumbB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="ThumbC" component={ThumbC} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
