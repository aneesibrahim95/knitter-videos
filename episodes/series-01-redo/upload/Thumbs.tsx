import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';
const INK = '#120f18'; const SW = 9; const HF = '"Noto Sans Malayalam", sans-serif';
type Mood = 'sad' | 'angry';
const Eye: React.FC<{x: number; id: string; flip?: boolean; mood: Mood; skinSh: string}> = ({x, id, flip, mood, skinSh}) => {
  const y = 4, w = 44;
  const shape = `M${x - w},${y} Q${x - 4},${y - 34} ${x + w},${y - 2} Q${x + 4},${y + 26} ${x - w},${y} Z`;
  const lidY = mood === 'sad' ? y - 4 : y - 16;
  const px = mood === 'sad' ? x - 6 : x - 14; const py = mood === 'sad' ? y + 8 : y + 2;
  const cx = flip ? 2 * x - px : px;
  return (
    <g transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}>
      <defs><clipPath id={id}><path d={shape} /></clipPath></defs>
      <path d={shape} fill="#efe6da" />
      <g clipPath={`url(#${id})`}>
        <g transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}>
          <circle cx={cx} cy={py} r={23} fill="#3b2216" /><circle cx={cx} cy={py} r={11} fill={INK} /><circle cx={cx + 8} cy={py - 8} r={5} fill="#fff" />
        </g>
        <path d={`M${x - w - 10},${y - 60} L${x + w + 10},${y - 60} L${x + w + 10},${lidY - 6} Q${x},${lidY + 4} ${x - w - 10},${lidY + 6} Z`} fill={skinSh} />
      </g>
      <path d={`M${x - w - 4},${y + 4} Q${x - 4},${lidY} ${x + w + 6},${lidY - 6}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${x - w + 6},${y + 6} Q${x},${y + 26} ${x + w - 4},${y + 2}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      {mood === 'sad' && <path d={`M${x - w + 4},${y + 30} Q${x},${y + 44} ${x + w - 6},${y + 28}`} fill="none" stroke={skinSh} strokeWidth={6} strokeLinecap="round" opacity={0.8} />}
    </g>
  );
};
const Man: React.FC<{x: number; y: number; s: number; mood: Mood; old?: boolean; shirt: string; rim: string; glow?: string}> = ({x, y, s, mood, old, shirt, rim, glow}) => {
  const SKIN = old ? '#a8714d' : '#ad7550'; const SKIN_SH = old ? '#865538' : '#8c5a3c';
  const hair = old ? '#c9c4bc' : INK; const hairDark = old ? '#8f8a84' : INK;
  const head = 'M-155,-70 Q-160,100 -110,170 Q-50,232 0,234 Q50,232 110,170 Q160,100 155,-70 Q150,-222 0,-226 Q-150,-222 -155,-70 Z';
  const id = old ? 'o' : 'a';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-340,640 Q-330,340 -125,298 L125,298 Q330,340 340,640 Z" fill={shirt} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-70,298 L0,380 L70,298" fill={shirt} stroke={INK} strokeWidth={SW} strokeLinejoin="round" opacity={0.85} />
      <path d="M-64,150 L-70,310 Q0,350 70,310 L64,150 Z" fill={SKIN_SH} stroke={INK} strokeWidth={SW} />
      <ellipse cx={-160} cy={0} rx={28} ry={46} fill={SKIN} stroke={INK} strokeWidth={SW} />
      <ellipse cx={160} cy={0} rx={28} ry={46} fill={SKIN} stroke={INK} strokeWidth={SW} />
      <path d={head} fill={SKIN} stroke={INK} strokeWidth={SW} />
      <defs>
        <clipPath id={`f${id}`}><path d={head} /></clipPath>
        <linearGradient id={`sh${id}`} x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stopColor="#3a2118" stopOpacity={0} /><stop offset="55%" stopColor="#3a2118" stopOpacity={0} /><stop offset="100%" stopColor="#2a160f" stopOpacity={0.6} /></linearGradient>
        <linearGradient id={`rm${id}`} x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={rim} stopOpacity={0.45} /><stop offset="35%" stopColor={rim} stopOpacity={0} /></linearGradient>
        <linearGradient id={`gl${id}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor={glow ?? rim} stopOpacity={glow ? 0.45 : 0} /><stop offset="60%" stopColor={glow ?? rim} stopOpacity={0} /></linearGradient>
      </defs>
      <g clipPath={`url(#f${id})`}>
        <rect x={-170} y={-240} width={340} height={490} fill={`url(#sh${id})`} />
        <rect x={-170} y={-240} width={340} height={490} fill={`url(#rm${id})`} />
        <rect x={-170} y={-240} width={340} height={490} fill={`url(#gl${id})`} />
        <ellipse cx={-82} cy={40} rx={44} ry={13} fill="#6e4130" opacity={0.4} filter="url(#s6)" />
        <ellipse cx={82} cy={40} rx={44} ry={13} fill="#6e4130" opacity={0.4} filter="url(#s6)" />
        <path d="M8,10 Q24,60 20,86 Q10,92 2,90 Q14,60 8,10 Z" fill="#6e4130" opacity={0.35} filter="url(#s6)" />
        {old && <>
          <path d="M-120,-118 Q0,-132 120,-118" fill="none" stroke={SKIN_SH} strokeWidth={5} opacity={0.7} />
          <path d="M-100,-98 Q0,-110 100,-98" fill="none" stroke={SKIN_SH} strokeWidth={4} opacity={0.6} />
          <path d="M-70,96 Q-86,140 -66,176 M70,96 Q86,140 66,176" fill="none" stroke={SKIN_SH} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        </>}
      </g>
      {old
        ? <path d="M-166,-40 Q-176,-170 -100,-206 Q-60,-150 -20,-168 Q60,-150 120,-200 Q180,-150 170,-40 Q156,-110 120,-132 Q40,-140 -40,-136 Q-120,-130 -150,-100 Z" fill={hair} stroke={hairDark} strokeWidth={4} />
        : <path d="M-166,-30 Q-190,-250 -10,-262 Q160,-270 176,-110 Q182,-60 164,-24 Q150,-130 70,-150 Q-30,-128 -120,-148 Q-156,-100 -166,-30 Z" fill={hair} />}
      {mood === 'angry' ? <>
        <path d="M-136,-56 Q-96,-62 -36,-40" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <path d="M36,-40 Q96,-62 136,-56" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <path d="M-14,-56 Q-8,-40 -12,-26 M14,-56 Q8,-40 12,-26" fill="none" stroke={SKIN_SH} strokeWidth={6} strokeLinecap="round" />
      </> : <>
        <path d="M-136,-44 Q-90,-60 -40,-76" fill="none" stroke={hairDark} strokeWidth={18} strokeLinecap="round" />
        <path d="M40,-76 Q90,-60 136,-44" fill="none" stroke={hairDark} strokeWidth={18} strokeLinecap="round" />
        <path d="M-30,-90 Q0,-96 30,-90" fill="none" stroke={SKIN_SH} strokeWidth={5} strokeLinecap="round" />
      </>}
      <Eye id={`${id}l`} x={-82} mood={mood} skinSh={SKIN_SH} />
      <Eye id={`${id}r`} x={82} flip mood={mood} skinSh={SKIN_SH} />
      <path d="M-4,20 Q-22,78 -6,90 Q10,96 22,86" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M-30,92 Q-40,78 -28,70 M30,92 Q40,78 28,70" fill="none" stroke={SKIN_SH} strokeWidth={5} strokeLinecap="round" />
      <path d="M-66,118 Q-32,98 0,110 Q32,98 66,118 Q32,130 0,122 Q-32,130 -66,118 Z" fill={old ? '#b9b3aa' : INK} stroke={old ? '#7d7870' : 'none'} strokeWidth={3} />
      {mood === 'angry' ? <>
        <path d="M-44,160 Q0,150 44,160 Q0,172 -44,160 Z" fill="#7d3f36" />
        <path d="M-46,160 Q0,148 46,160" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M-112,120 Q-104,146 -112,168 M112,120 Q104,146 112,168" fill="none" stroke={SKIN_SH} strokeWidth={6} strokeLinecap="round" />
      </> : <>
        <path d="M-40,168 Q0,150 40,168 Q0,160 -40,168 Z" fill="#7d3f36" />
        <path d="M-42,170 Q0,148 42,170" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </>}
    </g>
  );
};
const Head: React.FC<{a: string; b: string; top?: number; left?: number}> = ({a, b, top = 40, left = 60}) => (
  <div style={{position: 'absolute', left, top, fontFamily: HF, fontWeight: 900, lineHeight: 1.12, whiteSpace: 'nowrap'}}>
    <div style={{fontSize: 86, color: '#ffd23f', WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>{a}</div>
    <div style={{fontSize: 132, color: '#fff', WebkitTextStroke: `24px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>{b}</div>
  </div>
);
const Defs = () => <defs><filter id="s6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter><filter id="s20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20" /></filter></defs>;
const Vig = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />;

// S01: Rajan, alone in the big house at night, TV glow on his face; the health report lies beside him
export const T1: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 50%, #24365a 0%, #121b33 45%, #05070f 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Defs />
      {/* the big house, low left, upstairs windows dark, one lamp downstairs */}
      <g opacity={0.95}>
        <path d="M60 1080 L60 800 L300 690 L540 800 L540 1080 Z" fill="#0d1428" stroke="#1d2a4a" strokeWidth={6} />
        <path d="M30 810 L300 670 L570 810" fill="none" stroke="#2b3c66" strokeWidth={14} strokeLinejoin="round" />
        {[[120, 840], [250, 840], [380, 840]].map(([x, y], i) => <rect key={i} x={x} y={y} width={80} height={70} fill="#070b16" stroke="#26365c" strokeWidth={5} />)}
        <rect x={120} y={960} width={80} height={70} fill="#ffcf73" opacity={0.9} /><rect x={120} y={960} width={80} height={70} fill="#ffcf73" filter="url(#s20)" />
        <rect x={250} y={960} width={80} height={70} fill="#070b16" stroke="#26365c" strokeWidth={5} />
        <rect x={380} y={960} width={80} height={70} fill="#070b16" stroke="#26365c" strokeWidth={5} />
      </g>
      {[[700, 160, 40, '#8fb8ff'], [980, 900, 50, '#8fb8ff'], [1000, 120, 30, '#ffcf73'], [640, 820, 36, '#ffcf73']].map(([cx, cy, r, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} opacity={0.12} filter="url(#s6)" />)}
      <Man x={1400} y={738} s={1.45} mood="sad" old shirt="#d9d2c3" rim="#ffcf73" glow="#7fb2ff" />
      {/* blue TV light from below-left */}
      <ellipse cx={1200} cy={1080} rx={500} ry={200} fill="#7fb2ff" opacity={0.18} filter="url(#s20)" />
    </svg>
    <Vig />
    <Head a="ഷുഗറും ബിപിയും നോർമൽ" b="പക്ഷേ ഒറ്റയ്ക്കാണ്" />
  </AbsoluteFill>
);

// S02: Arjun, hard angry stare; the wet towel on the bed is the trigger
export const T2: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 45%, #3a2c4a 0%, #1a1426 45%, #07060c 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Defs />
      <circle cx={1880} cy={240} r={260} fill="#ffcf73" opacity={0.18} filter="url(#s20)" />
      {/* bed + wet towel, lower left */}
      <path d="M40 1080 L40 900 Q40 870 70 870 L760 870 Q790 870 790 900 L790 1080 Z" fill="#3b2f52" stroke={INK} strokeWidth={8} />
      <path d="M40 900 L790 900" stroke="#4d3f68" strokeWidth={10} />
      <path d="M260 860 Q300 820 420 830 Q560 820 600 850 Q620 880 590 905 Q470 930 330 915 Q250 905 260 860 Z" fill="#e8eef5" stroke={INK} strokeWidth={8} />
      <path d="M300 870 Q420 860 560 872 M310 893 Q430 885 570 893" stroke="#9fb4c9" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* wet patch + drips */}
      <ellipse cx={430} cy={935} rx={190} ry={28} fill="#1f1830" opacity={0.85} />
      {[[360, 950], [470, 958], [540, 946]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-9 18 0 26 q9 -8 0 -26 Z`} fill="#8fd0ff" opacity={0.9} />)}
      <Man x={1400} y={738} s={1.45} mood="angry" shirt="#5f7f99" rim="#ffcf73" />
    </svg>
    <Vig />
    <Head a="കട്ടിലിൽ ഒരു നനഞ്ഞ തോർത്ത്" b="വീട്ടിൽ വലിയ വഴക്ക്" />
  </AbsoluteFill>
);
