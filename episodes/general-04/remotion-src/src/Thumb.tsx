// General 04 thumbnail, built to the thumbnail playbook and the approved G03 A2 finish:
// one huge shaded face (Arun), one emotion (torn, worried), one idea (stuck in the middle),
// warm lamp light from the left (Amma's side) and cool teal light from the right (Meera's side).
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';

const INK = '#120f18';
const SW = 9;
const SKIN = '#b07a58';
const SKIN_SH = '#8e5c40';
const HF = '"Noto Sans Malayalam", sans-serif';

const Eye: React.FC<{x: number; id: string; flip?: boolean; gaze: number}> = ({x, id, flip, gaze}) => {
  const y = 6;
  const w = 42;
  const shape = `M${x - w},${y} Q${x - 6},${y - 36} ${x + w},${y - 2} Q${x + 4},${y + 26} ${x - w},${y} Z`;
  const px = x + gaze;
  const py = y - 1;
  const lidY = y - 14;
  return (
    <g>
      <defs><clipPath id={id}><path d={shape} transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined} /></clipPath></defs>
      <path d={shape} fill="#f4ece2" transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined} />
      <g clipPath={`url(#${id})`}>
        <circle cx={px} cy={py} r={23} fill="#3a2015" />
        <circle cx={px} cy={py} r={11.5} fill={INK} />
        <circle cx={px + 7} cy={py - 8} r={5} fill="#fff" />
        <g transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}>
          <path d={`M${x - w - 10},${y - 60} L${x + w + 10},${y - 60} L${x + w + 10},${lidY - 4} Q${x},${lidY + 4} ${x - w - 10},${lidY} Z`} fill={SKIN_SH} />
        </g>
      </g>
      <g transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}>
        <path d={`M${x - w - 4},${y + 2} Q${x - 4},${lidY + 2} ${x + w + 6},${lidY - 2}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d={`M${x - w + 6},${y + 8} Q${x},${y + 26} ${x + w - 4},${y + 4}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};

const FACE = 'M-150,-70 Q-154,95 -96,175 Q-40,236 0,238 Q40,236 96,175 Q154,95 150,-70 Q146,-212 0,-218 Q-146,-212 -150,-70 Z';

const Arun: React.FC<{x: number; y: number; s: number; gaze: number}> = ({x, y, s, gaze}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* shirt */}
    <path d="M-360,660 Q-350,360 -130,310 L130,310 Q350,360 360,660 Z" fill="#2f4f6b" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-70,306 L0,420 L70,306" fill="#e9e2d6" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-70,306 L-120,360 L-40,410 Z M70,306 L120,360 L40,410 Z" fill="#3c6283" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* neck */}
    <path d="M-60,150 L-64,318 Q0,360 64,318 L60,150 Z" fill={SKIN_SH} stroke={INK} strokeWidth={SW} />
    {/* ears */}
    <ellipse cx={-156} cy={10} rx={26} ry={44} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <ellipse cx={156} cy={10} rx={26} ry={44} fill={SKIN} stroke={INK} strokeWidth={SW} />
    {/* face */}
    <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <defs>
      <clipPath id="faceClipA"><path d={FACE} /></clipPath>
      <linearGradient id="warmL" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffb25e" stopOpacity={0.55} />
        <stop offset="40%" stopColor="#ffb25e" stopOpacity={0.08} />
        <stop offset="55%" stopColor="#1e3a40" stopOpacity={0} />
        <stop offset="100%" stopColor="#1e4c55" stopOpacity={0.5} />
      </linearGradient>
    </defs>
    <g clipPath="url(#faceClipA)">
      <rect x={-170} y={-230} width={340} height={480} fill="url(#warmL)" />
      {/* cool teal rim on the right cheek */}
      <path d="M150,-160 Q170,40 110,200 L170,220 L180,-170 Z" fill="#7fe0d2" opacity={0.55} filter="url(#soft6)" />
      {/* forehead worry lines */}
      <path d="M-60,-120 Q0,-132 60,-120 M-46,-102 Q0,-112 46,-102" fill="none" stroke="#6e4430" strokeWidth={4} opacity={0.55} />
      <ellipse cx={-82} cy={40} rx={42} ry={12} fill="#6a3f2c" opacity={0.4} filter="url(#soft6)" />
      <ellipse cx={82} cy={40} rx={42} ry={12} fill="#6a3f2c" opacity={0.4} filter="url(#soft6)" />
      <path d="M8,10 Q24,60 20,86 Q10,92 2,90 Q14,60 8,10 Z" fill="#6a3f2c" opacity={0.35} filter="url(#soft6)" />
      {/* stubble shadow on jaw */}
      <path d="M-130,90 Q-120,170 -60,214 Q0,246 60,214 Q120,170 130,90 Q100,150 60,160 Q0,176 -60,160 Q-100,150 -130,90 Z" fill="#3a2a24" opacity={0.35} filter="url(#soft6)" />
    </g>
    {/* hair: short, side part */}
    <path d="M-162,-40 Q-182,-250 10,-262 Q190,-252 164,-40 Q152,-150 110,-176 Q40,-150 -40,-168 Q-120,-170 -150,-120 Q-160,-90 -162,-40 Z" fill={INK} />
    <path d="M-60,-240 Q-20,-200 30,-196 M40,-250 Q90,-210 140,-170" fill="none" stroke="#33303f" strokeWidth={5} />
    <path d="M160,-170 Q186,-80 170,-20" fill="none" stroke="#7fe0d2" strokeWidth={6} opacity={0.6} />
    <path d="M-160,-170 Q-186,-80 -170,-20" fill="none" stroke="#ffb25e" strokeWidth={6} opacity={0.6} />
    {/* brows: knitted, inner ends pulled up and together (worry) */}
    <path d="M-134,-34 Q-90,-44 -30,-84" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M134,-34 Q90,-44 30,-84" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M-12,-58 Q-6,-44 -10,-32 M12,-58 Q6,-44 10,-32" fill="none" stroke={SKIN_SH} strokeWidth={5} strokeLinecap="round" />
    <Eye id="eL" x={-80} gaze={gaze} />
    <Eye id="eR" x={80} gaze={gaze} flip />
    {/* nose */}
    <path d="M-4,26 Q-20,82 -4,92 Q10,96 22,88" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {/* moustache */}
    <path d="M-62,128 Q-30,108 0,116 Q30,108 62,128 Q34,124 0,130 Q-34,124 -62,128 Z" fill={INK} />
    {/* tight, pressed mouth */}
    <path d="M-40,160 Q0,150 40,160" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M-22,170 Q0,176 22,170" fill="none" stroke="#8a4a40" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);

const Arun2: React.FC<{x: number; y: number; s: number; gaze: number}> = ({x, y, s, gaze}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* shirt */}
    <path d="M-360,660 Q-350,360 -130,310 L130,310 Q350,360 360,660 Z" fill="#2f4f6b" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-70,306 L0,420 L70,306" fill="#e9e2d6" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-70,306 L-120,360 L-40,410 Z M70,306 L120,360 L40,410 Z" fill="#3c6283" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* neck */}
    <path d="M-60,150 L-64,318 Q0,360 64,318 L60,150 Z" fill={SKIN_SH} stroke={INK} strokeWidth={SW} />
    {/* ears */}
    <ellipse cx={-156} cy={10} rx={26} ry={44} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <ellipse cx={156} cy={10} rx={26} ry={44} fill={SKIN} stroke={INK} strokeWidth={SW} />
    {/* face */}
    <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={SW} />
    <defs>
      <clipPath id="faceClipB"><path d={FACE} /></clipPath>
      <linearGradient id="warmL2" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffb25e" stopOpacity={0.55} />
        <stop offset="40%" stopColor="#ffb25e" stopOpacity={0.08} />
        <stop offset="55%" stopColor="#1e3a40" stopOpacity={0} />
        <stop offset="100%" stopColor="#1e4c55" stopOpacity={0.5} />
      </linearGradient>
    </defs>
    <g clipPath="url(#faceClipB)">
      <rect x={-170} y={-230} width={340} height={480} fill="url(#warmL2)" />
      {/* cool teal rim on the right cheek */}
      <path d="M150,-160 Q170,40 110,200 L170,220 L180,-170 Z" fill="#7fe0d2" opacity={0.55} filter="url(#soft6)" />
      {/* forehead worry lines */}
      <path d="M-60,-120 Q0,-132 60,-120 M-46,-102 Q0,-112 46,-102" fill="none" stroke="#6e4430" strokeWidth={4} opacity={0.55} />
      <ellipse cx={-82} cy={40} rx={42} ry={12} fill="#6a3f2c" opacity={0.4} filter="url(#soft6)" />
      <ellipse cx={82} cy={40} rx={42} ry={12} fill="#6a3f2c" opacity={0.4} filter="url(#soft6)" />
      <path d="M8,10 Q24,60 20,86 Q10,92 2,90 Q14,60 8,10 Z" fill="#6a3f2c" opacity={0.35} filter="url(#soft6)" />
      {/* stubble shadow on jaw */}
      <path d="M-130,90 Q-120,170 -60,214 Q0,246 60,214 Q120,170 130,90 Q100,150 60,160 Q0,176 -60,160 Q-100,150 -130,90 Z" fill="#3a2a24" opacity={0.35} filter="url(#soft6)" />
    </g>
    {/* hair: short, side part */}
    <path d="M-162,-40 Q-182,-250 10,-262 Q190,-252 164,-40 Q152,-150 110,-176 Q40,-150 -40,-168 Q-120,-170 -150,-120 Q-160,-90 -162,-40 Z" fill={INK} />
    <path d="M-60,-240 Q-20,-200 30,-196 M40,-250 Q90,-210 140,-170" fill="none" stroke="#33303f" strokeWidth={5} />
    <path d="M160,-170 Q186,-80 170,-20" fill="none" stroke="#7fe0d2" strokeWidth={6} opacity={0.6} />
    <path d="M-160,-170 Q-186,-80 -170,-20" fill="none" stroke="#ffb25e" strokeWidth={6} opacity={0.6} />
    {/* brows: knitted, inner ends pulled up and together (worry) */}
    <path d="M-136,-30 Q-96,-36 -28,-92" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M136,-30 Q96,-36 28,-92" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M-12,-58 Q-6,-44 -10,-32 M12,-58 Q6,-44 10,-32" fill="none" stroke={SKIN_SH} strokeWidth={5} strokeLinecap="round" />
    <Eye id="eL2" x={-80} gaze={gaze} />
    <Eye id="eR2" x={80} gaze={gaze} flip />
    {/* nose */}
    <path d="M-4,26 Q-20,82 -4,92 Q10,96 22,88" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {/* moustache */}
    <path d="M-62,128 Q-30,108 0,116 Q30,108 62,128 Q34,124 0,130 Q-34,124 -62,128 Z" fill={INK} />
    {/* tight, pressed mouth */}
    <path d="M-42,162 Q0,146 42,162 Q24,186 0,188 Q-24,186 -42,162 Z" fill="#3a1414" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-30,160 Q0,152 30,160 L28,166 Q0,160 -28,166 Z" fill="#efe6da" />
  </g>
);

const Scene: React.FC<{children?: React.ReactNode; ax?: number; as?: number; gaze?: number}> = ({children, ax = 1470, as = 1.72, gaze = -12}) => (
  <AbsoluteFill style={{background: 'linear-gradient(90deg, #3a1d0e 0%, #12171f 48%, #0a2a30 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <radialGradient id="lampW" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffb25e" stopOpacity={0.6} /><stop offset="100%" stopColor="#ffb25e" stopOpacity={0} /></radialGradient>
        <radialGradient id="lampT" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#5fd6c6" stopOpacity={0.5} /><stop offset="100%" stopColor="#5fd6c6" stopOpacity={0} /></radialGradient>
      </defs>
      {/* two doorways: warm (Amma's room) left, teal (Meera's room) right, out of focus */}
      <rect x={60} y={120} width={300} height={900} fill="#ffb25e" opacity={0.18} filter="url(#soft6)" />
      <rect x={1700} y={120} width={260} height={900} fill="#5fd6c6" opacity={0.2} filter="url(#soft6)" />
      <circle cx={420} cy={80} r={260} fill="url(#lampW)" />
      <circle cx={1820} cy={60} r={240} fill="url(#lampT)" />
      {[[260, 170, 46, '#ffb25e'], [520, 110, 30, '#ffb25e'], [1760, 860, 56, '#5fd6c6'], [1880, 640, 34, '#5fd6c6'], [140, 900, 50, '#ffb25e']].map(([cx, cy, r, c], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} opacity={0.16} filter="url(#soft6)" />
      ))}
      <Arun x={ax} y={470} s={as} gaze={gaze} />
    </svg>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)', pointerEvents: 'none'}} />
  </AbsoluteFill>
);

const Word: React.FC<{children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties}> = ({children, size, color = '#fff', style}) => (
  <div style={{position: 'absolute', fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.1, color, whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 6)}px ${INK}`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)', ...style}}>{children}</div>
);

// A (recommended): "I'm in the middle / whose side?"
export const ThumbA: React.FC = () => (
  <Scene>
    <Word size={110} color="#ffd23f" style={{left: 70, top: 200}}>ഞാൻ നടുക്ക്</Word>
    <Word size={190} style={{left: 56, top: 340}}>ആരുടെ</Word>
    <Word size={190} style={{left: 56, top: 560}}>ഭാഗം?</Word>
  </Scene>
);
// B: same face, eyes to the other side, no lead line
export const ThumbB: React.FC = () => (
  <Scene gaze={12}>
    <Word size={150} color="#ffd23f" style={{left: 60, top: 300}}>അമ്മയോ?</Word>
    <Word size={150} style={{left: 60, top: 470}}>ഭാര്യയോ?</Word>
  </Scene>
);

export const ThumbComps: React.FC = () => (
  <>
    <Composition id="ThumbA" component={ThumbA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="ThumbB" component={ThumbB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="ThumbC" component={ThumbC} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);

// Hand gripping from the side: dir 1 = from the left edge
const Hand: React.FC<{x: number; y: number; dir: 1 | -1; skin: string; shade: string; sleeve: string; trim: string; bangles: string[]; mehndi?: boolean}> = ({x, y, dir, skin, shade, sleeve, trim, bangles, mehndi}) => (
  <g transform={`translate(${x},${y}) scale(${dir},1)`}>
    {/* forearm coming from off-frame */}
    <path d="M-700,40 L-120,-30 L-110,110 L-700,190 Z" fill={skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-700,40 L-420,4 L-410,170 L-700,190 Z" fill={sleeve} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-430,6 L-418,170" stroke={trim} strokeWidth={22} />
    {bangles.map((c, i) => (
      <path key={i} d={`M${-300 + i * 26},-12 Q${-280 + i * 26},60 ${-296 + i * 26},146`} stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
    ))}
    {/* back of the hand + four fingers curling over his arm */}
    <path d="M-150,-30 Q-60,-70 30,-40 L40,120 Q-40,150 -140,120 Z" fill={skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${30 + i * 4},${-30 + i * 44}) rotate(${8 + i * 6})`}>
        <rect x={-10} y={-20} width={120} height={42} rx={21} fill={skin} stroke={INK} strokeWidth={SW} />
        <path d={`M70,-16 Q100,0 70,18`} fill="none" stroke={shade} strokeWidth={5} />
      </g>
    ))}
    <path d="M-120,-10 Q-60,-40 0,-20" fill="none" stroke={shade} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    {mehndi && <path d="M-90,30 q20,-20 40,0 q20,20 40,0 M-80,70 q14,14 30,0 M-60,110 q10,10 22,0" fill="none" stroke="#8a3a1c" strokeWidth={5} opacity={0.8} />}
  </g>
);

const PulledScene: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(90deg, #a2471c 0%, #4a2414 30%, #10161c 50%, #0d3c3c 70%, #1d8a7e 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
      </defs>
      {[[120, 200, 70, '#ffcf8a'], [300, 90, 40, '#ffcf8a'], [1800, 180, 70, '#9ff0e4'], [1640, 80, 40, '#9ff0e4']].map(([cx, cy, r, c], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} opacity={0.25} filter="url(#soft6)" />
      ))}
      <g transform="rotate(-2,960,700)">
        <Arun2 x={960} y={470} s={1.06} gaze={0} />
      </g>
      {/* shirt stretched toward both grips */}
      {[0, 1, 2].map((i) => (
        <g key={i} stroke="#1c3348" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8}>
          <path d={`M${880 - i * 10},${900 + i * 50} Q${780},${905 + i * 40} ${720},${880 + i * 45}`} />
          <path d={`M${1040 + i * 10},${900 + i * 50} Q${1140},${905 + i * 40} ${1200},${880 + i * 45}`} />
        </g>
      ))}
      {/* Amma's hand from the left: older, gold bangles, kasavu sleeve */}
      <Hand x={600} y={880} dir={1} skin="#9c6a4a" shade="#6e4430" sleeve="#f1e6cf" trim="#d4a73a" bangles={['#e3b23c', '#e3b23c']} />
      {/* Meera's hand from the right: younger, mehndi, red and green glass bangles */}
      <Hand x={1320} y={880} dir={-1} skin="#c08a66" shade="#8e5c40" sleeve="#1f6f68" trim="#f2c14e" bangles={['#c0392b', '#2e8b57', '#c0392b']} mehndi />
    </svg>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)', pointerEvents: 'none'}} />
  </AbsoluteFill>
);

export const ThumbC: React.FC = () => (
  <PulledScene>
    <Word size={112} style={{left: 0, width: 1920, textAlign: 'center', top: 14}}>ആരുടെ കൂടെ <span style={{color: '#ffd23f'}}>നിൽക്കും?</span></Word>
  </PulledScene>
);
