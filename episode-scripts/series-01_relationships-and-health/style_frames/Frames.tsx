import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/400.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';
import {C, W, H, font, heavy, InkDefs, ChartPaper, Finish, Wash, Ink, LineFigure, GradeLamp, SourceTag, EpisodeTag, Stamp} from './chart';

// ---------- Frame 1: cold open, the report with the missing row ----------
const Row: React.FC<{y: number; name: string; val: string; ok: boolean}> = ({y, name, val, ok}) => (
  <g transform={`translate(0,${y})`}>
    <text x={60} y={0} fontFamily={font} fontWeight={700} fontSize={38} fill={C.ink}>{name}</text>
    <text x={420} y={0} fontFamily={font} fontSize={34} fill={ok ? C.ink : C.red}>{val}</text>
    <g transform="translate(640,-12)">
      {ok ? <path d="M-14,0 L-4,12 L16,-14" stroke={C.green} strokeWidth={6} fill="none" strokeLinecap="round" /> : <path d="M0,14 L0,-14 M-10,-4 L0,-14 L10,-4" stroke={C.red} strokeWidth={6} fill="none" strokeLinecap="round" />}
    </g>
    <line x1={50} y1={30} x2={690} y2={30} stroke={C.inkSoft} strokeWidth={1.5} strokeDasharray="4 6" />
  </g>
);

export const F1: React.FC = () => (
  <AbsoluteFill>
    <InkDefs seed={3} />
    <ChartPaper />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {/* corridor wash */}
      <Wash d="M40,140 L900,180 L980,980 L20,1010 Z" fill={C.wash.teal} />
      <Wash d="M560,250 L860,230 L880,560 L560,600 Z" fill={C.wash.amber} />
      {/* corridor perspective */}
      <Ink w={3.5}>
        <path d="M60,160 L440,400 L440,700 L60,1000" />
        <path d="M900,170 L620,400 L620,700 L900,1000" />
        <path d="M440,400 L620,400 M440,700 L620,700" />
        {/* doors on left wall */}
        <path d="M150,330 L260,385 L260,780 L150,850 Z" />
        <path d="M310,430 L380,465 L380,720 L310,750 Z" />
        {/* window light at end */}
        <path d="M480,450 L580,450 L580,620 L480,620 Z M530,450 L530,620 M480,535 L580,535" />
        {/* token display */}
        <path d="M640,250 L850,236 L850,330 L640,340 Z" fill="#fffdf7" />
        {/* ceiling fan */}
        <path d="M300,150 L300,205 M220,215 L380,195 M300,205 L300,212" />
        <ellipse cx={300} cy={208} rx={14} ry={6} />
      </Ink>
      <text x={672} y={305} fontFamily="monospace" fontWeight={700} fontSize={52} fill={C.red}>A-27</text>
      <path d="M600,690 L930,720 L940,960 L600,960 Z" fill={C.paper} filter="url(#washEdge)" />
      <Wash d="M610,700 L920,728 L930,950 L610,950 Z" fill={C.wash.teal} />
      <Ink w={3.5}><path d="M640,830 L900,860 M650,830 L650,900 M890,858 L890,930 M640,800 L900,826" /></Ink>
      <LineFigure x={720} y={850} s={1.25} pose="sit" fill="#d3dfdd" holding />
      {/* file in hands */}
      <Ink w={3}><path d="M750,745 L800,738 L806,790 L756,796 Z" fill="#fffdf7" /></Ink>

      {/* the report, foreground */}
      <g transform="translate(1010,110) rotate(2.5)">
        <rect x={10} y={14} width={760} height={880} fill="rgba(60,40,20,0.18)" />
        <rect x={0} y={0} width={760} height={880} fill="#fffdf7" stroke={C.ink} strokeWidth={2.5} />
        <rect x={0} y={0} width={760} height={96} fill={C.ink} />
        <text x={40} y={62} fontFamily="sans-serif" fontWeight={700} fontSize={34} fill="#f6f0e3" letterSpacing={3}>MASTER HEALTH CHECK-UP</text>
        <text x={60} y={160} fontFamily={font} fontSize={28} fill={C.inkSoft}>പരിശോധന</text>
        <text x={420} y={160} fontFamily={font} fontSize={28} fill={C.inkSoft}>ഫലം</text>
        <Row y={250} name="ഷുഗർ" val="നോർമൽ" ok />
        <Row y={350} name="കൊളസ്ട്രോൾ" val="കൂടുതൽ" ok={false} />
        <Row y={450} name="ബിപി" val="നോർമൽ" ok />
        <Row y={550} name="ഇസിജി" val="നോർമൽ" ok />
        {/* the missing row */}
        <g transform="translate(0,650)">
          <rect x={40} y={-30} width={680} height={120} fill={C.amber} opacity={0.35} filter="url(#glow)" />
          <rect x={44} y={-24} width={672} height={108} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="14 10" />
          <text x={380} y={48} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={64} fill={C.amber}>?</text>
        </g>
        <text x={60} y={830} fontFamily="sans-serif" fontSize={20} fill={C.inkSoft}>Report generated 12:40 PM</text>
      </g>
    </svg>
    <Stamp text="ഒരു ഉദാഹരണം" />
    <EpisodeTag />
    <Finish />
  </AbsoluteFill>
);

// ---------- Frame 2: the common-cold experiment ----------
const Icon: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => {
  // tiny relationship pictograms: ring, house, briefcase, two heads, star, leaf, cup
  const shapes = [
    <g><circle r={10} /><circle cx={8} r={10} /></g>,
    <path d="M-12,4 L0,-10 L12,4 L12,14 L-12,14 Z" />,
    <g><rect x={-12} y={-6} width={24} height={18} /><path d="M-5,-6 L-5,-11 L5,-11 L5,-6" /></g>,
    <g><circle cx={-6} cy={-4} r={6} /><circle cx={7} cy={-4} r={6} /><path d="M-14,12 Q0,0 14,12" /></g>,
    <path d="M0,-12 L4,-3 L13,-3 L6,3 L9,12 L0,6 L-9,12 L-6,3 L-13,-3 L-4,-3 Z" />,
    <path d="M-10,10 Q-10,-10 10,-12 Q10,8 -10,10 Z" />,
    <g><path d="M-9,-6 L9,-6 L7,12 L-7,12 Z" /><path d="M9,-1 Q16,2 9,7" /></g>,
  ];
  return <g transform={`translate(${x},${y})`} stroke={C.ink} strokeWidth={3} fill="none">{shapes[k % shapes.length]}</g>;
};

const Room: React.FC<{x: number; ties: number; sneeze?: boolean}> = ({x, ties, sneeze}) => (
  <g transform={`translate(${x},300)`}>
    <Wash d="M-10,-10 L290,-14 L296,470 L-6,476 Z" fill={sneeze ? C.wash.rose : C.wash.blue} />
    <Ink w={3.5}>
      <path d="M0,0 L280,0 L280,460 L0,460 Z" />
      <path d="M20,460 L20,300 M20,300 L60,300" />
      <path d="M190,30 L260,30 L260,100 L190,100 Z M225,30 L225,100" />
      {/* bed */}
      <path d="M150,330 L190,330 L190,250" />
    </Ink>
    <LineFigure x={110} y={380} s={0.95} fill={sneeze ? 'rgba(214,68,58,0.16)' : 'rgba(23,59,69,0.08)'} />
    {Array.from({length: ties}).map((_, i) => {
      const a = (-Math.PI / 2) + (i - (ties - 1) / 2) * 0.5;
      return <Icon key={i} k={i} x={110 + Math.cos(a) * 95} y={215 + Math.sin(a) * 95} />;
    })}
    {sneeze ? (
      <g stroke={C.red} strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M140,225 L175,210 M142,235 L182,236 M140,245 L174,262" />
      </g>
    ) : null}
  </g>
);

export const F2: React.FC = () => (
  <AbsoluteFill>
    <InkDefs seed={7} />
    <ChartPaper />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <text x={110} y={240} fontFamily={font} fontWeight={700} fontSize={40} fill={C.ink}>1–3 തരം ബന്ധങ്ങൾ</text>
      <text x={1010} y={240} fontFamily={font} fontWeight={700} fontSize={40} fill={C.ink}>6+ തരം ബന്ധങ്ങൾ</text>
      <Room x={100} ties={2} sneeze />
      <Room x={420} ties={3} sneeze />
      <Room x={1000} ties={6} />
      <Room x={1320} ties={7} />
      <line x1={860} y1={200} x2={860} y2={800} stroke={C.ink} strokeWidth={3} strokeDasharray="10 12" />
      {/* the ratio */}
      <g transform="translate(860,900)">
        <rect x={-210} y={-70} width={420} height={120} fill="#fffdf7" stroke={C.ink} strokeWidth={3} />
        <text x={0} y={18} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={76} fill={C.red}>≈ 4×</text>
      </g>
      <text x={1090} y={918} fontFamily={font} fontSize={32} fill={C.ink}>ജലദോഷം വരാനുള്ള സാധ്യത</text>
      <GradeLamp x={1600} y={140} grade="amber" label="276 പേർ" />
    </svg>
    <SourceTag text="Cohen et al. 1997, JAMA · odds ratio 4.2" />
    <EpisodeTag />
    <Finish />
  </AbsoluteFill>
);

// ---------- Frame 3: the pressure-cooker metaphor ----------
export const F3: React.FC = () => (
  <AbsoluteFill>
    <InkDefs seed={12} />
    <ChartPaper />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {/* kitchen wash + tiles */}
      <Wash d="M120,120 L1800,100 L1820,760 L100,780 Z" fill={C.wash.teal} />
      <Ink w={2.4} color={C.inkSoft}>
        {Array.from({length: 13}).map((_, i) => <path key={'tx' + i} d={`M${160 + i * 130},130 L${160 + i * 130},740`} />)}
        {Array.from({length: 5}).map((_, i) => <path key={'ty' + i} d={`M130,${150 + i * 130} L1800,${150 + i * 130}`} />)}
      </Ink>
      {/* window with palm */}
      <rect x={1340} y={170} width={360} height={300} fill="#fdf6e4" />
      <Wash d="M1350,180 L1690,176 L1694,462 L1346,466 Z" fill={C.wash.amber} />
      <Ink w={4}>
        <path d="M1340,170 L1700,170 L1700,470 L1340,470 Z M1520,170 L1520,470" />
        <path d="M1600,470 Q1590,360 1620,280 M1620,280 Q1560,250 1520,300 M1620,280 Q1660,230 1700,250 M1620,280 Q1600,220 1560,210 M1620,280 Q1680,300 1690,340" />
      </Ink>
      {/* counter and stove */}
      <rect x={0} y={760} width={W} height={320} fill={C.paperDeep} />
      <Ink w={4}>
        <path d="M0,760 L1920,760" />
        <path d="M520,760 L1080,760 L1080,700 L520,700 Z" />
        <path d="M600,700 L600,690 L720,690 L720,700 M880,700 L880,690 L1000,690 L1000,700" />
      </Ink>
      {/* flame */}
      <path d="M800,690 Q780,650 806,620 Q812,650 830,640 Q850,610 840,580 Q880,620 862,690 Z" fill={C.wash.orange} stroke={C.red} strokeWidth={2.5} />
      {/* cooker body */}
      <g transform="translate(0,-80)">
      <path d="M640,430 Q630,690 680,690 L920,690 Q970,690 960,430 Z" fill="#d9dfe0" />
      <Wash d="M640,420 L960,420 L970,690 L630,690 Z" fill="rgba(160,170,175,0.30)" />
      <Ink w={5}>
        <path d="M640,430 Q630,690 680,690 L920,690 Q970,690 960,430 Z" />
        <path d="M620,430 L980,430 Q990,400 940,396 L660,396 Q610,400 620,430 Z" />
        <path d="M960,412 L1240,380 Q1262,378 1260,398 L1252,410 L968,432" />
        <path d="M800,396 L800,340 M786,340 L814,340 L810,320 L790,320 Z" />
      </Ink>
      </g>
      {/* steam curls escaping from the whistle */}
      <g stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} filter="url(#wobble)">
        <path d="M800,230 Q770,190 800,240 Q830,210 800,170" />
        <path d="M820,220 Q860,170 840,130 Q820,90 860,40" />
        <path d="M780,225 Q730,200 740,150 Q750,110 710,70" />
      </g>
      <text x={872} y={120} fontFamily={font} fontWeight={700} fontSize={44} fill={C.ink}>സ്ട്രെസ്</text>
      <path d="M868,106 L842,140" stroke={C.ink} strokeWidth={3} />
      {/* a hand on the shoulder: two line figures at the counter edge */}
      <g transform="translate(1100,0)"><LineFigure x={260} y={990} s={1.6} fill="#d3dfdd" />
      <LineFigure x={420} y={990} s={1.6} fill="#f3dca8" flip />
      <Ink w={5}><path d="M380,810 Q340,790 300,796" /></Ink></g>
      <GradeLamp x={140} y={880} grade="amber" label="ഇപ്പോഴത്തെ ഏറ്റവും നല്ല വിശദീകരണം" />
    </svg>
    <SourceTag text="Waldinger 2023 (stress-regulation hypothesis); Kiecolt-Glaser et al. 2005" />
    <EpisodeTag />
    <Finish />
  </AbsoluteFill>
);
