import React from 'react';
import {AbsoluteFill} from 'remotion';
import {heavy, rnd} from './k';
const INK = '#0b0b10';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.85)`});
const K = '#050507';
// old father, side profile facing left: head bowed forward, rounded shoulders, arm hanging with rim light
const RIM = '#ffc27a';
const Father: React.FC = () => (
  <g transform="translate(905 345) scale(1.28)">
    {/* torso: thin neck into rounded upper back, chest in front */}
    <path d="M118 150 C 124 172 128 186 150 196 C 196 214 232 252 244 310 C 258 380 256 470 248 540 L 244 640 L 62 640 C 58 560 54 480 58 410 C 62 340 70 290 84 250 C 92 228 100 214 104 196 C 106 182 104 168 100 160 Z" fill={K} />
    <path d="M150 196 C 196 214 232 252 244 310 C 258 380 256 470 248 540 L 244 640" stroke={RIM} strokeWidth={3} fill="none" opacity={0.7} />
    {/* head bowed forward */}
    <g transform="rotate(-14 120 150)">
      <path d="M110 0 C 148 -2 176 22 180 58 C 184 92 174 122 158 140 C 150 150 140 158 128 162 C 112 166 92 166 76 160 C 64 156 52 152 44 146 C 38 141 40 133 36 128 C 32 124 34 118 32 114 C 28 110 30 106 36 104 C 28 102 22 98 24 92 C 30 84 38 80 42 72 C 44 60 46 46 56 30 C 70 10 88 0 110 0 Z" fill={K} />
      <path d="M110 0 C 148 -2 176 22 180 58 C 184 92 174 122 158 140" stroke={RIM} strokeWidth={3} fill="none" opacity={0.7} />
      <path d="M172 44 C 182 66 182 96 170 122" stroke="#d6d1c8" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M150 74 C 156 88 156 104 150 116" stroke="#aaa59d" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M122 76 L 64 74" stroke="#e8d3a0" strokeWidth={3} opacity={0.85} />
      <path d="M48 68 L 64 70 L 64 88 L 46 86" stroke="#ffe7b0" strokeWidth={3.5} fill="none" />
      <path d="M32 112 C 36 118 44 120 52 118" stroke="#c9c4bb" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
    {/* arm hanging in front of the torso, rim-lit so it reads */}
    <path d="M176 262 C 150 268 132 300 128 350 C 124 410 118 470 108 520 C 104 542 110 558 124 558 C 138 558 144 544 146 526 C 156 470 168 412 184 362 C 196 324 204 286 196 266 Z" fill={K} />
    <path d="M196 266 C 204 286 196 324 184 362 C 168 412 156 470 146 526" stroke={RIM} strokeWidth={2.5} fill="none" opacity={0.55} />
  </g>
);
export const ThumbS01C: React.FC = () => (
  <AbsoluteFill style={{background: '#06080f'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="room" cx="75%" cy="30%" r="80%"><stop offset="0%" stopColor="#d9a24e" /><stop offset="45%" stopColor="#8a5a28" /><stop offset="100%" stopColor="#2a1a10" /></radialGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0d1326" /><stop offset="100%" stopColor="#05070e" /></linearGradient>
        <radialGradient id="spill" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#d9a24e" stopOpacity={0.35} /><stop offset="100%" stopColor="#d9a24e" stopOpacity={0} /></radialGradient>
        <filter id="b2"><feGaussianBlur stdDeviation="2" /></filter>
        <clipPath id="win"><rect x={720} y={300} width={720} height={800} /></clipPath>
      </defs>
      <rect width={1920} height={1080} fill="url(#wall)" />
      {/* faint wall texture */}
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={0} y={i * 80} width={1920} height={2} fill="#1a2140" opacity={0.25} />)}
      <ellipse cx={1080} cy={700} rx={720} ry={520} fill="url(#spill)" />
      {/* window interior + father */}
      <g clipPath="url(#win)">
        <rect x={720} y={300} width={720} height={800} fill="url(#room)" />
        <rect x={1300} y={380} width={90} height={160} fill="#3a2414" opacity={0.6} />
        <Father />
        {/* cold rain on the glass, behind him */}
        <rect x={720} y={300} width={720} height={800} fill="#3a5a9a" opacity={0.1} />
        {/* three thin bars */}
        {[0, 1, 2].map((i) => <rect key={i} x={890 + i * 230} y={300} width={7} height={800} fill="#0a0a0d" opacity={0.9} />)}
      </g>
      {/* window frame */}
      <rect x={712} y={292} width={736} height={820} fill="none" stroke="#04050a" strokeWidth={22} />
      <rect x={690} y={276} width={780} height={22} fill="#141a2e" />
      <path d="M700 300 L 560 340 L 560 1080 L 700 1080 Z" fill="#2a1810" stroke="#04050a" strokeWidth={8} />
      <path d="M1460 300 L 1600 340 L 1600 1080 L 1460 1080 Z" fill="#2a1810" stroke="#04050a" strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M585 ${400 + i * 160} L 680 ${380 + i * 160} L 680 ${500 + i * 160} L 585 ${520 + i * 160} Z`} fill="#3a2416" /><path d={`M1480 ${380 + i * 160} L 1575 ${400 + i * 160} L 1575 ${520 + i * 160} L 1480 ${500 + i * 160} Z`} fill="#3a2416" /></g>)}
      {/* rain outside, foreground */}
      {Array.from({length: 120}).map((_, i) => { const x = rnd(i * 11) * 1920, y = rnd(i * 13) * 1080; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#8fa8d8" strokeWidth={2} opacity={0.22} />; })}
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 56% 62%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', lineHeight: 1.08, ...st(18)}}>
      <div style={{fontSize: 108}}>നമ്മുടെ അച്ഛന്മാരുടെ</div>
      <div style={{fontSize: 108}}>നമ്മൾ അറിയാത്ത <span style={{color: '#ff4d4d'}}>അസുഖം</span></div>
    </div>
  </AbsoluteFill>
);
