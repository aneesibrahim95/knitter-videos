import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SeriesBadge, heavy} from './kit';
const HF = heavy;
const INK = '#120f18';
const SW = 9;
const SKIN = '#b98260';
const SKIN_SH = '#9a6648';


type Look = 'down' | 'side';

const Eye: React.FC<{x: number; look: Look; id: string; flip?: boolean}> = ({x, look, id, flip}) => {
  const y = 6;
  const w = 44;
  const shape = `M${x - w},${y} Q${x - 6},${y - 40} ${x + w},${y - 2} Q${x + 4},${y + 30} ${x - w},${y} Z`;
  const px = look === 'side' ? x - 20 : x;
  const py = look === 'side' ? y - 2 : y + 10;
  const lidY = look === 'down' ? y - 6 : y - 18; // how far the upper lid comes down
  return (
    <g transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}>
      <defs><clipPath id={id}><path d={shape} /></clipPath></defs>
      <path d={shape} fill="#f6efe6" />
      <g clipPath={`url(#${id})`}>
        <g transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}>
          <circle cx={flip ? 2 * x - px : px} cy={py} r={24} fill="#3b2216" />
          <circle cx={flip ? 2 * x - px : px} cy={py} r={12} fill={INK} />
          <circle cx={(flip ? 2 * x - px : px) + 8} cy={py - 8} r={5.5} fill="#fff" />
        </g>
        {/* lowered upper lid */}
        <path d={`M${x - w - 10},${y - 60} L${x + w + 10},${y - 60} L${x + w + 10},${lidY - 4} Q${x},${lidY + 6} ${x - w - 10},${lidY} Z`} fill={SKIN_SH} />
      </g>
      {/* lash line follows the lid */}
      <path d={`M${x - w - 4},${y + 2} Q${x - 4},${lidY + 4} ${x + w + 6},${lidY - 2}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${x + w + 2},${lidY - 2} l14,-8`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {/* lower lid */}
      <path d={`M${x - w + 6},${y + 8} Q${x},${y + 30} ${x + w - 4},${y + 4}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

export const Anu: React.FC<{x: number; y: number; s: number; look: Look; tear?: boolean}> = ({x, y, s, look, tear}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* hair, back mass falling behind the shoulders */}
    <path d="M-185,-60 Q-215,170 -175,330 L175,330 Q215,170 185,-60 Q170,-250 0,-258 Q-170,-250 -185,-60 Z" fill={INK} />
    {/* top (churidar) */}
    <path d="M-330,640 Q-325,345 -120,300 L120,300 Q325,345 330,640 Z" fill="#1f6f6a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-62,300 Q0,372 62,300" fill={SKIN} stroke={INK} strokeWidth={SW} />
    <path d="M-150,330 Q-60,420 40,640 M150,330 Q100,430 120,640" fill="none" stroke="#3f9a90" strokeWidth={26} opacity={0.6} />
    <path d="M-230,420 Q-210,500 -230,600 M230,420 Q215,500 235,600" fill="none" stroke="#0f3f3c" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    {/* neck */}
    <path d="M-52,160 L-58,312 Q0,350 58,312 L52,160 Z" fill={SKIN_SH} stroke={INK} strokeWidth={SW} />
    {/* ears + jimikki */}
    <ellipse cx={-150} cy={10} rx={24} ry={40} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <ellipse cx={150} cy={10} rx={24} ry={40} fill={SKIN} stroke={INK} strokeWidth={SW} />
    {[-150, 150].map((ex) => (
      <g key={ex}>
        <circle cx={ex} cy={56} r={8} fill="#e7b64a" stroke={INK} strokeWidth={4} />
        <path d={`M${ex - 16},86 Q${ex},62 ${ex + 16},86 Z`} fill="#e7b64a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    ))}
    {/* face */}
    <path d="M-145,-60 Q-148,105 -82,178 Q0,240 82,178 Q148,105 145,-60 Q140,-205 0,-210 Q-140,-205 -145,-60 Z" fill={SKIN} stroke={INK} strokeWidth={SW} />
    <defs>
      <clipPath id="faceClip"><path d="M-145,-60 Q-148,105 -82,178 Q0,240 82,178 Q148,105 145,-60 Q140,-205 0,-210 Q-140,-205 -145,-60 Z" /></clipPath>
      <linearGradient id="sideShade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5a3524" stopOpacity={0} />
        <stop offset="60%" stopColor="#5a3524" stopOpacity={0} />
        <stop offset="100%" stopColor="#3a2118" stopOpacity={0.55} />
      </linearGradient>
      <linearGradient id="warmRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffcf73" stopOpacity={0.35} />
        <stop offset="35%" stopColor="#ffcf73" stopOpacity={0} />
      </linearGradient>
    </defs>
    <g clipPath="url(#faceClip)">
      <rect x={-160} y={-220} width={320} height={470} fill="url(#sideShade)" />
      <rect x={-160} y={-220} width={320} height={470} fill="url(#warmRim)" />
      {/* hair shadow on the forehead */}
      <path d="M-150,-120 Q-60,-150 4,-170 Q70,-150 150,-120 L150,-90 Q70,-120 4,-140 Q-60,-120 -150,-90 Z" fill="#3a2118" opacity={0.35} filter="url(#soft6)" />
      {/* tired under-eye shadows */}
      <ellipse cx={-80} cy={42} rx={42} ry={12} fill="#7a4a34" opacity={0.35} filter="url(#soft6)" />
      <ellipse cx={80} cy={42} rx={42} ry={12} fill="#7a4a34" opacity={0.35} filter="url(#soft6)" />
      {/* cheeks */}
      <ellipse cx={-96} cy={92} rx={36} ry={20} fill="#c8605a" opacity={0.22} filter="url(#soft6)" />
      <ellipse cx={96} cy={92} rx={36} ry={20} fill="#c8605a" opacity={0.22} filter="url(#soft6)" />
      {/* nose side shadow */}
      <path d="M8,10 Q24,60 20,86 Q10,92 2,90 Q14,60 8,10 Z" fill="#7a4a34" opacity={0.35} filter="url(#soft6)" />
    </g>
    {/* hair front, centre parting, framing the face */}
    <path d="M-158,-10 Q-180,-235 0,-240 Q180,-235 158,-10 Q150,-120 70,-160 Q20,-178 4,-196 Q-14,-176 -70,-160 Q-150,-120 -158,-10 Z" fill={INK} />
    <path d="M2,-240 L4,-198" stroke="#c0392b" strokeWidth={7} strokeLinecap="round" />
    <path d="M-40,-228 Q-120,-200 -148,-60 M-70,-215 Q-150,-170 -162,-20 M40,-228 Q120,-200 148,-60 M70,-215 Q150,-170 162,-20" fill="none" stroke="#2c2a3c" strokeWidth={4} />
    <path d="M150,-200 Q200,-60 186,120 Q180,230 178,320" fill="none" stroke="#7fa6d6" strokeWidth={6} opacity={0.55} />
    <path d="M-120,-150 Q-148,-110 -140,-40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {/* sad brows: inner ends lifted */}
    <path d="M-128,-42 Q-92,-56 -40,-70" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M128,-42 Q92,-56 40,-70" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M-16,-62 Q-10,-50 -14,-40" fill="none" stroke={SKIN_SH} strokeWidth={5} strokeLinecap="round" />
    {/* bindi */}
    <circle cx={0} cy={-84} r={9} fill="#b3202a" />
    <Eye id={`el-${look}`} x={-80} look={look} />
    <Eye id={`er-${look}`} x={80} look={look} flip />
    {/* nose */}
    <path d="M-4,30 Q-18,80 -4,90 Q8,94 18,86" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {/* down-turned mouth */}
    <path d="M-44,156 Q-22,134 0,138 Q22,134 44,156 Q22,164 0,164 Q-22,164 -44,156 Z" fill="#a4504a" />
    <path d="M-46,158 Q-22,132 0,137 Q22,132 46,158" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-14,156 Q0,160 14,156" fill="none" stroke="#d98a7e" strokeWidth={4} strokeLinecap="round" />
    {tear && (
      <g>
        <path d="M-62,40 Q-50,70 -54,96 Q-56,112 -66,110 Q-76,106 -72,92 Q-68,70 -62,40 Z" fill="#bfe6ff" stroke="#6fb6e0" strokeWidth={3} />
        <circle cx={-64} cy={98} r={4} fill="#fff" />
      </g>
    )}
    {/* phone glow on the lower face (cold light from below) */}
    <ellipse cx={0} cy={170} rx={150} ry={110} fill="#8fd8ff" opacity={0.28} filter="url(#soft)" style={{mixBlendMode: 'screen'}} />
    {/* phone (back towards us) + hands */}
    <g transform="translate(0,340) rotate(-3)">
      <rect x={-92} y={-70} width={184} height={150} rx={22} fill="#1c2230" stroke={INK} strokeWidth={SW} />
      <rect x={-70} y={-52} width={46} height={46} rx={12} fill="#2c3446" stroke={INK} strokeWidth={5} />
      <circle cx={-47} cy={-29} r={12} fill="#0b0e15" />
    </g>
    <path d="M-150,420 Q-170,350 -100,330 L-80,420 Z" fill={SKIN} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M150,420 Q170,350 100,330 L80,420 Z" fill={SKIN} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {/* phone light spilling up from the top edge of the phone */}
    <ellipse cx={0} cy={250} rx={120} ry={60} fill="#8fd8ff" opacity={0.25} filter="url(#soft)" style={{mixBlendMode: 'screen'}} />
  </g>
);

const Scene: React.FC<{look: Look; tear?: boolean; ax?: number; as?: number; ay?: number; children?: React.ReactNode}> = ({look, tear, ax = 1480, as = 1.75, ay = 470, children}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 45%, #22365a 0%, #111c33 45%, #060912 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="phoneGlow" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#7fd3ff" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#7fd3ff" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#9fe0ff" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#9fe0ff" stopOpacity={0} />
        </linearGradient>
        <filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffcf73" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#ffcf73" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* rainy window behind her, right side */}
      <rect x={1700} y={90} width={300} height={520} fill="#1b2c4c" stroke="#0a1020" strokeWidth={16} />
      {Array.from({length: 14}).map((_, i) => (
        <line key={i} x1={1730 + ((i * 53) % 170)} y1={120 + ((i * 97) % 380)} x2={1722 + ((i * 53) % 170)} y2={170 + ((i * 97) % 380)} stroke="#8fb0d8" strokeWidth={3} opacity={0.6} />
      ))}
      {/* warm pendant lamp, top, out of focus */}
      <circle cx={1240} cy={60} r={170} fill="url(#lamp)" />
      <circle cx={1240} cy={60} r={22} fill="#ffcf73" />
      {[[260, 170, 46, '#ffcf73'], [420, 90, 30, '#ffcf73'], [150, 860, 60, '#6fa0d8'], [560, 960, 40, '#6fa0d8']].map(([cx, cy, r, c], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} opacity={0.12} filter="url(#soft6)" />
      ))}
      <Anu x={ax} y={ay} s={as} look={look} tear={tear} />
    </svg>
    {children}
  </AbsoluteFill>
);


const T: React.FC<{children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties}> = ({children, size, color = '#fff', style}) => (
  <div style={{position: 'absolute', fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.1, color, whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 6)}px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)', ...style}}>{children}</div>
);
export const ThumbC: React.FC = () => (
  <Scene look="down" tear ax={1440} as={1.42} ay={420}>
    <div style={{position: 'absolute', left: 60, top: 60, background: '#ffd23f', padding: '10px 32px 0', borderRadius: 14, fontFamily: HF, fontWeight: 900, fontSize: 80, color: INK, transform: 'rotate(-2deg)', boxShadow: '0 9px 0 ' + INK}}>ഒരു 'ഓക്കെ' മാത്രം</div>
    <T size={190} style={{left: 56, top: 205}}>ഉറക്കം</T>
    <T size={190} style={{left: 56, top: 425}}>പോയി!</T>
    {/* chat bubble */}
    <div style={{position: 'absolute', left: 110, top: 760, transform: 'rotate(-4deg)'}}>
      <div style={{padding: '14px 44px 10px 50px', borderRadius: 38, background: '#dcf8c6', border: '6px solid ' + INK, fontFamily: 'sans-serif', fontWeight: 800, fontSize: 140, color: '#111', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'flex-end', gap: 24}}>
        Ok<span style={{fontSize: 38, fontWeight: 600, color: '#556', marginBottom: 22}}>11:47 pm <span style={{color: '#34b7f1', fontWeight: 900}}>✓✓</span></span>
      </div>
      <div style={{position: 'absolute', left: -40, top: -38, width: 600, height: 270, borderRadius: '50%', border: '13px solid #ff2a2a', transform: 'rotate(3deg)'}} />
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M700 880 Q 930 980 1170 905" stroke="#ff2a2a" strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M1110 870 L 1175 903 L 1120 950" stroke="#ff2a2a" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%)', pointerEvents: 'none'}} />
    <div style={{position: 'absolute', right: 36, top: 30}}><SeriesBadge scale={0.62} /></div>
  </Scene>
);
