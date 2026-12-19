// G04 thumbnail P (16 Dec 2026): "ഒന്നാം സ്ഥാനം അമ്മയ്ക്കോ?" — a ranking podium inside a Kerala home.
// Gold #1 = അമ്മ, silver #2 = ഭാര്യ, crown over #1. Background: red-oxide floor, wooden panelling,
// barred window with green daylight, lit nilavilakku, framed photo. No drawn faces.
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';

const HF = '"Noto Sans Malayalam", sans-serif';

const Defs: React.FC = () => (
  <defs>
    <filter id="p3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
    <filter id="p8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="p20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20" /></filter>
    <filter id="p50" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="50" /></filter>
    <filter id="pgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" /></filter>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#c98a4a" />
      <stop offset="100%" stopColor="#9a5f2e" />
    </linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6b3a1c" />
      <stop offset="100%" stopColor="#3f2010" />
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#9c2f1f" />
      <stop offset="100%" stopColor="#5e1710" />
    </linearGradient>
    <linearGradient id="gold1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#b8801a" />
      <stop offset="35%" stopColor="#ffd863" />
      <stop offset="60%" stopColor="#f0b72f" />
      <stop offset="100%" stopColor="#9a6410" />
    </linearGradient>
    <linearGradient id="goldTop" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#ffe9a0" />
      <stop offset="100%" stopColor="#f5c445" />
    </linearGradient>
    <linearGradient id="silver" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#7c8794" />
      <stop offset="35%" stopColor="#eef2f6" />
      <stop offset="60%" stopColor="#c3cbd4" />
      <stop offset="100%" stopColor="#6b7581" />
    </linearGradient>
    <linearGradient id="silverTop" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="100%" stopColor="#d6dde5" />
    </linearGradient>
    <linearGradient id="crown" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fff2b0" />
      <stop offset="50%" stopColor="#f6c33a" />
      <stop offset="100%" stopColor="#b07a12" />
    </linearGradient>
  </defs>
);

/** Kerala home interior, softly out of focus. */
const Room: React.FC = () => (
  <g filter="url(#p3)">
    <rect width={1920} height={1080} fill="url(#wall)" />
    {/* ceiling beams */}
    <rect x={0} y={0} width={1920} height={60} fill="#3a1d0c" />
    {[140, 520, 900, 1280, 1660].map((x) => <rect key={x} x={x} y={0} width={46} height={90} fill="#4a2610" />)}
    {/* barred wooden window, green daylight outside */}
    <g transform="translate(1420,150)">
      <rect x={-24} y={-24} width={448} height={548} fill="#4a2610" />
      <rect x={0} y={0} width={400} height={500} fill="#9fd27a" />
      <ellipse cx={200} cy={180} rx={260} ry={220} fill="#e9ffc4" opacity={0.7} filter="url(#p20)" />
      <path d="M0,330 C80,280 160,320 220,270 C300,220 360,260 400,240 L400,500 L0,500 Z" fill="#4f8f3c" opacity={0.8} />
      {[50, 110, 170, 230, 290, 350].map((x) => <rect key={x} x={x - 7} y={0} width={14} height={500} fill="#3a1d0c" />)}
      <rect x={0} y={240} width={400} height={18} fill="#3a1d0c" />
    </g>
    {/* light shaft from the window */}
    <path d="M1420,150 L760,1080 L1290,1080 L1420,650 Z" fill="#fff3c8" opacity={0.12} filter="url(#p20)" />
    {/* wooden wainscot */}
    <rect x={0} y={700} width={1920} height={130} fill="url(#wood)" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={i * 200 + 20} y={718} width={160} height={94} rx={6} fill="none" stroke="#2a1408" strokeWidth={5} opacity={0.6} />)}
    <rect x={0} y={694} width={1920} height={10} fill="#7a4420" />
    {/* red-oxide floor with sheen */}
    <rect x={0} y={830} width={1920} height={250} fill="url(#floor)" />
    <ellipse cx={960} cy={900} rx={900} ry={40} fill="#ff9a7a" opacity={0.18} filter="url(#p20)" />
    {/* nilavilakku on a side stand, right */}
    <g transform="translate(250,560)">
      <ellipse cx={0} cy={-90} rx={200} ry={200} fill="#ffb347" opacity={0.7} filter="url(#p50)" />
      <rect x={-70} y={140} width={140} height={130} fill="#4a2610" />
      <path d="M-60,140 L60,140 L40,120 L-40,120 Z" fill="#d79a2b" />
      <rect x={-8} y={-40} width={16} height={160} fill="#d79a2b" />
      <ellipse cx={0} cy={-40} rx={60} ry={14} fill="#e8b04a" />
      {[-40, 0, 40].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={-70} rx={9} ry={22} fill="#ffcf5a" />
          <ellipse cx={dx} cy={-66} rx={4} ry={11} fill="#fff7d6" />
        </g>
      ))}
    </g>
  </g>
);

const Block: React.FC<{x: number; w: number; top: number; face: string; topFill: string; num: string; numColor: string; label: string; labelColor: string; flip?: boolean}> = ({x, w, top, face, topFill, num, numColor, label, labelColor, flip}) => (
  <g>
    {/* cast shadow on floor */}
    <ellipse cx={x + w / 2 + 40} cy={1060} rx={w * 0.7} ry={40} fill="#000" opacity={0.35} filter="url(#p20)" />
    <path d={`M${x},${top} L${x + 34},${top - 40} L${x + w + 34},${top - 40} L${x + w},${top} Z`} fill={topFill} />
    <rect x={x} y={top} width={w} height={1080 - top} fill={face} />
    <rect x={x + w} y={top} width={0} height={0} />
    <path d={`M${x + w},${top} L${x + w + 34},${top - 40} L${x + w + 34},1080 L${x + w},1080 Z`} fill="#000" opacity={0.3} />
    <text x={x + w / 2} y={flip ? top + 225 : top + 140} textAnchor="middle" fontFamily={HF} fontWeight={900} fontSize={150} fill={numColor} opacity={0.9}>{num}</text>
    <text x={x + w / 2} y={flip ? top + 100 : top + 245} textAnchor="middle" fontFamily={HF} fontWeight={900} fontSize={84} fill={labelColor} stroke="#1a120a" strokeWidth={10} paintOrder="stroke">{label}</text>
  </g>
);


const INKS = '#160c07';
/** Older woman in a saree (bun, pallu over the shoulder). Feet at (0,0). */
const AmmaSil: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g fill={INKS}>
      <circle cx={0} cy={-352} r={36} />
      <ellipse cx={-30} cy={-360} rx={20} ry={18} />
      <rect x={-13} y={-322} width={26} height={24} />
      <path d="M-14,-304 C-44,-300 -60,-290 -64,-262 L-70,-196 C-72,-160 -64,-130 -56,-116 L-48,-150 C-52,-100 -62,-50 -82,0 L82,0 C62,-50 52,-100 48,-150 L56,-116 C64,-130 72,-160 70,-196 L64,-262 C60,-290 44,-300 14,-304 Z" />
      <path d="M-62,-270 C-86,-230 -96,-170 -96,-110 C-96,-80 -90,-60 -84,-40 L-70,-60 C-74,-120 -70,-200 -52,-262 Z" />
    </g>
    <path d="M24,-384 C40,-374 46,-352 42,-330 M64,-262 L70,-196" fill="none" stroke="#ffe0a0" strokeWidth={4} opacity={0.7} />
  </g>
);
/** Young woman in churidar with a long braid and dupatta. Feet at (0,0). */
const WifeSil: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g fill={INKS}>
      <circle cx={0} cy={-360} r={30} />
      <path d="M-24,-372 C-40,-330 -40,-280 -34,-220 L-24,-220 C-28,-280 -26,-330 -14,-360 Z" />
      <rect x={-11} y={-334} width={22} height={22} />
      <path d="M-16,-318 C-48,-312 -64,-300 -70,-272 L-80,-190 C-82,-160 -76,-140 -70,-128 L-56,-132 L-58,-190 L-72,-110 L72,-110 L58,-190 L56,-132 L70,-128 C76,-140 82,-160 80,-190 L70,-272 C64,-300 48,-312 16,-318 Z" />
      <rect x={-40} y={-112} width={30} height={112} rx={8} />
      <rect x={10} y={-112} width={30} height={112} rx={8} />
      <path d="M-60,-300 C-20,-270 30,-260 66,-290 C90,-240 104,-170 112,-110 L94,-104 C86,-160 76,-220 60,-262 C30,-246 -20,-252 -60,-280 Z" />
    </g>
    <path d="M24,-384 C38,-374 44,-354 40,-334" fill="none" stroke="#ffe0a0" strokeWidth={4} opacity={0.6} />
  </g>
);
/** Husband from behind, head and shoulders, foreground. */
const HusbandBack: React.FC = () => (
  <g>
    <path d="M110,1080 C120,960 170,900 260,880 C300,872 330,860 345,835 L345,800 C320,790 300,760 296,720 C290,660 330,610 395,610 C460,610 500,660 494,720 C490,760 470,790 445,800 L445,835 C460,860 490,872 530,880 C620,900 670,960 680,1080 Z" fill="#0d0705" />
    <path d="M296,720 C290,660 330,610 395,610 C460,610 500,660 494,720" fill="none" stroke="#ffb35c" strokeWidth={5} opacity={0.6} />
    <path d="M530,880 C620,900 670,960 680,1080" fill="none" stroke="#ffb35c" strokeWidth={5} opacity={0.45} />
  </g>
);

const Crown: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-8)`}>
    <ellipse cx={0} cy={-40} rx={220} ry={150} fill="#ffe27a" opacity={0.3} filter="url(#p50)" />
    <path d="M-150,70 L-170,-90 L-80,-10 L0,-130 L80,-10 L170,-90 L150,70 Z" fill="url(#crown)" stroke="#7a4e08" strokeWidth={8} strokeLinejoin="round" />
    <rect x={-155} y={60} width={310} height={46} rx={10} fill="url(#crown)" stroke="#7a4e08" strokeWidth={8} />
    {[-170, 0, 170].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -130 : -90} r={20} fill="#fff3c0" stroke="#7a4e08" strokeWidth={6} />)}
    <circle cx={0} cy={83} r={16} fill="#d62839" />
    <circle cx={-90} cy={83} r={11} fill="#1f8a4c" />
    <circle cx={90} cy={83} r={11} fill="#1f8a4c" />
    <path d="M-120,40 L-130,-50" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
  </g>
);

const Sparkle: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <path d={`M${x},${y - r} Q${x + r * 0.15},${y - r * 0.15} ${x + r},${y} Q${x + r * 0.15},${y + r * 0.15} ${x},${y + r} Q${x - r * 0.15},${y + r * 0.15} ${x - r},${y} Q${x - r * 0.15},${y - r * 0.15} ${x},${y - r} Z`} fill="#fff8d0" />
);

const Word: React.FC<{children: React.ReactNode; size: number; style?: React.CSSProperties}> = ({children, size, style}) => (
  <div style={{position: 'absolute', fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.08, color: '#fff', whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 6)}px #1a0f08`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.75)', ...style}}>{children}</div>
);

export const ThumbP: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Defs />
      <Room />
      {/* darken top band so the heading sits on a calm area */}
      <rect x={-100} y={-100} width={1000} height={720} fill="#1a0c04" opacity={0.55} filter="url(#p50)" />
      {/* spotlight on the podium */}
      <ellipse cx={1200} cy={700} rx={560} ry={420} fill="#fff1c0" opacity={0.22} filter="url(#p50)" />
      <Block x={830} w={330} top={830} face="url(#silver)" topFill="url(#silverTop)" num="2" numColor="#5d6773" label="ഭാര്യ" labelColor="#ffffff" flip />
      <Block x={1160} w={400} top={690} face="url(#gold1)" topFill="url(#goldTop)" num="1" numColor="#8a5a0c" label="അമ്മ" labelColor="#ffffff" />
      <AmmaSil x={1360} y={690} s={1.0} />
      <WifeSil x={995} y={830} s={1.0} />
      <Crown x={1350} y={288} s={0.38} />
      <HusbandBack />
      <Sparkle x={1240} y={300} r={22} />
      <Sparkle x={1460} y={250} r={18} />
      <rect width={1920} height={1080} filter="url(#pgrain)" />
    </svg>
    <Word size={140} style={{left: 60, top: 50, color: '#ffd23f'}}>ഒന്നാം സ്ഥാനം</Word>
    <Word size={140} style={{left: 60, top: 225}}>അമ്മയ്ക്കോ?</Word>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)'}} />
  </AbsoluteFill>
);
export const ThumbPComps: React.FC = () => <Composition id="ThumbP" component={ThumbP} durationInFrames={1} fps={30} width={1920} height={1080} />;
