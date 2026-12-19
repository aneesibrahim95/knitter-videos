import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SeriesBadge, heavy, font, C} from './kit';
const Lines: React.FC<{y: number; n: number; w: number}> = ({y, n, w}) => (
  <>{Array.from({length: n}).map((_, i) => <div key={i} style={{position: 'absolute', left: 26, top: y + i * 26, width: i === n - 1 ? w * 0.55 : w, height: 9, borderRadius: 5, background: 'rgba(14,42,51,0.35)'}} />)}</>
);
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 28% 45%, #3f8f9c 0%, #1d5866 55%, #133f4c 100%)'}}>
    {/* phone */}
    <div style={{position: 'absolute', left: 70, top: 40, width: 430, height: 760, borderRadius: 58, background: '#0e2a33', transform: 'rotate(-7deg)', boxShadow: '0 0 90px rgba(191,233,255,0.55), 0 30px 60px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 18, top: 22, right: 18, bottom: 22, borderRadius: 40, background: '#eaf6ff', overflow: 'hidden'}}>
        <div style={{height: 84, background: '#1f6f5c', display: 'flex', alignItems: 'center', paddingLeft: 24, gap: 16}}>
          <div style={{width: 50, height: 50, borderRadius: 25, background: '#d3dfdd', border: '3px solid #fff'}} />
          <div style={{width: 120, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.8)'}} />
        </div>
        <div style={{position: 'absolute', right: 18, top: 110, width: 300, height: 190, borderRadius: 22, background: '#d4f5c9', border: '3px solid #0e2a33'}}>
          <Lines y={30} n={5} w={240} />
          <div style={{position: 'absolute', right: 16, bottom: 10, color: '#3a8ee6', fontSize: 26, fontWeight: 900, fontFamily: 'sans-serif'}}>✓✓</div>
        </div>
        <div style={{position: 'absolute', left: 18, top: 340, padding: '14px 34px 4px', borderRadius: 26, background: '#fff', border: '4px solid #0e2a33', fontFamily: heavy, fontWeight: 900, fontSize: 74, color: '#0e2a33', lineHeight: 1.25, boxShadow: '0 0 0 10px rgba(240,161,10,0.9)'}}>ഓക്കെ</div>
      </div>
    </div>
    {/* text */}
    <div style={{position: 'absolute', left: 545, top: 110, width: 720}}>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 58, color: '#ffd23f', WebkitTextStroke: '3px #0e2a33', paintOrder: 'stroke', textShadow: '0 4px 0 #0e2a33'}}>മറുപടി വെറും 'ഓക്കെ'</div>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 90, color: '#fff', WebkitTextStroke: '6px #0e2a33', paintOrder: 'stroke', textShadow: '0 6px 0 #0e2a33', marginTop: 4, lineHeight: 1.15}}>എന്നോട്</div>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 90, color: '#fff', WebkitTextStroke: '6px #0e2a33', paintOrder: 'stroke', textShadow: '0 6px 0 #0e2a33', lineHeight: 1.15}}>ദേഷ്യമാണോ?</div>
    </div>
    <div style={{position: 'absolute', left: 30, bottom: 24}}><SeriesBadge scale={0.55} /></div>
  </AbsoluteFill>
);
