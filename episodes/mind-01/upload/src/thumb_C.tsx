import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';

const heavy = '"Noto Sans Malayalam", sans-serif';
const INK = '#0b0b10';
const K = '#04050a';
const RIM = '#a9c8ff';
const st = (w: number) => ({WebkitTextStroke: `${w}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 ${w / 2}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.85)`});
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Woman: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', filter: `drop-shadow(5px -3px 0 ${RIM}) drop-shadow(0 0 26px ${RIM}88)`}}>
    <g fill={K}>
      <path d="M1075 800 C 1090 700 1050 615 985 568 C 958 550 930 552 910 568 L 902 612 C 906 662 930 708 948 745 L 852 740 C 818 744 812 774 826 806 L 836 968 L 938 972 L 924 812 L 1078 812 Z" />
      <path d="M884 540 C 900 552 920 560 940 562 L 926 590 L 890 575 Z" />
      <ellipse cx={866} cy={508} rx={52} ry={56} transform="rotate(-25 866 508)" />
      <circle cx={914} cy={468} r={30} />
      <path d="M892 470 C 930 470 952 510 948 560 L 918 560 C 922 520 910 495 886 488 Z" />
      <path d="M934 572 C 950 600 930 680 900 742 L 868 732 C 888 672 900 610 906 578 Z" />
      <path d="M900 742 C 878 700 858 630 846 572 L 816 578 C 828 640 846 704 868 744 Z" />
      <ellipse cx={834} cy={548} rx={30} ry={42} transform="rotate(-20 834 548)" />
      <ellipse cx={842} cy={972} rx={44} ry={12} />
      <ellipse cx={918} cy={976} rx={36} ry={11} />
    </g>
  </svg>
);

const Scene: React.FC<{l1: React.ReactNode; l2: React.ReactNode}> = ({l1, l2}) => (
  <AbsoluteFill style={{background: '#05070f'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0c1230" /><stop offset="100%" stopColor="#04060d" /></linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14275e" /><stop offset="100%" stopColor="#3a5fae" /></linearGradient>
        <radialGradient id="moonglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#bcd3ff" stopOpacity={0.45} /><stop offset="100%" stopColor="#bcd3ff" stopOpacity={0} /></radialGradient>
        <radialGradient id="redglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ff2d2d" stopOpacity={0.5} /><stop offset="100%" stopColor="#ff2d2d" stopOpacity={0} /></radialGradient>
        <linearGradient id="beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#bcd3ff" stopOpacity={0.18} /><stop offset="100%" stopColor="#bcd3ff" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#wall)" />
      <ellipse cx={1500} cy={520} rx={520} ry={430} fill="url(#moonglow)" />
      <rect x={1290} y={340} width={430} height={400} fill="url(#sky)" />
      <circle cx={1600} cy={430} r={44} fill="#f3f0e2" />
      {[0, 1, 2].map((i) => <rect key={i} x={1395 + i * 110} y={340} width={7} height={400} fill={K} />)}
      <rect x={1290} y={340} width={430} height={400} fill="none" stroke={K} strokeWidth={22} />
      <path d="M1290 740 L 1720 740 L 1500 1080 L 700 1080 Z" fill="url(#beam)" />
      <rect x={1010} y={790} width={760} height={86} rx={14} fill="#1c2452" />
      <path d="M1010 802 Q 1300 770 1770 810 L 1770 876 L 1010 876 Z" fill="#2c376e" />
      <rect x={1600} y={770} width={150} height={44} rx={18} fill="#3a4680" />
      <rect x={1010} y={872} width={760} height={60} fill={K} />
      <rect x={1750} y={650} width={34} height={280} rx={8} fill={K} />
      <rect x={0} y={980} width={1920} height={100} fill="#05060c" />
      <ellipse cx={420} cy={800} rx={380} ry={250} fill="url(#redglow)" />
      <rect x={240} y={850} width={360} height={230} fill={K} />
      <rect x={270} y={720} width={300} height={136} rx={24} fill="#0c0d14" stroke="#262a38" strokeWidth={5} />
      <rect x={290} y={738} width={260} height={100} rx={12} fill="#1a0505" />
      {Array.from({length: 26}).map((_, i) => <circle key={i} cx={900 + rnd(i) * 700} cy={760 + rnd(i + 7) * 280} r={1.5 + rnd(i * 3) * 2} fill="#dfe8ff" opacity={0.25} />)}
    </svg>
    <div style={{position: 'absolute', left: 290, top: 738, width: 260, height: 100, lineHeight: '100px', textAlign: 'center', fontFamily: 'DejaVu Sans Mono, monospace', fontWeight: 700, fontSize: 84, color: '#ff3b30', textShadow: '0 0 24px #ff3b30, 0 0 50px #ff3b3099'}}>1:45</div>
    <Woman />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 65%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: heavy, fontWeight: 900, color: '#fff', lineHeight: 1.12, fontSize: 112, ...st(18)}}>
      <div>{l1}</div>
      <div>{l2}</div>
    </div>
  </AbsoluteFill>
);
const R: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: '#ff4d4d'}}>{children}</span>;
export const ThumbA: React.FC = () => <Scene l1="ഉറങ്ങാൻ കിടന്നാൽ" l2={<>തുടങ്ങുന്ന <R>ചിന്തകൾ</R></>} />;
export const ThumbB: React.FC = () => <Scene l1="എല്ലാവരും ഉറങ്ങി" l2={<>എനിക്ക് മാത്രം <R>ഉറക്കമില്ല</R></>} />;
registerRoot(() => (<>
  <Composition id="ThumbA" component={ThumbA} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ThumbB" component={ThumbB} width={1920} height={1080} fps={30} durationInFrames={1} />
</>));
