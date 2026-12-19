// K01 thumb C (round-C format Anees approved): serious night, mother's silhouette alone in a lit window of a big house, 2-line question top half, one red word.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {heavy, rnd} from './k';
const INK = '#0b0b10';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.85)`});
const K = '#050507';
const RIM = '#ffc27a';
// older woman, side profile facing right, head slightly bowed, hair bun, saree pallu over the shoulder
const Mother: React.FC = () => (
  <g transform="translate(930 360) scale(1.25)">
    {/* body: narrow shoulders, rounded back, saree falling to floor */}
    <path d="M96 168 C 92 184 80 198 66 210 C 34 238 18 290 16 350 C 12 430 20 520 24 640 L 236 640 C 238 540 232 450 222 380 C 214 320 200 262 176 226 C 160 204 146 190 140 170 Z" fill={K} />
    {/* pallu edge drawn over the shoulder with a thin rim */}
    <path d="M140 176 C 168 214 196 262 212 330 C 224 380 228 450 230 520" stroke={RIM} strokeWidth={3} fill="none" opacity={0.75} />
    <path d="M70 214 C 110 250 150 300 176 380 C 190 430 196 500 198 560" stroke="#3a2a1c" strokeWidth={10} fill="none" opacity={0.9} />
    <path d="M70 214 C 110 250 150 300 176 380" stroke={RIM} strokeWidth={2} fill="none" opacity={0.4} />
    {/* head bowed toward the window (right) */}
    <g transform="rotate(12 118 150)">
      <path d="M100 0 C 62 -2 36 24 34 60 C 32 92 42 120 58 140 C 68 152 82 162 98 166 C 112 168 126 166 140 160 C 150 155 158 150 164 144 C 170 139 168 132 172 128 C 176 124 174 118 176 114 C 180 110 178 106 172 104 C 180 102 186 98 184 92 C 178 84 170 80 166 72 C 164 60 162 46 152 30 C 140 10 122 0 100 0 Z" fill={K} />
      <path d="M100 0 C 140 2 160 26 166 60" stroke={RIM} strokeWidth={3} fill="none" opacity={0.75} />
      {/* bun at the back of the head */}
      <circle cx={30} cy={66} r={30} fill={K} />
      <path d="M8 52 C 14 36 34 30 50 40" stroke="#bdb8ae" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
      {/* grey hair line catching light */}
      <path d="M60 18 C 90 4 130 4 156 30" stroke="#c9c4bb" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* earring glint */}
      <circle cx={82} cy={108} r={5} fill="#ffd27a" />
    </g>
  </g>
);
const Win: React.FC<{x: number; y: number; w: number; h: number; lit: boolean; id: string; children?: React.ReactNode}> = ({x, y, w, h, lit, id, children}) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={lit ? 'url(#room)' : '#070912'} />
      {children}
      {[1, 2].map((i) => <rect key={i} x={x + (w * i) / 3 - 3} y={y} width={6} height={h} fill="#0a0a0d" opacity={0.9} />)}
    </g>
    <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill="none" stroke="#04050a" strokeWidth={18} />
  </g>
);
export const Thumb3: React.FC<{l1?: string; l2a?: string; red?: string}> = ({l1 = 'ഒൻപത് മുറിയുള്ള വീട്ടിൽ', l2a = 'അമ്മ', red = 'ഒറ്റയ്ക്ക്'}) => (
  <AbsoluteFill style={{background: '#06080f'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="room" cx="70%" cy="30%" r="85%"><stop offset="0%" stopColor="#e0aa55" /><stop offset="45%" stopColor="#8a5a28" /><stop offset="100%" stopColor="#2a1a10" /></radialGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#11183a" /><stop offset="100%" stopColor="#05070e" /></linearGradient>
        <radialGradient id="spill" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#d9a24e" stopOpacity={0.3} /><stop offset="100%" stopColor="#d9a24e" stopOpacity={0} /></radialGradient>
        <radialGradient id="moon" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#dfe8ff" stopOpacity={0.35} /><stop offset="100%" stopColor="#dfe8ff" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#wall)" />
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={0} y={i * 80} width={1920} height={2} fill="#1a2140" opacity={0.22} />)}
      <circle cx={1760} cy={360} r={300} fill="url(#moon)" />
      <ellipse cx={1060} cy={720} rx={700} ry={500} fill="url(#spill)" />
      {/* dark windows of the big house on either side */}
      <Win x={170} y={360} w={300} h={420} lit={false} id="wl" />
      <Win x={1640} y={360} w={300} h={420} lit={false} id="wr" />
      {/* main lit window with mother */}
      <Win x={720} y={300} w={720} h={800} lit id="wm"><Mother /></Win>
      <path d="M700 300 L 560 340 L 560 1080 L 700 1080 Z" fill="#2a1810" stroke="#04050a" strokeWidth={8} />
      <path d="M1460 300 L 1600 340 L 1600 1080 L 1460 1080 Z" fill="#2a1810" stroke="#04050a" strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M585 ${400 + i * 160} L 680 ${380 + i * 160} L 680 ${500 + i * 160} L 585 ${520 + i * 160} Z`} fill="#3a2416" /><path d={`M1480 ${380 + i * 160} L 1575 ${400 + i * 160} L 1575 ${520 + i * 160} L 1480 ${500 + i * 160} Z`} fill="#3a2416" /></g>)}
      {/* moonlit drizzle */}
      {Array.from({length: 90}).map((_, i) => { const x = rnd(i * 11) * 1920, y = rnd(i * 13) * 1080; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 40} stroke="#a9bce6" strokeWidth={2} opacity={0.18} />; })}
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 56% 62%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', lineHeight: 1.08, ...st(18)}}>
      <div style={{fontSize: 108}}>{l1}</div>
      <div style={{fontSize: 108}}>{l2a} <span style={{color: '#ff4d4d'}}>{red}</span></div>
    </div>
  </AbsoluteFill>
);
export const Thumb3B: React.FC = () => <Thumb3 l1="മക്കൾ പണിത വലിയ വീട്ടിൽ" l2a="അമ്മ" red="ഒറ്റയ്ക്ക്" />;
