// General 04 thumbnail D: "pulled both ways", redrawn as a shaded vector illustration
// (no black cartoon outlines; skin-tone edges, soft shadows, warm/teal rim light).
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import '@fontsource/noto-sans-malayalam/900.css';

const HF = '"Noto Sans Malayalam", sans-serif';
const SK = {base: '#b47a55', light: '#d39a70', shade: '#86522f', deep: '#5e3420', line: '#4a2818'};
const WARM = '#ffad5c';
const TEAL = '#5fd8c8';
const HAIR = '#17110f';

const Defs: React.FC = () => (
  <defs>
    <filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" /></filter>
    <filter id="b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
    <filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
    <filter id="b22" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
    <filter id="dof" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
    <filter id="b40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
    <filter id="grainF"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" /></filter>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#e07a35" />
      <stop offset="28%" stopColor="#9a4f24" />
      <stop offset="50%" stopColor="#3c3434" />
      <stop offset="72%" stopColor="#1d6863" />
      <stop offset="100%" stopColor="#2bb39e" />
    </linearGradient>
    <linearGradient id="skinG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor={SK.light} />
      <stop offset="55%" stopColor={SK.base} />
      <stop offset="100%" stopColor={SK.shade} />
    </linearGradient>
    <linearGradient id="shirtG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#5b7fa6" />
      <stop offset="50%" stopColor="#36557a" />
      <stop offset="100%" stopColor="#223a57" />
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fff1b0" />
      <stop offset="45%" stopColor="#e2a92e" />
      <stop offset="100%" stopColor="#8a5a10" />
    </linearGradient>
  </defs>
);

const HEAD = 'M-142,-40 C-146,70 -118,150 -66,196 C-36,220 36,220 66,196 C118,150 146,70 142,-40 C138,-170 76,-222 0,-222 C-76,-222 -138,-170 -142,-40 Z';

const Eye: React.FC<{x: number; side: 1 | -1}> = ({x, side}) => {
  // side: -1 = viewer-left eye, 1 = viewer-right eye. Inner corner toward x=0.
  const inner = x - side * 46;
  const outer = x + side * 50;
  const top = -2;
  const shape = `M${inner},4 C${inner + side * 18},${top - 22} ${outer - side * 22},${top - 24} ${outer},${-2} C${outer - side * 26},${16} ${inner + side * 24},${18} ${inner},4 Z`;
  const id = `eye${side}`;
  return (
    <g>
      {/* socket shadow + bags */}
      <ellipse cx={x} cy={-4} rx={62} ry={30} fill={SK.shade} opacity={0.22} filter="url(#b10)" />
      <defs><clipPath id={id}><path d={shape} /></clipPath></defs>
      <path d={shape} fill="#efe6dc" />
      <g clipPath={`url(#${id})`}>
        <circle cx={x - side * 4} cy={2} r={18} fill="#5a3420" />
        <circle cx={x - side * 4} cy={2} r={18} fill="none" stroke="#2a170d" strokeWidth={3} />
        <circle cx={x - side * 4} cy={2} r={8.5} fill="#120a07" />
        <circle cx={x - side * 4 + 6} cy={-4} r={4.5} fill="#fff" opacity={0.95} />
        {/* upper-lid shadow on the eyeball */}
        <rect x={x - 70} y={-40} width={140} height={30} fill={SK.deep} opacity={0.3} filter="url(#b2)" />
      </g>
      {/* lash line, thick at outer end */}
      <path d={`M${inner},4 C${inner + side * 18},${top - 22} ${outer - side * 22},${top - 24} ${outer + side * 4},${-4}`} fill="none" stroke="#140c08" strokeWidth={6} strokeLinecap="round" />
      {/* lid crease */}
      <path d={`M${inner + side * 8},${-20} C${x},${-46} ${outer - side * 14},${-44} ${outer + side * 2},${-22}`} fill="none" stroke={SK.deep} strokeWidth={3.5} opacity={0.55} />
    </g>
  );
};

/** Arun: worried, strained, looking at the viewer */
const Man: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* torso + shoulders + upper arms */}
    <path d="M-420,760 L-405,380 C-400,290 -330,250 -230,230 L-60,205 L60,205 L230,230 C330,250 400,290 405,380 L420,760 Z" fill="url(#shirtG)" />
    {/* arm separation creases */}
    <path d="M-250,330 C-262,470 -250,600 -240,760" fill="none" stroke="#1a2c42" strokeWidth={10} opacity={0.55} filter="url(#b5)" />
    <path d="M250,330 C262,470 250,600 240,760" fill="none" stroke="#1a2c42" strokeWidth={10} opacity={0.55} filter="url(#b5)" />
    {/* rim light on shoulders */}
    <path d="M-405,380 C-400,290 -330,250 -230,230" fill="none" stroke={WARM} strokeWidth={10} opacity={0.75} filter="url(#b5)" />
    <path d="M405,380 C400,290 330,250 230,230" fill="none" stroke={TEAL} strokeWidth={10} opacity={0.75} filter="url(#b5)" />
    {/* neck */}
    <path d="M-64,120 L-70,226 C-30,260 30,260 70,226 L64,120 Z" fill={SK.base} />
    <path d="M-70,150 C-20,215 20,215 70,150 L70,200 C20,250 -20,250 -70,200 Z" fill={SK.deep} opacity={0.55} filter="url(#b10)" />
    {/* collar + placket */}
    <path d="M-80,206 L-10,300 L-130,280 L-150,224 Z" fill="#4a6d94" />
    <path d="M80,206 L10,300 L130,280 L150,224 Z" fill="#2c4766" />
    <path d="M-62,208 L0,300 L62,208 Z" fill={SK.shade} />
    <path d="M-4,330 L-4,760" stroke="#1e3450" strokeWidth={5} />
    {[400, 500, 600, 700].map((yy) => <circle key={yy} cx={10} cy={yy} r={7} fill="#d9dde3" opacity={0.8} />)}
    {/* ears */}
    <ellipse cx={-146} cy={10} rx={26} ry={44} fill={SK.base} />
    <ellipse cx={-144} cy={12} rx={12} ry={26} fill={SK.shade} opacity={0.6} />
    <ellipse cx={146} cy={10} rx={26} ry={44} fill={SK.shade} />
    <ellipse cx={144} cy={12} rx={12} ry={26} fill={SK.deep} opacity={0.6} />
    {/* head */}
    <path d={HEAD} fill="url(#skinG)" />
    <defs><clipPath id="headC"><path d={HEAD} /></clipPath></defs>
    <g clipPath="url(#headC)">
      {/* warm key light left, teal fill right */}
      <ellipse cx={-150} cy={-20} rx={80} ry={220} fill={WARM} opacity={0.45} filter="url(#b22)" />
      <ellipse cx={170} cy={0} rx={70} ry={220} fill={TEAL} opacity={0.35} filter="url(#b22)" />
      {/* temple + cheekbone shading */}
      <ellipse cx={110} cy={70} rx={60} ry={110} fill={SK.deep} opacity={0.35} filter="url(#b22)" />
      <ellipse cx={-70} cy={70} rx={50} ry={30} fill="#d9745a" opacity={0.28} filter="url(#b10)" />
      {/* forehead highlight + worry creases */}
      <ellipse cx={-30} cy={-120} rx={70} ry={30} fill="#ffd3a8" opacity={0.25} filter="url(#b10)" />
      <path d="M-56,-118 C-20,-130 20,-130 56,-118" fill="none" stroke={SK.deep} strokeWidth={3} opacity={0.18} filter="url(#b2)" />
      
      {/* stubble / beard shadow */}
      <path d="M-138,70 C-120,150 -70,206 0,214 C70,206 120,150 138,70 C110,120 70,140 40,138 C20,128 -20,128 -40,138 C-70,140 -110,120 -138,70 Z" fill="#2a1a14" opacity={0.22} filter="url(#b5)" />
      {/* under-jaw shadow cast */}
      <ellipse cx={0} cy={230} rx={150} ry={40} fill={SK.deep} opacity={0.5} filter="url(#b10)" />
    </g>
    {/* hair: full, wavy top, hairline low on the forehead, short sides */}
    <path d="M-152,-10 C-172,-130 -140,-238 -40,-268 C40,-290 140,-262 162,-170 C172,-110 162,-50 152,-10 C146,-70 136,-110 112,-132 C80,-120 50,-128 22,-142 C-10,-122 -50,-118 -84,-128 C-110,-120 -138,-80 -152,-10 Z" fill={HAIR} />
    <path d="M-84,-128 C-60,-150 -30,-160 0,-156 C-26,-140 -56,-128 -84,-128 Z M22,-142 C50,-162 90,-160 112,-132 C84,-142 52,-142 22,-142 Z" fill={HAIR} />
    <path d="M-110,-214 C-70,-252 0,-266 60,-250 M-60,-180 C-20,-206 40,-214 96,-196 M-130,-150 C-110,-190 -70,-214 -30,-222" fill="none" stroke={WARM} strokeWidth={10} opacity={0.22} filter="url(#b5)" />
    <path d="M120,-220 C152,-180 166,-120 158,-40" fill="none" stroke={TEAL} strokeWidth={6} opacity={0.6} filter="url(#b2)" />
    {/* brows: tapered, inner ends raised and pinched (worry) */}
    <path d="M-128,-40 C-106,-52 -70,-58 -40,-66 C-28,-70 -20,-70 -18,-66 C-24,-58 -42,-52 -66,-48 C-92,-42 -114,-34 -128,-32 Z" fill="#1a110d" />
    <path d="M128,-40 C106,-52 70,-58 40,-66 C28,-70 20,-70 18,-66 C24,-58 42,-52 66,-48 C92,-42 114,-34 128,-32 Z" fill="#1a110d" />
    
    <Eye x={-70} side={-1} />
    <Eye x={70} side={1} />
    {/* finish: nose-bridge light, cheek warmth, hair strands */}
    <path d="M-4,-30 C-8,10 -10,50 -8,76" fill="none" stroke="#ffd9b0" strokeWidth={10} opacity={0.28} filter="url(#b5)" />
    <ellipse cx={-82} cy={78} rx={40} ry={24} fill="#e07b60" opacity={0.22} filter="url(#b10)" />
    <ellipse cx={86} cy={78} rx={36} ry={22} fill="#c86a52" opacity={0.16} filter="url(#b10)" />
    {/* nose */}
    <path d="M12,-20 C22,30 30,62 30,82 C20,74 14,50 12,-20 Z" fill={SK.deep} opacity={0.45} filter="url(#b5)" />
    <ellipse cx={0} cy={86} rx={26} ry={18} fill={SK.light} opacity={0.55} filter="url(#b5)" />
    <path d="M-10,0 C-14,40 -26,66 -30,84" fill="none" stroke={SK.shade} strokeWidth={5} opacity={0.55} filter="url(#b2)" />
    <path d="M-38,92 C-30,104 -14,108 0,106 C14,108 30,104 38,92" fill="none" stroke={SK.deep} strokeWidth={4} opacity={0.6} />
    <path d="M-34,92 C-30,78 -20,76 -12,84 M34,92 C30,78 20,76 12,84" fill="none" stroke={SK.deep} strokeWidth={4} opacity={0.65} />
    <ellipse cx={-14} cy={96} rx={9} ry={5} fill="#2a140b" opacity={0.85} />
    <ellipse cx={14} cy={96} rx={9} ry={5} fill="#2a140b" opacity={0.85} />
    {/* moustache */}
    <path d="M-66,134 C-50,112 -22,106 0,114 C22,106 50,112 66,134 C48,126 26,126 0,130 C-26,126 -48,126 -66,134 Z" fill="#17100c" />
    {/* closed mouth: small awkward, helpless press of the lips */}
    <path d="M-40,160 C-22,152 -8,156 0,156 C8,156 22,152 40,160 C26,168 12,170 0,170 C-12,170 -26,168 -40,160 Z" fill="#8a4a3c" />
    <path d="M-40,160 C-22,154 -8,158 0,158 C8,158 22,154 40,160" fill="none" stroke="#4a2018" strokeWidth={4} strokeLinecap="round" />
    <path d="M-26,176 C-10,184 10,184 26,176" fill="none" stroke={SK.light} strokeWidth={6} opacity={0.5} filter="url(#b2)" />
  </g>
);

/** A hand gripping his upper arm, seen from the back. dir 1 = arm enters from the left edge. */
const Hand: React.FC<{x: number; y: number; dir: 1 | -1; skin: [string, string, string]; sleeve: string; sleeveDark: string; trim: string; bangles: 'gold' | 'glass'; mehndi?: boolean; rim: string}> = ({
  x, y, dir, skin, sleeve, sleeveDark, trim, bangles, mehndi, rim,
}) => {
  const [base, light, shade] = skin;
  // fingers: from knuckle line at x~0 wrap rightwards and down over the arm
  const fingers = [
    {k: [14, -56], m: [96, -52], t: [124, -6], w: 31},
    {k: [20, -20], m: [106, -12], t: [130, 34], w: 32},
    {k: [18, 16], m: [100, 26], t: [122, 70], w: 30},
    {k: [8, 50], m: [76, 64], t: [96, 100], w: 26},
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${dir},1)`}>
      {/* forearm */}
      <path d="M-720,-40 C-500,-60 -260,-70 -120,-66 L-110,84 C-260,96 -500,104 -720,120 Z" fill={base} />
      <path d="M-720,72 C-500,70 -260,72 -110,70 L-110,84 C-260,96 -500,104 -720,120 Z" fill={shade} opacity={0.6} />
      <path d="M-720,-40 C-500,-60 -260,-70 -120,-66" fill="none" stroke={rim} strokeWidth={6} opacity={0.6} filter="url(#b2)" />
      {/* sleeve */}
      <path d="M-760,-70 C-640,-74 -560,-78 -470,-76 L-455,122 C-560,126 -640,130 -760,140 Z" fill={sleeve} />
      <path d="M-760,96 C-640,100 -560,104 -455,100 L-455,122 C-560,126 -640,130 -760,140 Z" fill={sleeveDark} opacity={0.8} />
      <path d="M-478,-76 L-462,122" stroke={trim} strokeWidth={26} />
      <path d="M-478,-76 L-462,122" stroke="#fff6c8" strokeWidth={4} opacity={0.5} transform="translate(-6,0)" />
      {/* bangles */}
      {(bangles === 'gold' ? [['url(#gold)', 0], ['url(#gold)', 30]] : [['#c62828', 0], ['#1f8a4c', 22], ['#c62828', 44], ['#e0b33a', 64]]).map(([c, dx], i) => (
        <g key={i}>
          <ellipse cx={-330 + (dx as number)} cy={30} rx={bangles === 'gold' ? 13 : 9} ry={104} fill="none" stroke={c as string} strokeWidth={bangles === 'gold' ? 16 : 11} />
          <ellipse cx={-334 + (dx as number)} cy={10} rx={3} ry={50} fill="#fff" opacity={0.55} />
        </g>
      ))}
      {/* slim hand, seen from the side, holding the outside of his arm; fingers go behind the arm */}
      <path d="M-150,-58 C-100,-74 -40,-72 0,-56 C26,-44 34,-14 30,18 C26,50 6,66 -30,70 C-80,74 -120,70 -150,64 Z" fill={base} />
      <path d="M-150,40 C-110,52 -60,56 -30,56 C0,52 20,38 28,18 C30,46 10,66 -30,70 C-80,74 -120,70 -150,64 Z" fill={shade} opacity={0.5} filter="url(#b2)" />
      <path d="M-150,-58 C-100,-74 -40,-72 0,-56" fill="none" stroke={rim} strokeWidth={6} opacity={0.55} filter="url(#b2)" />
      <ellipse cx={-60} cy={-20} rx={60} ry={18} fill={light} opacity={0.35} filter="url(#b10)" />
      {/* thumb resting lightly on the front of his sleeve */}
      <path d="M-10,-40 C24,-46 56,-40 76,-26 C88,-18 86,-6 74,-4 C54,-2 30,-10 0,-12 Z" fill={base} />
      <path d="M0,-14 C30,-10 54,-4 74,-4 C86,-6 88,-14 84,-20" fill="none" stroke={shade} strokeWidth={4} opacity={0.6} filter="url(#b2)" />
      <ellipse cx={70} cy={-20} rx={11} ry={7} fill="#e8bfa8" opacity={0.75} />
      {/* soft contact shadow where fingers wrap behind the arm */}
      <path d="M26,-44 C40,-20 40,30 24,62" fill="none" stroke="#000" strokeWidth={10} opacity={0.18} filter="url(#b5)" />
      {mehndi && (
        <g stroke="#7a2e12" strokeWidth={3} fill="none" opacity={0.7}>
          <circle cx={-70} cy={4} r={18} />
          <circle cx={-70} cy={4} r={8} />
          <path d="M-120,-30 q12,-10 24,0 q12,10 24,0 M-120,42 q12,10 24,0 q12,-10 24,0 M30,-30 l12,2 M48,-26 l12,2" />
        </g>
      )}
    </g>
  );
};

const PulledG: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Defs />
      <rect width={1920} height={1080} fill="url(#bg)" />
      {/* bokeh: home lamps left, cooler lights right */}
      {[[140, 220, 90, '#ffcf8a', 0.22], [360, 110, 50, '#ffcf8a', 0.2], [250, 520, 60, '#ffb064', 0.12], [1780, 220, 90, '#9ff0e4', 0.22], [1580, 120, 46, '#9ff0e4', 0.2], [1700, 540, 60, '#7fe0d2', 0.12]].map(([cx, cy, r, c, o], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string} opacity={o as number} filter="url(#b10)" />
      ))}
      {/* soft back-light behind the head */}
      <ellipse cx={960} cy={480} rx={380} ry={320} fill="#ffe2b8" opacity={0.18} filter="url(#b40)" />
      <g transform="rotate(-1,960,700)">
        <Man x={960} y={540} s={1.26} />
      </g>
      <g filter="url(#dof)">
      {/* Amma: older hand, gold bangles, kasavu sleeve */}
      <g transform="translate(500,900) rotate(-14) scale(0.95) translate(-500,-900)"><Hand x={500} y={900} dir={1} skin={['#9a6646', '#b9845f', '#6f4229']} sleeve="#efe3c8" sleeveDark="#cdbb93" trim="url(#gold)" bangles="gold" rim={WARM} /></g>
      {/* Meera: younger hand, mehndi, red-green glass bangles, teal churidar sleeve */}
      <g transform="translate(1420,900) rotate(14) scale(0.95) translate(-1420,-900)"><Hand x={1420} y={900} dir={-1} skin={['#c18e68', '#dcae86', '#93613f']} sleeve="#1d7a70" sleeveDark="#0f4f49" trim="#e7b84a" bangles="glass" mehndi rim={TEAL} /></g>
      </g>
      {/* soft warm/teal glow over the blurred foreground so it reads as light, not smudge */}
      <ellipse cx={180} cy={1000} rx={360} ry={160} fill="#ffb064" opacity={0.18} filter="url(#b40)" />
      <ellipse cx={1740} cy={1000} rx={360} ry={160} fill="#7fe0d2" opacity={0.16} filter="url(#b40)" />
      <rect width={1920} height={1080} filter="url(#grainF)" />
    </svg>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.28) 100%)', pointerEvents: 'none'}} />
  </AbsoluteFill>
);

const Word: React.FC<{children: React.ReactNode; size: number; style?: React.CSSProperties}> = ({children, size, style}) => (
  <div style={{position: 'absolute', fontFamily: HF, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap',
    WebkitTextStroke: `${Math.round(size / 6)}px #120f18`, paintOrder: 'stroke fill', textShadow: '0 8px 30px rgba(0,0,0,0.7)', ...style}}>{children}</div>
);

export const ThumbG: React.FC = () => (
  <PulledG>
    <Word size={112} style={{left: 0, width: 1920, textAlign: 'center', top: 14}}>ആരുടെ കൂടെ <span style={{color: '#ffd23f'}}>നിൽക്കും?</span></Word>
  </PulledG>
);
export const ThumbGComps: React.FC = () => <Composition id="ThumbG" component={ThumbG} durationInFrames={1} fps={30} width={1920} height={1080} />;
