// Series 02 style frames (10 Dec 2026): split rooms, grey lens, seesaw.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W, H, font, heavy, InkDefs, Paper, Layer, Ink, D, Wash, rectD, Fig, T, Num, Stamp, EpisodeTag, Finish, Cam} from './kit';

const cam0: Cam = {x: 0, y: 0, z: 1};
export const GREY = 'rgba(70,92,125,0.50)';
export const WARM = 'rgba(245,165,40,0.42)';

/** a flat interior drawn in a box at (x,y) of width w, floor at y+h */
export const Room: React.FC<{x: number; y: number; w: number; h: number; wash: string; p?: number}> = ({x, y, w, h, wash, p = 1}) => (
  <g transform={`translate(${x},${y})`}>
    <Wash d={rectD(10, 10, w - 20, h - 20)} fill={wash} p={p} />
    <Ink w={3.5}>
      <D p={p} d={`M0,${h * 0.78} L${w},${h * 0.78}`} />
      {/* window with night */}
      <path d={rectD(w * 0.08, h * 0.12, w * 0.22, h * 0.26)} fill="rgba(20,38,75,0.75)" stroke="none" opacity={p} />
      <D p={p} d={rectD(w * 0.08, h * 0.12, w * 0.22, h * 0.26) + ` M${w * 0.19},${h * 0.12} L${w * 0.19},${h * 0.38}`} />
      {/* clock 7:40 */}
      <circle cx={w * 0.5} cy={h * 0.2} r={42} fill={C.card} stroke="none" opacity={p} />
      <D p={p} d={`M${w * 0.5 + 42},${h * 0.2} a42,42 0 1,1 -84,0 a42,42 0 1,1 84,0`} />
      <D p={p} d={`M${w * 0.5},${h * 0.2} L${w * 0.5 + 10},${h * 0.2 + 20} M${w * 0.5},${h * 0.2} L${w * 0.5 - 30},${h * 0.2 - 17}`} w={5} />
      {/* door */}
      <D p={p} d={`M${w * 0.82},${h * 0.78} L${w * 0.82},${h * 0.22} L${w * 0.96},${h * 0.22} L${w * 0.96},${h * 0.78} M${w * 0.84},${h * 0.5} L${w * 0.86},${h * 0.5}`} />
      {/* sofa */}
      <path d={`M${w * 0.06},${h * 0.62} L${w * 0.4},${h * 0.62} L${w * 0.4},${h * 0.78} L${w * 0.06},${h * 0.78} Z`} fill={C.warm} stroke="none" opacity={0.8 * p} />
      <D p={p} d={`M${w * 0.06},${h * 0.78} L${w * 0.06},${h * 0.56} Q${w * 0.23},${h * 0.52} ${w * 0.4},${h * 0.56} L${w * 0.4},${h * 0.78} M${w * 0.06},${h * 0.66} L${w * 0.4},${h * 0.66}`} />
    </Ink>
  </g>
);

const Bubble: React.FC<{x: number; y: number; text: string; w: number; tail: [number, number]; rot?: number}> = ({x, y, text, w, tail, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={w / 2} ry={48} fill={C.card} />
    <Ink w={3}>
      <path d={`M${w / 2},0 a${w / 2},48 0 1,1 -${w},0 a${w / 2},48 0 1,1 ${w},0`} />
    </Ink>
    <circle cx={tail[0] * 0.5} cy={tail[1] * 0.5} r={9} fill={C.card} stroke={C.ink} strokeWidth={3} />
    <circle cx={tail[0] * 0.8} cy={tail[1] * 0.8} r={5} fill={C.card} stroke={C.ink} strokeWidth={3} />
    <text x={0} y={12} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={34} fill={C.ink}>{text}</text>
  </g>
);

const Steam: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Ink w={2.5} color={C.inkSoft}>
    <path d={`M${x},${y} q-12,-20 0,-40 q12,-20 0,-40 M${x + 22},${y + 4} q-12,-20 0,-40 q12,-20 0,-40`} />
  </Ink>
);

// F1: cold open, same 7:40 pm in two flats
export const F1: React.FC = () => (
  <AbsoluteFill>
    <InkDefs seed={3} />
    <Paper cam={cam0} />
    <Layer cam={cam0}>
      <Room x={50} y={130} w={880} h={880} wash={WARM} />
      <Room x={990} y={130} w={880} h={880} wash={GREY} />
      {/* torn divider */}
      <path d="M960,90 L948,200 L970,320 L952,450 L972,600 L950,740 L968,880 L955,1040" stroke={C.ink} strokeWidth={5} fill="none" strokeDasharray="2 0" />
      {/* left: wife on sofa with phone, husband by kettle */}
      <Fig x={200} y={820} pose="sit" arm="phone" fill="#e9d6c9" /><rect x={206} y={652} width={22} height={36} rx={4} fill="#bfe9ff" stroke={C.ink} strokeWidth={3} />
      <g>
        <path d="M560,700 L760,700 L760,820 L560,820 Z" fill={C.card} opacity={0.9} />
        <Ink w={3}><path d="M560,700 L760,700 L760,820 L560,820 Z M610,700 l0,-50 l50,0 l0,50" /></Ink>
        <Steam x={624} y={640} />
        <Fig x={720} y={820} s={1.05} arm="hold" flip fill="#d3dfdd" />
      </g>
      <T x={490} y={1000} size={30} anchor="middle" color={C.inkSoft}>"ഒരു ചായ ഇട്ടുകൊടുക്കാം"</T>
      {/* right: wife on sofa with phone, husband sitting, bubbles */}
      <Fig x={1140} y={820} pose="sit" arm="phone" fill="#e9d6c9" /><rect x={1146} y={652} width={22} height={36} rx={4} fill="#bfe9ff" stroke={C.ink} strokeWidth={3} />
      <g>
        <path d="M1540,760 L1680,760 L1680,820 L1540,820 Z" fill={C.warm} opacity={0.8} />
        <Ink w={3}><path d="M1540,760 L1680,760 M1550,760 L1550,840 M1670,760 L1670,840 M1680,760 L1680,640" /></Ink>
      </g>
      <Fig x={1600} y={800} pose="sit" fill="#c7d2dd" flip />
      <Bubble x={1450} y={560} text="എന്നോട് ദേഷ്യമാണോ?" w={400} tail={[120, 120]} rot={-3} />
      <Bubble x={1640} y={440} text="ഞാൻ എന്ത് ചെയ്തു?" w={380} tail={[-40, 200]} rot={2} />
      <Bubble x={1420} y={340} text="എന്നെ വേണ്ടേ?" w={300} tail={[150, 300]} rot={-1} />
      {/* small labels */}
      <T x={830} y={110} size={34} color={C.ink} anchor="end">വീട് 1</T>
      <T x={1020} y={110} size={34} color={C.ink}>വീട് 2</T>
    </Layer>
    <Stamp p={1} />
    <EpisodeTag />
    <Finish />
  </AbsoluteFill>
);

// F2: the grey-tinted glasses: same partner, darker picture
const Scene2: React.FC<{grey?: boolean}> = ({grey}) => (
  <>
    <Wash d="M200,230 L1720,210 L1740,950 L180,970 Z" fill={grey ? 'rgba(60,78,110,0.85)' : WARM} />
    <Ink w={4}>
      <path d="M380,800 L1560,800 M460,800 L440,980 M1480,800 L1500,980" />
      <path d="M1100,780 l0,-60 l64,0 l0,60 Z M1260,780 l0,-60 l64,0 l0,60 Z" fill={C.card} />
      <path d={grey ? 'M1110,400 l130,14 l-12,150 l-130,-14 Z' : 'M1110,400 l130,0 l0,150 l-130,0 Z'} fill={C.card} />
      <path d={grey ? 'M1130,520 l30,-60 l30,40 l30,-30' : 'M1130,520 q40,-60 90,0'} />
    </Ink>
    <Fig x={720} y={880} s={1.9} pose="sit" arm="phone" fill="#e9d6c9" />
    {grey ? (
      <Ink w={5} color={C.red}>
        <path d="M600,330 l-30,56 l40,0 l-30,66" />
        <path d="M560,520 l-46,-14 M880,520 l46,-14 M600,440 l-32,-28 M840,440 l32,-28" />
        <path d="M1132,700 q-14,-25 6,-50 M1292,700 q-14,-25 6,-50" />
      </Ink>
    ) : (
      <Ink w={3} color={C.inkSoft}>
        <path d="M1130,700 q-10,-25 0,-50 M1290,700 q-10,-25 0,-50" />
      </Ink>
    )}
  </>
);
export const F2: React.FC = () => (
  <AbsoluteFill>
    <InkDefs seed={5} />
    <Paper cam={cam0} />
    <Layer cam={cam0}>
      <defs>
        <clipPath id="lens">
          <ellipse cx={720} cy={560} rx={220} ry={180} />
          <ellipse cx={1180} cy={560} rx={220} ry={180} />
        </clipPath>
      </defs>
      <Scene2 />
      <g clipPath="url(#lens)">
        <rect x={0} y={0} width={W} height={H} fill={C.paper} />
        <rect x={0} y={0} width={W} height={H} fill="rgba(30,45,70,0.30)" />
        <Scene2 grey />
      </g>
      <g filter="url(#wobble)">
        <ellipse cx={720} cy={560} rx={220} ry={180} fill="none" stroke={C.ink} strokeWidth={20} />
        <ellipse cx={1180} cy={560} rx={220} ry={180} fill="none" stroke={C.ink} strokeWidth={20} />
        <path d="M940,540 q10,-30 20,0" stroke={C.ink} strokeWidth={16} fill="none" />
        <path d="M500,520 L330,470 M1400,520 L1570,470" stroke={C.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
        <ellipse cx={640} cy={450} rx={56} ry={18} fill="#fff" opacity={0.3} transform="rotate(-20 640 450)" />
        <ellipse cx={1100} cy={450} rx={56} ry={18} fill="#fff" opacity={0.3} transform="rotate(-20 1100 450)" />
      </g>
      <T x={960} y={150} size={54} anchor="middle" f={heavy} weight={900}>ഒരേ പങ്കാളി. ഇരുണ്ട ചിത്രം.</T>
    </Layer>
    <EpisodeTag />
    <Finish />
  </AbsoluteFill>
);

// F3: the seesaw (own vs partner's traits, ~4x)
export const F3: React.FC = () => {
  const ang = -12;
  return (
    <AbsoluteFill>
      <InkDefs seed={9} />
      <Paper cam={cam0} />
      <Layer cam={cam0}>
        <Wash d="M120,200 L1800,180 L1820,980 L100,1000 Z" fill="rgba(30,140,150,0.30)" />
        <Ink w={5}>
          <path d="M960,880 L880,1000 L1040,1000 Z" fill={C.card} />
        </Ink>
        <g transform={`translate(960,870) rotate(${-ang})`}>
          <Ink w={6}>
            <path d="M-720,0 L720,0" />
            <path d="M-700,-10 l0,-30 M700,-10 l0,-30" />
          </Ink>
          {/* heavy side: my own mind, a storm cloud inside a head */}
          <g transform="translate(-520,-20)">
            <Ink w={4}>
              <circle cx={0} cy={-170} r={150} fill={C.card} />
              <path d="M-70,-170 q0,-50 50,-50 q20,-40 70,-20 q50,-10 60,40 q40,10 30,50 l-200,0 q-40,-10 -10,-20 Z" fill="rgba(70,92,125,0.75)" />
              <path d="M-10,-130 l-20,40 l30,0 l-20,40" color={C.amber} />
            </Ink>
            <T x={0} y={60} size={46} anchor="middle" weight={700}>എന്റെ മനസ്സ്</T>
          </g>
          {/* light side: partner's traits */}
          <g transform="translate(520,-20)">
            <Ink w={4}>
              <circle cx={0} cy={-70} r={50} fill={C.card} />
              <path d="M-26,-70 q0,-16 16,-16 q8,-14 24,-6 q16,0 14,16 q10,4 0,12 l-44,0 Z" fill="rgba(70,92,125,0.6)" />
            </Ink>
            <T x={0} y={60} size={40} anchor="middle" weight={700}>പങ്കാളിയുടെ സ്വഭാവം</T>
          </g>
        </g>
        <Num x={1420} y={420} text="≈ 4×" size={210} color={C.ink} />
        <T x={1420} y={500} size={36} anchor="middle" color={C.inkSoft}>നിങ്ങളുടെ സന്തോഷം പ്രവചിക്കുന്നതിൽ</T>
      </Layer>
      <EpisodeTag />
      <Finish />
    </AbsoluteFill>
  );
};
