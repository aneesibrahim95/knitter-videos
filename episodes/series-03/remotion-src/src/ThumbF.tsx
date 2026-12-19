import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SeriesBadge, heavy} from './kit';
import {Anu} from './ThumbC';
const INK = '#0b0d14';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.8)`});
export const ThumbF: React.FC = () => (
  <AbsoluteFill style={{background: '#070a14'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <filter id="b3"><feGaussianBlur stdDeviation="3" /></filter><filter id="b15"><feGaussianBlur stdDeviation="1.5" /></filter>
        <radialGradient id="office" cx="30%" cy="55%" r="60%"><stop offset="0%" stopColor="#5a4020" /><stop offset="100%" stopColor="#0d0b10" /></radialGradient>
        <radialGradient id="home" cx="75%" cy="60%" r="55%"><stop offset="0%" stopColor="#1d3358" /><stop offset="100%" stopColor="#060914" /></radialGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#8fd8ff" stopOpacity={0.6} /><stop offset="100%" stopColor="#8fd8ff" stopOpacity={0} /></radialGradient>
        <clipPath id="L"><path d="M0 0 L 980 0 L 860 1080 L 0 1080 Z" /></clipPath>
        <clipPath id="R"><path d="M980 0 L 1920 0 L 1920 1080 L 860 1080 Z" /></clipPath>
      </defs>
      {/* LEFT: Rahul in a meeting (warm, busy) */}
      <g clipPath="url(#L)">
        <rect width={1000} height={1080} fill="url(#office)" />
        {/* projector screen with chart */}
        <rect x={420} y={380} width={420} height={260} rx={8} fill="#e9d9b4" opacity={0.85} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={470 + i * 90} y={600 - (i + 1) * 45} width={55} height={(i + 1) * 45} fill="#7a5a2a" opacity={0.8} />)}
        <path d="M460 600 L 820 600" stroke="#7a5a2a" strokeWidth={4} />
        {/* other people at the table, blurred */}
        <g filter="url(#b3)" opacity={0.85}>
          <circle cx={700} cy={720} r={48} fill="#1a1410" /><path d="M620 1080 Q 610 800 700 780 Q 790 800 780 1080 Z" fill="#1a1410" />
          <circle cx={870} cy={740} r={44} fill="#1a1410" /><path d="M800 1080 Q 790 820 870 800 Q 950 820 940 1080 Z" fill="#1a1410" />
        </g>
        {/* table */}
        <path d="M0 900 L 1000 860 L 1000 1080 L 0 1080 Z" fill="#2a1d12" />
        {/* Rahul: side profile silhouette with warm rim */}
        <g filter="url(#b15)">
          <path d="M130 1080 Q 110 780 250 730 L 350 730 Q 470 770 470 1080 Z" fill="#14100c" />
          <path d="M350 730 Q 470 770 470 1080" fill="none" stroke="#ffb45a" strokeWidth={6} opacity={0.8} />
          <path d="M260 560 Q 250 470 330 455 Q 410 455 420 540 Q 430 560 445 585 Q 440 595 425 598 Q 428 640 405 655 Q 380 670 350 665 L 345 735 L 270 735 Q 255 650 260 560 Z" fill="#14100c" />
          <path d="M330 455 Q 410 455 420 540 Q 430 560 445 585 Q 440 595 425 598 Q 428 640 405 655" fill="none" stroke="#ffb45a" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          <path d="M255 545 Q 245 450 330 440 Q 405 438 418 505 Q 360 480 300 500 Z" fill="#050403" />
        </g>
      </g>
      {/* RIGHT: Sneha alone at night */}
      <g clipPath="url(#R)">
        <rect x={860} width={1060} height={1080} fill="url(#home)" />
        <rect x={1650} y={330} width={240} height={430} fill="#13223f" stroke="#04070e" strokeWidth={14} />
        {Array.from({length: 10}).map((_, i) => <line key={i} x1={1670 + ((i * 53) % 200)} y1={350 + ((i * 97) % 340)} x2={1664 + ((i * 53) % 200)} y2={395 + ((i * 97) % 340)} stroke="#8fb0d8" strokeWidth={3} opacity={0.5} />)}
        <Anu x={1330} y={700} s={1.12} look="down" tear />
        <ellipse cx={1330} cy={1000} rx={320} ry={160} fill="url(#glow)" opacity={0.6} />
      </g>
      {/* seam */}
      <path d="M980 0 L 860 1080" stroke="#000" strokeWidth={14} />
      <path d="M980 0 L 860 1080" stroke="#c9d3e6" strokeWidth={3} opacity={0.5} />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.4) 100%)'}} />
    {/* headline across the top */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', lineHeight: 1.12}}>
      <div style={{fontSize: 112, ...st(14)}}>പുരുഷന്മാരുടെ <span style={{color: '#ffd23f'}}>സ്നേഹം</span></div>
      <div style={{fontSize: 140, ...st(16)}}>ഇത്രേ ഉള്ളോ?</div>
    </div>
    <div style={{position: 'absolute', left: 30, bottom: 30}}><SeriesBadge scale={0.5} /></div>
  </AbsoluteFill>
);
