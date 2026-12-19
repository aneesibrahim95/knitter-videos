import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, Figure, Txt, Tag, Example, Chapter, Slab, useShot, clamp, lerp, rnd, heavy, INK, Heart, Dots} from './k';
import {DubaiRoom, Verandah, Split, Phone, CallLine, Suitcase, Label, Person, Airport} from './zones';
import {C, BigHouse, Hall, Dining, Report, Row, Clinic, Stage, Scanner, Cooker, TieRing, Bubble, TIES} from './house';

const RJ = '#ffb547', LL = '#ff8fa3', SON = '#4fc3ff';
const rajan = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={RJ} {...p} />;
const leela = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={LL} female {...p} />;
const son = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={SON} {...p} />;
const BASE: Row[] = [['ഷുഗർ', 'നോർമൽ', 'ok'], ['ബിപി', 'ഓക്കെ', 'ok'], ['കൊളസ്ട്രോൾ', 'കൂടുതൽ', 'hi'], ['ഇസിജി', 'ഓക്കെ', 'ok']];
const SonCall: React.FC<{t: number; split?: number}> = ({t, split = 0.5}) => (
  <Split split={split}
    L={<DubaiRoom t={t} zoom={1.05}>{son(960, {armUp: true})}<Phone x={960 + 136} y={900 - 586} /></DubaiRoom>}
    R={<Hall t={t} tv={0.3} zoom={1.05}>{rajan(960, {armUp: true, flip: true})}<Phone x={960 - 136} y={900 - 586} col="#ffe2b0" /></Hall>} />
);

// HOOK
export const S01: React.FC = () => { // h_01 big house, kids' rooms go dark
  const {t, at, pop, ramp} = useShot();
  const off0 = ramp(at('h_01', 0.15), 0.6), off1 = ramp(at('h_01', 0.3), 0.6);
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[1 - off0, 1 - off1, 0, 1, 0.2, 0]} zoom={1 + t * 0.012} />
      <Label text="മകൻ: ഗൾഫിൽ" x={690} y={290} col={SON} size={40} p={pop(at('h_01', 0.12))} />
      <Label text="മകൾ: ബാംഗ്ലൂരിൽ" x={1240} y={290} col={SON} size={40} p={pop(at('h_01', 0.25))} />
      <Slab text="വീട്ടിൽ രണ്ടുപേർ മാത്രം" x={W / 2} y={150} size={84} col={C.cream} p={pop(at('h_01', 0.42), 0.5)} from={[0, -200]} />
      <Slab text="നിങ്ങളുടെ നാട്ടിലും ഇല്ലേ?" x={W / 2} y={990} size={70} col={RJ} rot={-2} p={pop(at('h_01', 0.7), 0.5)} from={[0, 200]} />
    </AbsoluteFill>
  );
};
export const S02: React.FC = () => { // h_02-h_03 report normal, missing row
  const {t, at, pop, ramp} = useShot();
  const rows: Row[] = [...BASE.slice(0, 2), ['ഇസിജി', 'ഓക്കെ', 'ok'], ['ഒറ്റപ്പെടൽ', '?', 'lit']];
  const p = [pop(0.2), pop(0.5), pop(0.8), pop(at('h_03', 0.55))];
  return (
    <AbsoluteFill>
      <Clinic />
      <Report rows={rows} x={W / 2} y={170} p={p} glow={0.5 + 0.5 * Math.sin(t * 4)} />
      <Txt text="ഒരു ലാബിലും അളക്കാത്തത്" x={W / 2} y={880} size={56} col={C.red} p={ramp(at('h_03', 0.2))} />
    </AbsoluteFill>
  );
};
export const S03: React.FC = () => { // h_04 smoker ≈ lonely
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2a1430, #06070f 75%)'}}>
      <Figure x={560} rim={C.red} />
      <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 6}).map((_, i) => { const u = (t * 0.4 + i / 6) % 1; return <circle key={i} cx={690 + u * 60 + Math.sin(u * 8) * 20} cy={430 - u * 260} r={14 + u * 40} fill="#cfd3dc" opacity={(1 - u) * 0.35} />; })}
        <rect x={660} y={430} width={46} height={10} fill="#f4efe4" /><circle cx={708} cy={435} r={6} fill={C.red} /></svg>
      <Figure x={1360} rim={SON} op={0.9} />
      <Label text="പുകവലി" x={560} y={960} col={C.red} p={pop(at('h_04', 0.1))} />
      <Label text="അടുത്ത ബന്ധങ്ങൾ കുറവ്" x={1360} y={960} col={SON} p={pop(at('h_04', 0.3))} />
      <div style={{position: 'absolute', left: W / 2 - 100, top: 380, width: 200, height: 200, borderRadius: 100, background: C.cream, color: INK, fontFamily: heavy, fontWeight: 900, fontSize: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(at('h_04', 0.7))})`, boxShadow: '0 0 80px #fff6'}}>≈</div>
      <Txt text="ലക്ഷക്കണക്കിന് ആളുകളിൽ, വർഷങ്ങളോളം" x={W / 2} y={110} size={46} col={C.gold} p={ramp(0.1)} />
    </AbsoluteFill>
  );
};
export const S04: React.FC = () => { // h_05 three questions
  const {t, at, pop} = useShot();
  const qs = [['ബന്ധം ശരീരത്തിലേക്ക് എങ്ങനെ?', 0.0, C.cream], ['കൂടെ ഒരാൾ ഉണ്ടായാൽ മതിയോ?', 0.3, RJ], ['എന്ത് ചെയ്യാം?', 0.55, C.mint]] as const;
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[0, 0, 0, 0.8, 0, 0]} zoom={1.12} />
      <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
      {qs.map(([q, f, c], i) => <Slab key={i} text={q} x={W / 2} y={320 + i * 190} size={72} col={c} rot={[-2, 1.5, -1][i]} p={pop(at('h_05', f), 0.5)} from={[i % 2 ? 400 : -400, 0]} />)}
    </AbsoluteFill>
  );
};

// 1 KERALA
export const CH1: React.FC = () => { const {at} = useShot(); return <Chapter n="1" title="നമ്മുടെ നാട്ടിൽ" sub="ബന്ധങ്ങളുടെ ശാസ്ത്രം · എപ്പിസോഡ് 1" col={RJ} at0={at('k_01')} />; };
export const S05: React.FC = () => { // k_02-k_03 1 in 5 vs 1 in 8
  const {at, pop, ramp} = useShot();
  const b = ramp(at('k_03', 0.1), 0.8);
  return (
    <Stage>
      <Txt text="കേരളം" x={560} y={190} size={70} col={RJ} p={ramp(at('k_02', 0.1))} />
      {Array.from({length: 5}).map((_, i) => <Person key={i} x={360 + i * 100} y={560} s={1.4} col={i === 2 ? RJ : '#3a3f55'} op={pop(at('k_02', 0.2 + i * 0.06))} />)}
      <Txt text="5ൽ 1 പേർ: 60+" x={560} y={640} size={64} col={C.cream} p={pop(at('k_02', 0.7))} />
      <Txt text="ഇന്ത്യ" x={1400} y={190} size={70} col={C.grey} p={b} />
      {Array.from({length: 8}).map((_, i) => <Person key={i} x={1120 + i * 80} y={560} s={1.1} col={i === 3 ? C.grey : '#2a2e40'} op={b} />)}
      <Txt text="8ൽ 1 പേർ" x={1400} y={640} size={64} col={C.grey} p={b} />
      <Txt text="ദേശീയ കുടുംബാരോഗ്യ സർവേ" x={W / 2} y={930} size={34} col={C.grey} p={ramp(at('k_02', 0.4))} />
    </Stage>
  );
};
export const S06: React.FC = () => { // k_04 22 lakh abroad
  const {t, at, ramp, pop} = useShot();
  const n = Math.round(interpolate(ramp(at('k_04', 0.2), 1.4), [0, 1], [0, 22]));
  const a = ramp(at('k_04', 0.05), 2.2);
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[0, 0, 0, 0.6, 0, 0]} zoom={0.9} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d="M960 330 Q1400 -40 1880 200" fill="none" stroke={SON} strokeWidth={5} strokeDasharray="10 14" strokeDashoffset={-t * 40} opacity={a} />
        <path d="M960 330 Q600 0 60 180" fill="none" stroke={C.mint} strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={-t * 40} opacity={ramp(at('k_04', 0.6))} />
      </svg>
      <Txt text={`${n} ലക്ഷം`} x={1450} y={110} size={120} col={SON} p={a} />
      <Txt text="വിദേശത്ത്" x={1450} y={250} size={52} col={C.cream} p={a} />
      <Txt text="മറ്റ് സംസ്ഥാനങ്ങളിലും" x={420} y={110} size={48} col={C.mint} p={ramp(at('k_04', 0.65))} />
    </AbsoluteFill>
  );
};
export const S07: React.FC = () => { // k_05 houses go quiet
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #070b1e, #111a3a 60%, #1d1f42)'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 5}).map((_, i) => { const x = 120 + i * 360; const off = ramp(at('k_05', 0.1 + i * 0.08), 0.5);
          return <g key={i}><rect x={x} y={520} width={300} height={380} fill="#141526" /><path d={`M${x - 20} 530 L${x + 150} 430 L${x + 320} 530 Z`} fill="#2a1410" />
            {[0, 1, 2, 3].map((j) => <rect key={j} x={x + 30 + (j % 2) * 140} y={570 + Math.floor(j / 2) * 150} width={100} height={100} fill={C.warm} opacity={j === 2 ? 0.9 : (1 - off) * 0.9} />)}</g>; })}
        <rect x={0} y={900} width={W} height={H - 900} fill="#070812" />
      </svg>
      <Slab text="ഇന്ന് രണ്ടുപേർ മാത്രം" x={W / 2} y={200} size={80} col={C.cream} p={pop(at('k_05', 0.3))} />
      <Slab text="ചിലയിടത്ത് ഒരാൾ" x={W / 2} y={340} size={64} col={RJ} rot={-2} p={pop(at('k_05', 0.75))} />
    </AbsoluteFill>
  );
};
export const S08: React.FC = () => { // k_06 Gulf rooms
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <DubaiRoom t={t} zoom={1.06 + t * 0.01}>{son(700, {armUp: true})}<Phone x={836} y={314} />{son(1250, {armUp: true, flip: true})}<Phone x={1114} y={314} /></DubaiRoom>
      <Label text="കുടുംബം: വീഡിയോ കോളിൽ മാത്രം" x={W / 2} y={160} col={SON} p={pop(at('k_06', 0.4))} />
    </AbsoluteFill>
  );
};

// 2 STORY
export const CH2: React.FC = () => { const {at} = useShot(); return <Chapter n="2" title="രാജനും ലീലയും" sub="ഒരു ഉദാഹരണം" col={LL} at0={at('s_01')} />; };
export const S09: React.FC = () => { // s_02 back from Dubai after 25 years
  const {t, at, ramp, pop} = useShot();
  const walk = ramp(at('s_02', 0.45), 2.5);
  return (
    <AbsoluteFill>
      <Airport t={t} plane={ramp(0.1, 3)}>{rajan(lerp(300, 900, walk))}<Suitcase x={lerp(420, 1020, walk)} y={900} s={1.1} /></Airport>
      <Example p={ramp(0.2)} />
      <Label text="25 വർഷം ദുബായിൽ" x={560} y={240} col={SON} p={pop(at('s_02', 0.1))} />
      <Label text="3 വർഷം മുമ്പ് നാട്ടിലേക്ക്" x={560} y={360} col={RJ} p={pop(at('s_02', 0.55))} />
    </AbsoluteFill>
  );
};
export const S10: React.FC = () => { // s_03 big house, kids away, two inside
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[0, 0, 0, 1, 0.4, 0]} zoom={1.05 + t * 0.008} people={[3]} />
      <Label text="മകൻ: ദുബായ്" x={690} y={290} col={SON} size={38} p={pop(at('s_03', 0.4))} />
      <Label text="മകൾ: ബാംഗ്ലൂർ" x={1230} y={290} col={SON} size={38} p={pop(at('s_03', 0.5))} />
      <Label text="രാജൻ + ലീല" x={760} y={760} col={RJ} size={40} p={pop(at('s_03', 0.8))} />
      <Txt text="ഗൾഫിലെ പണം കൊണ്ട് പണിത വീട്" x={W / 2} y={70} size={52} p={ramp(at('s_03', 0.05))} />
    </AbsoluteFill>
  );
};
export const S11: React.FC = () => { // s_04-s_05 checkup report; doctor's questions
  const {t, at, pop, ramp} = useShot();
  const rows: Row[] = [...BASE, ['പുകവലി?', 'ഇല്ല', 'ok'], ['വ്യായാമം?', 'കുറച്ച്', 'ok']];
  const p = [pop(at('s_04', 0.3)), pop(at('s_04', 0.45)), pop(at('s_04', 0.6)), pop(at('s_04', 0.75)), pop(at('s_05', 0.1)), pop(at('s_05', 0.3))];
  const blank = pop(at('s_05', 0.7));
  return (
    <AbsoluteFill>
      <Clinic>{rajan(1560, {flip: true, s: 1.0})}</Clinic>
      <Report rows={rows} x={760} y={90} p={p} s={0.9} />
      <div style={{position: 'absolute', left: 760, top: 840, transform: 'translate(-50%,0)', opacity: blank, fontFamily: heavy, fontWeight: 900, fontSize: 52, color: C.red, border: `4px dashed ${C.red}`, padding: '10px 40px 2px', borderRadius: 10, background: 'rgba(0,0,0,0.4)'}}>ആരും ചോദിക്കാത്തത്: ?</div>
    </AbsoluteFill>
  );
};
export const S12: React.FC = () => { // s_06 days in front of TV
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Hall t={t} tv={1} warmth={0.15} zoom={1.03 + t * 0.006}>{rajan(1000, {s: 1.0})}</Hall>
      <Label text="ഗൾഫിലെ കൂട്ടുകാർ: ഗൾഫിൽ" x={1440} y={200} col={SON} size={40} p={pop(at('s_06', 0.45))} />
      <Label text="നാട്ടിലെ കൂട്ടുകാർ: അകന്നു" x={1440} y={300} col={C.grey} size={40} p={pop(at('s_06', 0.7))} />
    </AbsoluteFill>
  );
};
export const S13: React.FC = () => { // s_07 talk only about food, pills, bill
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Dining t={t}>{rajan(560, {s: 1.05})}{leela(1360, {s: 1.05, flip: true})}</Dining>
      {['ഭക്ഷണം', 'മരുന്ന്', 'കറന്റ് ബിൽ'].map((w, i) => <Bubble key={w} text={w} x={[760, 1160, 960][i]} y={[260, 330, 200][i]} tail={i === 1 ? 'r' : 'l'} p={pop(at('s_07', 0.5 + i * 0.15))} col={[C.cream, '#d0e4ff', C.gold][i]} />)}
    </AbsoluteFill>
  );
};
export const S14: React.FC = () => { // s_08 two worlds in one house
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Split split={0.5} L={<Hall t={t} tv={1} warmth={0.1}>{rajan(1060)}</Hall>} R={<Dining t={t}>{leela(860, {flip: true})}</Dining>} />
      <Slab text="ഒരേ വീട്, രണ്ട് ലോകം" x={W / 2} y={150} size={78} col={C.cream} p={pop(at('s_08', 0.5))} />
    </AbsoluteFill>
  );
};
export const S15: React.FC = () => { // s_09 Sunday video call
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <SonCall t={t} />
      <CallLine x1={W / 2 - 300} x2={W / 2 + 300} y={230} t={t} />
      <Bubble text="ഭക്ഷണം കഴിച്ചോ?" x={600} y={200} p={pop(at('s_09', 0.4))} />
      <Bubble text="മരുന്ന് കഴിച്ചോ?" x={1320} y={200} p={pop(at('s_09', 0.55))} tail="r" />
      <Label text="അതിനപ്പുറം?" x={W / 2} y={980} col={C.red} p={pop(at('s_09', 0.8))} />
    </AbsoluteFill>
  );
};
export const S16: React.FC = () => { // s_10 mind vs body
  const {t, at, pop, ramp} = useShot();
  return (
    <Stage col={C.tv}>
      <Figure x={W / 2} rim={RJ} />
      <Label text="മനസ്സിന്റെ വിഷമം?" x={560} y={360} col={C.tv} p={pop(at('s_10', 0.1))} />
      <Label text="ശരീരത്തിന്?" x={1360} y={560} col={C.red} p={pop(at('s_10', 0.6))} />
      <Heart x={1180} y={760} t={t} amp={0.6} w={400} col={C.red} />
    </Stage>
  );
};

// 3 SCIENCE
export const CH3: React.FC = () => { const {at} = useShot(); return <Chapter n="3" title="ശാസ്ത്രം പറയുന്നത്" col={C.mint} at0={at('d_01')} />; };
export const S17: React.FC = () => { // d_01-d_02 85-year study
  const {t, at, ramp, pop} = useShot();
  const g = ramp(at('d_02', 0.3), 3.5);
  return (
    <Stage col={C.mint}>
      <svg width={W} height={H} style={{position: 'absolute'}}><line x1={200} y1={700} x2={200 + 1520 * g} y2={700} stroke={C.mint} strokeWidth={6} /></svg>
      <Txt text="1938" x={260} y={740} size={60} col={C.cream} p={pop(at('d_02', 0.2))} />
      <Txt text="ഇന്നും തുടരുന്നു" x={1580} y={740} size={50} col={C.mint} p={ramp(at('d_02', 0.85))} />
      <Dots n={120} perRow={24} x={330} y={380} size={22} gap={30} p={ramp(at('d_02', 0.3), 1.2)} cols={() => C.cream} op={(i) => 0.5 + 0.5 * rnd(i)} dy={(i) => -g * 40 * rnd(i * 3)} />
      <Txt text="700+ പേർ, ജീവിതകാലം മുഴുവൻ" x={W / 2} y={170} size={62} p={ramp(at('d_02', 0.5))} />
    </Stage>
  );
};
export const S18: React.FC = () => { // d_03-d_04 50 -> 80, cholesterol struck
  const {t, at, pop, ramp} = useShot();
  return (
    <Stage col={C.mint}>
      <Figure x={460} rim={C.mint} />
      <Figure x={1460} rim={C.mint} lean={-4} />
      <Label text="50 വയസ്സ്" x={460} y={980} col={C.cream} p={pop(at('d_03', 0.1))} />
      <Label text="80 വയസ്സ്" x={1460} y={980} col={C.cream} p={pop(at('d_03', 0.3))} />
      <svg width={W} height={H} style={{position: 'absolute'}}><path d="M640 500 L1280 500" stroke={C.cream} strokeWidth={6} strokeDasharray="12 14" strokeDashoffset={-t * 40} opacity={ramp(at('d_03', 0.5))} /><path d="M1250 470 L1290 500 L1250 530" fill="none" stroke={C.cream} strokeWidth={6} opacity={ramp(at('d_03', 0.5))} /></svg>
      <Slab text="കൊളസ്ട്രോൾ" x={W / 2} y={300} size={64} col={C.grey} p={pop(at('d_04', 0.05))} strike={ramp(at('d_04', 0.3))} />
      <Slab text="ബന്ധങ്ങളിലെ തൃപ്തി" x={W / 2} y={640} size={78} col={C.mint} p={pop(at('d_04', 0.55))} rot={-2} />
    </Stage>
  );
};
export const S19: React.FC = () => { // d_05-d_06 148 studies, +50%
  const {t, at, pop, ramp} = useShot();
  const bar = ramp(at('d_06', 0.45), 1.2);
  return (
    <Stage col={C.mint}>
      <Dots n={148} perRow={37} x={260} y={180} size={22} gap={16} p={ramp(at('d_05', 0.45), 1.6)} cols={() => C.mint} />
      <Txt text="148 പഠനങ്ങൾ · 3 ലക്ഷം+ ആളുകൾ" x={W / 2} y={360} size={58} p={ramp(at('d_05', 0.6))} />
      <div style={{position: 'absolute', left: 360, top: 560, width: 500, height: 70, background: '#3a3f55', borderRadius: 10}} />
      <div style={{position: 'absolute', left: 360, top: 690, width: 500 + 250 * bar, height: 70, background: C.mint, borderRadius: 10, boxShadow: `0 0 40px ${C.mint}66`}} />
      <Txt text="ബന്ധങ്ങൾ കുറവ്" x={360} y={572} size={40} col={C.cream} center={false} p={ramp(at('d_06', 0.3))} />
      <Txt text="ശക്തമായ ബന്ധങ്ങൾ" x={380} y={700} size={40} col={INK} center={false} p={ramp(at('d_06', 0.3))} />
      <Txt text="~50% കൂടുതൽ" x={1360} y={690} size={70} col={C.mint} center={false} p={pop(at('d_06', 0.8))} />
    </Stage>
  );
};
export const S20: React.FC = () => { // d_07 same size as smoking, drinking
  const {at, pop} = useShot();
  const items = [['പുകവലി', C.red], ['അമിത മദ്യപാനം', C.lamp], ['ഒറ്റപ്പെടൽ', SON]] as const;
  return (
    <Stage col={C.red}>
      {items.map(([l, c], i) => <React.Fragment key={l}>
        <div style={{position: 'absolute', left: 360 + i * 450, top: 820 - 420 * pop(at('d_07', 0.15 + i * 0.2)), width: 300, height: 420 * pop(at('d_07', 0.15 + i * 0.2)), background: c, borderRadius: '12px 12px 0 0', boxShadow: `0 0 40px ${c}55`}} />
        <Txt text={l} x={510 + i * 450} y={850} size={46} col={C.cream} p={pop(at('d_07', 0.15 + i * 0.2))} />
      </React.Fragment>)}
      <Txt text="ഒരേ വലുപ്പം" x={W / 2} y={170} size={72} p={pop(at('d_07', 0.8))} />
    </Stage>
  );
};
export const S21: React.FC = () => { // d_08 100 per hour
  const {t, at, pop, ramp} = useShot();
  return (
    <Stage col={C.red}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={W / 2} cy={520} r={260} fill="none" stroke="#3a3f55" strokeWidth={14} />
        <line x1={W / 2} y1={520} x2={W / 2 + 220 * Math.sin(t * 1.2)} y2={520 - 220 * Math.cos(t * 1.2)} stroke={C.cream} strokeWidth={8} strokeLinecap="round" />
      </svg>
      <Dots n={100} perRow={20} x={W / 2 - 330} y={860} size={16} gap={17} p={ramp(at('d_08', 0.4), 1.5)} cols={() => C.red} />
      <Txt text="ഓരോ മണിക്കൂറിലും ~100" x={W / 2} y={90} size={70} col={C.cream} p={pop(at('d_08', 0.6))} />
      <Txt text="ലോകാരോഗ്യ സംഘടന" x={W / 2} y={200} size={36} col={C.grey} p={ramp(at('d_08', 0.1))} />
    </Stage>
  );
};

// 4 HOW
export const CH4: React.FC = () => { const {at} = useShot(); return <Chapter n="4" title="ബന്ധം ശരീരത്തിലേക്ക്" sub="മൂന്ന് പരീക്ഷണങ്ങൾ" col={SON} at0={at('b_01')} />; };
export const S22: React.FC = () => { // b_02-b_04 hand in scanner
  const {t, at, pop, ramp} = useShot();
  const hand = ramp(at('b_03', 0.05), 0.8); const calm = ramp(at('b_03', 0.25), 0.6);
  const zap = Math.max(0, Math.sin(t * 3)) > 0.9 && hand < 0.5 ? 1 : 0;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a1220, #121e30 60%, #1c2838)'}}>
      <Tag n="1" label="ഒരു കൈ" col={SON} p={pop(at('b_02', 0.02))} />
      <Scanner t={t} calm={calm} hand={hand} />
      <Txt text="⚡" x={1500} y={180} size={130} col={C.gold} p={pop(at('b_02', 0.4)) * (0.5 + 0.5 * zap)} />
      <Label text="ഭർത്താവിന്റെ കൈ" x={700} y={860} col={RJ} p={pop(at('b_03', 0.1))} />
      <Label text="ബ്രെയിൻ: ശാന്തം" x={1180} y={180} col={C.mint} p={pop(at('b_03', 0.35))} />
      <Txt text="ഷോക്ക് ഒന്ന്. ബ്രെയിൻ കാണുന്നത് വേറെ" x={W / 2} y={960} size={50} col={C.cream} p={ramp(at('b_04', 0.2))} />
    </AbsoluteFill>
  );
};
export const S23: React.FC = () => { // b_05-b_07 cold virus, tie ring
  const {t, at, pop, ramp} = useShot();
  const many = TIES.map((_, i) => pop(at('b_06', 0.05 + i * 0.07)));
  const few = ramp(at('b_07', 0.05), 0.6);
  const show = many.map((v, i) => v * (i < 2 ? 1 : 1 - few));
  return (
    <Stage col={SON}>
      <Tag n="2" label="ഒരു ജലദോഷം" col={SON} p={pop(at('b_05', 0.02))} />
      <Figure x={W / 2} y={760} s={0.6} rim={few > 0.5 ? C.red : C.mint} />
      <TieRing cx={W / 2} cy={590} r={330} show={show} col={C.mint} />
      <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 18}).map((_, i) => { const u = (t * 0.3 + i / 18) % 1; const a = i * 2.1;
        const r = 520 - u * 300 * (0.3 + few * 0.7); return <circle key={i} cx={W / 2 + Math.cos(a) * r} cy={480 + Math.sin(a) * r * 0.7} r={10} fill={C.red} opacity={ramp(at('b_05', 0.5)) * 0.8} />; })}</svg>
      <Slab text="ജലദോഷ സാധ്യത ~4 മടങ്ങ്" x={W / 2} y={980} size={60} col={C.red} p={pop(at('b_07', 0.5))} />
    </Stage>
  );
};
export const S24: React.FC = () => { // b_08 Rajan's ties left in Gulf
  const {t, at, pop, ramp} = useShot();
  const fly = TIES.map((_, i) => (i === 1 ? 0 : ramp(at('b_08', 0.3 + i * 0.04), 0.9)));
  return (
    <Stage col={RJ}>
      {rajan(W / 2, {y: 760, s: 0.6})}
      <TieRing cx={W / 2} cy={590} r={330} show={TIES.map(() => 1)} fly={fly} col={RJ} labels={['ജോലി', 'വീട്', 'ഗൾഫിലെ കൂട്ടുകാർ', 'സഹപ്രവർത്തകർ', 'റൂംമേറ്റ്സ്', 'കൂട്ടായ്മ']} />
      <Slab text="ബാക്കി: വീട് മാത്രം" x={W / 2} y={990} size={64} col={C.cream} p={pop(at('b_08', 0.85))} />
    </Stage>
  );
};
export const S25: React.FC = () => { // b_09-b_10 wound healing
  const {t, at, pop, ramp} = useShot();
  const a = ramp(at('b_10', 0.2), 1.2);
  return (
    <AbsoluteFill>
      <Dining t={t} zoom={1.05}>{rajan(620, {lean: 4})}{leela(1300, {flip: true, lean: -4})}</Dining>
      <Tag n="3" label="ഒരു മുറിവ്" col={C.red} p={pop(at('b_09', 0.02))} />
      <Bubble text="തർക്കം" x={W / 2} y={330} col={C.red} p={pop(at('b_09', 0.75))} />
      <div style={{position: 'absolute', left: 1140, top: 560, width: 640, padding: 30, background: 'rgba(5,7,15,0.8)', borderRadius: 14, opacity: ramp(at('b_10', 0.05))}}>
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 36, color: C.mint}}>ശാന്തമായ ദമ്പതികൾ</div>
        <div style={{height: 34, width: 360 * a, background: C.mint, borderRadius: 8, marginTop: 6}} />
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 36, color: C.red, marginTop: 18}}>ശത്രുതയുള്ളവർ</div>
        <div style={{height: 34, width: 520 * a, background: C.red, borderRadius: 8, marginTop: 6}} />
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 44, color: C.cream, marginTop: 14, opacity: pop(at('b_10', 0.7))}}>+2 ദിവസം</div>
      </div>
    </AbsoluteFill>
  );
};
export const S26: React.FC = () => { // b_11-b_12 stress, pressure cooker
  const {t, at, pop, ramp} = useShot();
  const w = ramp(at('b_12', 0.35), 0.4) * (1 - ramp(at('b_12', 0.6), 0.6));
  return (
    <Stage col={C.red}>
      <Slab text="സ്ട്രെസ്" x={W / 2} y={160} size={110} col={C.red} p={pop(at('b_11', 0.6))} />
      <AbsoluteFill style={{opacity: ramp(at('b_12', 0.0))}}><Cooker x={W / 2} y={1000} t={t} w={w} s={1.0} /></AbsoluteFill>
      <Label text="നല്ല ബന്ധങ്ങൾ = വിസിൽ" x={1480} y={560} col={C.mint} p={pop(at('b_12', 0.7))} />
    </Stage>
  );
};
export const S27: React.FC = () => { // b_13 years of tension
  const {t, at, pop, ramp} = useShot();
  const r = ramp(at('b_13', 0.15), 1.5);
  return (
    <Stage col={C.red}>
      <Figure x={W / 2} rim={lerp(0, 1, r) > 0.5 ? C.red : RJ} />
      <div style={{position: 'absolute', left: W / 2 - 220, top: 380, width: 440, height: 440, borderRadius: 220, background: `radial-gradient(circle, ${C.red}${Math.round(r * 120).toString(16).padStart(2, '0')}, transparent 70%)`}} />
      <Label text="നീർക്കെട്ട് ↑" x={500} y={420} col={C.red} p={pop(at('b_13', 0.25))} />
      <Label text="പ്രതിരോധശേഷി ↓" x={1420} y={420} col={C.grey} p={pop(at('b_13', 0.4))} />
      <Txt text="ഇപ്പോഴത്തെ ഏറ്റവും നല്ല വിശദീകരണം" x={W / 2} y={940} size={42} col={C.gold} p={ramp(at('b_13', 0.7))} />
    </Stage>
  );
};

// 5 NOT JUST COMPANY
export const CH5: React.FC = () => { const {at} = useShot(); return <Chapter n="5" title="കൂടെ ഒരാൾ ഉണ്ടായാൽ മതിയോ?" col={LL} at0={at('q_01')} />; };
export const S28: React.FC = () => { // q_02-q_04 quality, not presence
  const {t, at, pop, ramp} = useShot();
  const u = ramp(at('q_03', 0.3), 2);
  return (
    <Stage col={LL}>
      <Txt text="എല്ലാവരും കല്യാണം കഴിച്ചവർ, എന്നിട്ടും" x={W / 2} y={120} size={52} col={C.cream} p={ramp(at('q_02', 0.3))} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1={300} y1={850} x2={1620} y2={850} stroke="#3a3f55" strokeWidth={6} /><line x1={300} y1={850} x2={300} y2={300} stroke="#3a3f55" strokeWidth={6} />
        <line x1={320} y1={800} x2={320 + 1250 * u} y2={800 - 420 * u} stroke={C.mint} strokeWidth={10} strokeLinecap="round" />
      </svg>
      <Txt text="ദാമ്പത്യത്തിന്റെ ഗുണം →" x={1300} y={880} size={40} col={C.grey} p={ramp(at('q_03', 0.2))} />
      <Txt text="ആരോഗ്യം ↑" x={430} y={290} size={44} col={C.mint} center={false} p={ramp(at('q_03', 0.2))} />
      <Slab text="ആ ബന്ധം എങ്ങനെയുള്ളതാണ്" x={W / 2} y={520} size={70} col={C.cream} p={pop(at('q_04', 0.45))} rot={-2} />
    </Stage>
  );
};
export const S29: React.FC = () => { // q_05 gap between have and want
  const {at, pop, ramp} = useShot();
  const g = ramp(at('q_05', 0.5), 1);
  return (
    <Stage col={LL}>
      <div style={{position: 'absolute', left: 520 - g * 80, top: 330, width: 420, height: 420, borderRadius: 210, background: `${RJ}55`, border: `6px solid ${RJ}`}} />
      <div style={{position: 'absolute', left: 980 + g * 80, top: 330, width: 420, height: 420, borderRadius: 210, background: `${C.mint}33`, border: `6px solid ${C.mint}`}} />
      <Txt text="ഉള്ള ബന്ധങ്ങൾ" x={730 - g * 80} y={515} size={38} p={pop(at('q_05', 0.4))} />
      <Txt text="ആഗ്രഹിക്കുന്നവ" x={1190 + g * 80} y={515} size={38} p={pop(at('q_05', 0.6))} />
      <Slab text="ഈ വിടവാണ് ഏകാന്തത" x={W / 2} y={880} size={66} col={C.red} p={pop(at('q_05', 0.85))} />
    </Stage>
  );
};
export const S30: React.FC = () => { // q_06 together yet alone
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[0, 0, 0, 1, 1, 0]} zoom={1.5 + t * 0.01} ox={50} oy={62} people={[3, 4]} />
      <Slab text="ഒരേ വീട്ടിൽ, രണ്ടുപേരും ഒറ്റയ്ക്ക്" x={W / 2} y={170} size={72} col={C.cream} p={pop(at('q_06', 0.6))} />
    </AbsoluteFill>
  );
};
export const S31: React.FC = () => { // q_07-q_08 abuse caveat + west
  const {at, pop, ramp} = useShot();
  return (
    <Stage col={C.grey}>
      <Txt text="ഉപദ്രവമുള്ള ബന്ധം" x={W / 2} y={300} size={70} col={C.red} p={pop(at('q_07', 0.3))} />
      <Txt text="ആരോഗ്യത്തിന് നല്ലതല്ല" x={W / 2} y={410} size={70} col={C.cream} p={pop(at('q_07', 0.6))} />
      <Txt text="പഠനങ്ങൾ മിക്കതും: അമേരിക്ക, യൂറോപ്പ്" x={W / 2} y={700} size={48} col={C.grey} p={ramp(at('q_08', 0.2))} />
    </Stage>
  );
};

// 6 WHAT TO DO
export const CH6: React.FC = () => { const {at} = useShot(); return <Chapter n="6" title="എന്ത് ചെയ്യാം?" sub="നാല് കാര്യങ്ങൾ" col={C.mint} at0={at('w_01')} />; };
export const S32: React.FC = () => { // w_02 relationships as a health number
  const {t, at, pop, ramp} = useShot();
  const rows: Row[] = [...BASE.slice(0, 3), ['ബന്ധങ്ങൾ', 'ശ്രദ്ധിക്കണം', 'lit']];
  return (
    <AbsoluteFill>
      <Clinic />
      <Tag n="1" label="ആരോഗ്യ കാര്യമായി കാണുക" col={C.mint} p={pop(at('w_02', 0.02))} />
      <Report rows={rows} x={W / 2} y={220} p={[1, 1, 1, pop(at('w_02', 0.5))]} glow={0.5 + 0.5 * Math.sin(t * 4)} />
    </AbsoluteFill>
  );
};
export const S33: React.FC = () => { // w_03-w_04 add kinds of ties
  const {t, at, pop} = useShot();
  const labels = ['ലീല', 'മക്കൾ', 'നടത്തക്കൂട്ടം', 'വായനശാല', 'പള്ളി / അമ്പലം', 'റെസിഡന്റ്സ്'];
  const show = labels.map((_, i) => (i < 2 ? pop(at('w_03', 0.2)) : pop(at('w_04', (i - 2) * 0.2))));
  return (
    <Stage col={C.mint}>
      <Tag n="2" label="ബന്ധങ്ങളുടെ തരം കൂട്ടുക" col={C.mint} p={pop(at('w_03', 0.02))} />
      {rajan(W / 2, {y: 760, s: 0.6})}
      <TieRing cx={W / 2} cy={590} r={330} show={show} col={C.mint} labels={labels} />
      <Txt text="ഒന്ന് മതി തുടങ്ങാൻ" x={W / 2} y={970} size={52} col={C.gold} p={pop(at('w_04', 0.85))} />
    </Stage>
  );
};
export const S34: React.FC = () => { // w_05 TV off, talk
  const {t, at, pop, ramp} = useShot();
  const off = ramp(at('w_05', 0.5), 0.6);
  return (
    <AbsoluteFill>
      <Hall t={t} tv={1 - off} warmth={0.2 + 0.6 * off}>{rajan(880, {s: 1.0, lean: 3})}{leela(1120, {s: 1.0, flip: true, lean: -3})}</Hall>
      <Tag n="3" label="ഭക്ഷണത്തിനും മരുന്നിനും അപ്പുറം" col={C.mint} p={pop(at('w_05', 0.02))} />
      <Bubble text="ഇന്ന് എന്താണ് മനസ്സിൽ?" x={1000} y={360} col={C.gold} p={pop(at('w_05', 0.75))} />
    </AbsoluteFill>
  );
};
export const S35: React.FC = () => { // w_06 better question on the call
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <SonCall t={t} />
      <Slab text="ഭക്ഷണം കഴിച്ചോ?" x={W / 2} y={170} size={60} col={C.grey} p={pop(at('w_06', 0.1))} strike={ramp(at('w_06', 0.35))} />
      <Slab text="ഈ ആഴ്ച നിന്നെ എന്താണ് വിഷമിപ്പിച്ചത്?" x={W / 2} y={320} size={64} col={C.gold} p={pop(at('w_06', 0.55))} rot={-2} />
    </AbsoluteFill>
  );
};
export const S36: React.FC = () => { // w_07 see a doctor
  const {at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Clinic>{rajan(1300, {flip: true})}<Figure x={640} rim={C.mint} /></Clinic>
      <Tag n="4" label="ആഴ്ചകളോളം സങ്കടം? ഡോക്ടറെ കാണുക" col={C.mint} p={pop(at('w_07', 0.02))} />
      <Txt text="പനിക്ക് ഡോക്ടറെ കാണുന്നത് പോലെ" x={W / 2} y={960} size={52} col={C.gold} p={ramp(at('w_07', 0.6))} />
    </AbsoluteFill>
  );
};

// END
export const S37: React.FC = () => { // e_01-e_02 Sunday morning walk + tea shop
  const {t, at, ramp, pop} = useShot();
  const walk = ramp(at('e_02', 0.0), 6);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.dawn[0]}, ${C.dawn[1]} 60%, ${C.dawn[2]})`, overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={1500} cy={430} r={90} fill="#ffe2a0" opacity={0.9} />
        <rect x={0} y={820} width={W} height={260} fill="#5a3a2a" />
        <rect x={1350} y={560} width={420} height={260} fill="#3a2418" /><path d="M1320 570 L1560 470 L1800 570 Z" fill="#2a160e" />
        <rect x={1400} y={640} width={140} height={90} fill="#ffd08a" opacity={0.85} />
      </svg>
      {[0, 1, 2, 3].map((i) => <Figure key={i} x={lerp(-200 - i * 180, 900 - i * 180, walk)} y={860} s={0.85} rim={i === 0 ? RJ : '#ffd9a0'} />)}
      {walk > 0.9 && <Figure x={1250} y={860} s={0.85} rim="#ffd9a0" flip />}
      <Label text="ഞായറാഴ്ച രാവിലെ" x={360} y={160} col={C.cream} p={pop(at('e_01', 0.2))} />
      <Label text="നടത്തക്കൂട്ടം" x={600} y={560} col={RJ} p={pop(at('e_02', 0.2))} />
      <Label text="പഴയ സഹപാഠി" x={1350} y={440} col={C.mint} p={pop(at('e_02', 0.75))} />
    </AbsoluteFill>
  );
};
export const S38: React.FC = () => { // e_03 verandah talk
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Verandah t={t} zoom={1.05 + t * 0.006}>{rajan(840, {s: 1.0, lean: 3})}{leela(1080, {s: 1.0, flip: true, lean: -3})}</Verandah>
      <Label text="ടിവി ഓഫ്" x={480} y={220} col={C.grey} p={pop(at('e_03', 0.1))} />
      <Label text="25 വർഷം പറയാതിരുന്നത്" x={W / 2} y={340} col={C.gold} p={pop(at('e_03', 0.6))} />
    </AbsoluteFill>
  );
};
export const S39: React.FC = () => { // e_04 the real question
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <SonCall t={t} />
      <CallLine x1={W / 2 - 300} x2={W / 2 + 300} y={230} t={t} />
      <Slab text="നിനക്ക് അവിടെ ഒറ്റയ്ക്കാണെന്ന് തോന്നാറുണ്ടോ?" x={W / 2} y={160} size={58} col={C.gold} p={pop(at('e_04', 0.5))} />
    </AbsoluteFill>
  );
};
export const S40: React.FC = () => { // e_05-e_06 the missing line changes
  const {t, at, pop, ramp} = useShot();
  const rows: Row[] = [...BASE, ['ബന്ധങ്ങൾ', 'മാറിത്തുടങ്ങി', 'good']];
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[0.3, 0.3, 0, 1, 1, 0.6]} zoom={1.0} />
      <AbsoluteFill style={{background: 'rgba(0,0,0,0.45)'}} />
      <Report rows={rows} x={W / 2} y={120} p={[1, 1, 1, 1, pop(at('e_05', 0.6))]} s={0.9} />
      <Txt text="ബന്ധങ്ങൾ: ആരോഗ്യത്തിന്റെ ഭാഗം" x={W / 2} y={900} size={58} col={C.cream} p={ramp(at('e_06', 0.3))} />
    </AbsoluteFill>
  );
};
export const S41: React.FC = () => { // e_07 helpline
  const {at, ramp, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #0e2a2a, #05080a 75%)'}}>
      <Txt text="ടെലി മനസ്" x={W / 2} y={300} size={80} col={C.cream} p={ramp(at('e_07', 0.3))} />
      <Txt text="14416" x={W / 2} y={420} size={200} col={C.mint} p={pop(at('e_07', 0.55))} />
      <Txt text="സൗജന്യം, 24 മണിക്കൂറും" x={W / 2} y={680} size={50} col={C.cream} p={ramp(at('e_07', 0.75))} />
    </AbsoluteFill>
  );
};
export const S42: React.FC = () => { // e_08 + end hold; right third clear
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <BigHouse t={t} lit={[0, 0, 0, 1, 0.7, 0]} zoom={1.0} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1280, height: H, background: 'linear-gradient(90deg, rgba(0,0,0,0.7), rgba(0,0,0,0.0))'}} />
      <Txt text={'നിങ്ങളുടെ നാട്ടിലും\nഇങ്ങനെ ഒരു വീടുണ്ടോ?'} x={80} y={300} size={84} p={pop(at('e_08', 0.05))} center={false} />
      <Txt text="അവസാനമായി മനസ്സ് തുറന്നത് ആരോടാണ്? കമന്റിൽ പറയൂ" x={80} y={560} size={40} col={C.gold} p={ramp(at('e_08', 0.5))} center={false} />
    </AbsoluteFill>
  );
};
