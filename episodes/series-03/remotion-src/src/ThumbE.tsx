import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SeriesBadge, heavy} from './kit';
const INK = '#111417';
const EMO = '"Noto Color Emoji"';
const Saree: React.FC<{c: string; b: string}> = ({c, b}) => (
  <div style={{width: 150, height: 200, borderRadius: 12, background: `linear-gradient(160deg, ${c} 0%, ${c} 55%, ${b} 56%, ${b} 64%, ${c} 65%)`, border: '4px solid #fff', boxShadow: '0 3px 8px rgba(0,0,0,0.25)', position: 'relative', overflow: 'hidden'}}>
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 30 + i * 34, top: -10, width: 8, height: 240, background: 'rgba(0,0,0,0.12)', transform: 'rotate(12deg)'}} />)}
  </div>
);
const Time: React.FC<{t: string; ticks?: boolean}> = ({t, ticks}) => (
  <span style={{fontFamily: 'sans-serif', fontSize: 28, color: '#667781', marginLeft: 16}}>{t}{ticks && <span style={{color: '#34b7f1', fontWeight: 900}}> ✓✓</span>}</span>
);
export const ThumbE: React.FC = () => (
  <AbsoluteFill style={{background: '#0d2a8a'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <radialGradient id="pk" cx="25%" cy="50%" r="70%"><stop offset="0%" stopColor="#ff4fa0" /><stop offset="100%" stopColor="#b0105a" /></radialGradient>
        <radialGradient id="bl" cx="78%" cy="45%" r="65%"><stop offset="0%" stopColor="#2f6bff" /><stop offset="100%" stopColor="#0a1f6e" /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#bl)" />
      {Array.from({length: 18}).map((_, i) => { const a = (i / 18) * Math.PI * 2; return <path key={i} d={`M1400 440 L ${1400 + Math.cos(a) * 1600} ${440 + Math.sin(a) * 1600} L ${1400 + Math.cos(a + 0.09) * 1600} ${440 + Math.sin(a + 0.09) * 1600} Z`} fill="#ffffff" opacity={0.07} />; })}
      <path d="M0 0 L 1010 0 L 930 230 L 1040 330 L 900 560 L 1010 660 L 860 1080 L 0 1080 Z" fill="url(#pk)" />
      <path d="M1010 0 L 930 230 L 1040 330 L 900 560 L 1010 660 L 860 1080" fill="none" stroke="#ffe600" strokeWidth={16} strokeLinejoin="miter" />
      <text x={60} y={1050} fontSize={520} fontWeight={900} fill="#fff" opacity={0.13} fontFamily="sans-serif">♀</text>
      <text x={1460} y={1060} fontSize={560} fontWeight={900} fill="#fff" opacity={0.12} fontFamily="sans-serif">♂</text>
    </svg>
    {/* phone */}
    <div style={{position: 'absolute', left: 70, top: -70, width: 820, height: 1240, borderRadius: 80, background: INK, transform: 'rotate(-5deg)', boxShadow: '0 40px 80px rgba(80,40,0,0.45)'}}>
      <div style={{position: 'absolute', inset: 22, borderRadius: 62, overflow: 'hidden', background: '#efe7dd'}}>
        <div style={{height: 190, background: '#075e54', display: 'flex', alignItems: 'flex-end', padding: '0 34px 26px', gap: 24}}>
          <div style={{width: 86, height: 86, borderRadius: 43, background: '#9fb6b2', border: '4px solid #fff'}} />
          <div style={{fontFamily: 'sans-serif', color: '#fff'}}>
            <div style={{fontSize: 46, fontWeight: 700}}>Rahul <span style={{fontFamily: EMO}}>❤️</span></div>
            <div style={{fontSize: 28, opacity: 0.85}}>last seen today at 1:12 pm</div>
          </div>
        </div>
        {/* her message: three saree photos */}
        <div style={{position: 'absolute', right: 26, top: 230, background: '#d9fdd3', borderRadius: 26, padding: '16px 16px 22px', boxShadow: '0 2px 3px rgba(0,0,0,0.15)'}}>
          <div style={{display: 'flex', gap: 10}}><Saree c="#1f4fa8" b="#e7b64a" /><Saree c="#b3202a" b="#e7b64a" /><Saree c="#2f7d4f" b="#e7b64a" /></div>
          <div style={{fontFamily: heavy, fontWeight: 700, fontSize: 44, color: INK, marginTop: 10, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
            <span>ഏതാ നല്ലത്? <span style={{fontFamily: EMO}}>😍</span></span><Time t="1:05 pm" ticks />
          </div>
        </div>
        {/* his reply */}
        <div style={{position: 'absolute', left: 30, top: 600, background: '#fff', borderRadius: 30, padding: '6px 30px 10px 40px', boxShadow: '0 2px 3px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'flex-end'}}>
          <span style={{fontFamily: 'sans-serif', fontWeight: 800, fontSize: 150, color: INK, lineHeight: 1.1}}>Ok</span><Time t="1:12 pm" />
        </div>
        {/* blurred next message */}
        <div style={{position: 'absolute', left: 30, top: 830, width: 560, background: '#fff', borderRadius: 26, padding: '24px 30px', filter: 'blur(9px)'}}>
          <div style={{fontFamily: heavy, fontSize: 44, color: INK, lineHeight: 1.4}}>സോറി, ഇപ്പോഴാണ് ഫോട്ടോ കണ്ടത്…</div>
        </div>
        <div style={{position: 'absolute', left: 250, top: 836, width: 130, height: 130, borderRadius: 65, background: '#ff2a2a', border: '7px solid #fff', boxShadow: '0 6px 18px rgba(0,0,0,0.35)', color: '#fff', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 100, lineHeight: '118px', textAlign: 'center'}}>?</div>
      </div>
    </div>
    {/* red ring on Ok */}
    <div style={{position: 'absolute', left: 95, top: 535, width: 470, height: 250, borderRadius: '50%', border: '14px solid #ff2a2a', transform: 'rotate(-8deg)'}} />
    {/* headline */}
    <div style={{position: 'absolute', left: 975, top: 190, fontFamily: heavy, fontWeight: 900, color: '#fff', lineHeight: 1.15, WebkitTextStroke: '14px #111417', paintOrder: 'stroke fill', textShadow: '0 10px 0 #111417, 0 0 40px rgba(0,0,0,0.5)'}}>
      <div style={{fontSize: 96}}>പുരുഷന്മാരുടെ</div>
      <div style={{fontSize: 158, color: '#ffe600'}}>സ്നേഹം</div>
      <div style={{fontSize: 112, whiteSpace: 'nowrap'}}>ഇത്രേ ഉള്ളോ?</div>
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M1000 900 Q 800 900 600 660" stroke="#d9141b" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M600 740 L 590 650 L 680 650" stroke="#d9141b" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', right: 34, top: 28}}><SeriesBadge scale={0.6} /></div>
  </AbsoluteFill>
);
