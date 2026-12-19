import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, Figure, Txt, Tag, Example, Chapter, Slab, useShot, clamp, lerp, rnd, heavy, INK, HC, Room} from './k';
import {Z, DubaiRoom, Verandah, Split, Clock, Phone, CallLine, Airport, Suitcase, Label, Person, Crack} from './zones';

const DX = Z.dxb, KR = Z.ker;
const him = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={DX} {...p} />;
const her = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={KR} female {...p} />;
const CallPair: React.FC<{t: number; zl?: number; zr?: number; children?: React.ReactNode; split?: number; crack?: number}> = ({t, zl = 1.05, zr = 1.05, children, split = 0.5, crack = 0}) => (
  <Split split={split} crack={crack}
    L={<DubaiRoom t={t} zoom={zl}>{him(960, {armUp: true})}<Phone x={960 + 136} y={900 - 586} /></DubaiRoom>}
    R={<Verandah t={t} zoom={zr}>{her(960, {armUp: true, flip: true})}<Phone x={960 - 136} y={900 - 586} col="#ffe2b0" /></Verandah>}
  />
);

// HOOK
export const S01: React.FC = () => { // h_01 leave -> fight
  const {t, at, pop, ramp} = useShot();
  const merge = ramp(0.2, 0.9);
  const crack = ramp(at('h_01', 0.75), 0.6);
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.04 + t * 0.01}>
        <Suitcase x={lerp(1650, 1400, merge)} y={900} s={1.1} />
        {him(lerp(1900, 1180, merge), {flip: true})}
        {her(640)}
      </Room>
      <Slab text="ലീവിന് വന്നു" x={W / 2} y={200} size={86} col={Z.cream} p={pop(0.1, 0.5)} from={[0, -200]} />
      <Slab text="ഒരാഴ്ച കഴിഞ്ഞപ്പോൾ വഴക്ക്?" x={W / 2} y={340} size={96} col={Z.red} rot={-3} p={pop(at('h_01', 0.55), 0.5)} from={[0, 300]} />
      {crack > 0 && <Crack x={880} p={crack} />}
    </AbsoluteFill>
  );
};
export const S02: React.FC = () => { // h_02 phone love -> fight in person
  const {t, at, ramp, pop} = useShot();
  const m = ramp(at('h_02', 0.55), 1.0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - m}}><CallPair t={t} /><CallLine x1={W / 2 - 300} x2={W / 2 + 300} y={240} t={t} /><Label text="ഫോണിൽ: സ്നേഹം" x={W / 2} y={150} col={Z.mint} p={pop(0.2)} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: m}}>
        <Room mood="warm" zoom={1.08}>{him(1180, {flip: true, lean: -4})}{her(740, {lean: 4})}</Room>
        <Label text="നേരിൽ: വഴക്ക്" x={W / 2} y={150} col={Z.red} p={pop(at('h_02', 0.62))} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const S03: React.FC = () => { // h_03-h_04 turbulence line: calm apart, spikes together
  const {t, at, ramp, pop} = useShot();
  const draw = ramp(at('h_04', 0.3), Math.max(1, (at('h_04', 1) - at('h_04', 0.3))));
  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) { const u = i / 200; if (u > draw) break; const x = 200 + u * 1520;
    const amp = u < 0.6 ? 14 : 14 + (u - 0.6) * 380; const y = 620 + Math.sin(u * 90 + t * 2) * amp * (0.6 + rnd(i) * 0.6); pts.push(`${x},${y}`); }
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #1a1430, #06070f 75%)'}}>
      <Txt text="ഇത് നിങ്ങളുടെ വീട്ടിൽ മാത്രമല്ല" x={W / 2} y={150} size={70} p={ramp(0.1)} />
      <div style={{position: 'absolute', left: 200, top: 360, width: 912, height: 520, background: `linear-gradient(90deg, ${DX}22, ${DX}05)`}} />
      <div style={{position: 'absolute', left: 1112, top: 360, width: 608, height: 520, background: `linear-gradient(90deg, ${KR}10, ${Z.red}30)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}><polyline points={pts.join(' ')} fill="none" stroke={Z.cream} strokeWidth={7} strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 10px #fff8)'}} /></svg>
      <Label text="അകലെ" x={650} y={930} col={DX} p={pop(at('h_04', 0.4))} />
      <Label text="വീണ്ടും ഒരുമിച്ച്" x={1420} y={930} col={Z.red} p={pop(at('h_04', 0.7))} />
    </AbsoluteFill>
  );
};
export const S04: React.FC = () => { // h_05 three questions
  const {t, at, pop} = useShot();
  const qs = [['എന്തുകൊണ്ട്?', 0.0, Z.cream], ['ഗൾഫ് ജീവിതം ദാമ്പത്യത്തോട് ചെയ്യുന്നത്', 0.18, KR], ['എങ്ങനെ കാത്തുസൂക്ഷിക്കാം?', 0.5, Z.mint]] as const;
  return (
    <AbsoluteFill>
      <Split L={<DubaiRoom t={t} dim={0.35} />} R={<Verandah t={t} dim={0.35} />} />
      {qs.map(([q, f, c], i) => <Slab key={i} text={q} x={W / 2} y={320 + i * 190} size={72} col={c} rot={[-2, 1.5, -1][i]} p={pop(at('h_05', f), 0.5)} from={[i % 2 ? 400 : -400, 0]} />)}
    </AbsoluteFill>
  );
};

// SCALE
export const CH1: React.FC = () => { const {at} = useShot(); return <Chapter n="1" title="എത്ര ദമ്പതികൾ?" col={KR} at0={at('k_01')} />; };
export const S05: React.FC = () => { // k_02 22 lakh + map arc
  const {t, at, ramp, pop} = useShot();
  const a = ramp(at('k_02', 0.1), 1.6);
  const n = Math.round(interpolate(ramp(at('k_02', 0.5), 1.2), [0, 1], [0, 22]));
  const P = (u: number) => [lerp(1450, 520, u), 760 - Math.sin(u * Math.PI) * 420];
  const [px, py] = P(a);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, #14204a, #050812 75%)'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d="M1400 640 C1430 700 1450 780 1480 860 L1505 880 C1495 800 1470 720 1440 640 Z" fill={KR} opacity={0.85} />
        <path d="M300 520 C420 470 600 480 700 560 C720 640 640 700 560 720 C460 740 360 700 300 640 Z" fill={DX} opacity={0.35} />
        <path d={`M1450 760 Q985 ${760 - 420 * 2 * 0.5} 520 760`} fill="none" stroke={Z.cream} strokeWidth={4} strokeDasharray="10 14" opacity={0.6} />
        <circle cx={px} cy={py} r={14} fill={Z.cream} style={{filter: 'drop-shadow(0 0 14px #fff)'}} />
      </svg>
      <Label text="കേരളം" x={1470} y={950} col={KR} size={44} p={pop(0.2)} />
      <Label text="ഗൾഫ്" x={500} y={820} col={DX} size={44} p={pop(0.5)} />
      <Txt text={`${n} ലക്ഷം`} x={W / 2} y={150} size={170} col={Z.cream} p={ramp(at('k_02', 0.45), 0.4)} />
      <Txt text="മലയാളികൾ വിദേശത്ത്" x={W / 2} y={360} size={56} col={Z.gold} p={ramp(at('k_02', 0.7), 0.5)} />
    </AbsoluteFill>
  );
};
export const S06: React.FC = () => { // k_03 + k_04: 8/10 men, 8/10 Gulf, 7/10 married
  const {at, ramp, pop} = useShot();
  const men = ramp(at('k_03', 0.05), 0.8), gulf = ramp(at('k_03', 0.55), 0.9), ring = ramp(at('k_04', 0.3), 0.8);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 55%, #1a1838, #05060e 75%)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W * 0.42, height: H, background: `linear-gradient(90deg, ${DX}30, transparent)`, opacity: gulf}} />
      {Array.from({length: 10}).map((_, i) => { const isMan = i < 8; const toGulf = i < 8 ? gulf : 0;
        const x = lerp(510 + i * 100, 220 + (i % 4) * 130, toGulf * (i < 8 ? 1 : 0)); const y = lerp(720, 520 + Math.floor(i / 4) * 240, toGulf * (i < 8 ? 1 : 0));
        return <Person key={i} x={x} y={y} s={1.4} col={men > 0.5 ? (isMan ? DX : KR) : Z.grey} ring={i < 7 ? ring : 0} />; })}
      <Txt text="പത്തിൽ എട്ട്: പുരുഷന്മാർ" x={W / 2} y={120} size={64} p={pop(at('k_03', 0.1))} />
      <Label text="പത്തിൽ എട്ട്: ഗൾഫിൽ" x={420} y={900} col={DX} p={pop(at('k_03', 0.6))} />
      <Label text="പത്തിൽ ഏഴ്: വിവാഹിതർ" x={1450} y={900} col={Z.gold} p={pop(at('k_04', 0.3))} />
    </AbsoluteFill>
  );
};
export const S07: React.FC = () => { // k_05 one leave a year + a call every night
  const {t, at, ramp, pop} = useShot();
  const nights = ramp(at('k_05', 0.45), 2.2);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #161a36, #05060e 75%)'}}>
      {Array.from({length: 12}).map((_, m) => { const leave = m === 6; return (
        <div key={m} style={{position: 'absolute', left: 150 + m * 136, top: 300, width: 120, height: 420, borderRadius: 10, background: leave ? KR : '#141a30', border: `2px solid ${leave ? KR : '#2a3352'}`, opacity: ramp(m * 0.05, 0.4), boxShadow: leave ? `0 0 50px ${KR}88` : 'none'}}>
          {!leave && Array.from({length: 30}).map((__, d) => <div key={d} style={{position: 'absolute', left: 12 + (d % 5) * 20, top: 20 + Math.floor(d / 5) * 64, width: 12, height: 12, borderRadius: 6, background: DX, opacity: nights * 30 * 12 > m * 30 + d ? 0.9 : 0.12, boxShadow: `0 0 8px ${DX}`}} />)}
          {leave && <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 40, color: INK}}>ലീവ്</div>}
        </div>); })}
      <Label text="വർഷത്തിൽ ഒരു ലീവ്" x={1040} y={200} col={KR} p={pop(at('k_05', 0.25))} />
      <Label text="എല്ലാ രാത്രിയും ഒരു കോൾ" x={W / 2} y={830} col={DX} p={pop(at('k_05', 0.6))} />
    </AbsoluteFill>
  );
};
export const S08: React.FC = () => { // k_06-k_07 gulf wives
  const {t, at, ramp, pop} = useShot();
  const n = Math.round(interpolate(ramp(at('k_07', 0.4), 1.0), [0, 1], [0, 10]));
  return (
    <AbsoluteFill>
      <Verandah t={t} zoom={1.02 + t * 0.006}>{her(1100, {flip: true})}<Phone x={1100 - 70} y={900 - 360} col="#ffe2b0" on={0.4} /></Verandah>
      <Label text="ഗൾഫ് ഭാര്യമാർ" x={560} y={300} col={KR} size={76} p={pop(at('k_06', 0.55))} />
      <Txt text={`${n} ലക്ഷം+`} x={560} y={430} size={120} col={Z.cream} p={ramp(at('k_07', 0.35), 0.4)} center={false} />
      <Txt text="2008, കേരളം" x={560} y={590} size={46} col={Z.gold} p={ramp(at('k_07', 0.5), 0.4)} center={false} />
    </AbsoluteFill>
  );
};

// STORY
export const S09: React.FC = () => { // s_01-s_02 Faisal & Sajna
  const {t, at, ramp, pop} = useShot();
  const bar = ramp(at('s_02', 0.55), 1.2);
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.03 + t * 0.008}>{him(1200, {flip: true})}{her(720)}</Room>
      <Example p={ramp(0.1)} />
      <Label text="ഫൈസൽ" x={1200} y={240} col={DX} p={pop(at('s_02', 0.0))} /><Label text="സജ്ന" x={720} y={240} col={KR} p={pop(at('s_02', 0.08))} />
      <div style={{position: 'absolute', left: 360, top: 960, width: 1200, height: 34, borderRadius: 17, background: '#2a1a10', opacity: ramp(at('s_02', 0.3))}}>
        {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: i * 133 + 4, top: 4, width: 125, height: 26, borderRadius: 13, background: i >= 2 && bar * 9 > i - 2 + 0.2 ? DX : KR, opacity: 0.9}} />)}
      </div>
      <Txt text="9 വർഷം: 7 വർഷവും ദുബായിൽ" x={W / 2} y={880} size={46} col={Z.cream} p={ramp(at('s_02', 0.6))} />
    </AbsoluteFill>
  );
};
export const S10: React.FC = () => { // s_03 airport goodbye
  const {t, at, ramp} = useShot();
  const walk = ramp(at('s_03', 0.55), 2.2);
  return (
    <Airport t={t} plane={ramp(at('s_03', 0.85), 3)}>
      {her(700)}
      {him(lerp(980, 1700, walk), {flip: walk > 0.02, op: 1 - walk * 0.6})}<Suitcase x={lerp(1100, 1820, walk)} y={900} />
      <Label text="നെടുമ്പാശ്ശേരി" x={420} y={220} col={Z.gold} size={46} p={ramp(0.2)} />
    </Airport>
  );
};
export const S11: React.FC = () => { // s_04 phone screen becomes the marriage -> split opens
  const {t, at, ramp} = useShot();
  const g = ramp(0.1, 1.4); const open = ramp(at('s_04', 0.6), 1.0);
  return (
    <AbsoluteFill style={{background: '#05060e'}}>
      <AbsoluteFill style={{opacity: open}}><CallPair t={t} /></AbsoluteFill>
      <div style={{position: 'absolute', left: W / 2 - lerp(110, 980, open), top: H / 2 - lerp(200, 560, open), width: lerp(220, 1960, open), height: lerp(400, 1120, open), borderRadius: lerp(30, 0, open), border: `${lerp(10, 0, open)}px solid #222`, background: open > 0.01 ? 'transparent' : `linear-gradient(135deg, ${DX}55, ${KR}55)`, opacity: g, boxShadow: `0 0 120px ${KR}55`}} />
    </AbsoluteFill>
  );
};
export const S12: React.FC = () => { // s_05 clocks + call ring
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <CallPair t={t} />
      <Clock time="8:00 PM" place="ദുബായ്" x={W / 4} y={110} col={DX} p={pop(at('s_05', 0.05))} />
      <Clock time="9:30 PM" place="നാട്ടിൽ" x={(W * 3) / 4} y={110} col={KR} p={pop(at('s_05', 0.25))} />
      <CallLine x1={W / 2 - 360} x2={W / 2 + 360} y={330} t={t} p={pop(at('s_05', 0.6))} />
    </AbsoluteFill>
  );
};
export const S13: React.FC = () => { // s_06 six in a room / verandah
  const {t, at, ramp, pop} = useShot();
  const z = ramp(0, 6);
  return (
    <AbsoluteFill>
      <Split L={<DubaiRoom t={t} zoom={lerp(1.0, 1.12, z)}>{him(960, {armUp: true})}<Phone x={1096} y={314} />{[300, 1620].map((x) => <Figure key={x} x={x} rim="#2a5a8a" s={0.9} op={0.55} />)}</DubaiRoom>}
        R={<Verandah t={t} zoom={lerp(1.0, 1.12, z)}>{her(960, {armUp: true, flip: true})}<Phone x={824} y={314} col="#ffe2b0" /></Verandah>} />
      <Label text="6 പേർ, ഒരു റൂം" x={W / 4} y={170} col={DX} p={pop(at('s_06', 0.15))} />
      <Label text="കുട്ടികൾ ഉറങ്ങിയ ശേഷം" x={(W * 3) / 4} y={170} col={KR} p={pop(at('s_06', 0.6))} />
    </AbsoluteFill>
  );
};
export const S14: React.FC = () => { // s_07-s_08 each hides
  const {t, at, ramp, pop} = useShot();
  const hideA = ramp(at('s_07', 0.5), 0.8), hideB = ramp(at('s_08', 0.55), 0.8);
  const Hidden: React.FC<{words: string[]; x: number; col: string; h: number; p0: number}> = ({words, x, col, h, p0}) => (
    <>{words.map((w, i) => <Slab key={w} text={w} x={x + (i - (words.length - 1) / 2) * 30} y={300 + i * 120} size={50} col={col} rot={(i - 1) * 4} p={pop(p0 + i * 0.25)} op={1 - h * 0.85} />)}
      <Label text="പറയില്ല" x={x} y={680} col="#11131c" ink={Z.cream} size={46} p={h} /></>
  );
  return (
    <AbsoluteFill>
      <CallPair t={t} />
      <Hidden words={['വീട്ടിലെ ബുദ്ധിമുട്ട്', 'ഉപ്പയുടെ മരുന്ന്', 'മോന്റെ സ്കൂൾ']} x={(W * 3) / 4} col={KR} h={hideA} p0={at('s_07', 0.05)} />
      <Hidden words={['ഒറ്റപ്പെടൽ', 'ജോലിയിലെ ടെൻഷൻ']} x={W / 4} col={DX} h={hideB} p0={at('s_08', 0.05)} />
    </AbsoluteFill>
  );
};
export const S15: React.FC = () => { // s_09 best version only
  const {t, at, ramp, pop} = useShot();
  const g = ramp(at('s_09', 0.4), 0.8);
  return (
    <AbsoluteFill>
      <CallPair t={t} zl={1.12} zr={1.12} />
      {[W / 4, (W * 3) / 4].map((x, i) => <div key={i} style={{position: 'absolute', left: x - 220, top: 200, width: 440, height: 640, borderRadius: 30, border: `6px solid ${i ? KR : DX}`, opacity: g, boxShadow: `0 0 80px ${i ? KR : DX}88, inset 0 0 60px ${i ? KR : DX}44`}} />)}
      <Label text="ഏറ്റവും നല്ല വേർഷൻ മാത്രം" x={W / 2} y={960} col={Z.cream} size={60} p={pop(at('s_09', 0.5))} />
    </AbsoluteFill>
  );
};

// DISTANCE
export const CH2: React.FC = () => { const {at} = useShot(); return <Chapter n="2" title="ദൂരം ചെയ്യുന്നത്" col={DX} at0={at('d_01')} />; };
export const S16: React.FC = () => { // d_02 far couples felt closer
  const {t, at, ramp, pop} = useShot();
  const h = ramp(at('d_02', 0.6), 1.0);
  const Pair: React.FC<{x: number; gap: number; heart: number; lab: string; col: string}> = ({x, gap, heart, lab, col}) => (
    <>
      <Person x={x - gap} y={760} s={2} col={DX} /><Person x={x + gap} y={760} s={2} col={KR} />
      {gap > 150 && <svg width={W} height={H} style={{position: 'absolute'}}><line x1={x - gap + 50} y1={680} x2={x + gap - 50} y2={680} stroke={Z.cream} strokeWidth={3} strokeDasharray="6 12" opacity={0.6} /></svg>}
      <div style={{position: 'absolute', left: x - 120 * heart, top: 480 - 200 * heart, width: 240 * heart, height: 240 * heart, fontSize: 240 * heart, lineHeight: 1, textAlign: 'center', color: Z.red, filter: `drop-shadow(0 0 20px ${Z.red})`}}>♥</div>
      <Label text={lab} x={x} y={880} col={col} size={46} p={1} />
    </>
  );
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 55%, #1a1836, #05060e 75%)', opacity: ramp(0, 0.4)}}>
      <Pair x={560} gap={70} heart={lerp(0.5, 0.75, h)} lab="ഒരേ സ്ഥലത്ത്" col={Z.grey} />
      <Pair x={1380} gap={260} heart={lerp(0.5, 1.25, h)} lab="ദൂരെ" col={DX} />
      <Txt text="കൂടുതൽ അടുപ്പം: ദൂരെയുള്ളവർക്ക്" x={W / 2} y={140} size={60} p={pop(at('d_02', 0.65))} />
    </AbsoluteFill>
  );
};
export const S17: React.FC = () => { // d_03-d_04 idealised picture in mind
  const {t, at, ramp, pop} = useShot();
  const pic = ramp(at('d_03', 0.5), 1.4);
  return (
    <AbsoluteFill>
      <DubaiRoom t={t} zoom={1.1}>{him(560, {armUp: true})}<Phone x={696} y={314} /></DubaiRoom>
      <div style={{position: 'absolute', left: 1050, top: 180, width: 600, height: 680, borderRadius: 20, background: `radial-gradient(circle at 50% 40%, #ffe7b8, ${KR} 60%, #a8501a)`, opacity: pic, transform: `scale(${0.8 + 0.2 * pic})`, boxShadow: `0 0 140px ${KR}aa`, border: `14px solid ${Z.gold}`}}>
        <div style={{position: 'absolute', left: 150, top: 80}}><Figure x={150} y={600} s={0.95} rim="#fff" female /></div>
        {Array.from({length: 14}).map((_, i) => <div key={i} style={{position: 'absolute', left: rnd(i) * 560, top: rnd(i + 5) * 640, width: 10, height: 10, borderRadius: 5, background: '#fff', opacity: 0.5 + 0.5 * Math.sin(t * 3 + i)}} />)}
      </div>
      <Label text="മനസ്സിലെ ചിത്രം" x={1350} y={120} col={Z.gold} size={48} p={pop(at('d_03', 0.55))} />
      <Label text="ഐഡിയലൈസേഷൻ" x={1350} y={950} col={Z.cream} size={64} p={pop(at('d_04', 0.6))} />
    </AbsoluteFill>
  );
};
export const S18: React.FC = () => { // d_05 expiry stamp
  const {t, at, ramp, pop} = useShot();
  const st = pop(at('d_05', 0.62), 0.35);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #2a1a14, #070507 75%)'}}>
      <div style={{position: 'absolute', left: W / 2 - 300, top: 160, width: 600, height: 680, borderRadius: 20, background: `radial-gradient(circle at 50% 40%, #ffe7b8, ${KR} 60%, #a8501a)`, border: `14px solid ${Z.gold}`, boxShadow: `0 0 140px ${KR}88`, filter: `saturate(${1 - st * 0.6})`}}>
        <div style={{position: 'absolute', left: 150, top: 80}}><Figure x={150} y={600} s={0.95} rim="#fff" female /></div>
      </div>
      <div style={{position: 'absolute', left: W / 2 - 260, top: 420, transform: `rotate(-14deg) scale(${2.2 - 1.2 * st})`, opacity: st, padding: '10px 36px 2px', border: `8px solid ${Z.red}`, color: Z.red, fontFamily: heavy, fontWeight: 900, fontSize: 80, borderRadius: 12, background: 'rgba(0,0,0,0.25)'}}>EXPIRY: ലീവ്</div>
    </AbsoluteFill>
  );
};
export const S19: React.FC = () => { // d_06-d_07 she runs everything
  const {t, at, pop} = useShot();
  const tasks = [['ബാങ്ക്', 0.12], ['ഹോസ്പിറ്റൽ', 0.3], ['വീടുപണി', 0.48], ['ഉപ്പ, ഉമ്മ', 0.66]] as const;
  return (
    <AbsoluteFill>
      <Verandah t={t} day zoom={1.04 + t * 0.006}>{her(960)}</Verandah>
      <Label text="7 വർഷം" x={W / 2} y={200} col={Z.cream} size={58} p={pop(at('d_06', 0.4))} />
      {tasks.map(([w, f], i) => <Slab key={w} text={w} x={[520, 1400, 470, 1450][i]} y={[420, 420, 700, 700][i]} size={62} col={KR} rot={[-4, 3, 2, -3][i]} p={pop(at('d_07', f), 0.45)} from={[i % 2 ? 400 : -400, 0]} />)}
    </AbsoluteFill>
  );
};
export const S20: React.FC = () => { // d_08-d_09 loneliness -> confidence
  const {t, at, ramp, pop} = useShot();
  const grow = ramp(at('d_09', 0.1), 2.0);
  return (
    <AbsoluteFill>
      <Verandah t={t} day={grow > 0.5} dim={0.4 * (1 - grow)}>{her(960, {s: lerp(1.0, 1.3, grow)})}</Verandah>
      <Slab text="ഒറ്റപ്പെടൽ" x={W / 2} y={260} size={80} col={Z.grey} p={pop(at('d_08', 0.55))} op={1 - grow} />
      <Slab text="ഉത്തരവാദിത്തം" x={520} y={330} size={64} col={KR} p={pop(at('d_09', 0.15))} rot={-3} />
      <Slab text="ആത്മവിശ്വാസം" x={1400} y={330} size={64} col={Z.gold} p={pop(at('d_09', 0.5))} rot={3} />
      <Slab text="സ്വന്തം തീരുമാനം" x={W / 2} y={200} size={64} col={Z.mint} p={pop(at('d_09', 0.75))} />
    </AbsoluteFill>
  );
};
export const S21: React.FC = () => { // d_10 his picture is 7 years old
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Split L={<DubaiRoom t={t}>{him(960, {armUp: true})}<Phone x={1096} y={314} />
        <div style={{position: 'absolute', left: 1120, top: 120, width: 260, height: 300, borderRadius: 14, border: `8px solid ${Z.gold}`, background: `${KR}66`, opacity: ramp(at('d_10', 0.4))}}><div style={{position: 'absolute', left: 80, top: 20}}><Figure x={50} y={270} s={0.42} rim="#fff" female /></div></div></DubaiRoom>}
        R={<Verandah t={t} day>{her(960, {s: 1.18})}</Verandah>} />
      <Label text="7 വർഷം മുമ്പത്തെ ചിത്രം" x={W / 4} y={960} col={Z.gold} size={46} p={pop(at('d_10', 0.5))} />
      <Label text="ഇന്നത്തെ സജ്ന" x={(W * 3) / 4} y={960} col={KR} size={46} p={pop(at('d_10', 0.7))} />
    </AbsoluteFill>
  );
};
export const S22: React.FC = () => { // d_11 he changed too
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <DubaiRoom t={t} zoom={1.06 + t * 0.008}>{him(960)}</DubaiRoom>
      <Slab text="സ്വന്തം സമയം" x={560} y={360} size={66} col={DX} rot={-3} p={pop(at('d_11', 0.3))} />
      <Slab text="സ്വന്തം രീതി" x={1360} y={360} size={66} col={DX} rot={3} p={pop(at('d_11', 0.5))} />
      <Slab text="ആരോടും ചോദിക്കാതെ" x={W / 2} y={220} size={66} col={Z.cream} p={pop(at('d_11', 0.7))} />
    </AbsoluteFill>
  );
};
export const S23: React.FC = () => { // d_12 two new people meet
  const {t, at, ramp, pop} = useShot();
  const m = ramp(0.1, 1.4);
  return (
    <AbsoluteFill>
      <Split split={lerp(0.5, 1.0, m)} gapOp={1 - m} L={<Room mood="warm" zoom={1.05}>{him(1220, {flip: true, s: 1.2})}{her(700, {s: 1.25})}</Room>} R={<Verandah t={t} />} />
      <Txt text="?" x={960} y={330} size={220} col={Z.cream} p={pop(at('d_12', 0.55))} />
      <Label text="രണ്ട് പുതിയ മനുഷ്യർ" x={W / 2} y={150} col={Z.cream} size={60} p={pop(at('d_12', 0.65))} />
    </AbsoluteFill>
  );
};

// THE LEAVE
export const CH3: React.FC = () => { const {at} = useShot(); return <Chapter n="3" title="ലീവ്" col={Z.red} at0={at('l_01')} />; };
export const S24: React.FC = () => { // l_02 week 1 festival
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.03 + t * 0.008}>
        <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 26}).map((_, i) => <circle key={i} cx={100 + i * 70} cy={150 + Math.sin(i * 0.5) * 30} r={9} fill={[Z.gold, Z.red, Z.mint, DX][i % 4]} opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />)}</svg>
        {him(1100, {flip: true, armUp: true})}{her(800)}<Figure x={1300} rim={Z.gold} child /><Figure x={600} rim={Z.gold} child female />
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 860 + i * 90, top: 800 + (i % 2) * 20, width: 80, height: 80, background: [Z.red, Z.mint, Z.gold][i], borderRadius: 6, transform: `scale(${pop(at('l_02', 0.4 + i * 0.1))})`}} />)}
      </Room>
      <Label text="ആഴ്ച 1: ഉത്സവം" x={W / 2} y={260} col={Z.gold} p={pop(at('l_02', 0.05))} />
    </AbsoluteFill>
  );
};
export const S25: React.FC = () => { // l_03-l_04 week 2 questions
  const {t, at, pop} = useShot();
  const qs = [['കറന്റ് ബില്ല്?', 0.05, 520, 380], ['എപ്പോഴും ഫോണിൽ?', 0.38, 1400, 300], ['പൈസ എവിടെ?', 0.72, 1000, 520]] as const;
  return (
    <AbsoluteFill>
      <Room mood="dusk" zoom={1.08}>{him(1250, {flip: true, lean: -3})}{her(700)}</Room>
      <Label text="ആഴ്ച 2" x={W / 2} y={120} col={Z.cream} p={pop(at('l_03', 0.1))} />
      {qs.map(([q, f, x, y], i) => <Slab key={q} text={q} x={x} y={y} size={70} col={DX} rot={[-4, 3, -2][i]} p={pop(at('l_04', f), 0.4)} from={[600, -100]} />)}
    </AbsoluteFill>
  );
};
export const S26: React.FC = () => { // l_05 asked vs heard
  const {at, pop} = useShot();
  return (
    <AbsoluteFill style={{background: `linear-gradient(90deg, ${Z.dxbDeep}, #0a0810 50%, ${Z.kerDeep})`}}>
      <Figure x={420} rim={DX} flip /><Figure x={1500} rim={KR} female />
      <Txt text="പറഞ്ഞത്" x={760} y={250} size={50} col={DX} p={pop(at('l_05', 0.05))} />
      <Slab text="കരുതൽ" x={760} y={400} size={84} col={DX} p={pop(at('l_05', 0.15))} />
      <Txt text="കേട്ടത്" x={1160} y={560} size={50} col={KR} p={pop(at('l_05', 0.5))} />
      <Slab text="ഞാൻ നോക്കിയതൊന്നും ശരിയായില്ല" x={1100} y={720} size={62} col={KR} p={pop(at('l_05', 0.6))} />
    </AbsoluteFill>
  );
};
export const S27: React.FC = () => { // l_06-l_07 kids go to mother, father a guest
  const {t, at, ramp, pop} = useShot();
  const go = ramp(at('l_06', 0.5), 1.4);
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.04}>
        {him(1350, {flip: true, op: lerp(1, 0.75, ramp(at('l_07', 0.2)))})}{her(560)}
        <Figure x={lerp(1150, 720, go)} rim={Z.gold} child flip={go < 0.95} /><Figure x={lerp(1000, 820, go)} rim={Z.gold} child female />
      </Room>
      <Label text="വിരുന്നുകാരൻ?" x={1350} y={220} col={Z.grey} size={62} p={pop(at('l_07', 0.45))} />
    </AbsoluteFill>
  );
};
export const S28: React.FC = () => { // l_08-l_11 a third broke up after moving together
  const {t, at, ramp, pop} = useShot();
  const close = ramp(at('l_09', 0.1), 1.0), brk = ramp(at('l_09', 0.6), 0.8);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 55%, #1c1a34, #05060e 75%)'}}>
      {[0, 1, 2].map((i) => { const x = 420 + i * 540; const b = i === 2 ? brk : 0; const g = lerp(220, 60, close) + b * 200; return (
        <React.Fragment key={i}><Person x={x - g / 2} y={700} s={1.8} col={DX} op={1 - b * 0.4} /><Person x={x + g / 2} y={700} s={1.8} col={KR} op={1 - b * 0.4} />
          {i === 2 && b > 0 && <Crack x={x} p={b} />}</React.Fragment>); })}
      <Txt text="മൂന്നിലൊന്നിലധികം പേർ പിരിഞ്ഞു" x={W / 2} y={150} size={70} p={pop(at('l_09', 0.65))} />
      <Label text="ഇടപെടൽ കൂടി" x={620} y={900} col={Z.red} size={50} p={pop(at('l_11', 0.1))} />
      <Label text="കാണാത്ത സ്വഭാവങ്ങൾ" x={1300} y={900} col={Z.gold} size={50} p={pop(at('l_11', 0.55))} />
      <Txt text="(കല്യാണം കഴിക്കാത്തവരിൽ)" x={W / 2} y={260} size={38} col={Z.grey} p={ramp(at('l_10', 0.1))} />
    </AbsoluteFill>
  );
};
export const S29: React.FC = () => { // l_12-l_13 first months most tense; who decides
  const {t, at, ramp, pop} = useShot();
  const qs = [['ആര് തീരുമാനിക്കും?', 0.0], ['പണം ആര് നോക്കും?', 0.25], ['കുട്ടികളെ ആര് ശാസിക്കും?', 0.5]] as const;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #2a1420, #07050a 75%)'}}>
      {['1', '2', '3'].map((m, i) => <div key={m} style={{position: 'absolute', left: 560 + i * 280, top: 200, width: 240, height: 120, borderRadius: 10, background: Z.red, opacity: ramp(at('l_12', 0.55 + i * 0.08)) * (1 - i * 0.25), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 44, color: INK}}>മാസം {m}</div>)}
      <Txt text="തിരിച്ചെത്തിയ ശേഷമുള്ള ആദ്യ മാസങ്ങൾ" x={W / 2} y={360} size={50} col={Z.cream} p={ramp(at('l_12', 0.6))} />
      {qs.map(([q, f], i) => <Slab key={q} text={q} x={W / 2 + (i - 1) * 120} y={560 + i * 130} size={62} col={[KR, Z.gold, DX][i]} rot={[-2, 2, -1][i]} p={pop(at('l_13', f))} />)}
    </AbsoluteFill>
  );
};
export const S30: React.FC = () => { // l_14-l_15 back to the airport, then the loop
  const {t, at, ramp, pop} = useShot();
  const back = ramp(at('l_15', 0.0), 0.8);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - back}}><Airport t={t} plane={ramp(at('l_14', 0.6), 2.5)}>{him(lerp(1000, 1600, ramp(at('l_14', 0.4), 2)), {flip: true})}<Suitcase x={lerp(1120, 1720, ramp(at('l_14', 0.4), 2))} y={900} />{her(620)}</Airport></AbsoluteFill>
      <AbsoluteFill style={{opacity: back}}><CallPair t={t} /><CallLine x1={W / 2 - 320} x2={W / 2 + 320} y={260} t={t} /></AbsoluteFill>
      <Label text="അടുത്ത ലീവിനും ഇതേ കഥ" x={W / 2} y={960} col={Z.cream} size={56} p={pop(at('l_15', 0.6))} />
    </AbsoluteFill>
  );
};

// LONELINESS
export const CH4: React.FC = () => { const {at} = useShot(); return <Chapter n="4" title="ഒറ്റയ്ക്ക് ചുമക്കുന്നത്" col={Z.grey} at0={at('o_01')} />; };
export const S31: React.FC = () => { // o_02-o_03 her loneliness
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Verandah t={t} zoom={1.05 + t * 0.006} dim={0.15}>{her(1150, {flip: true})}</Verandah>
      <Slab text="പണം" x={420} y={300} size={54} col={Z.grey} strike={ramp(at('o_02', 0.5), 0.4)} p={pop(at('o_02', 0.3))} />
      <Slab text="വീട്ടുജോലി" x={420} y={420} size={54} col={Z.grey} strike={ramp(at('o_02', 0.55), 0.4)} p={pop(at('o_02', 0.38))} />
      <Slab text="ഒറ്റപ്പെടൽ" x={560} y={600} size={110} col={KR} p={pop(at('o_02', 0.78), 0.5)} />
      {['ടെൻഷൻ', 'വീട്ടുകാർ', 'തെറ്റിദ്ധാരണ'].map((w, i) => <Label key={w} text={w} x={360 + i * 260} y={820} col="#3a2a20" ink={Z.cream} size={46} p={pop(at('o_03', 0.1 + i * 0.25))} />)}
    </AbsoluteFill>
  );
};
export const S32: React.FC = () => { // o_04-o_05 his loneliness, pravasi = money sender
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <DubaiRoom t={t} zoom={1.05 + t * 0.006} dim={0.15}>{him(760)}</DubaiRoom>
      <Slab text="ഒറ്റപ്പെടൽ" x={1350} y={300} size={90} col={DX} p={pop(at('o_04', 0.3))} />
      <Slab text="പണം അയക്കുന്ന ആൾ" x={1350} y={560} size={58} col={Z.gold} p={pop(at('o_05', 0.3))} />
      <Slab text="വിഷമം പറയുന്ന ആൾ" x={1350} y={700} size={58} col={Z.grey} strike={ramp(at('o_05', 0.85), 0.4)} p={pop(at('o_05', 0.65))} />
    </AbsoluteFill>
  );
};
export const S33: React.FC = () => { // o_06 call ends, screens dark
  const {t, at, ramp, pop} = useShot();
  const off = ramp(at('o_06', 0.35), 0.6);
  return (
    <AbsoluteFill>
      <Split L={<DubaiRoom t={t} dim={off * 0.5}>{him(960, {armUp: true})}<Phone x={1096} y={314} on={1 - off} /></DubaiRoom>} R={<Verandah t={t} dim={off * 0.5}>{her(960, {armUp: true, flip: true})}<Phone x={824} y={314} col="#ffe2b0" on={1 - off} /></Verandah>} />
      <Label text="പരസ്പരം അറിയാനുള്ള അവസരം" x={W / 2} y={150} col={Z.cream} size={56} p={pop(at('o_06', 0.6))} />
    </AbsoluteFill>
  );
};

// WHAT HELPS
export const S34: React.FC = () => { // w_01
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Split L={<DubaiRoom t={t} dim={0.3} />} R={<Verandah t={t} dim={0.3} />} />
      <Txt text="എങ്ങനെ കാത്തുസൂക്ഷിക്കാം?" x={W / 2} y={300} size={90} p={pop(at('w_01', 0.05))} />
      {[1, 2, 3, 4].map((n, i) => <div key={n} style={{position: 'absolute', left: 600 + i * 190, top: 560, width: 130, height: 130, borderRadius: 65, background: [Z.mint, KR, Z.gold, DX][i], fontFamily: heavy, fontWeight: 900, fontSize: 80, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(at('w_01', 0.6 + i * 0.08))})`}}>{n}</div>)}
    </AbsoluteFill>
  );
};
export const S35: React.FC = () => { // w_02-w_03 tell everything, not just good
  const {t, at, ramp, pop} = useShot();
  const words = [['ദിവസം എങ്ങനെ?', Z.cream], ['വിഷമിപ്പിച്ചത്', Z.grey], ['ചിരിപ്പിച്ചത്', Z.gold]] as const;
  return (
    <AbsoluteFill>
      <CallPair t={t} /><CallLine x1={W / 2 - 360} x2={W / 2 + 360} y={330} t={t} col={Z.mint} />
      <Tag n="1" label="നല്ലത് മാത്രം പറയരുത്" col={Z.mint} p={ramp(at('w_02', 0.0))} />
      {words.map(([w, c], i) => <Slab key={w} text={w} x={W / 2} y={460 + i * 130} size={58} col={c} rot={[-2, 2, -1][i]} p={pop(at('w_03', 0.05 + i * 0.12))} />)}
    </AbsoluteFill>
  );
};
export const S36: React.FC = () => { // w_04-w_06 ask, don't take over
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.05}>{him(1150, {flip: true})}{her(760)}</Room>
      <Tag n="2" label="ഭരണം ഏറ്റെടുക്കരുത്, ചോദിക്കൂ" col={KR} p={ramp(at('w_04', 0.0))} />
      <Slab text="ഇതൊക്കെ എങ്ങനെയാണ് നോക്കിയത്?" x={W / 2} y={330} size={60} col={DX} p={pop(at('w_05', 0.3))} />
      <Slab text="ഞാൻ എവിടെ സഹായിക്കണം?" x={W / 2} y={460} size={60} col={DX} p={pop(at('w_05', 0.65))} />
      <Label text="അംഗീകാരം" x={1560} y={640} col={Z.gold} p={pop(at('w_06', 0.7))} />
    </AbsoluteFill>
  );
};
export const S37: React.FC = () => { // w_07-w_09 money clarity
  const {t, at, ramp, pop} = useShot();
  const m = ramp(at('w_08', 0.3), 1.6);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #2a2410, #07060a 75%)'}}>
      <Tag n="3" label="പണത്തിൽ വ്യക്തത" col={Z.gold} p={ramp(at('w_07', 0.0))} />
      {Array.from({length: 12}).map((_, i) => <div key={i} style={{position: 'absolute', left: 260 + i * 118, top: 330, width: 100, height: 100, borderRadius: 50, border: `4px solid ${Z.gold}`, background: m * 12 > i ? Z.gold : 'transparent', boxShadow: m * 12 > i ? `0 0 30px ${Z.gold}88` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: INK, fontFamily: heavy, fontWeight: 900}}>₹</div>)}
      <Txt text="എല്ലാ മാസവും കൃത്യമായി" x={W / 2} y={470} size={56} col={Z.gold} p={ramp(at('w_08', 0.35))} />
      <Txt text="ഭാര്യമാർക്ക് കൂടുതൽ തീരുമാനങ്ങൾ (മലപ്പുറം)" x={W / 2} y={560} size={46} col={Z.cream} p={ramp(at('w_08', 0.75))} />
      {[['എത്ര?', 0.05], ['എപ്പോൾ?', 0.25], ['ആര് തീരുമാനിക്കും?', 0.5]].map(([w, f], i) => <Slab key={w as string} text={w as string} x={[420, 900, 1420][i]} y={800} size={58} col={[KR, DX, Z.mint][i]} p={pop(at('w_09', f as number))} />)}
    </AbsoluteFill>
  );
};
export const S38: React.FC = () => { // w_10-w_12 an end date; 18 lakh came back
  const {t, at, ramp, pop} = useShot();
  const n = Math.round(interpolate(ramp(at('w_12', 0.05), 1.0), [0, 1], [0, 18]));
  const line = ramp(at('w_11', 0.1), 2);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #0e2430, #05070c 75%)'}}>
      <Tag n="4" label="ഈ അകലത്തിന് ഒരു അവസാനം" col={DX} p={ramp(at('w_10', 0.0))} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1={240} y1={420} x2={240 + 1300 * line} y2={420} stroke={Z.cream} strokeWidth={8} strokeLinecap="round" />
        {Array.from({length: 6}).map((_, i) => <line key={i} x1={240 + i * 260} y1={400} x2={240 + i * 260} y2={440} stroke={Z.cream} strokeWidth={4} opacity={line * 6 > i ? 1 : 0} />)}
      </svg>
      <Label text="തിരിച്ചുവരവ്" x={1620} y={420} col={Z.mint} size={52} p={pop(at('w_11', 0.4))} />
      <Slab text="ഒരു വർഷം കൂടി..." x={700} y={560} size={52} col={Z.grey} strike={ramp(at('w_11', 0.9), 0.4)} p={pop(at('w_11', 0.62))} />
      <Txt text={`${n} ലക്ഷം`} x={W / 2} y={660} size={130} col={Z.cream} p={ramp(at('w_12', 0.05), 0.4)} />
      <Txt text="പ്രവാസം കഴിഞ്ഞ് തിരിച്ചെത്തിയവർ" x={W / 2} y={830} size={48} col={DX} p={ramp(at('w_12', 0.2))} />
    </AbsoluteFill>
  );
};

// ENDING
export const S39: React.FC = () => { // e_01-e_03 next leave, replayed
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.04 + t * 0.006}>{him(1080, {flip: true})}{her(820)}</Room>
      <Label text="അടുത്ത ലീവ്" x={W / 2} y={140} col={Z.mint} p={pop(at('e_01', 0.1))} />
      <Slab text="ഇവിടെ എന്താണ് മാറിയത്?" x={1420} y={260} size={58} col={DX} p={pop(at('e_02', 0.45))} />
      <Slab text="എന്നെ പഠിപ്പിച്ചുതരാമോ?" x={1420} y={380} size={58} col={DX} p={pop(at('e_02', 0.78))} />
      <Slab text="ഫോണിൽ പറയാത്തത്" x={430} y={560} size={56} col={KR} p={pop(at('e_03', 0.2))} />
      <Slab text="റൂമിലെ രാത്രികൾ" x={1500} y={600} size={56} col={DX} p={pop(at('e_03', 0.7))} />
    </AbsoluteFill>
  );
};
export const S40: React.FC = () => { // e_04-e_05 two people who know each other
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Room mood="dusk" zoom={1.06}><Figure x={1040} rim={KR} flip /><Figure x={880} rim={DX} female /></Room>
      <Txt text="പരസ്പരം അറിയുന്ന രണ്ടുപേർ" x={W / 2} y={170} size={66} p={pop(at('e_04', 0.55))} />
      <Txt text="ദൂരമല്ല, മിണ്ടാത്ത ദൂരമാണ് പ്രശ്നം" x={W / 2} y={300} size={60} col={Z.gold} p={ramp(at('e_05', 0.55))} />
    </AbsoluteFill>
  );
};
export const S41: React.FC = () => { // e_06 helpline
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #0e2a2a, #05080a 75%)'}}>
      <Txt text="ടെലി മനസ്" x={W / 2} y={300} size={80} col={Z.cream} p={ramp(at('e_06', 0.3))} />
      <Txt text="14416" x={W / 2} y={420} size={200} col={Z.mint} p={pop(at('e_06', 0.55))} />
      <Txt text="സൗജന്യം, 24 മണിക്കൂറും" x={W / 2} y={680} size={50} col={Z.cream} p={ramp(at('e_06', 0.75))} />
    </AbsoluteFill>
  );
};
export const S42: React.FC = () => { // e_07 + end hold; right third kept clear
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Split split={0.33} L={<DubaiRoom t={t} dim={0.45} />} R={<Verandah t={t} dim={0.6} />} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1280, height: H, background: 'linear-gradient(90deg, rgba(0,0,0,0.55), rgba(0,0,0,0.0))'}} />
      <Txt text={'നിങ്ങളുടെ വീട്ടിലും\nഒരു പ്രവാസിയുണ്ടോ?'} x={80} y={300} size={84} p={pop(at('e_07', 0.05))} center={false} />
      <Txt text="ലീവിന് വരുമ്പോൾ എന്ത് സംഭവിക്കാറുണ്ട്? കമന്റിൽ പറയൂ" x={80} y={560} size={42} col={Z.gold} p={ramp(at('e_07', 0.5))} center={false} />
    </AbsoluteFill>
  );
};
