import React from 'react';
import {AbsoluteFill, Img, staticFile, Composition, registerRoot} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
const F = '"Noto Sans Malayalam", sans-serif';
const stroke = (w: number) => `${w}px #000`;
const T: React.FC<{t: string; size: number; col: string; x: number; y: number; w?: number}> = ({t, size, col, x, y, w = 14}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: F, fontWeight: 900, fontSize: size, lineHeight: 1.18, color: col, WebkitTextStroke: stroke(w), paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.6)', whiteSpace: 'pre'}}>{t}</div>
);
const Tag: React.FC<{t: string; x: number; y: number; size?: number}> = ({t, x, y, size = 58}) => (
  <div style={{position: 'absolute', left: x, top: y, padding: '10px 28px 0', background: '#e8211b', color: '#fff', fontFamily: F, fontWeight: 900, fontSize: size, borderRadius: 10, transform: 'rotate(-2deg)', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>{t}</div>
);
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Img src={staticFile('thumbA.png')} style={{position: 'absolute', width: 2140, height: 1204, left: -60, top: -40}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(10,6,4,0.78) 0%, rgba(10,6,4,0.55) 38%, rgba(0,0,0,0) 58%)'}} />
    <T t={'ലീവിന് വന്നിട്ട്\nഒരാഴ്ച'} size={92} col="#ffd400" x={70} y={175} w={12} />
    <T t={'എന്നും\nവഴക്ക്!'} size={210} col="#fff" x={60} y={400} w={18} />
    <Tag t="ഗൾഫ് ഭർത്താവ്" x={80} y={70} size={46} />
  </AbsoluteFill>
);
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Img src={staticFile('thumbB.png')} style={{position: 'absolute', width: 2160, height: 1215, left: -60, top: -30}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,4,8,0.8) 0%, rgba(5,4,8,0.5) 40%, rgba(0,0,0,0) 60%)'}} />
    <T t={'ഫോണിൽ\nഇങ്ങനെ\nഅല്ലായിരുന്നല്ലോ!'} size={124} col="#fff" x={56} y={200} w={14} />
  </AbsoluteFill>
);
registerRoot(() => (<>
  <Composition id="ThumbA" component={ThumbA} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ThumbB" component={ThumbB} width={1920} height={1080} fps={30} durationInFrames={1} />
</>));
