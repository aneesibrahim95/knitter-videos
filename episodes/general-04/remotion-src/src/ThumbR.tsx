// G04 thumbnail Q (16 Dec 2026): same concept as P, redesigned as a dark stage.
// Spotlight cones, glossy podium with label plates, rim-lit silhouettes, floor reflection.
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
import {EMO} from './emoji';

const Emo: React.FC<{k: string; x: number; y: number; size: number; rot?: number}> = ({k, x, y, size, rot = 0}) => (
  <g transform={`rotate(${rot},${x + size / 2},${y + size / 2})`}>
    <svg x={x} y={y} width={size} height={size} viewBox={`0 0 ${EMO[k].w} ${EMO[k].h}`} dangerouslySetInnerHTML={{__html: EMO[k].body}} />
  </g>
);

const HF = '"Noto Sans Malayalam", sans-serif';

const AmmaShape: React.FC<{fill: string}> = ({fill}) => (
  <g fill={fill}>
    <circle cx={0} cy={-352} r={36} />
    <ellipse cx={-32} cy={-358} rx={20} ry={18} />
    <rect x={-13} y={-322} width={26} height={24} />
    <path d="M-14,-304 C-44,-300 -60,-290 -64,-262 L-70,-196 C-72,-160 -64,-130 -56,-116 L-48,-150 C-52,-100 -62,-50 -82,0 L82,0 C62,-50 52,-100 48,-150 L56,-116 C64,-130 72,-160 70,-196 L64,-262 C60,-290 44,-300 14,-304 Z" />
    <path d="M-62,-270 C-86,-230 -96,-170 -96,-110 C-96,-80 -90,-60 -84,-40 L-70,-60 C-74,-120 -70,-200 -52,-262 Z" />
  </g>
);
const WifeShape: React.FC<{fill: string}> = ({fill}) => (
  <g fill={fill}>
    <circle cx={0} cy={-360} r={31} />
    <path d="M-22,-374 C-40,-330 -42,-270 -36,-200 C-34,-190 -26,-190 -24,-200 C-28,-270 -26,-330 -12,-362 Z" />
    <rect x={-11} y={-334} width={22} height={22} />
    <path d="M-16,-316 C-46,-310 -60,-298 -64,-272 L-72,-196 C-74,-166 -68,-146 -62,-134 L-52,-138 L-54,-190 C-60,-150 -68,-90 -74,-40 L74,-40 C68,-90 60,-150 54,-190 L52,-138 L62,-134 C68,-146 74,-166 72,-196 L64,-272 C60,-298 46,-310 16,-316 Z" />
    <path d="M-34,-44 L-28,0 L-8,0 L-6,-44 Z M6,-44 L8,0 L28,0 L34,-44 Z" />
    <path d="M-52,-296 C-10,-262 34,-262 60,-292 C80,-240 96,-150 102,-60 L88,-56 C82,-150 72,-230 56,-266 C26,-244 -16,-250 -52,-280 Z" />
  </g>
);
const HusbandShape: React.FC<{fill: string}> = ({fill}) => (
  <path fill={fill} d="M60,1080 C70,980 110,925 190,905 C230,895 256,884 270,862 L270,832 C248,822 230,795 226,760 C220,705 256,660 314,660 C372,660 408,705 402,760 C398,795 380,822 358,832 L358,862 C372,884 398,895 438,905 C518,925 558,980 568,1080 Z" />
);

/** Rim-lit silhouette: a glow copy offset toward the light, then the dark body. */
const Rim: React.FC<{x: number; y: number; s: number; rim: string; dx: number; dy: number; children: (fill: string) => React.ReactNode}> = ({x, y, s, rim, dx, dy, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`translate(${dx},${dy})`} filter="url(#q2)">{children(rim)}</g>
    {children('url(#silFill)')}
  </g>
);

const Block: React.FC<{x: number; w: number; top: number; metal: 'gold' | 'silver'; num: string; label: string}> = ({x, w, top, metal, num, label}) => {
  const face = metal === 'gold' ? 'url(#qgold)' : 'url(#qsilver)';
  const lid = metal === 'gold' ? 'url(#qgoldTop)' : 'url(#qsilverTop)';
  const numC = metal === 'gold' ? '#7a4c06' : '#4e5864';
  const d = 30;
  return (
    <g>
      {/* reflection on the glossy floor */}
      <g opacity={0.22} transform={`translate(0,${2 * 1000}) scale(1,-1)`}>
        <rect x={x} y={top} width={w} height={1000 - top} fill={face} />
      </g>
      <path d={`M${x},${top} L${x + d},${top - d} L${x + w + d},${top - d} L${x + w},${top} Z`} fill={lid} />
      <path d={`M${x + w},${top} L${x + w + d},${top - d} L${x + w + d},${1000 - d} L${x + w},1000 Z`} fill="#000" opacity={0.35} />
      <rect x={x} y={top} width={w} height={1000 - top} fill={face} />
      <rect x={x} y={top} width={w} height={8} fill="#fff" opacity={0.55} />
      <rect x={x} y={1000 - 18} width={w} height={18} fill="#000" opacity={0.25} />
      {/* label plate near the top, number below */}
      <rect x={x + w / 2 - 150} y={top + 34} width={300} height={110} rx={22} fill="#120a06" opacity={0.85} />
      <text x={x + w / 2} y={top + 117} textAnchor="middle" fontFamily={HF} fontWeight={900} fontSize={80} fill="#fff">{label}</text>
      <text x={x + w / 2} y={top + (metal === 'gold' ? 330 : 250)} textAnchor="middle" fontFamily={HF} fontWeight={900} fontSize={metal === 'gold' ? 190 : 110} fill={numC} opacity={0.85}>{num}</text>
    </g>
  );
};

const Crown: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-8)`}>
    <ellipse cx={0} cy={-20} rx={240} ry={170} fill="#ffd34d" opacity={0.45} filter="url(#q40)" />
    <path d="M-150,70 L-170,-90 L-80,-10 L0,-130 L80,-10 L170,-90 L150,70 Z" fill="url(#qcrown)" stroke="#6e4506" strokeWidth={8} strokeLinejoin="round" />
    <rect x={-155} y={60} width={310} height={46} rx={10} fill="url(#qcrown)" stroke="#6e4506" strokeWidth={8} />
    {[-170, 0, 170].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -130 : -90} r={20} fill="#fff6cf" stroke="#6e4506" strokeWidth={6} />)}
    <circle cx={0} cy={83} r={16} fill="#d62839" />
    <circle cx={-90} cy={83} r={11} fill="#1f8a4c" />
    <circle cx={90} cy={83} r={11} fill="#1f8a4c" />
  </g>
);

const Word: React.FC<{children: React.ReactNode; size: number; style?: React.CSSProperties}> = ({children, size, style}) => (
  <div style={{position: 'absolute', fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.08, color: '#fff', whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 6)}px #0e0805`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,0.8)', ...style}}>{children}</div>
);

export const ThumbR: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="q2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5" /></filter>
        <filter id="q6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="q20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20" /></filter>
        <filter id="q40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <filter id="qgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.08 0" /></filter>
        <linearGradient id="qwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a2214" /><stop offset="100%" stopColor="#24140b" /></linearGradient>
        <linearGradient id="qfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6e1c12" /><stop offset="100%" stopColor="#2c0b07" /></linearGradient>
        <linearGradient id="qgold" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#a86c10" /><stop offset="30%" stopColor="#ffd863" /><stop offset="55%" stopColor="#f2b52c" /><stop offset="100%" stopColor="#8a560a" /></linearGradient>
        <linearGradient id="qgoldTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#fff0b8" /><stop offset="100%" stopColor="#f7c84a" /></linearGradient>
        <linearGradient id="qsilver" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#6c7682" /><stop offset="30%" stopColor="#eef2f6" /><stop offset="55%" stopColor="#bcc5cf" /><stop offset="100%" stopColor="#5d6773" /></linearGradient>
        <linearGradient id="qsilverTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#cfd7e0" /></linearGradient>
        <linearGradient id="qcrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff2b0" /><stop offset="50%" stopColor="#f6c33a" /><stop offset="100%" stopColor="#a8700e" /></linearGradient>
        <linearGradient id="silFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1e120b" /><stop offset="100%" stopColor="#0a0604" /></linearGradient>
        <linearGradient id="beamGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff1c2" stopOpacity="0.55" /><stop offset="100%" stopColor="#ffcf6a" stopOpacity="0.08" /></linearGradient>
        <linearGradient id="beamCool" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e8f3ff" stopOpacity="0.18" /><stop offset="100%" stopColor="#cfe2ff" stopOpacity="0.04" /></linearGradient>
      </defs>

      {/* room in shadow: back wall, wooden panelling, barred window with faint evening light */}
      <rect width={1920} height={1080} fill="url(#qwall)" />
      <g opacity={0.55} filter="url(#q6)">
        <rect x={1460} y={170} width={360} height={440} fill="#2c4a3c" />
        {[1500, 1550, 1600, 1650, 1700, 1750, 1790].map((x) => <rect key={x} x={x - 6} y={170} width={12} height={440} fill="#1a0e07" />)}
        <rect x={1440} y={150} width={400} height={20} fill="#1a0e07" />
        <rect x={0} y={700} width={1920} height={120} fill="#1d0f08" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={i * 200 + 20} y={716} width={160} height={88} rx={6} fill="none" stroke="#3a2214" strokeWidth={5} />)}
        {/* nilavilakku glow, far left */}
        <ellipse cx={180} cy={520} rx={150} ry={150} fill="#ff9d3a" opacity={0.5} filter="url(#q40)" />
        <rect x={172} y={520} width={16} height={180} fill="#c88a2a" />
        {[-34, 0, 34].map((dx) => <ellipse key={dx} cx={180 + dx} cy={500} rx={8} ry={20} fill="#ffd36a" />)}
      </g>
      {/* glossy red-oxide floor */}
      <rect x={0} y={820} width={1920} height={260} fill="url(#qfloor)" />
      <ellipse cx={1180} cy={1010} rx={700} ry={60} fill="#ff8a5c" opacity={0.18} filter="url(#q20)" />

      {/* spotlight beams from above */}
      <path d="M1260,-20 L1480,-20 L1680,1000 L1080,1000 Z" fill="url(#beamGold)" filter="url(#q40)" />
      <path d="M940,-20 L1080,-20 L1210,1000 L790,1000 Z" fill="url(#beamCool)" filter="url(#q40)" />
      <ellipse cx={1380} cy={1000} rx={300} ry={40} fill="#ffe08a" opacity={0.35} filter="url(#q20)" />
      <ellipse cx={990} cy={1000} rx={230} ry={34} fill="#dfeaff" opacity={0.18} filter="url(#q20)" />

      <Block x={830} w={340} top={730} metal="silver" num="2" label="ഭാര്യ" />
      <Block x={1170} w={420} top={600} metal="gold" num="1" label="അമ്മ" />

      {/* soft contact shadows */}
      <ellipse cx={1380} cy={604} rx={150} ry={16} fill="#000" opacity={0.35} filter="url(#q6)" />
      <ellipse cx={1000} cy={734} rx={120} ry={14} fill="#000" opacity={0.3} filter="url(#q6)" />
      {/* Amma (gold, crowned) and wife (silver) */}
      <Emo k="old-woman-medium-dark" x={1225} y={290} size={320} />
      <Emo k="crown" x={1300} y={170} size={170} rot={-10} />
      <Emo k="woman-medium-dark" x={870} y={470} size={270} />
      {/* husband in front, facepalming */}
      <ellipse cx={280} cy={900} rx={260} ry={200} fill="#ff9d4a" opacity={0.18} filter="url(#q40)" />
      <Emo k="man-facepalming-medium-dark" x={80} y={700} size={440} rot={-6} />
      <rect width={1920} height={1080} filter="url(#qgrain)" />
    </svg>
    <Word size={140} style={{left: 60, top: 44, color: '#ffd23f'}}>ഒന്നാം സ്ഥാനം</Word>
    <Word size={140} style={{left: 60, top: 216}}>അമ്മയ്ക്കോ?</Word>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 62% 55%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%)'}} />
  </AbsoluteFill>
);
export const ThumbRComps: React.FC = () => <Composition id="ThumbR" component={ThumbR} durationInFrames={1} fps={30} width={1920} height={1080} />;
