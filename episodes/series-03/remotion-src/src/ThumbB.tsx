import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SeriesBadge, heavy} from './kit';
const stroke = (w: number) => ({WebkitTextStroke: `${w}px #0b1a20`, paintOrder: 'stroke' as const, textShadow: `0 ${w}px 0 #0b1a20, 0 0 30px rgba(0,0,0,0.6)`});
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{background: '#06121a'}}>
    <Img src={staticFile('ai/face1.png')} style={{position: 'absolute', left: 60, top: -20, width: 1330, height: 748, filter: 'brightness(1.15) contrast(1.08) saturate(1.1)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(4,14,20,0.85) 0%, rgba(4,14,20,0.55) 35%, rgba(4,14,20,0) 55%)'}} />
    {/* text */}
    <div style={{position: 'absolute', left: 40, top: 34}}>
      <div style={{display: 'inline-block', background: '#ffd23f', padding: '6px 22px 0', borderRadius: 10, fontFamily: heavy, fontWeight: 900, fontSize: 54, color: '#0b1a20', transform: 'rotate(-2deg)', boxShadow: '0 6px 0 #0b1a20'}}>ഒരു 'ഓക്കെ' മാത്രം</div>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 128, color: '#fff', lineHeight: 1.12, marginTop: 14, ...stroke(7)}}>ഉറക്കം</div>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 128, color: '#fff', lineHeight: 1.12, ...stroke(7)}}>പോയി!</div>
    </div>
    {/* chat bubble */}
    <div style={{position: 'absolute', left: 70, top: 500, transform: 'rotate(-4deg)'}}>
      <div style={{position: 'relative', padding: '10px 30px 8px 34px', borderRadius: 26, background: '#ffffff', fontFamily: 'sans-serif', fontWeight: 800, fontSize: 92, color: '#111', boxShadow: '0 12px 30px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', gap: 18}}>
        Ok
        <span style={{fontSize: 26, fontWeight: 600, color: '#667', marginBottom: 14}}>11:47 pm <span style={{color: '#34b7f1', fontWeight: 900}}>✓✓</span></span>
      </div>
      <div style={{position: 'absolute', left: -26, top: -24, width: 360, height: 170, borderRadius: '50%', border: '9px solid #ff2a2a', transform: 'rotate(3deg)', boxShadow: '0 0 18px rgba(255,42,42,0.6)'}} />
    </div>
    {/* arrow from bubble to face */}
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M420 560 Q 520 520 590 470" stroke="#ff2a2a" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M560 455 L 600 462 L 590 500" stroke="#ff2a2a" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', right: 26, top: 22}}><SeriesBadge scale={0.42} /></div>
  </AbsoluteFill>
);
