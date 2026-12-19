// Chapter 4 (stress) + Chapter 5 (children)
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {INK, W, H, Bust, InkVallam, InkHouse, Lamp, WashClouds} from './ink';
import {Person} from './art';
import {useShot, camAt, Layer, Example, Slip, Word, BigNum, count, heavy, font, clamp} from './kit';
import {Backwater, Room, PaperBg, Office} from './scenes';
import {Chapter, chP, Couple} from './shotsA';

const ANU_JITHIN = ['womanChuridar', 'manMundu'] as const;

// E1 whose fault? look outside the boat (s_01–s_03)
export const E1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 80, 1.15], [at('s_03'), 0, 80, 1.15], [end('s_03'), 0, -160, 1.0]]);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="storm" rain={0.6} horizon={560} seed="e1"
        mid={<InkVallam x={600} y={830} w={720} hull={'#5a3a28'} line={INK.ink} t={t * 1.6} people={[...ANU_JITHIN]} />} />
      <Chapter n="4" title="കാലാവസ്ഥ: സമ്മർദ്ദം" p={chP(t)} />
      <Slip x={1200} y={620} text={'"ആരുടെ സ്വഭാവമാണ് മോശം?"'} p={ramp(at('s_02', 0.3)) * (1 - ramp(at('s_03'), 0.5))} />
      <Word x={W / 2} y={120} center text="വള്ളത്തിന് പുറത്തേക്ക്" size={66} color={INK.amberHot} p={ramp(at('s_03', 0.5))} />
    </AbsoluteFill>
  );
};

// E2 money and work stress eat time, energy, patience (s_04–s_06)
export const E2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('s_06'), 0, 30, 1.08]]);
  const down = ramp(at('s_04', 0.2), 2.5);
  const dim = ramp(at('s_06', 0.3), 2);
  const lamps = ['സമയം', 'ഊർജ്ജം', 'ക്ഷമ'];
  return (
    <AbsoluteFill>
      <PaperBg cam={cam} tint={INK.mist} tint2={'#e6d3b0'}>
        <g transform={`translate(0,${-200 + down * 200})`}>
          <WashClouds t={t} fill={INK.slate} seed="e2" n={6} y0={120} y1={260} size={280} opacity={0.8} />
          <text x={620} y={250} fontFamily={heavy} fontWeight={900} fontSize={80} fill={INK.paper} opacity={0.9}>₹</text>
          <rect x={1220} y={200} width={90} height={60} rx={6} fill={INK.paper} opacity={0.9} />
          <rect x={1250} y={185} width={30} height={18} rx={4} fill="none" stroke={INK.paper} strokeWidth={5} />
        </g>
        <InkVallam x={560} y={800} w={800} hull={'#5a3a28'} line={INK.ink} t={t} people={[...ANU_JITHIN]} />
        {lamps.map((l, i) => (
          <g key={l}>
            <Lamp x={760 + i * 200} y={700} r={90 * (1 - dim * (0.6 + i * 0.1))} t={t + i} />
            <text x={760 + i * 200} y={640} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={32} fill={INK.ink} opacity={ramp(at('s_06', 0.1))}>{l}</text>
          </g>
        ))}
      </PaperBg>
      <Slip x={W / 2 - 300} y={900} text="സ്നേഹക്കുറവല്ല" p={ramp(at('s_05'))} />
    </AbsoluteFill>
  );
};

// E3 the office (s_07–s_08)
export const E3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, -40, 0, 1.0], [end('s_08'), 40, 10, 1.1]]);
  const shout = ramp(at('s_08', 0.2));
  return (
    <AbsoluteFill>
      <Office cam={cam} t={t}>
        <Bust x={760} y={690} h={300} fill={INK.ink} dir={1} head={0.5 + shout * 0.4} />
        <Person kind="manPants" x={1180} y={700} h={400} fill={INK.indigoDeep} dir={-1} />
        <g stroke={INK.rust} strokeWidth={5} fill="none" filter="url(#inkline)" opacity={shout}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${1120 - i * 20},${360 + i * 26} l-26,-10 l12,-18 l-28,-8`} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 6 + i))} />
          ))}
        </g>
      </Office>
      <Slip x={110} y={90} text="സ്ട്രെസ് സ്പിൽഓവർ" p={ramp(at('s_07'))} bg={INK.amberHot} />
      <div style={{position: 'absolute', right: 80, top: 70}}><Example p={ramp(at('s_08'))} text="ജിതിൻ" dark /></div>
    </AbsoluteFill>
  );
};

// E4 at home: a small question, an angry answer (s_09–s_13)
export const E4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.08], [end('s_13'), 0, -10, 1.15]]);
  const snap = ramp(at('s_10'), 0.3);
  return (
    <AbsoluteFill>
      <Room cam={cam} t={t} mood={1} rain={0.4} lamp={0.8}>
        <Bust x={760} y={770} h={330} fill={INK.ink} dir={1} female arm={ramp(at('s_09')) * 0.4} />
        <Bust x={1160} y={770} h={350} fill={INK.ink} dir={-1} arm={snap * 0.9} lean={snap * 0.05} />
        <text x={850} y={500} fontFamily={heavy} fontWeight={900} fontSize={64} fill={INK.paper} opacity={ramp(at('s_09', 0.4)) * (1 - snap)}>…?</text>
        <g stroke={INK.rust} strokeWidth={6} fill="none" filter="url(#inkline)" opacity={snap}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${1040 - i * 22},${480 + i * 30} l-30,-12 l14,-20 l-32,-10`} />
          ))}
        </g>
      </Room>
      <Slip x={300} y={250} text={'"എന്നോട് സ്നേഹമില്ല"'} p={ramp(at('s_11', 0.3))} />
      <Word x={1240} y={760} text="ഓഫീസ് →" size={52} p={ramp(at('s_12'))} />
      <Word x={1500} y={850} text="വീട്" size={64} color={INK.amberHot} p={ramp(at('s_13'))} />
    </AbsoluteFill>
  );
};

// E5 India: poverty, early marriage, violence (s_14–s_16)
export const E5: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, -60, 0, 1.0], [end('s_16'), 60, 0, 1.05]]);
  const words = ['ദാരിദ്ര്യം', 'ചെറുപ്രായ കല്യാണം', 'അക്രമം'];
  const split = ramp(at('s_16', 0.2), 1.2);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam} tint={'#c9d3df'} tint2={'#e8d6b6'}>
        {Array.from({length: 7}).map((_, i) => {
          const x = 150 + i * 240;
          const hit = i === 1 || i === 3 || i === 5;
          const dx = hit ? split * 40 : 0;
          return (
            <g key={i}>
              <g transform={`translate(${-dx},0)`}><InkHouse x={x} y={820} w={90} wall="#d9c7a3" roof={INK.rust} line={INK.ink} lit={0} /></g>
              <g transform={`translate(${dx},0)`}><InkHouse x={x + 95} y={820} w={90} wall="#d9c7a3" roof={INK.rust} line={INK.ink} lit={0} /></g>
            </g>
          );
        })}
        <rect x={0} y={820} width={W} height={20} fill="#8c7a5a" filter="url(#wash)" />
      </PaperBg>
      {words.map((w, i) => (
        <div key={w} style={{position: 'absolute', left: [180, 720, 1380][i], top: 280, opacity: ramp(at('s_15', i * 0.3)), padding: '24px 40px 14px', borderRadius: 80, background: 'rgba(52,80,122,0.85)', color: INK.paper, fontFamily: heavy, fontWeight: 900, fontSize: 44}}>{w}</div>
      ))}
      <Word x={W / 2} y={80} center text="ഇന്ത്യയിലും" size={66} color={INK.indigoDeep} shadow={false} p={ramp(at('s_14'))} />
    </AbsoluteFill>
  );
};

// E6 our own winds: Gulf, wedding debt, joint family (s_17–s_21)
export const E6: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, -100, 0, 1.0], [end('s_21'), 100, 20, 1.08]]);
  const plane = ramp(at('s_18'), 3.5);
  const gust = ramp(at('s_21'), 0.8);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="dusk" horizon={560} rain={0} seed="e6"
        far={
          <g>
            <g opacity={ramp(at('s_20'))}>
              <InkHouse x={1180} y={580} w={520} wall="#d9c7a3" roof={INK.rust} line={INK.ink} />
            </g>
            <g transform={`translate(${-200 + plane * 2300},${300 - plane * 180})`} opacity={plane > 0 && plane < 1 ? 1 : 0}>
              <path d="M0,0 L80,-6 L100,0 L80,6 Z M40,-2 L20,-34 L34,-34 L60,-2 Z M40,2 L20,34 L34,34 L60,2 Z" fill={INK.ink} />
            </g>
            <path d={`M-200,300 Q${-200 + plane * 1150},${300 - plane * 60} ${-200 + plane * 2300},${300 - plane * 180}`} stroke={INK.paper} strokeWidth={3} strokeDasharray="10 14" fill="none" opacity={0.5} />
          </g>
        }
        mid={
          <g transform={`rotate(${gust * Math.sin(t * 3) * 6},960,850)`}>
            <InkVallam x={640} y={850} w={640} hull={'#5a3a28'} line={INK.ink} t={t * (1 + gust)} people={[...ANU_JITHIN]} />
          </g>
        }
        fore={
          <g stroke={INK.paper} strokeWidth={4} fill="none" opacity={gust * 0.7} filter="url(#inkline)">
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${-100 + ((t * 600 + i * 300) % 2200)},${620 + i * 70} q120,-30 240,0 q60,15 40,40`} />
            ))}
          </g>
        }
      />
      <Slip x={140} y={160} text="ഗൾഫ്" p={ramp(at('s_18'))} />
      <Slip x={140} y={250} text="കല്യാണക്കടം" p={ramp(at('s_19'))} />
      <Slip x={140} y={340} text="കൂട്ടുകുടുംബം" p={ramp(at('s_20'))} />
    </AbsoluteFill>
  );
};

// crayon helpers
const Crayon: React.FC<{d: string; c: string; w?: number}> = ({d, c, w = 10}) => (
  <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#inkline)" opacity={0.9} />
);
// F1 a child's drawing (d_01–d_02)
export const F1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('d_02'), 0, 0, 1.1]]);
  const dr = ramp(0.1, 2.5);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam} tint={'#f7f1e2'} tint2={'#f7f1e2'}>
        <g opacity={dr}>
          <Crayon d="M620,640 L620,420 L960,300 L1300,420 L1300,640 Z" c={INK.rust} />
          <Crayon d="M780,640 L780,520 L880,520 L880,640" c={INK.indigo} />
          <Crayon d="M1060,480 L1180,480 L1180,560 L1060,560 Z" c={INK.amber} />
          <Crayon d="M300,780 Q960,740 1620,780" c={INK.blue} w={14} />
          <Crayon d="M820,790 Q960,840 1100,790 L1060,770 L860,770 Z" c="#7a4a2a" />
          {[[460, 0], [540, 1], [1450, 2]].map(([x, k]) => (
            <g key={k}>
              <circle cx={x} cy={560 + (k === 1 ? 40 : 0)} r={k === 1 ? 22 : 30} fill="none" stroke={INK.ink} strokeWidth={8} filter="url(#inkline)" />
              <Crayon d={`M${x},${590 + (k === 1 ? 40 : 0)} L${x},${700} M${x - 40},${640} L${x + 40},${640} M${x},700 L${x - 30},760 M${x},700 L${x + 30},760`} c={INK.ink} w={8} />
            </g>
          ))}
          <Crayon d="M1550,180 m-60,0 a60,60 0 1,0 120,0 a60,60 0 1,0 -120,0" c={INK.amberHot} w={12} />
        </g>
      </PaperBg>
      <Chapter n="5" title="കുട്ടികളെ ഓർത്ത് സഹിക്കണോ?" p={chP(t)} dark={false} />
      <Slip x={W / 2 - 330} y={880} text={'"കുട്ടികളെ ഓർത്ത് സഹിക്ക്."'} p={ramp(at('d_01', 0.05))} />
    </AbsoluteFill>
  );
};

// a grid of 100 small figures, `hi` of them highlighted
const Grid: React.FC<{x: number; y: number; hi: number; p: number; fine?: number}> = ({x, y, hi, p, fine = 0}) => (
  <g>
    {Array.from({length: 100}).map((_, i) => {
      const cx = x + (i % 10) * 52;
      const cy = y + Math.floor(i / 10) * 62;
      const lit = i < hi * p;
      const ok = !lit && fine > 0;
      const c = lit ? INK.rust : ok ? INK.green : '#9aa6b5';
      return (
        <g key={i} opacity={0.35 + 0.65 * Math.min(1, p * 2)}>
          <circle cx={cx} cy={cy - 30} r={8} fill={c} />
          <path d={`M${cx - 9},${cy} Q${cx},${cy - 24} ${cx + 9},${cy} Z`} fill={c} />
        </g>
      );
    })}
  </g>
);
// F2 25 vs 10 in 100 (d_03–d_08)
export const F2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('d_08'), 0, 0, 1.04]]);
  const a = ramp(at('d_04', 0.3), 1.4);
  const b = ramp(at('d_05', 0.2), 1.2);
  const fine = ramp(at('d_08'), 0.8);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        <Grid x={260} y={330} hi={25} p={a} fine={fine} />
        <Grid x={1150} y={330} hi={10} p={b} />
      </PaperBg>
      <Word x={260} y={150} text="മാതാപിതാക്കൾ പിരിഞ്ഞവർ" size={40} color={INK.ink} shadow={false} p={ramp(at('d_04'))} />
      <Word x={1150} y={150} text="ഒരുമിച്ച് നിന്നവർ" size={40} color={INK.ink} shadow={false} p={ramp(at('d_05'))} />
      <BigNum x={260} y={950} text={String(count(t, at('d_04', 0.3), 25, 1.4))} color={INK.rust} size={80} label="/ 100" labelColor={INK.ink} p={a} />
      <BigNum x={1150} y={950} text={String(count(t, at('d_05', 0.2), 10, 1.2))} color={INK.rust} size={80} label="/ 100" labelColor={INK.ink} p={b} />
      <Slip x={600} y={60} text="അമേരിക്ക · 25 വർഷത്തെ പഠനം" size={34} p={ramp(at('d_03'))} />
      <Slip x={560} y={940} text="നാലിൽ മൂന്നും നന്നായി" p={fine} bg={'#bfe0c8'} />
    </AbsoluteFill>
  );
};

// F3 high-conflict vs quiet homes (d_09–d_13)
export const F3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('d_13'), 0, 0, 1.05]]);
  const calm = ramp(at('d_10', 0.6), 1.5);
  const crack = ramp(at('d_11', 0.5), 0.6);
  const flash = calm < 0.5 ? Math.max(0, Math.sin(t * 3.1) ** 20) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)'}}>
        <Backwater cam={cam} t={t} tod={calm > 0.5 ? 'day' : 'storm'} rain={1 - calm} flash={flash} horizon={620} palms={false} seed="f3a"
          mid={<g>
            <g transform={`translate(${-calm * 120},0)`}><InkHouse x={290} y={680} w={180} wall="#d9c7a3" roof={INK.rust} line={INK.ink} /></g>
            <g transform={`translate(${calm * 120},0)`}><InkHouse x={470} y={680} w={180} wall="#d9c7a3" roof={INK.rust} line={INK.ink} /></g>
          </g>} />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)'}}>
        <Backwater cam={cam} t={t} tod="day" horizon={620} palms={false} seed="f3b"
          mid={<g>
            <InkHouse x={1260} y={680} w={360} wall="#d9c7a3" roof={INK.rust} line={INK.ink} />
            <path d={`M1440,450 l-14,60 l24,50 l-18,70 l16,80`} stroke={INK.ink} strokeWidth={8} fill="none" opacity={crack} />
            <Person kind="child" x={1700} y={760} h={190} fill={INK.ink} dir={1} />
          </g>} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 958, top: 0, width: 4, height: H, background: INK.paper, opacity: 0.8}} />
      <Slip x={120} y={100} text="സ്ഥിരം വഴക്കും അക്രമവും" size={36} p={ramp(at('d_10'))} />
      <Slip x={120} y={190} text="→ ആശ്വാസം" size={36} p={calm} bg={'#bfe0c8'} />
      <Slip x={1080} y={100} text="പുറമേ ശാന്തമായ വീട്" size={36} p={ramp(at('d_11'))} />
      <Slip x={1080} y={190} text="→ കൂടുതൽ പ്രയാസം" size={36} p={crack} bg={INK.amberHot} />
      <Word x={W / 2} y={900} center text="വീട്ടിൽ എത്ര സംഘർഷം?" size={66} color={INK.paper} p={ramp(at('d_13'))} />
    </AbsoluteFill>
  );
};

// F4 keep the child out of the middle (d_14–d_17)
export const F4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('d_17'), 0, -20, 1.06]]);
  const walk = ramp(at('d_17'), 3);
  const x1 = interpolate(walk, [0, 1], [960, 1380]);
  const xNo = (p: number) => (
    <g opacity={p} stroke={INK.rust} strokeWidth={10} strokeLinecap="round" filter="url(#inkline)">
      <line x1={-40} y1={-40} x2={40} y2={40} />
      <line x1={40} y1={-40} x2={-40} y2={40} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod={walk > 0.2 ? 'evening' : 'day'} horizon={560} palms seed="f4"
        mid={<g>
          <rect x={-200} y={600} width={2400} height={500} fill="#7f9a6a" filter="url(#wash)" />
          <InkHouse x={160} y={720} w={330} wall="#d9c7a3" roof={INK.rust} line={INK.ink} />
          <InkHouse x={1430} y={720} w={330} wall="#d9c7a3" roof={INK.rust} line={INK.ink} />
          <path d="M400,880 Q960,800 1520,880" stroke="#c9b38a" strokeWidth={26} fill="none" filter="url(#wash)" />
          <Person kind="child" x={x1} y={860} h={200} fill={INK.ink} dir={1} walk={walk > 0 && walk < 1 ? 1 : 0} phase={t * 8} />
          <g transform={`translate(${x1 - 10},700)`}>
            <rect x={-26} y={-18} width={52} height={36} fill={INK.paper} stroke={INK.ink} strokeWidth={2} opacity={ramp(at('d_15')) * (1 - walk)} />
            <g transform="translate(0,0)">{xNo(ramp(at('d_15', 0.6), 0.3) * (1 - walk))}</g>
          </g>
          <g transform={`translate(${x1 + 90},640)`} opacity={ramp(at('d_16')) * (1 - walk)}>
            <path d="M-50,-30 h100 v50 h-60 l-20,20 v-20 h-20 Z" fill={INK.paper} stroke={INK.ink} strokeWidth={2} />
            {xNo(ramp(at('d_16', 0.6), 0.3))}
          </g>
        </g>}
      />
      <Slip x={120} y={110} text="സന്ദേശവാഹകനാക്കരുത്" size={36} p={ramp(at('d_15'))} />
      <Slip x={120} y={200} text="കുറ്റം പറയരുത്" size={36} p={ramp(at('d_16'))} />
    </AbsoluteFill>
  );
};
