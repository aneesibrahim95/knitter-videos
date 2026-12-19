import React from 'react';
import {AbsoluteFill, Composition, Img, staticFile} from 'remotion';
import {heavy} from './k';
const INK = '#0b0b0b';
const T: React.FC<{children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties}> = ({children, size, color = '#fff', style}) => (
  <div style={{position: 'absolute', fontFamily: heavy, fontWeight: 900, fontSize: size, lineHeight: 1.08, color, whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 5.5)}px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.7)', ...style}}>{children}</div>
);
// image 2720x1530 shown at 1.07x of 1920 wide (crops Gemini mark bottom-right)
const S = 1.07;
const TG: React.FC = () => (
  <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Img src={staticFile('ai/couple.jpg')} style={{position: 'absolute', width: 1920 * S, height: 1080 * S, left: 0, top: -30, filter: 'saturate(1.12) contrast(1.08)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 26%, rgba(0,0,0,0) 45%)'}} />
    {/* red ring on his smirk */}
    <div style={{position: 'absolute', left: 1235, top: 150, width: 380, height: 420, border: '14px solid #e8141c', borderRadius: '50%', boxShadow: '0 0 0 5px #0b0b0b, 0 10px 30px rgba(0,0,0,0.5)'}} />
    {/* speech bubble */}
    <div style={{position: 'absolute', left: 520, top: 30, background: '#fff', border: `8px solid ${INK}`, borderRadius: 40, padding: '18px 44px 4px', boxShadow: '0 16px 36px rgba(0,0,0,0.5)', fontFamily: heavy, fontWeight: 900, fontSize: 104, color: INK, whiteSpace: 'nowrap', transform: 'rotate(-3deg)'}}>ഓ, തുടങ്ങി!</div>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
      <path d="M1100 150 L1250 290 L1060 190 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    </svg>
    <T size={110} style={{left: 50, top: 745}}>ഈ ചിരി</T>
    <T size={150} color="#ffde00" style={{left: 40, top: 865}}>സൂക്ഷിക്കണം!</T>
  </AbsoluteFill>
);
export const ThumbComps3: React.FC = () => <Composition id="TG" component={TG} width={1920} height={1080} durationInFrames={1} fps={30} />;
