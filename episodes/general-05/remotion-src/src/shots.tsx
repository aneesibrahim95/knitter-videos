import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Room, Figure, Slab, Txt, Tag, Example, Streaks, Heart, Chapter, Dots, useShot, HC, W, H, INK, heavy, font, rnd, clamp, lerp} from './k';

const HAB = [
  {n: '1', w: 'കുറ്റപ്പെടുത്തൽ', c: HC.crit},
  {n: '2', w: 'ന്യായീകരണം', c: HC.def},
  {n: '3', w: 'പുച്ഛം', c: HC.con},
  {n: '4', w: 'മിണ്ടാതിരിക്കൽ', c: HC.stone},
];

// h_01: four slabs slam into a night room
export const S01: React.FC = () => {
  const {t, pop, ramp, at} = useShot();
  const red = ramp(at('h_01', 0.75), 0.6);
  return (
    <Room mood="night" zoom={1 + t * 0.006}>
      <Figure x={520} rim={HC.warm} female />
      <Figure x={1400} rim={HC.def} flip />
      {HAB.map((h, i) => <Slab key={i} text={h.w} x={960 + (i % 2 ? 180 : -180)} y={260 + i * 130} size={60} col={h.c} rot={i % 2 ? 4 : -4} p={pop(0.15 + i * 0.55)} from={[i % 2 ? 900 : -900, -200]} />)}
      <AbsoluteFill style={{background: `rgba(255,40,40,${0.16 * red})`, mixBlendMode: 'screen'}} />
      <Txt text="ബന്ധം അപകടത്തിൽ" x={W / 2} y={880} size={70} col={HC.yellow} p={red} />
    </Room>
  );
};
// h_02..h_04: fights are normal; anger is not the problem; the way we fight is
export const S02: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const a = ramp(at('h_03'), 0.5); const s = ramp(at('h_03', 0.7), 0.5); const how = pop(at('h_04', 0.2));
  return (
    <Room mood="dusk" zoom={1.04 - t * 0.004}>
      <Figure x={620} rim={HC.warm} female armUp lean={2} />
      <Figure x={1300} rim={HC.warm} flip armUp lean={-2} />
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 740 + i * 150, top: 300 + Math.sin(t * 4 + i) * 10 + (i % 2) * 50, width: 120, height: 80, borderRadius: 40, background: HC.cream, opacity: 0.85 * (1 - a * 0.7)}} />)}
      <Slab text="ദേഷ്യം" x={960} y={300} size={90} col={HC.crit} p={a} strike={s} />
      <Slab text="എങ്ങനെ വഴക്കിടുന്നു?" x={960} y={520} size={70} col={HC.yellow} p={how} />
    </Room>
  );
};
// h_05: years of couples; four lights appear before the breaks
export const S03: React.FC = () => {
  const {t, ramp, at} = useShot();
  const p = ramp(0.2, 2.5); const four = ramp(at('h_05', 0.55), 1.2);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#101a40,#1c1a48)'}}>
      <Txt text="വർഷങ്ങളോളം" x={W / 2} y={90} size={56} col={HC.cream} p={ramp(0.1)} />
      {Array.from({length: 12}).map((_, i) => {
        const x = 150 + i * 140; const breaks = [2, 5, 9].includes(i); const v = interpolate(p * 12, [i, i + 1], [0, 1], clamp);
        const split = breaks ? four * 26 : 0;
        return (
          <div key={i} style={{opacity: v}}>
            <div style={{position: 'absolute', left: x - 30 - split, top: 460, width: 34, height: 120, borderRadius: 17, background: '#ffb547'}} />
            <div style={{position: 'absolute', left: x + 4 + split, top: 450, width: 34, height: 130, borderRadius: 17, background: '#4aa3ff'}} />
            {breaks && HAB.map((h, j) => <div key={j} style={{position: 'absolute', left: x - 34 + j * 20, top: 400 - four * 20, width: 14, height: 14, borderRadius: 7, background: h.c, opacity: four, boxShadow: `0 0 14px ${h.c}`}} />)}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 120, right: 120, top: 640, height: 6, background: '#ffffff33'}} />
      <Txt text="നാല് ശീലങ്ങൾ" x={W / 2} y={760} size={78} col={HC.yellow} p={four} />
    </AbsoluteFill>
  );
};
// h_06: one of them treated as a joke
export const S04: React.FC = () => {
  const {t, pop, ramp} = useShot();
  return (
    <Room mood="night" lamp={0.8}>
      {[0, 1, 2, 3, 4].map((i) => <Figure key={i} x={260 + i * 150} s={0.75} rim={HC.con} female={i % 2 === 1} lean={Math.sin(t * 6 + i) * 3} />)}
      {[0, 1, 2].map((i) => <Slab key={i} text="ഹ ഹ" x={300 + i * 260} y={300 + (i % 2) * 70} size={48} col={HC.con} p={pop(0.3 + i * 0.25)} rot={i % 2 ? 6 : -6} />)}
      <Figure x={1500} rim={HC.stone} s={1.0} lean={-4} />
      <Slab text="തമാശ?" x={1500} y={280} size={84} col={HC.yellow} p={pop(1.4)} />
    </Room>
  );
};
// h_07: three questions
export const S05: React.FC = () => {
  const {pop, at} = useShot();
  const q = ['ഏതൊക്കെ?', 'ബന്ധം തീർന്നോ?', 'എങ്ങനെ മാറ്റാം?'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#2a2a6a,#090c1c 75%)'}}>
      {q.map((s, i) => <Slab key={i} text={s} x={480 + i * 480} y={520 + (i % 2) * 60} size={64} col={[HC.yellow, HC.cream, HC.warm][i]} rot={[-4, 3, -2][i]} p={pop(at('h_07', [0.02, 0.28, 0.5][i]))} from={[0, 200]} />)}
    </AbsoluteFill>
  );
};
// s_01-s_02: meet Nikhil, Asha, daughter
export const S06: React.FC = () => {
  const {t, ramp, at} = useShot();
  return (
    <Room mood="dusk" zoom={1.05 - t * 0.005}>
      <Example p={ramp(0.1)} />
      <Figure x={760} rim={HC.warm} female />
      <Figure x={1080} rim={HC.def} flip />
      <Figure x={920} rim={HC.cream} child female />
      <Txt text="ആശ" x={760} y={160} size={56} p={ramp(at('s_02', 0.2))} />
      <Txt text="നിഖിൽ" x={1080} y={160} size={56} p={ramp(at('s_02', 0.3))} />
      <Txt text="6 വർഷം" x={W / 2} y={940} size={52} col={HC.yellow} p={ramp(at('s_02', 0.5))} />
    </Room>
  );
};
const Pills: React.FC<{x: number; y: number; s?: number; p?: number}> = ({x, y, s = 1, p = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220 * s, height: 110 * s, borderRadius: 16 * s, background: 'linear-gradient(135deg,#dfe6ee,#9fb0c2)', opacity: p, transform: `rotate(-8deg) scale(${p})`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 * s, padding: 14 * s}}>
    {Array.from({length: 8}).map((_, i) => <div key={i} style={{borderRadius: 30, background: '#f4f7fb', boxShadow: 'inset 0 -4px 0 #c0ccd8'}} />)}
  </div>
);
// s_03: fever, reminded twice
export const S07: React.FC = () => {
  const {t, pop, ramp, at} = useShot();
  return (
    <Room mood="dusk" lamp={0.6}>
      <Figure x={600} rim={HC.warm} female armUp />
      <Txt text="38.9°" x={1000} y={200} size={90} col={HC.crit} p={ramp(0.2)} />
      <Pills x={900} y={420} p={pop(at('s_03', 0.4))} />
      {[0, 1].map((i) => <Slab key={i} text="മരുന്ന്, മറക്കല്ലേ" x={1360} y={520 + i * 130} size={46} col={HC.cream} rot={i ? 3 : -3} p={pop(at('s_03', 0.55 + i * 0.2))} from={[-300, 0]} />)}
    </Room>
  );
};
// s_04: 8 pm, he arrives, no medicine
export const S08: React.FC = () => {
  const {t, ramp, at} = useShot();
  const walk = ramp(0, 1.6);
  return (
    <Room mood="night">
      <Txt text="8:00 PM" x={300} y={320} size={48} col={HC.cream} p={ramp(0.1)} />
      <Figure x={lerp(1900, 1400, walk)} rim={HC.def} flip />
      <Figure x={520} rim={HC.warm} female />
      <div style={{position: 'absolute', left: 1330, top: 640, fontFamily: heavy, fontWeight: 900, fontSize: 120, color: HC.crit, opacity: ramp(at('s_04', 0.65)), textShadow: '0 0 30px #ff5a36'}}>✕</div>
      <div style={{opacity: 0.35 * ramp(at('s_04', 0.65))}}><Pills x={1250} y={560} s={0.6} /></div>
    </Room>
  );
};
// s_05: criticism flies
export const S09: React.FC = () => {
  const {pop, at} = useShot();
  const p1 = pop(at('s_05', 0.25), 0.4), p2 = pop(at('s_05', 0.62), 0.4), p3 = pop(at('s_05', 0.82), 0.4);
  return (
    <Room mood="night">
      <Figure x={360} rim={HC.crit} female armUp />
      <Figure x={1640} rim={HC.def} flip lean={-3 * p2} />
      <Streaks x1={560} y1={470} x2={1400} y2={430} col={HC.crit} p={p1} seed={3} />
      <Slab text="ഒരു ശ്രദ്ധയുമില്ല" x={1000} y={330} size={90} col={HC.crit} rot={-5} p={p1} from={[-600, 80]} />
      <Slab text="എപ്പോഴും" x={1060} y={500} size={100} col={HC.crit} rot={3} p={p2} from={[-600, 0]} />
      <Slab text="ഇങ്ങനെ തന്നെ!" x={980} y={660} size={70} col={HC.crit} rot={-2} p={p3} from={[-600, 0]} />
    </Room>
  );
};
// s_06: defensive words fly back
export const S10: React.FC = () => {
  const {pop, at} = useShot();
  const p1 = pop(at('s_06', 0.3), 0.4), p2 = pop(at('s_06', 0.62), 0.4);
  return (
    <Room mood="night">
      <Figure x={360} rim={HC.crit} female lean={2 * p2} />
      <Figure x={1640} rim={HC.def} flip armUp />
      <Streaks x1={1400} y1={430} x2={560} y2={470} col={HC.def} p={p1} seed={9} />
      <Slab text="ഞാൻ ക്ഷീണിച്ച് വരുകയാണ്" x={900} y={360} size={64} col={HC.def} rot={4} p={p1} from={[600, 0]} />
      <Slab text="നിനക്ക് വിളിക്കാമായിരുന്നില്ലേ?" x={940} y={560} size={60} col={HC.def} rot={-3} p={p2} from={[600, 0]} />
    </Room>
  );
};
// s_07: contempt
export const S11: React.FC = () => {
  const {t, pop, at, ramp} = useShot();
  const p1 = pop(at('s_07', 0.5), 0.5), p2 = pop(at('s_07', 0.72), 0.5);
  return (
    <Room mood="night" zoom={1.08}>
      <Figure x={420} rim={HC.crit} female op={0.9} />
      <Figure x={1560} rim={HC.con} flip lean={-6} />
      <Slab text="ഓ, തുടങ്ങി." x={1000} y={360} size={110} col={HC.con} rot={-6} p={p1} from={[400, -100]} />
      <Slab text="ഇതല്ലേ ആകെയുള്ള പണി" x={960} y={560} size={62} col={HC.con} rot={2} p={p2} from={[400, 0]} />
      <AbsoluteFill style={{background: `rgba(198,240,58,${0.08 * ramp(at('s_07', 0.5))})`}} />
    </Room>
  );
};
// s_08-s_09: door shut, two silent days
export const S12: React.FC = () => {
  const {t, ramp, at} = useShot();
  const gone = ramp(at('s_08', 0.4), 0.8); const days = ramp(at('s_09'), 1.2);
  return (
    <Room mood="cold" lamp={0.4}>
      <div style={{position: 'absolute', left: 140, top: 300, width: 260, height: 600, background: '#2a1d14', border: '10px solid #120c08', transformOrigin: 'left center', transform: `perspective(900px) rotateY(${(1 - gone) * -70}deg)`}} />
      <Figure x={lerp(520, 260, gone)} rim={HC.stone} female op={1 - gone} />
      <Figure x={1500} rim={HC.def} flip />
      <Txt text={days > 0.5 ? 'ദിവസം 2' : 'ദിവസം 1'} x={W / 2} y={140} size={60} col={HC.stone} p={days} />
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 860 + i * 70, top: 470, width: 40, height: 10, borderRadius: 5, background: HC.stone, opacity: days * (0.4 + 0.4 * Math.sin(t * 3 + i))}} />)}
    </Room>
  );
};
// s_10-s_11: from a medicine to four habits in ten minutes
export const S13: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const p = ramp(at('s_10', 0.4), 1.2); const four = ramp(at('s_11'), 1);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%,#26204e,#080a16 75%)'}}>
      <div style={{position: 'absolute', left: 860 - p * 500, top: 420, transform: `scale(${1 - p * 0.4})`}}><Pills x={0} y={0} /></div>
      <Txt text="10 മിനിറ്റ്" x={W / 2} y={150} size={80} col={HC.yellow} p={ramp(at('s_10', 0.5))} />
      {HAB.map((h, i) => <Slab key={i} text={h.w} x={1100 + (i % 2) * 300} y={380 + i * 110} size={50} col={h.c} rot={i % 2 ? 3 : -3} p={pop(at('s_11', 0.1 + i * 0.15))} from={[0, -300]} />)}
    </AbsoluteFill>
  );
};
// n_01-n_03: the name
export const S14: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const bib = ramp(at('n_02'), 1);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #0a0c1e, ${bib > 0.5 ? '#3a1520' : '#151a3a'})`}}>
      {HAB.map((h, i) => { const x = 360 + i * 400; const ride = ((t * 0.08 + i * 0.13) % 1);
        return <div key={i} style={{position: 'absolute', left: x - 90 + bib * ride * 60, top: 360 + Math.sin(t * 3 + i) * 8, width: 180, height: 180, borderRadius: 90, background: `radial-gradient(circle, ${h.c}, ${h.c}00 70%)`, opacity: pop(0.3 + i * 0.3)}} />; })}
      <Txt text="ഫോർ ഹോഴ്സ്മെൻ" x={W / 2} y={620} size={96} col={HC.cream} p={ramp(at('n_01', 0.55))} />
      <Txt text="നാല് കുതിരപ്പടയാളികൾ" x={W / 2} y={760} size={60} col={HC.yellow} p={ramp(at('n_01', 0.8))} />
      <Txt text="ജോൺ ഗോട്ട്മാൻ" x={W / 2} y={170} size={52} col={HC.cream} p={ramp(at('n_01', 0.1))} />
    </AbsoluteFill>
  );
};
export const CH1: React.FC = () => { const {at} = useShot(); return <Chapter n="1" title="കുറ്റപ്പെടുത്തൽ" sub="ക്രിട്ടിസിസം" col={HC.crit} at0={at('k1_01')} />; };
export const CH2: React.FC = () => { const {at} = useShot(); return <Chapter n="2" title="സ്വയം ന്യായീകരിക്കൽ" sub="ഡിഫൻസീവ്നെസ്സ്" col={HC.def} at0={at('k2_01')} />; };
export const CH3: React.FC = () => { const {at} = useShot(); return <Chapter n="3" title="പുച്ഛം" sub="കണ്ടെംപ്റ്റ്" col={HC.con} at0={at('k3_01')} />; };
export const CH4: React.FC = () => { const {at} = useShot(); return <Chapter n="4" title="മതില് കെട്ടി മിണ്ടാതിരിക്കൽ" sub="സ്റ്റോൺവാളിങ്" col={HC.stone} at0={at('k4_01')} />; };
// k1_02-k1_04: complaint vs criticism
export const S15: React.FC = () => {
  const {pop, at, ramp} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(90deg,#1b2440 0%,#1b2440 50%,#3a1418 50%,#3a1418 100%)'}}>
      <Tag n="1" label="കുറ്റപ്പെടുത്തൽ" col={HC.crit} />
      <Txt text="പരാതി" x={480} y={200} size={80} col={HC.cream} p={ramp(at('k1_02'))} />
      <Txt text="കുറ്റപ്പെടുത്തൽ" x={1440} y={200} size={80} col={HC.crit} p={ramp(at('k1_02', 0.4))} />
      <Slab text="ഇന്ന് മരുന്ന് വാങ്ങാൻ മറന്നു" x={480} y={500} size={46} col={HC.cream} p={pop(at('k1_03', 0.1))} />
      <Txt text="ഒരു സംഭവം" x={480} y={640} size={50} col={HC.yellow} p={ramp(at('k1_03', 0.6))} />
      <Slab text="ഒരു കാര്യത്തിലും ശ്രദ്ധയില്ല" x={1440} y={500} size={46} col={HC.crit} p={pop(at('k1_04', 0.2))} />
      <Txt text="ആളെ തന്നെ ജഡ്ജ് ചെയ്യുന്നു" x={1440} y={640} size={50} col={HC.yellow} p={ramp(at('k1_04', 0.6))} />
    </AbsoluteFill>
  );
};
// k1_05: always / never stamps
export const S16: React.FC = () => {
  const {pop, at, t} = useShot();
  const s = (a: number) => interpolate(t, [a, a + 0.25], [2.2, 1], clamp);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle,#3a1418,#0c0608 75%)'}}>
      {[['എപ്പോഴും', 0.05, 640, 380, -6], ['ഒരിക്കലും', 0.22, 1280, 620, 5]].map(([w, f, x, y, r]: any, i) => {
        const a = at('k1_05', f);
        return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s(a)})`, opacity: t > a ? 1 : 0, fontFamily: heavy, fontWeight: 900, fontSize: 150, color: HC.crit, border: `10px solid ${HC.crit}`, padding: '10px 40px 0', borderRadius: 14}}>{w}</div>;
      })}
    </AbsoluteFill>
  );
};
// k1_06-k1_07: act vs person; he raises a shield
export const S17: React.FC = () => {
  const {pop, at, ramp} = useShot();
  const sh = ramp(at('k1_07', 0.45), 0.6);
  return (
    <Room mood="night">
      <Tag n="1" label="കുറ്റപ്പെടുത്തൽ" col={HC.crit} />
      <Slab text="പരാതി → ചെയ്ത കാര്യം" x={760} y={280} size={50} col={HC.cream} p={pop(at('k1_06', 0.15))} />
      <Slab text="കുറ്റപ്പെടുത്തൽ → ആള്" x={1160} y={420} size={50} col={HC.crit} p={pop(at('k1_06', 0.55))} />
      <Figure x={1600} rim={HC.def} flip armUp={sh > 0.5} />
      <svg width={W} height={H} style={{position: 'absolute', opacity: sh}}><path d="M1420 520 Q1380 640 1420 760 Q1470 720 1480 640 Q1470 560 1420 520 Z" fill={HC.def} opacity={0.85} style={{filter: 'drop-shadow(0 0 20px #4aa3ff)'}} /></svg>
    </Room>
  );
};
// k2_02-k2_03: his words turn back into blame
export const S18: React.FC = () => {
  const {pop, at, ramp} = useShot();
  const turn = ramp(at('k2_03', 0.4), 0.6);
  return (
    <Room mood="night">
      <Tag n="2" label="സ്വയം ന്യായീകരിക്കൽ" col={HC.def} />
      <Figure x={360} rim={HC.crit} female />
      <Figure x={1640} rim={HC.def} flip />
      <Slab text="ഞാൻ ക്ഷീണിച്ച് വരുകയാണ്" x={1000} y={330} size={56} col={HC.def} p={pop(at('k2_02', 0.05))} op={1 - turn * 0.6} />
      <Slab text="നിനക്ക് വിളിക്കാമായിരുന്നില്ലേ" x={980} y={460} size={52} col={HC.def} p={pop(at('k2_02', 0.3))} op={1 - turn * 0.6} />
      <Slab text="പ്രശ്നം ഞാനല്ല, നീയാണ്" x={lerp(1200, 820, turn)} y={640} size={72} col={HC.yellow} p={pop(at('k2_03', 0.4))} rot={-3} />
    </Room>
  );
};
// k2_04-k2_05: the ball goes back and forth, volume rises
export const S19: React.FC = () => {
  const {t, ramp, at} = useShot();
  const ph = (t * 0.9) % 2; const u = ph < 1 ? ph : 2 - ph;
  const vol = ramp(at('k2_05', 0.6), 1.4);
  return (
    <Room mood="night">
      <Figure x={360} rim={HC.crit} female armUp />
      <Figure x={1640} rim={HC.def} flip armUp />
      <div style={{position: 'absolute', left: lerp(520, 1400, u) - 50, top: 360 - Math.sin(u * Math.PI) * 180, width: 100, height: 100, borderRadius: 50, background: `radial-gradient(circle at 35% 35%, #fff, ${ph < 1 ? HC.def : HC.crit})`, boxShadow: '0 0 40px rgba(255,255,255,0.4)'}} />
      {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: 760 + i * 46, bottom: 210, width: 30, height: 20 + vol * (60 + 220 * rnd(i) * (0.6 + 0.4 * Math.sin(t * 8 + i))), background: vol > 0.6 ? HC.crit : HC.cream, borderRadius: 6, opacity: 0.3 + vol * 0.7}} />)}
      <Txt text="ശബ്ദം കൂടും" x={W / 2} y={140} size={64} col={HC.yellow} p={ramp(at('k2_05', 0.7))} />
    </Room>
  );
};
// k3_02-k3_03: sneers
export const S20: React.FC = () => {
  const {pop, at, ramp} = useShot();
  return (
    <Room mood="night" lamp={0.7}>
      <Tag n="3" label="പുച്ഛം" col={HC.con} />
      <div style={{position: 'absolute', left: 1500, top: 300, fontSize: 160, opacity: pop(at('k3_02', 0.02)), transform: 'rotate(-10deg)', filter: 'drop-shadow(0 0 20px #c6f03a)'}}>🙄</div>
      <Slab text="ഓ, വലിയ ആള്" x={700} y={360} size={70} col={HC.con} rot={-4} p={pop(at('k3_02', 0.4))} from={[300, 0]} />
      <Slab text="നിന്റെ വീട്ടുകാരുടെ അതേ സ്വഭാവം" x={860} y={520} size={54} col={HC.con} rot={3} p={pop(at('k3_02', 0.7))} from={[300, 0]} />
      <Txt text="കുത്തുവാക്ക്" x={W / 2} y={720} size={130} col={HC.con} p={ramp(at('k3_03', 0.5), 0.4)} />
    </Room>
  );
};
// k3_04: in front of relatives
export const S21: React.FC = () => {
  const {t, pop, at} = useShot();
  return (
    <Room mood="dusk" lamp={0.9}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Figure key={i} x={340 + i * 170} s={0.85} rim={HC.warm} female={i % 2 === 0} lean={Math.sin(t * 7 + i) * 2.5} />)}
      {[0, 1, 2, 3].map((i) => <Slab key={i} text="ഹ ഹ ഹ" x={380 + i * 260} y={250 + (i % 2) * 60} size={40} col={HC.cream} glow={false} p={pop(at('k3_04', 0.35 + i * 0.06))} rot={i % 2 ? 5 : -5} />)}
      <Figure x={1620} s={0.9} rim={HC.stone} flip lean={6} />
    </Room>
  );
};
// k3_05-k3_07: one stands above; the other shrinks
export const S22: React.FC = () => {
  const {ramp, at, pop} = useShot();
  const up = ramp(at('k3_05', 0.3), 1); const shrink = ramp(at('k3_07', 0.5), 1);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#14203c,#22163a)'}}>
      <Tag n="3" label="പുച്ഛം" col={HC.con} />
      <div style={{position: 'absolute', left: 1100, top: 900 - up * 170, width: 500, height: 600, background: '#0a0d1c', borderTop: `6px solid ${HC.con}`}} />
      <Figure x={1350} y={900 - up * 170} rim={HC.con} flip s={1.0} />
      <Figure x={620} rim={HC.stone} female s={1.15 * (1 - shrink * 0.35)} />
      <Slab text="ഞാൻ നിന്നെക്കാൾ മുകളിൽ" x={1100} y={170} size={54} col={HC.con} p={pop(at('k3_05', 0.6))} />
      <Slab text="ഗോട്ട്മാൻ: ഏറ്റവും അപകടം" x={W / 2} y={300} size={50} col={HC.yellow} p={pop(at('k3_06', 0.3))} op={1 - shrink} />
      <Txt text="എനിക്ക് ഇവിടെ ഒരു വിലയുമില്ല" x={620} y={160} size={46} col={HC.cream} p={shrink} />
    </AbsoluteFill>
  );
};
// k4_02-k4_03: door, phone, silence
export const S23: React.FC = () => {
  const {t, ramp, at} = useShot();
  const ph = ramp(at('k4_02', 0.35), 0.5);
  return (
    <Room mood="cold" lamp={0.35}>
      <Tag n="4" label="മിണ്ടാതിരിക്കൽ" col={HC.stone} />
      <Figure x={560} rim={HC.stone} female flip turn />
      <div style={{position: 'absolute', left: 1180, top: 560, width: 70, height: 120, borderRadius: 12, background: '#bfe0ff', opacity: ph, boxShadow: '0 0 80px 30px rgba(140,190,255,0.45)'}} />
      <Figure x={1350} rim={HC.def} flip lean={10 * ph} />
      <Txt text="..." x={W / 2} y={280} size={120} col={HC.stone} p={ramp(at('k4_03'))} />
    </Room>
  );
};
// k4_04-k4_05: calm outside, heart racing inside; flooding
export const S24: React.FC = () => {
  const {t, ramp, at} = useShot();
  const hr = ramp(at('k4_04', 0.5), 1); const fl = ramp(at('k4_05', 0.1), 3);
  return (
    <Room mood="cold" lamp={0.35} zoom={1 + hr * 0.06}>
      <Figure x={960} rim={HC.stone} />
      <Heart x={810} y={560} t={t} amp={0.4 + hr} w={300} speed={1 + hr * 2} />
      <AbsoluteFill style={{background: `rgba(255,40,60,${0.12 * fl * (0.5 + 0.5 * Math.sin(t * 6))})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 900 * fl * 0.55, background: 'linear-gradient(180deg, rgba(60,140,220,0.55), rgba(20,60,120,0.85))', borderTop: '4px solid rgba(180,220,255,0.6)'}} />
      <Txt text="ഫ്ലഡിങ്" x={W / 2} y={150} size={110} col={HC.cream} p={ramp(at('k4_05', 0.72))} />
    </Room>
  );
};
// k4_06: a wall rises; she is left alone
export const S25: React.FC = () => {
  const {t, at, pop, ramp} = useShot();
  const bricks = ['ഓ', 'ശരി', '...', 'മിണ്ടില്ല', 'വേണ്ട', 'ഹും', 'പിന്നെ', '...', 'എനിക്കറിയാം', 'ശരി', 'ഓ', 'ഒന്നുമില്ല'];
  return (
    <Room mood="cold" lamp={0.35}>
      <Figure x={420} rim={HC.stone} female />
      <Figure x={1560} rim={HC.def} flip />
      {bricks.map((b, i) => { const r = Math.floor(i / 2), c = i % 2; const p = pop(at('k4_06', 0.02 + i * 0.06), 0.3);
        return <div key={i} style={{position: 'absolute', left: 770 + c * 200 + (r % 2) * 20, top: 812 - r * 90 - (1 - p) * 300, width: 190, height: 82, opacity: p, background: `hsl(210,10%,${36 + rnd(i * 5) * 14}%)`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 32, color: '#1a2028', boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.25)'}}>{b}</div>; })}
      <Txt text="രക്ഷപ്പെടൽ" x={1560} y={60} size={52} col={HC.def} p={ramp(at('k4_06', 0.2))} />
      <Txt text="ഉപേക്ഷിച്ചു" x={520} y={60} size={52} col={HC.stone} p={ramp(at('k4_06', 0.7))} />
    </Room>
  );
};
// r_01-r_03: the lab
export const S26: React.FC = () => {
  const {t, ramp, at} = useShot();
  const yrs = ramp(at('r_03', 0.3), 2.5);
  return (
    <Room mood="lab" bare>
      <Txt text="എങ്ങനെ കണ്ടുപിടിച്ചു?" x={W / 2} y={110} size={64} col={HC.yellow} p={ramp(at('r_01', 0.3))} />
      <Figure x={720} rim="#7fe0d0" female />
      <Figure x={1200} rim="#7fe0d0" flip />
      <svg width={W} height={H} style={{position: 'absolute', opacity: ramp(at('r_02', 0.4))}}>
        <rect x={180} y={420} width={120} height={80} rx={10} fill="#0a0d14" stroke="#7fe0d0" strokeWidth={4} /><circle cx={240} cy={460} r={24} fill="#1a2a3a" stroke="#7fe0d0" strokeWidth={4} /><circle cx={290} cy={432} r={8} fill={Math.sin(t * 5) > 0 ? '#ff3b3b' : '#550000'} />
        <line x1={240} y1={500} x2={200} y2={900} stroke="#0a0d14" strokeWidth={8} /><line x1={240} y1={500} x2={280} y2={900} stroke="#0a0d14" strokeWidth={8} />
      </svg>
      <div style={{opacity: ramp(at('r_02', 0.75))}}><Heart x={560} y={260} t={t} w={300} amp={0.5} col="#7fe0d0" /><Heart x={1060} y={260} t={t + 0.3} w={300} amp={0.5} col="#7fe0d0" /></div>
      <Txt text={`${Math.round(yrs * 14)} വർഷം`} x={W / 2} y={940} size={56} col={HC.cream} p={ramp(at('r_03', 0.2))} />
    </Room>
  );
};
// r_04-r_05: 130 newlyweds, 6 years; anger alone not the warning
export const S27: React.FC = () => {
  const {ramp, at, pop} = useShot();
  const p = ramp(at('r_04', 0.05), 1.6); const split = ramp(at('r_04', 0.6), 1.2);
  const bad = (i: number) => rnd(i * 13) < 0.22;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#0f2830,#10182c)'}}>
      <Txt text="130 പുതിയ ദമ്പതികൾ · 6 വർഷം" x={W / 2} y={90} size={56} col={HC.cream} p={ramp(at('r_04'))} />
      <Dots n={130} x={360} y={250} perRow={13} size={40} gap={56} p={p} cols={(i) => (bad(i) && split > 0.1 ? HC.crit : HC.warm)} dy={(i) => (bad(i) ? split * 16 * (rnd(i) - 0.5) : 0)} op={(i) => (bad(i) ? 1 : 1 - split * 0.4)} />
      <Slab text="ദേഷ്യം ≠ അപകടം" x={W / 2} y={880} size={62} col={HC.yellow} p={pop(at('r_05', 0.3))} />
    </AbsoluteFill>
  );
};
// r_06-r_08: 5 good for 1 bad vs 1:1
export const S28: React.FC = () => {
  const {ramp, at, pop} = useShot();
  const a = ramp(at('r_06', 0.35), 1.4); const b = ramp(at('r_07', 0.1), 0.8);
  const Row = ({good, y, p, label, col}: {good: number; y: number; p: number; label: string; col: string}) => (
    <>
      {Array.from({length: good}).map((_, i) => <div key={i} style={{position: 'absolute', left: 520 + i * 130, top: y, width: 100, height: 100, borderRadius: 50, background: HC.warm, opacity: interpolate(p, [i / (good + 1), (i + 1) / (good + 1)], [0, 1], clamp), boxShadow: '0 0 30px #ffb54788'}} />)}
      <div style={{position: 'absolute', left: 520 + good * 130 + 40, top: y, width: 100, height: 100, borderRadius: 50, background: HC.crit, opacity: p}} />
      <Txt text={label} x={260} y={y + 10} size={72} col={col} p={p} />
    </>
  );
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#1d1a3c,#0d1022)'}}>
      <Row good={5} y={300} p={a} label="5 : 1" col={HC.warm} />
      <Row good={1} y={560} p={b} label="1 : 1" col={HC.crit} />
      <Txt text="ഒരു ചിരി · ഒരു ശരി · ഒരു തമാശ" x={W / 2} y={150} size={52} col={HC.cream} p={ramp(at('r_06', 0.82))} />
      <Slab text="സ്നേഹം മുങ്ങിപ്പോകരുത്" x={W / 2} y={860} size={62} col={HC.yellow} p={pop(at('r_08', 0.4))} />
    </AbsoluteFill>
  );
};
// r_09-r_11: two roads over 14 years
export const S29: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const loud = ramp(at('r_09', 0.4), 1.6); const quiet = ramp(at('r_10', 0.2), 2);
  const X = (y: number) => 220 + (y / 14) * 1480;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#141a3a,#0a0e1e)'}}>
      <div style={{position: 'absolute', left: 220, right: 220, top: 880, height: 4, background: '#ffffff55'}} />
      {[0, 7, 14].map((y) => <Txt key={y} text={`${y} വർഷം`} x={X(y)} y={900} size={36} col={HC.cream} />)}
      <div style={{position: 'absolute', left: 220, top: 330, width: (X(4.5) - 220) * loud, height: 14, background: HC.crit, borderRadius: 7, boxShadow: '0 0 20px #ff5a36'}} />
      <div style={{position: 'absolute', left: X(4.5) - 30, top: 300, fontSize: 70, color: HC.crit, opacity: loud > 0.95 ? 1 : 0, fontFamily: heavy, fontWeight: 900}}>✕</div>
      <Txt text="ഒച്ചയും ബഹളവും" x={X(2.4)} y={220} size={50} col={HC.crit} p={loud} />
      <div style={{position: 'absolute', left: 220, top: 640, width: (X(11) - 220) * quiet, height: 14, background: '#7aa0c8', borderRadius: 7}} />
      <div style={{position: 'absolute', left: X(11) - 30, top: 610, fontSize: 70, color: '#7aa0c8', opacity: quiet > 0.95 ? 1 : 0, fontFamily: heavy, fontWeight: 900}}>✕</div>
      <Txt text="ഒച്ചയില്ല, ചൂടുമില്ല" x={X(6)} y={530} size={50} col="#a9c4dd" p={quiet} />
      <Slab text="മൗനവും ഒരു അപകട സൂചന" x={W / 2} y={110} size={56} col={HC.yellow} p={pop(at('r_11', 0.3))} />
    </AbsoluteFill>
  );
};
// m_01-m_04: the 94% myth
export const S30: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const st = ramp(at('m_02', 0.1), 0.6); const seven = ramp(at('m_02', 0.55), 0.8); const key = pop(at('m_03', 0.1)); const drop = ramp(at('m_04', 0.2), 1.2);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#2a2450,#08091a 75%)'}}>
      <div style={{position: 'absolute', left: 0, width: W, top: 160, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 280 - drop * 80, color: HC.cream, opacity: pop(at('m_01', 0.6)) * (1 - drop * 0.4)}}>{`${Math.round(94 - drop * 0)}%`}</div>
      <svg width={W} height={H} style={{position: 'absolute', opacity: st > 0.01 ? 1 : 0}}><line x1={640} y1={480} x2={lerp(640, 1290, st)} y2={lerp(480, 230, st)} stroke={HC.crit} strokeWidth={24} strokeLinecap="round" /></svg>
      <Dots n={52} x={470} y={600} perRow={26} size={26} gap={12} p={seven} cols={(i) => (i < 7 ? HC.crit : '#5b6780')} />
      <Txt text="പിരിഞ്ഞത് 7" x={W / 2} y={700} size={60} col={HC.crit} p={seven} />
      <Slab text="ഉത്തരം അറിഞ്ഞിട്ട് ചോദ്യപേപ്പർ" x={W / 2} y={880} size={54} col={HC.yellow} p={key} op={1 - drop} />
      <Txt text="പുതിയ ആളുകളിൽ: കൃത്യത കുറയും" x={W / 2} y={850} size={56} col={HC.cream} p={drop} />
    </AbsoluteFill>
  );
};
// m_05-m_07: a warning light, not a fortune teller; antidotes
export const S31: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const am = ramp(at('m_07', 0.4), 0.8);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${am > 0.5 ? '#3a1a10' : '#141a34'}, #0a0c18)`}}>
      <div style={{position: 'absolute', left: W / 2 - 110, top: 220, width: 220, height: 220, borderRadius: 110, background: am > 0.5 ? HC.warm : '#ffb000', opacity: 0.6 + 0.4 * Math.abs(Math.sin(t * 3)), boxShadow: `0 0 120px 40px ${am > 0.5 ? '#ffb54788' : '#ffb00077'}`}} />
      <Txt text="വാണിംഗ് സിഗ്നൽ" x={W / 2} y={520} size={90} col={HC.cream} p={ramp(at('m_05', 0.65))} />
      <Txt text="ശ്രദ്ധിക്കേണ്ട സമയം" x={W / 2} y={650} size={60} col={HC.yellow} p={ramp(at('m_06', 0.6))} />
      <Slab text="ഓരോന്നിനും ഒരു മറുമരുന്ന്" x={W / 2} y={860} size={64} col={HC.warm} p={pop(at('m_07', 0.4))} />
    </AbsoluteFill>
  );
};
// a_01-a_02: rewind to the same night, warm
export const S32: React.FC = () => {
  const {t, ramp, at} = useShot();
  const rw = interpolate(t, [0, 1.6], [1, 0], clamp); const walk = ramp(at('a_02'), 1.4);
  return (
    <Room mood="warm">
      <Txt text="അതേ രാത്രി, ഒരിക്കൽ കൂടി" x={W / 2} y={120} size={64} col={HC.cream} p={ramp(0.6)} />
      <Figure x={480} rim={HC.warm} female />
      <Figure x={lerp(1900, 1440, walk)} rim={HC.warm} flip />
      {Array.from({length: 14}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: ((i * 90 + t * 900) % H), height: 6, background: '#ffffff', opacity: 0.25 * rw}} />)}
      <div style={{position: 'absolute', left: 1700, top: 70, fontFamily: heavy, fontWeight: 900, fontSize: 70, color: HC.cream, opacity: rw}}>◀◀</div>
    </Room>
  );
};
// a_03-a_04: soft start-up
export const S33: React.FC = () => {
  const {pop, at, ramp} = useShot();
  const steps = ['എന്താണ് നടന്നത്', 'എനിക്ക് എന്ത് തോന്നുന്നു', 'എനിക്ക് എന്ത് വേണം'];
  const card = ramp(at('a_04', 0.25), 0.6);
  return (
    <Room mood="warm">
      <Tag n="✓" label="സോഫ്റ്റ് ആയി തുടങ്ങുക" col={HC.warm} p={card} />
      <Figure x={420} rim={HC.warm} female />
      <Figure x={1540} rim={HC.warm} flip />
      <Slab text="മരുന്ന് വാങ്ങിയില്ലേ?" x={900} y={300} size={52} col={HC.warm} glow={false} p={pop(at('a_03', 0.2))} op={1 - card * 0.7} />
      <Slab text="എനിക്ക് നല്ല ടെൻഷനുണ്ട്" x={960} y={420} size={52} col={HC.warm} glow={false} p={pop(at('a_03', 0.6))} op={1 - card * 0.7} />
      <Slab text="ഒന്ന് പോയി വാങ്ങാമോ?" x={1000} y={540} size={52} col={HC.warm} glow={false} p={pop(at('a_03', 0.82))} op={1 - card * 0.7} />
      {steps.map((s, i) => <Slab key={i} text={`${i + 1}. ${s}`} x={980} y={300 + i * 120} size={50} col={HC.cream} p={pop(at('a_04', 0.35 + i * 0.14))} />)}
    </Room>
  );
};
// a_05-a_06: he owns his part
export const S34: React.FC = () => {
  const {pop, at, ramp} = useShot();
  return (
    <Room mood="warm">
      <Tag n="✓" label="സ്വന്തം ഭാഗം സമ്മതിക്കുക" col={HC.warm} p={ramp(at('a_06', 0.2))} />
      <Figure x={420} rim={HC.warm} female />
      <Figure x={1540} rim={HC.warm} flip />
      <Slab text="ശരിയാണ്, ഞാൻ മറന്നുപോയി" x={1000} y={380} size={60} col={HC.cream} glow={false} p={pop(at('a_05', 0.2))} from={[300, 0]} />
      <Slab text="സോറി" x={1100} y={530} size={80} col={HC.warm} p={pop(at('a_05', 0.55))} from={[300, 0]} />
    </Room>
  );
};
// a_07-a_09: thank-you notes pile up
export const S35: React.FC = () => {
  const {t, pop, at, ramp} = useShot();
  const notes = ['താങ്ക്സ്', 'ചായക്ക് നന്ദി', 'നന്നായി', 'സൂപ്പർ', 'നന്ദി', 'താങ്ക്സ്'];
  return (
    <Room mood="warm" lamp={1.2}>
      <Tag n="✓" label="നന്ദി പറയുന്ന ശീലം" col={HC.warm} p={ramp(at('a_07', 0.3))} />
      {notes.map((n, i) => <Slab key={i} text={n} x={560 + (i % 3) * 400} y={320 + Math.floor(i / 3) * 150 + rnd(i) * 30} size={40} col={i % 2 ? HC.warm : HC.cream} glow={false} rot={(rnd(i + 5) - 0.5) * 14} p={pop(at('a_07', 0.45) + i * 0.35)} />)}
      <Slab text="ഡോക്ടറെ കാണിക്കാൻ കൊണ്ടുപോയതിന്, താങ്ക്സ്" x={W / 2} y={720} size={48} col={HC.yellow} p={pop(at('a_08', 0.1))} />
    </Room>
  );
};
// a_10-a_12: ask for a break; 20 minutes; walk, breathe
export const S36: React.FC = () => {
  const {t, ramp, at, pop} = useShot();
  const timer = ramp(at('a_12', 0.1), 6); const walk = ramp(at('a_12', 0.55), 4);
  return (
    <Room mood="warm" lamp={0.9}>
      <Tag n="✓" label="ഒരു ബ്രേക്ക്" col={HC.warm} p={ramp(at('a_10', 0.4))} />
      <Heart x={250} y={300} t={t} w={300} amp={0.8 - timer * 0.6} speed={2.4 - timer * 1.6} col={HC.heart} />
      <Slab text="ഇരുപത് മിനിറ്റ് കഴിഞ്ഞ് സംസാരിക്കാം" x={W / 2} y={460} size={58} col={HC.cream} glow={false} p={pop(at('a_11', 0.35))} />
      <svg width={W} height={H} style={{position: 'absolute', opacity: ramp(at('a_12'))}}>
        <circle cx={1580} cy={300} r={110} fill="none" stroke="#ffffff33" strokeWidth={18} />
        <circle cx={1580} cy={300} r={110} fill="none" stroke={HC.warm} strokeWidth={18} strokeDasharray={`${timer * 691} 691`} transform="rotate(-90 1580 300)" strokeLinecap="round" />
        <text x={1580} y={318} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={54} fill={HC.cream}>{`${Math.round(timer * 20)}`}</text>
      </svg>
      <Figure x={lerp(800, 1150, walk)} rim={HC.warm} lean={Math.sin(t * 6) * 2 * (walk > 0 && walk < 1 ? 1 : 0)} />
    </Room>
  );
};
// a_13: come back; the wall becomes a bridge
export const S37: React.FC = () => {
  const {t, ramp, at} = useShot();
  const b = ramp(at('a_13', 0.45), 1.2);
  const words = ['ഓ', 'ശരി', 'മിണ്ടില്ല', 'വേണ്ട', 'ഹും', 'ഒന്നുമില്ല'];
  return (
    <Room mood="warm">
      <Figure x={460} rim={HC.warm} female />
      <Figure x={1460} rim={HC.warm} flip />
      {words.map((w, i) => { const wx = 860 + (i % 2) * 200, wy = 812 - Math.floor(i / 2) * 90; const u = (i + 0.5) / 6; const bx = 560 + i * 140, by = 560 - Math.sin(u * Math.PI) * 90; const ang = -Math.atan(Math.cos(u * Math.PI) * Math.PI * 90 / 840) * 180 / Math.PI;
        return <div key={i} style={{position: 'absolute', left: lerp(wx, bx, b), top: lerp(wy, by, b), width: 190, height: 70, background: b > 0.5 ? HC.warm : `hsl(210,10%,42%)`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 28, color: INK, transform: `rotate(${b * ang}deg)`}}>{b > 0.5 ? '' : w}</div>; })}
      <Txt text="തിരിച്ചുവന്നാൽ, അത് ഒരു ബ്രേക്ക്" x={W / 2} y={150} size={60} col={HC.cream} p={b} />
    </Room>
  );
};
// e_01-e_02: ordinary people; time to repair
export const S38: React.FC = () => {
  const {t, ramp, at} = useShot();
  return (
    <Room mood="dusk" zoom={1.04 - t * 0.003}>
      <Figure x={820} rim={HC.warm} female />
      <Figure x={1100} rim={HC.warm} flip />
      <Figure x={960} rim={HC.cream} child female />
      <Txt text="സാധാരണ മനുഷ്യർ" x={W / 2} y={140} size={66} col={HC.cream} p={ramp(at('e_01', 0.45))} />
      <Txt text="ശരിയാക്കാൻ എപ്പോഴും സമയമുണ്ട്" x={W / 2} y={960} size={56} col={HC.yellow} p={ramp(at('e_02', 0.4))} />
    </Room>
  );
};
// e_03: helpline
export const S39: React.FC = () => {
  const {ramp, at, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#14203c,#0a0e1c)'}}>
      <Txt text="അടിയോ ഭീഷണിയോ ആണെങ്കിൽ, സഹായം തേടുക" x={W / 2} y={250} size={56} col={HC.cream} p={ramp(at('e_03', 0.1))} />
      <Slab text="181" x={700} y={560} size={150} col={HC.warm} p={pop(at('e_03', 0.7))} />
      <Slab text="112" x={1220} y={560} size={150} col={HC.cream} p={pop(at('e_03', 0.85))} />
      <Txt text="മിത്ര (സ്ത്രീകൾക്ക്)" x={700} y={720} size={40} col={HC.warm} p={ramp(at('e_03', 0.75))} />
      <Txt text="എമർജൻസി" x={1220} y={720} size={40} col={HC.cream} p={ramp(at('e_03', 0.9))} />
    </AbsoluteFill>
  );
};
// e_04 + end hold: comment a number; right third kept clear for end-screen cards
export const S40: React.FC = () => {
  const {pop, at, ramp} = useShot();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 50%,#2a2250,#0a0c18 70%)'}}>
      <Txt text="നിങ്ങളുടെ വീട്ടിൽ ഏതാണ്?" x={620} y={200} size={64} col={HC.cream} p={ramp(at('e_04', 0.05))} />
      {HAB.map((h, i) => <Slab key={i} text={`${h.n}  ${h.w}`} x={620} y={360 + i * 120} size={50} col={h.c} rot={i % 2 ? 2 : -2} p={pop(at('e_04', 0.55 + i * 0.1))} />)}
      <Txt text="കമന്റിൽ ഒരു നമ്പർ" x={620} y={860} size={50} col={HC.yellow} p={ramp(at('e_04', 0.5))} />
    </AbsoluteFill>
  );
};
