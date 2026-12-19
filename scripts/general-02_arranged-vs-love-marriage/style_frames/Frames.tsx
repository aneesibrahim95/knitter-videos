import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/400.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';
import {P, DATA, W, H, PaperDefs, GradeDefs, Strip, PaperPalm, PaperHouse, DoorUnit, Padlock, PaperFigure, PaperSlip, PaperDoor} from './paper';

const font = 'Manjari, sans-serif';
const heavy = '"Noto Sans Malayalam", sans-serif';
export type FrameProps = {grade: 'paper' | 'tealOrange'};

const Grain: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={W} height={H}>
      <filter id="g">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="11" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.09 0" />
      </filter>
      <rect width={W} height={H} filter="url(#g)" />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)'}} />
  </AbsoluteFill>
);

const Scene: React.FC<{grade: FrameProps['grade']; bg: string; children: React.ReactNode}> = ({grade, bg, children}) => (
  <AbsoluteFill style={{background: bg, filter: grade === 'tealOrange' ? 'url(#tealOrange)' : undefined}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg>
  </AbsoluteFill>
);

// On-screen tags (outside the grade)
const Label: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 70, top: 60, padding: '10px 22px 6px', background: '#fbf6ea', color: P.ink, fontFamily: font, fontWeight: 700, fontSize: 30, transform: 'rotate(-2deg)', boxShadow: '4px 7px 14px rgba(0,0,0,0.35)'}}>{text}</div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 70, bottom: 52, padding: '6px 14px', background: 'rgba(20,24,28,0.72)', color: '#f2e4c6', fontFamily: 'sans-serif', fontSize: 22, letterSpacing: 0.3}}>{text}</div>
);
const Tag: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', right: 40, top: 30, color: 'rgba(255,255,255,0.55)', fontFamily: 'sans-serif', fontSize: 18}}>{text}</div>
);

// ---------- Frame 1: cold open, dusk, two doors, the forward arrives ----------
export const F1: React.FC<FrameProps> = ({grade}) => (
  <AbsoluteFill style={{background: P.duskTop, overflow: 'hidden'}}>
    <PaperDefs />
    <GradeDefs />
    <Scene grade={grade} bg={P.duskTop}>
      {/* sky strips */}
      <Strip y={200} amp={14} seed="s1" fill="#3a4f86" flat />
      <Strip y={330} amp={12} seed="s1b" fill="#8a4f7d" flat />
      <Strip y={430} amp={12} seed="s2" fill="#e2704a" flat />
      <Strip y={520} amp={10} seed="s3" fill="#f6a94e" flat />
      <circle cx={960} cy={560} r={190} fill="#ffd27a" opacity={0.35} />
      <circle cx={960} cy={575} r={78} fill="#ffe7b0" filter="url(#cutFlat)" />
      {/* far hills + palms */}
      <Strip y={600} amp={34} seed="h1" fill="#4b6f68" />
      {[120, 330, 1580, 1760].map((x, i) => (
        <PaperPalm key={i} x={x} y={660} h={250 + (i % 2) * 60} fill="#2f4f4a" lean={i % 2 ? -0.1 : 0.12} />
      ))}
      <Strip y={665} amp={18} seed="h2" fill="#3d5f50" />
      {/* lane */}
      <path d={`M0,${H} L760,760 L1160,760 L${W},${H} Z`} fill={P.sand} filter="url(#cut)" />
      <Strip y={735} amp={8} seed="g0" fill="#56795a" yBottom={790} />
      {/* houses */}
      <PaperHouse x={250} y={790} w={560} wall={P.cream} roof={P.terracotta} roofDk={P.terracottaDk} door={DATA.greenDoor} phoneGlow={1} noDoor />
      <PaperHouse x={1110} y={790} w={560} wall={P.cream2} roof="#a8472f" roofDk={P.terracottaDk} door={DATA.redDoor} phoneGlow={1} trim="#f3e3c4" noDoor />
      <PaperPalm x={960} y={800} h={430} fill={P.greenDk} lean={-0.05} />
      {/* laterite compound walls with gate gaps */}
      <g filter="url(#cut)">
        <rect x={150} y={812} width={330} height={52} fill="#a65a3c" />
        <rect x={580} y={812} width={330} height={52} fill="#a65a3c" />
        <rect x={1010} y={812} width={330} height={52} fill="#9c5236" />
        <rect x={1440} y={812} width={330} height={52} fill="#9c5236" />
      </g>
      {[150, 580, 1010, 1440].map((x0) => Array.from({length: 6}, (_, i) => <line key={`${x0}-${i}`} x1={x0 + 55 * i + 55} y1={814} x2={x0 + 55 * i + 55} y2={862} stroke="#7e3f29" strokeWidth={2} />))}
      {/* foreground grass */}
      <Strip y={1000} amp={14} seed="fg" fill={P.greenDk} />
      {[60, 210, 1700, 1860].map((x, i) => (
        <path key={i} d={`M${x},${H} q-30,-120 -10,-190 q30,90 40,190 Z`} fill={P.leaf} filter="url(#cut)" />
      ))}
    </Scene>
    {/* data/object layer outside the grade: the two doors and the forward slip */}
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <PaperDoor x={250} y={790} w={560} door={DATA.greenDoor} />
      <PaperDoor x={1110} y={790} w={560} door={DATA.redDoor} trim="#f3e3c4" />
      <PaperFigure x={400} y={786} h={150} fill={P.ink2} kind="elder" arm={1.1} />
      <PaperFigure x={1290} y={786} h={142} fill={P.ink2} kind="woman" flip />
      <PaperSlip x={650} y={880} w={620} rot={-3} font={font} lines={['ലവ് മാരേജിൽ സ്നേഹം കുറഞ്ഞുവരും…', 'അറേഞ്ച്ഡ് മാരേജിൽ കൂടിവരും…', 'ഇത് ശാസ്ത്രം തെളിയിച്ചതാണ്.']} />
    </svg>
    <Label text="ഒരു ഉദാഹരണം" />
    <Grain />
    <Tag text={`Frame 1 · cold open · ${grade === 'paper' ? 'warm paper' : 'teal & orange'}`} />
  </AbsoluteFill>
);

// ---------- Frame 2: Section 1, the street of 100 doors (IHDS) ----------
export const F2: React.FC<FrameProps> = ({grade}) => {
  // 6 self, 31 parents, 63 joint; deterministic interleave so categories read as blocks per row
  const kinds: ('self' | 'parents' | 'joint')[] = [];
  for (let i = 0; i < 100; i++) kinds.push(i < 63 ? 'joint' : i < 94 ? 'parents' : 'self');
  const rows = 10;
  const perRow = 10;
  const units: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const s = 38 + r * 3.2;
    const y = 250 + r * 72 + r * r * 1.1;
    const x0 = 560 - (perRow * s * 1.18) / 2;
    for (let c = 0; c < perRow; c++) {
      const k = kinds[r * perRow + c];
      units.push(<DoorUnit key={`${r}-${c}`} x={x0 + c * s * 1.18} y={y} s={s} kind={k} wall={r % 2 ? P.cream : P.cream2} />);
    }
  }
  const Stat: React.FC<{n: string; label: string; color: string; y: number}> = ({n, label, color, y}) => (
    <div style={{position: 'absolute', left: 1180, top: y, width: 680, display: 'flex', alignItems: 'baseline', gap: 18}}>
      <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 118, color, WebkitTextStroke: '3px #1e2328', lineHeight: 1}}>{n}</div>
      <div style={{fontFamily: font, fontWeight: 700, fontSize: 34, color: '#fbf6ea', textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#20405a', overflow: 'hidden'}}>
      <PaperDefs />
      <GradeDefs />
      <Scene grade={grade} bg="#20405a">
        <Strip y={160} amp={12} seed="a1" fill="#2f6378" flat />
        <Strip y={290} amp={10} seed="a2" fill="#e0a56c" flat />
        <Strip y={330} amp={8} seed="a3" fill="#efc78e" flat />
        <path d={tornStrip2()} fill={P.sand} filter="url(#cut)" />
        <PaperPalm x={1120} y={360} h={200} fill="#2f4f4a" />
        <PaperPalm x={80} y={360} h={170} fill="#2f4f4a" lean={-0.1} />
      </Scene>
      {/* data layer outside the grade: door colours are the data */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g filter="url(#cutFlat)">{units}</g>
      </svg>
      <Stat n="63" label="ഒരുമിച്ച്" color={DATA.joint} y={300} />
      <Stat n="31" label="മാതാപിതാക്കൾ മാത്രം" color={DATA.parents} y={470} />
      <Stat n="6" label="സ്വയം" color={DATA.self} y={640} />
      <div style={{position: 'absolute', left: 70, top: 60, fontFamily: font, fontWeight: 700, fontSize: 40, color: '#fbf6ea', textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>
        ഭർത്താവിനെ തിരഞ്ഞെടുത്തത് ആര്? · 100 കല്യാണങ്ങൾ, 2000–2012
      </div>
      <Source text="Source: IHDS 2004–05 & 2011–12; Allendorf & Pandian 2016" />
      <Grain />
      <Tag text={`Frame 2 · Section 1 · ${grade === 'paper' ? 'warm paper' : 'teal & orange'}`} />
    </AbsoluteFill>
  );
};
const tornStrip2 = () => `M-60,${H + 40} L-60,340 L${W + 60},340 L${W + 60},${H + 40} Z`;

// ---------- Frame 3: Section 5, night, padlocks on the doors + who earns ----------
export const F3: React.FC<FrameProps> = ({grade}) => {
  const fig = (n: number, forward: number, color: string, y: number, x0: number, kind: 'man' | 'woman') =>
    Array.from({length: n}, (_, i) => <PaperFigure key={i} x={x0 + i * 62} y={y + (i < forward ? 0 : -46)} h={i < forward ? 96 : 80} fill={color} kind={kind} />);
  return (
    <AbsoluteFill style={{background: P.night, overflow: 'hidden'}}>
      <PaperDefs />
      <GradeDefs />
      <Scene grade={grade} bg={P.night}>
        <Strip y={380} amp={12} seed="n1" fill={P.night2} flat />
        <circle cx={260} cy={170} r={64} fill="#f4ecd2" filter="url(#cutFlat)" />
        {[[520, 120], [700, 220], [1500, 90], [1700, 200], [1150, 160]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3} fill="#f4ecd2" />
        ))}
        <Strip y={520} amp={26} seed="n2" fill="#1f3a3d" />
        <PaperHouse x={120} y={600} w={520} wall="#cdbb97" roof="#7d3b2a" roofDk="#5c2a1d" door={DATA.greenDoor} windowLight="#ffcf7a" noDoor />
        <PaperHouse x={700} y={600} w={520} wall="#c6b18b" roof="#7a3627" roofDk="#5c2a1d" door="#5f6f7f" windowLight="#ffcf7a" noDoor />
        <PaperHouse x={1280} y={600} w={520} wall="#cdbb97" roof="#7d3b2a" roofDk="#5c2a1d" door={DATA.redDoor} windowLight="#ffcf7a" noDoor />
        <path d={`M-60,592 L${W + 60},630 L${W + 60},${H + 40} L-60,${H + 40} Z`} fill="#2a2620" filter="url(#cut)" />
      </Scene>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <PaperDoor x={120} y={600} w={520} door={DATA.greenDoor} />
        <PaperDoor x={700} y={600} w={520} door="#5f6f7f" />
        <PaperDoor x={1280} y={600} w={520} door={DATA.redDoor} />
        <Padlock x={380} y={470} s={44} label="ആളുകൾ എന്ത് പറയും" font={font} />
        <Padlock x={960} y={470} s={44} label="വരുമാനമില്ല" font={font} />
        <Padlock x={1540} y={470} s={44} label="കുട്ടികൾ" font={font} />
        {fig(10, 8, DATA.teal, 810, 200, 'man')}
        {fig(10, 4, DATA.amber, 960, 200, 'woman')}
      </svg>
      <div style={{position: 'absolute', left: 860, top: 735, fontFamily: heavy, fontWeight: 900, fontSize: 78, color: DATA.teal, WebkitTextStroke: '2px #10151a'}}>10-ൽ 8</div>
      <div style={{position: 'absolute', left: 860, top: 885, fontFamily: heavy, fontWeight: 900, fontSize: 78, color: DATA.amber, WebkitTextStroke: '2px #10151a'}}>10-ൽ 4</div>
      <div style={{position: 'absolute', left: 1230, top: 800, fontFamily: font, fontWeight: 700, fontSize: 30, color: '#f2e4c6', width: 520}}>ജോലി ചെയ്യുകയോ ജോലി തേടുകയോ ചെയ്യുന്നവർ (15+)</div>
      <Source text="Source: PLFS 2025, MoSPI (LFPR 15+, usual status)" />
      <Grain />
      <Tag text={`Frame 3 · Section 5 · ${grade === 'paper' ? 'warm paper' : 'teal & orange'}`} />
    </AbsoluteFill>
  );
};
