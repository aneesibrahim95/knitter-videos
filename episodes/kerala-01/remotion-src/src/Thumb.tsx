// Kerala 01 thumbnail, built to the thumbnail playbook: one face (Leela teacher, lonely), one idea, 4 words.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
const INK = '#120f18';
const SW = 9;
const SKIN = '#a97455';
const SKIN_SH = '#8a5a40';
const HF = '"Noto Sans Malayalam", sans-serif';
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


const FACE = "M-145,-60 Q-148,105 -82,178 Q0,240 82,178 Q148,105 145,-60 Q140,-205 0,-210 Q-140,-205 -145,-60 Z";
const Leela: React.FC<{x: number; y: number; s: number; look: Look}> = ({x, y, s, look}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* bun behind the head */}
    <circle cx={150} cy={-170} r={78} fill="#5b5b66" stroke={INK} strokeWidth={SW} />
    <path d="M100,-200 Q150,-240 200,-190 M110,-150 Q160,-120 210,-160" fill="none" stroke="#9b9ba8" strokeWidth={6} />
    {/* set-mundu blouse + kasavu */}
    <path d="M-330,640 Q-325,345 -120,300 L120,300 Q325,345 330,640 Z" fill="#efe6d2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-60,310 Q-200,420 -250,640" fill="none" stroke="#d4a63a" strokeWidth={34} />
    <path d="M-60,310 Q-200,420 -250,640" fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
    <path d="M-62,300 Q0,372 62,300" fill={SKIN} stroke={INK} strokeWidth={SW} />
    <path d="M-52,160 L-58,312 Q0,350 58,312 L52,160 Z" fill={SKIN_SH} stroke={INK} strokeWidth={SW} />
    <path d="M-30,240 Q0,262 30,240" fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
    <ellipse cx={-150} cy={10} rx={24} ry={40} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <ellipse cx={150} cy={10} rx={24} ry={40} fill={SKIN} stroke={INK} strokeWidth={SW} />
    {[-150, 150].map((ex) => <circle key={ex} cx={ex} cy={56} r={9} fill="#e7b64a" stroke={INK} strokeWidth={4} />)}
    <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <defs>
      <clipPath id="faceClip"><path d={FACE} /></clipPath>
      <linearGradient id="sideShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3a2118" stopOpacity={0} /><stop offset="55%" stopColor="#3a2118" stopOpacity={0} /><stop offset="100%" stopColor="#2a1610" stopOpacity={0.6} /></linearGradient>
      <linearGradient id="warmRim" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#ffc46b" stopOpacity={0.5} /><stop offset="40%" stopColor="#ffc46b" stopOpacity={0} /></linearGradient>
    </defs>
    <g clipPath="url(#faceClip)">
      <rect x={-160} y={-220} width={320} height={470} fill="url(#sideShade)" />
      <rect x={-160} y={-220} width={320} height={470} fill="url(#warmRim)" />
      <ellipse cx={-80} cy={44} rx={44} ry={13} fill="#6a3e2a" opacity={0.4} filter="url(#soft6)" />
      <ellipse cx={80} cy={44} rx={44} ry={13} fill="#6a3e2a" opacity={0.4} filter="url(#soft6)" />
      <path d="M8,10 Q24,60 20,86 Q10,92 2,90 Q14,60 8,10 Z" fill="#6a3e2a" opacity={0.35} filter="url(#soft6)" />
    </g>
    {/* age lines */}
    <path d="M-70,-118 Q0,-130 70,-118 M-56,-100 Q0,-110 56,-100" fill="none" stroke={SKIN_SH} strokeWidth={5} strokeLinecap="round" />
    <path d="M-48,96 Q-66,130 -58,160 M48,96 Q66,130 58,160" fill="none" stroke={SKIN_SH} strokeWidth={6} strokeLinecap="round" />
    <path d="M-124,30 l-16,-6 M-124,44 l-18,2 M124,30 l16,-6 M124,44 l18,2" stroke={SKIN_SH} strokeWidth={4} strokeLinecap="round" />
    {/* grey hair, centre parting, pulled back */}
    <path d="M-158,-20 Q-180,-235 0,-240 Q180,-235 158,-20 Q150,-130 70,-170 Q20,-186 4,-200 Q-14,-186 -70,-170 Q-150,-130 -158,-20 Z" fill="#5b5b66" />
    <path d="M-40,-228 Q-120,-200 -150,-60 M-80,-210 Q-150,-160 -160,-30 M40,-228 Q120,-200 150,-60 M80,-210 Q150,-160 160,-30 M-10,-236 Q-60,-210 -110,-150 M10,-236 Q60,-210 110,-150" fill="none" stroke="#b8b8c4" strokeWidth={5} opacity={0.8} />
    <path d="M2,-240 L4,-200" stroke="#3a3a44" strokeWidth={6} strokeLinecap="round" />
    {/* sad brows */}
    <path d="M-128,-40 Q-92,-54 -40,-68" fill="none" stroke="#3a3a44" strokeWidth={13} strokeLinecap="round" />
    <path d="M128,-40 Q92,-54 40,-68" fill="none" stroke="#3a3a44" strokeWidth={13} strokeLinecap="round" />
    {/* chandanam */}
    <path d="M0,-96 L0,-70" stroke="#e9d8a6" strokeWidth={10} strokeLinecap="round" />
    <Eye id={`el-${look}`} x={-80} look={look} />
    <Eye id={`er-${look}`} x={80} look={look} flip />
    <path d="M-4,30 Q-18,80 -4,90 Q8,94 18,86" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M-40,158 Q-20,140 0,143 Q20,140 40,158 Q20,163 0,163 Q-20,163 -40,158 Z" fill="#8e4a44" />
    <path d="M-42,160 Q-20,138 0,142 Q20,138 42,160" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  </g>
);
const win = (x: number, y: number, w: number, h: number, lit: boolean) => (
  <g key={`${x}-${y}`}>{lit && <ellipse cx={x + w / 2} cy={y + h / 2} rx={w * 1.6} ry={h * 1.1} fill="url(#lamp)" />}<rect x={x} y={y} width={w} height={h} rx={4} fill={lit ? '#ffcf7a' : '#0a0f22'} /><rect x={x + w / 2 - 2} y={y} width={4} height={h} fill="#0a0d18" opacity={0.6} /></g>
);
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 70%, #1d2650 0%, #0d1430 45%, #04060d 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffcf73" stopOpacity={0.6} /><stop offset="100%" stopColor="#ffcf73" stopOpacity={0} /></radialGradient>
      </defs>
      {/* big house behind, lower left: lit empty rooms */}
      <g opacity={0.95}>
        <path d="M60 560 L520 420 L980 560 Z" fill="#2a1414" />
        <rect x={120} y={560} width={800} height={230} fill="#151b36" />
        <path d="M0 790 L120 760 L920 760 L1040 790 Z" fill="#2a1414" />
        <rect x={40} y={790} width={960} height={300} fill="#151b36" />
        {[0, 1, 2, 3].map((i) => win(170 + i * 190, 610, 90, 110, true))}
        {[0, 1, 2, 3].map((i) => win(90 + i * 240, 850, 80, 120, i !== 1))}
      </g>
      <Leela x={1500} y={470} s={1.75} look="side" />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 70, fontFamily: HF, fontWeight: 900, fontSize: 170, lineHeight: 1.1, color: '#ffd23f', whiteSpace: 'nowrap', WebkitTextStroke: `28px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>9 മുറി.</div>
    <div style={{position: 'absolute', left: 60, top: 270, fontFamily: HF, fontWeight: 900, fontSize: 138, lineHeight: 1.1, color: "#fff", whiteSpace: 'nowrap', WebkitTextStroke: `25px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>ഞാൻ മാത്രം.</div>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
  </AbsoluteFill>
);
