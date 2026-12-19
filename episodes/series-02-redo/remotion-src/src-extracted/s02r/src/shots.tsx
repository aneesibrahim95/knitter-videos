import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, Figure, Txt, Tag, Example, Chapter, Slab, useShot, clamp, lerp, rnd, heavy, INK, Dots} from './k';
import {Split, Label, Person} from './zones';
import {C, Bedroom, Office, Traffic, Living, Cloud, Alarm, Glasses, Stage, Bubble} from './flat';

const AR = '#ff7a45', DV = '#c9a0ff';
const arjun = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={AR} {...p} />;
const divya = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={DV} female {...p} />;
const headY = (y = 900, s = 1.15) => y - 592 * s - 100; // cloud centre above head

// HOOK
export const S01: React.FC = () => { // h_01 towel -> fight
  const {t, at, pop, ramp} = useShot();
  const cl = ramp(at('h_01', 0.45), 0.8);
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={1.05 + t * 0.01}>{arjun(420)}{divya(1560, {flip: true})}<Cloud x={420} y={headY()} s={0.7 * cl + 0.01} t={t} rain={cl} bolt op={cl} /></Bedroom>
      <Slab text="ഒരു നനഞ്ഞ തോർത്ത്" x={1120} y={200} size={80} col={C.cream} p={pop(at('h_01', 0.1), 0.5)} from={[0, -200]} />
      <Slab text="വലിയ വഴക്ക്?" x={1120} y={370} size={100} col={C.red} rot={-3} p={pop(at('h_01', 0.55), 0.5)} from={[0, 300]} />
    </AbsoluteFill>
  );
};
export const S02: React.FC = () => { // h_02-h_03 was it really the towel? / partner should change
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={1.6} ox={50}>{null}</Bedroom>
      <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
      <Slab text="ശരിക്കും ഈ തോർത്താണോ?" x={W / 2} y={250} size={80} col={C.cream} p={pop(at('h_02', 0.5))} />
      <Bubble text="അവൾ മാറിയാൽ എല്ലാം ശരിയാകും" x={W / 2} y={820} col={C.gold} p={pop(at('h_03', 0.2))} />
    </AbsoluteFill>
  );
};
export const S03: React.FC = () => { // h_04 4x
  const {at, pop, ramp} = useShot();
  const b = ramp(at('h_04', 0.55), 1.2);
  return (
    <Stage col={AR}>
      <Txt text="11,000+ ദമ്പതികൾ" x={W / 2} y={110} size={60} col={C.gold} p={ramp(at('h_04', 0.1))} />
      <div style={{position: 'absolute', left: 560, top: 820 - 110 * b, width: 260, height: 110 * b, background: DV, borderRadius: '10px 10px 0 0'}} />
      <div style={{position: 'absolute', left: 1100, top: 820 - 440 * b, width: 260, height: 440 * b, background: AR, borderRadius: '10px 10px 0 0', boxShadow: `0 0 50px ${AR}66`}} />
      <Txt text="പങ്കാളിയുടെ സ്വഭാവം" x={690} y={850} size={40} p={b} />
      <Txt text="സ്വന്തം ഉള്ളിലുള്ളത്" x={1230} y={850} size={40} p={b} />
      <Txt text="~4x" x={1230} y={260} size={110} col={C.cream} p={pop(at('h_04', 0.85))} />
    </Stage>
  );
};
export const S04: React.FC = () => { // h_05 three questions
  const {t, at, pop} = useShot();
  const qs = [['ഉള്ളിലുള്ള ആ കാര്യം എന്ത്?', 0.0, C.cream], ['ചെറിയ കാര്യം വലിയ വഴക്കാകുന്നത് എങ്ങനെ?', 0.25, AR], ['മാറ്റാൻ പറ്റുമോ?', 0.5, C.mint]] as const;
  return (
    <AbsoluteFill>
      <Bedroom t={t} dark={0.5} zoom={1.1} />
      {qs.map(([q, f, c], i) => <Slab key={i} text={q} x={W / 2} y={320 + i * 190} size={66} col={c} rot={[-2, 1.5, -1][i]} p={pop(at('h_05', f), 0.5)} from={[i % 2 ? 400 : -400, 0]} />)}
    </AbsoluteFill>
  );
};

// 1 MATCHING MYTH
export const CH1: React.FC = () => { const {at} = useShot(); return <Chapter n="1" title="പൊരുത്തം നോക്കിയാൽ മതിയോ?" sub="ബന്ധങ്ങളുടെ ശാസ്ത്രം · എപ്പിസോഡ് 2" col={C.gold} at0={at('k_01')} />; };
export const S05: React.FC = () => { // k_02-k_03 matching
  const {at, pop, ramp} = useShot();
  const j = ramp(at('k_03', 0.2), 1);
  return (
    <Stage col={C.gold}>
      {arjun(lerp(560, 820, j), {s: 1.0})}{divya(lerp(1360, 1100, j), {s: 1.0, flip: true})}
      <Label text="സ്വഭാവം ചേരുമോ?" x={W / 2} y={180} col={C.gold} p={pop(at('k_02', 0.5))} />
      <Label text="ഒരേ സ്വഭാവം = നല്ല ദാമ്പത്യം?" x={W / 2} y={300} col={C.cream} p={pop(at('k_03', 0.3))} />
    </Stage>
  );
};
export const S06: React.FC = () => { // k_04-k_06 <1%
  const {at, pop, ramp} = useShot();
  const b = ramp(at('k_05', 0.4), 1);
  return (
    <Stage col={C.gold}>
      <Txt text="ഓസ്ട്രേലിയ · ബ്രിട്ടൻ · ജർമ്മനി" x={W / 2} y={120} size={56} col={C.cream} p={ramp(at('k_04', 0.1))} />
      <Dots n={200} perRow={40} x={290} y={240} size={18} gap={16} p={ramp(at('k_04', 0.3), 1.4)} cols={() => C.gold} op={(i) => 0.5 + 0.5 * rnd(i)} />
      <div style={{position: 'absolute', left: 360, top: 640, width: 1200, height: 60, background: '#2a2e40', borderRadius: 10}} />
      <div style={{position: 'absolute', left: 360, top: 640, width: 10 * b, height: 60, background: C.red, borderRadius: 10}} />
      <Txt text="സ്വഭാവം ഒരുപോലെ: < 1% വ്യത്യാസം" x={W / 2} y={730} size={58} col={C.red} p={pop(at('k_05', 0.6))} />
      <Slab text="ഓരോരുത്തരും കൊണ്ടുവരുന്ന സ്വഭാവം" x={W / 2} y={930} size={60} col={C.cream} p={pop(at('k_06', 0.4))} />
    </Stage>
  );
};

// 2 STORY
export const CH2: React.FC = () => { const {at} = useShot(); return <Chapter n="2" title="അർജുനും ദിവ്യയും" sub="ഒരു ഉദാഹരണം" col={AR} at0={at('s_01')} />; };
export const S07: React.FC = () => { // s_02 couple in Kochi flat
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Living t={t} zoom={1.03 + t * 0.006}>{arjun(800)}{divya(1120, {flip: true})}</Living>
      <Example p={ramp(0.2)} />
      <Label text="കല്യാണം കഴിഞ്ഞ് 4 വർഷം" x={560} y={160} col={C.gold} p={pop(at('s_02', 0.2))} />
      <Label text="കൊച്ചി · രണ്ടുപേർക്കും ജോലി" x={560} y={270} col={C.cream} p={pop(at('s_02', 0.6))} />
    </AbsoluteFill>
  );
};
export const S08: React.FC = () => { // s_03 bad email -> cloud forms
  const {t, at, pop, ramp} = useShot();
  const bad = pop(at('s_03', 0.3)); const cl = ramp(at('s_03', 0.5), 1.2);
  return (
    <AbsoluteFill>
      <Office t={t} bad={bad}>{arjun(460, {flip: true})}<Cloud x={460} y={headY()} s={0.25 + 0.4 * cl} t={t} rain={cl * 0.6} op={cl} /><Figure x={1660} rim={C.grey} armUp /></Office>
      <Label text="മാനേജർ: എല്ലാവരുടെയും മുന്നിൽ" x={1360} y={200} size={42} col={C.grey} p={pop(at('s_03', 0.65))} />
    </AbsoluteFill>
  );
};
export const S09: React.FC = () => { // s_04 traffic, then towel
  const {t, at, pop, ramp} = useShot();
  const home = ramp(at('s_04', 0.5), 0.5);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - home}}><Traffic t={t}><Cloud x={W / 2} y={380} s={0.8} t={t} rain={0.8} /></Traffic><Label text="1 മണിക്കൂർ ട്രാഫിക്" x={W / 2} y={110} col={C.red} p={pop(at('s_04', 0.1))} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: home}}><Bedroom t={t} zoom={1.1}>{arjun(400)}<Cloud x={400} y={headY()} s={0.8} t={t} rain={0.8} bolt /></Bedroom>
        <Label text="കട്ടിലിൽ നനഞ്ഞ തോർത്ത്" x={980} y={560} col={C.screen} p={pop(at('s_04', 0.75))} /></AbsoluteFill>
    </AbsoluteFill>
  );
};
export const S10: React.FC = () => { // s_05-s_06 outburst, two rooms
  const {t, at, pop, ramp} = useShot();
  const sp = ramp(at('s_06', 0.6), 0.6);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - sp}}>
        <Living t={t}>{arjun(760, {armUp: true, lean: 4})}<Cloud x={760} y={headY()} s={1.0} t={t} rain={1} bolt />{divya(1200, {flip: true, lean: -3})}</Living>
        <Slab text="എത്ര തവണ പറഞ്ഞിട്ടുണ്ട്!" x={W / 2} y={980} size={78} col={C.red} rot={-3} p={pop(at('s_05', 0.1))} />
        <Bubble text="ഞാനും ക്ഷീണിച്ചാണ് വന്നത്!" x={1360} y={380} col={DV} tail="r" p={pop(at('s_06', 0.3))} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: sp}}>
        <Split L={<Bedroom t={t} dark={0.3}>{arjun(1100)}</Bedroom>} R={<Living t={t}>{divya(820, {flip: true})}</Living>} />
        <Label text="10 മിനിറ്റ്: രണ്ട് മുറി" x={W / 2} y={140} col={C.cream} p={sp} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const S11: React.FC = () => { // s_07-s_08 2 am replay, old fights resurface
  const {t, at, pop, ramp} = useShot();
  const ws = ['ഞാനും ക്ഷീണിച്ചാണ്', 'എപ്പോഴും നിങ്ങൾ ഇങ്ങനെയാ', 'ഓണത്തിന്...'];
  return (
    <AbsoluteFill>
      <Bedroom t={t} dark={0.85} towel={0.6}>{arjun(760)}<Cloud x={760} y={headY()} s={0.6} t={t} rain={0.4} /></Bedroom>
      <Txt text="2:00 AM" x={1560} y={120} size={90} col={C.red} p={ramp(at('s_07', 0.05))} />
      {ws.map((w, i) => <Bubble key={w} text={w} x={[1240, 1300, 1180][i]} y={[380, 520, 660][i]} col={i === 2 ? C.gold : C.cream} size={38} p={i < 2 ? pop(at('s_07', 0.4 + i * 0.2)) : pop(at('s_08', 0.4))} />)}
    </AbsoluteFill>
  );
};
export const S12: React.FC = () => { // s_09 not a bad man
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Living t={t} zoom={1.08}>{arjun(840)}{divya(1080, {flip: true})}</Living>
      <Label text="മോശം ആളല്ല. ഇഷ്ടവുമുണ്ട്." x={W / 2} y={170} col={C.cream} p={pop(at('s_09', 0.1))} />
      <Slab text="പിന്നെ എന്താണ് സംഭവിക്കുന്നത്?" x={W / 2} y={320} size={70} col={AR} p={pop(at('s_09', 0.6))} />
    </AbsoluteFill>
  );
};

// 3 THE TRAIT
export const CH3: React.FC = () => { const {at} = useShot(); return <Chapter n="3" title="ഉള്ളിലെ അലാറം" col={C.red} at0={at('d_01')} />; };
export const S13: React.FC = () => { // d_01-d_04 five parts, one lit; scale
  const {at, pop, ramp} = useShot();
  const sc = ramp(at('d_03', 0.1), 0.8);
  return (
    <Stage col={C.red}>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 420 + i * 230, top: 220, width: 160, height: 300 * pop(at('d_01', 0.1 + i * 0.08)), background: i === 4 ? C.red : '#2a2e40', borderRadius: 12, boxShadow: i === 4 ? `0 0 50px ${C.red}77` : 'none', opacity: 1 - sc * 0.8}} />)}
      <Txt text="ന്യൂറോട്ടിസിസം" x={1500} y={560} size={56} col={C.red} p={pop(at('d_01', 0.75)) * (1 - sc)} />
      <Txt text="രോഗമല്ല · കുറ്റമല്ല" x={W / 2} y={620} size={60} col={C.cream} p={ramp(at('d_02', 0.2)) * (1 - sc)} />
      <AbsoluteFill style={{opacity: sc}}>
        <Txt text="ടെൻഷൻ · ദേഷ്യം · സങ്കടം · പേടി" x={W / 2} y={160} size={58} col={C.cream} />
        <Txt text="എത്ര എളുപ്പം · എത്ര ശക്തം · എത്ര നേരം" x={W / 2} y={260} size={46} col={C.gold} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d={Array.from({length: 101}).map((_, i) => { const x = 360 + i * 12; const y = 820 - 320 * Math.exp(-Math.pow((i - 50) / 18, 2)); return `${i ? 'L' : 'M'}${x} ${y}`; }).join(' ')} fill={`${C.red}22`} stroke={C.red} strokeWidth={6} />
          <line x1={360} y1={820} x2={1560} y2={820} stroke="#3a3f55" strokeWidth={4} />
        </svg>
        <Txt text="കുറവ്" x={420} y={840} size={38} col={C.grey} />
        <Txt text="കൂടുതൽ" x={1500} y={840} size={38} col={C.grey} />
        <Txt text="കൂടുതൽ പേരും നടുക്ക്" x={W / 2} y={940} size={46} col={C.cream} p={ramp(at('d_04', 0.4))} />
      </AbsoluteFill>
    </Stage>
  );
};
export const S14: React.FC = () => { // d_05-d_06 smoke alarm: fire vs dosa
  const {t, at, pop, ramp} = useShot();
  const dosa = ramp(at('d_05', 0.6), 0.3);
  const ar = ramp(at('d_06', 0.4), 0.6);
  return (
    <AbsoluteFill>
      <Split L={<Stage col={C.lamp}><Alarm x={960} y={220} t={t} on={pop(at('d_05', 0.3))} s={0.8} />
          <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 10}).map((_, i) => { const u = (t * 0.8 + i / 10) % 1; return <path key={i} d={`M${900 + rnd(i) * 120} ${900 - u * 300} q20 -40 0 -80`} stroke={C.red} strokeWidth={22} fill="none" opacity={(1 - u) * pop(at('d_05', 0.25))} strokeLinecap="round" />; })}</svg>
          <Txt text="തീ" x={960} y={920} size={60} col={C.red} /></Stage>}
        R={<Stage col={C.red}><Alarm x={960} y={220} t={t} on={dosa} s={0.8} />
          <svg width={W} height={H} style={{position: 'absolute'}}><ellipse cx={960} cy={820} rx={200} ry={30} fill="#1a1a22" /><ellipse cx={960} cy={812} rx={150} ry={18} fill="#e9c88a" />
            {Array.from({length: 4}).map((_, i) => { const u = (t * 0.6 + i / 4) % 1; return <circle key={i} cx={960 + Math.sin(u * 7 + i) * 30} cy={780 - u * 260} r={10 + u * 30} fill="#cfd3dc" opacity={(1 - u) * 0.3} />; })}</svg>
          <Txt text="ദോശയുടെ പുക" x={960} y={920} size={60} col={C.gold} /></Stage>} />
      <AbsoluteFill style={{opacity: ar}}>
        <Bedroom t={t} zoom={1.05}>{arjun(500)}<Alarm x={500} y={headY()} t={t} on={1} s={0.55} /></Bedroom>
        <Label text="അലാറം അടിച്ചത്: ഒരു തോർത്തിന്" x={1200} y={300} col={C.red} p={ar} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const S15: React.FC = () => { // d_07-d_10 300 couples, 45 years
  const {t, at, pop, ramp} = useShot();
  const g = ramp(at('d_09', 0.1), 2.0);
  return (
    <Stage col={C.mint}>
      <Dots n={300} perRow={30} x={420} y={170} size={18} gap={18} p={ramp(at('d_07', 0.3), 1.6)} cols={(i) => (g > 0.9 && rnd(i * 7) < 0.17 ? C.red : C.mint)} op={(i) => 0.6 + 0.4 * rnd(i)} />
      <Txt text="300 ജോഡികൾ · സുഹൃത്തുക്കൾ വിലയിരുത്തി" x={W / 2} y={70} size={52} col={C.cream} p={ramp(at('d_07', 0.2))} />
      <svg width={W} height={H} style={{position: 'absolute'}}><line x1={420} y1={900} x2={420 + 1080 * g} y2={900} stroke={C.mint} strokeWidth={6} /></svg>
      <Txt text="1930കൾ" x={430} y={920} size={44} col={C.cream} center={false} p={ramp(at('d_09', 0.05))} />
      <Txt text="~45 വർഷം" x={1340} y={920} size={44} col={C.mint} center={false} p={ramp(at('d_09', 0.6))} />
      <Slab text="ഏറ്റവും നന്നായി പ്രവചിച്ചത്: ഈ സ്വഭാവം" x={W / 2} y={820} size={58} col={C.red} p={pop(at('d_10', 0.75))} />
    </Stage>
  );
};
export const S16: React.FC = () => { // d_11 many countries: more neuroticism, less satisfaction
  const {at, ramp, pop} = useShot();
  const u = ramp(at('d_11', 0.4), 1.4);
  return (
    <Stage col={C.red}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1={360} y1={860} x2={1580} y2={860} stroke="#3a3f55" strokeWidth={6} /><line x1={360} y1={860} x2={360} y2={260} stroke="#3a3f55" strokeWidth={6} />
        <line x1={380} y1={320} x2={380 + 1160 * u} y2={320 + 480 * u} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
      </svg>
      <Txt text="ന്യൂറോട്ടിസിസം →" x={1350} y={890} size={40} col={C.grey} p={ramp(at('d_11', 0.2))} />
      <Txt text="ബന്ധത്തിലെ തൃപ്തി" x={400} y={220} size={42} col={C.mint} center={false} p={ramp(at('d_11', 0.2))} />
      <Txt text="പല രാജ്യങ്ങളിൽ, വീണ്ടും വീണ്ടും" x={W / 2} y={100} size={52} col={C.cream} p={pop(at('d_11', 0.1))} />
    </Stage>
  );
};

// 4 THREE WAYS
export const CH4: React.FC = () => { const {at} = useShot(); return <Chapter n="4" title="ബന്ധത്തിനുള്ളിൽ" sub="മൂന്ന് വഴികൾ" col={AR} at0={at('l_01')} />; };
export const S17: React.FC = () => { // l_02-l_03 reading + grey glasses
  const {t, at, pop, ramp} = useShot();
  const gl = ramp(at('l_03', 0.05), 0.6);
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={1.05}>{divya(1300, {flip: true})}</Bedroom>
      <Tag n="1" label="വായന" col={AR} p={pop(at('l_02', 0.02))} />
      <Bubble text="തോർത്ത് മറന്നുപോയി" x={1300} y={300} col={DV} tail="r" p={pop(at('l_02', 0.4)) * (1 - gl)} />
      <Bubble text="എന്നെ ഒരു വിലയുമില്ല" x={600} y={420} col={C.red} p={pop(at('l_02', 0.75)) * (1 - gl)} />
      <Glasses p={gl} tint={gl} />
      <Txt text="പങ്കാളി മാറണമെന്നില്ല, ചിത്രം ഇരുണ്ടുപോകാൻ" x={W / 2} y={930} size={50} col={C.cream} p={ramp(at('l_03', 0.6))} />
    </AbsoluteFill>
  );
};
export const S18: React.FC = () => { // l_04-l_05 reaction loop
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Living t={t}>{arjun(700, {armUp: true})}<Cloud x={700} y={headY()} s={0.8} t={t} bolt />{divya(1220, {flip: true, lean: -6})}</Living>
      <Tag n="2" label="പ്രതികരണം" col={AR} p={pop(at('l_04', 0.02))} />
      <Bubble text="ചെറിയ കാര്യം → വലിയ മറുപടി" x={W / 2} y={260} col={C.red} p={pop(at('l_04', 0.3))} />
      <Label text="തിരിച്ചടി / മൗനം" x={1300} y={440} col={DV} p={pop(at('l_04', 0.7))} />
      <Slab text="പേടിച്ചത് തന്നെ സംഭവിക്കും" x={W / 2} y={960} size={60} col={C.cream} p={pop(at('l_05', 0.3))} />
    </AbsoluteFill>
  );
};
export const S19: React.FC = () => { // l_06 lingering
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} dark={0.85}>{arjun(800)}<Cloud x={800} y={headY()} s={0.6} t={t} rain={0.5} /></Bedroom>
      <Tag n="3" label="നീണ്ടുനിൽക്കൽ" col={AR} p={pop(at('l_06', 0.02))} />
      <Txt text="2:00 AM" x={1560} y={120} size={80} col={C.red} p={ramp(at('l_06', 0.45))} />
      {['തോർത്ത്', 'ഓണം', 'കഴിഞ്ഞ മാസം'].map((w, i) => <Label key={w} text={w} x={1300 + (i % 2) * 120} y={380 + i * 130} col={C.gold} size={40} p={pop(at('l_06', 0.75 + i * 0.06))} />)}
    </AbsoluteFill>
  );
};
export const S20: React.FC = () => { // l_07-l_08 spillover: office cloud follows home
  const {t, at, pop, ramp} = useShot();
  const m = ramp(at('l_07', 0.1), 3.5);
  return (
    <AbsoluteFill>
      <Split split={0.5} L={<Office t={t} bad={1} />} R={<Living t={t}>{divya(1100, {flip: true})}</Living>} />
      {arjun(lerp(300, 1300, m), {s: 0.9})}
      <Cloud x={lerp(300, 1300, m)} y={headY(900, 0.9)} s={0.7} t={t} rain={0.7} bolt />
      <Label text="ഓഫീസിൽ തുടങ്ങി" x={480} y={150} col={C.grey} p={pop(at('l_08', 0.05))} />
      <Label text="വീണത് ദിവ്യയുടെ മേൽ" x={1440} y={150} col={DV} p={pop(at('l_08', 0.5))} />
    </AbsoluteFill>
  );
};

// 5 CAN IT CHANGE
export const CH5: React.FC = () => { const {at} = useShot(); return <Chapter n="5" title="ഇത് വിധിയാണോ?" col={C.mint} at0={at('c_01')} />; };
export const S21: React.FC = () => { // c_02-c_04 trait sets baseline, behaviour drives decline
  const {at, pop, ramp} = useShot();
  const u = ramp(at('c_03', 0.4), 1.4);
  return (
    <Stage col={C.mint}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1={360} y1={500} x2={1560} y2={500} stroke={C.grey} strokeWidth={4} strokeDasharray="10 12" />
        <line x1={360} y1={580} x2={360 + 1200 * u} y2={580 + 220 * u} stroke={C.red} strokeWidth={8} />
        <line x1={360} y1={580} x2={360 + 1200 * u} y2={580 - 10 * u} stroke={C.mint} strokeWidth={8} />
      </svg>
      <Txt text="പുതിയ ദമ്പതികൾ · വർഷങ്ങളോളം" x={W / 2} y={300} size={58} col={C.cream} p={ramp(at('c_02', 0.1)) * (1 - ramp(at('c_04', 0), 0.4))} />
      <Txt text="ദാമ്പത്യ സന്തോഷം" x={380} y={445} size={36} col={C.mint} center={false} p={ramp(at('c_02', 0.4))} />
      <Txt text="തുടക്കം കുറച്ച് താഴെ" x={560} y={420} size={40} col={C.grey} p={ramp(at('c_03', 0.15))} />
      <Txt text="വഴക്കിലെ പെരുമാറ്റം" x={1340} y={820} size={40} col={C.red} p={ramp(at('c_03', 0.7))} />
      <Slab text="സ്വഭാവം: നമ്മൾ തിരഞ്ഞെടുത്തതല്ല" x={W / 2} y={170} size={56} col={C.grey} p={pop(at('c_04', 0.05))} />
      <Slab text="പെരുമാറ്റം: നമ്മുടെ കയ്യിൽ" x={W / 2} y={940} size={64} col={C.mint} p={pop(at('c_04', 0.5))} rot={-2} />
    </Stage>
  );
};
export const S22: React.FC = () => { // c_05-c_07 40% genes, age, therapy 6 months
  const {at, pop, ramp} = useShot();
  const a = ramp(at('c_05', 0.45), 1); const b = ramp(at('c_06', 0.2), 1.6); const c = pop(at('c_07', 0.55));
  return (
    <Stage col={C.mint}>
      <div style={{position: 'absolute', left: 200, top: 200, width: 520, height: 60, background: '#2a2e40', borderRadius: 10}} />
      <div style={{position: 'absolute', left: 200, top: 200, width: 208 * a, height: 60, background: C.gold, borderRadius: 10}} />
      <Txt text="ജീനുകൾ ~40%" x={200} y={280} size={44} col={C.gold} center={false} p={a} />
      <Txt text="ബാക്കി: ജീവിതാനുഭവം" x={200} y={350} size={40} col={C.cream} center={false} p={ramp(at('c_05', 0.8))} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d={`M840 260 ${Array.from({length: 40}).map((_, i) => `L${840 + i * 22 * b} ${260 + 260 * (1 - Math.exp(-i / 18)) * b}`).join(' ')}`} stroke={C.mint} strokeWidth={8} fill="none" opacity={b > 0 ? 1 : 0} />
      </svg>
      <Txt text="20 → 40 വയസ്സ്: പതുക്കെ കുറയും" x={1300} y={600} size={40} col={C.mint} p={b} />
      <div style={{position: 'absolute', left: W / 2 - 460, top: 730, width: 920, padding: '24px 30px', background: 'rgba(5,7,15,0.8)', border: `3px solid ${C.mint}`, borderRadius: 14, opacity: c, transform: `scale(${0.8 + 0.2 * c})`}}>
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 44, color: C.cream, textAlign: 'center'}}>200+ പഠനങ്ങൾ: കൗൺസിലിംഗ് കൊണ്ട്</div>
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 52, color: C.mint, textAlign: 'center'}}>~6 മാസം, മാറ്റം നിലനിന്നു</div>
      </div>
    </Stage>
  );
};

// 6 WHAT TO DO
export const CH6: React.FC = () => { const {at} = useShot(); return <Chapter n="6" title="എന്ത് ചെയ്യാം?" sub="നാല് കാര്യങ്ങൾ" col={C.mint} at0={at('w_01')} />; };
export const S23: React.FC = () => { // w_02 pause and ask
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t}>{arjun(600)}<Cloud x={600} y={headY()} s={0.7} t={t} rain={0.3} /></Bedroom>
      <Tag n="1" label="ഒരു നിമിഷം നിൽക്കുക" col={C.mint} p={pop(at('w_02', 0.02))} />
      <Bubble text="ഈ ടെൻഷൻ മുമ്പേ എന്റെ ഉള്ളിലുണ്ടായിരുന്നോ?" x={1180} y={320} col={C.mint} size={40} p={pop(at('w_02', 0.5))} />
    </AbsoluteFill>
  );
};
export const S24: React.FC = () => { // w_03 say it
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Living t={t}>{arjun(800)}{divya(1120, {flip: true})}</Living>
      <Tag n="2" label="തുറന്ന് പറയുക" col={C.mint} p={pop(at('w_03', 0.02))} />
      <Bubble text="ഇന്ന് എന്റെ മൂഡ് ശരിയല്ല, നിന്റെ കുറ്റമല്ല" x={W / 2} y={300} col={C.gold} size={46} p={pop(at('w_03', 0.3))} />
    </AbsoluteFill>
  );
};
export const S25: React.FC = () => { // w_04 another explanation
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={1.25} ox={55} />
      <Tag n="3" label="മറ്റൊരു വിശദീകരണം" col={C.mint} p={pop(at('w_04', 0.02))} />
      <Slab text="എന്നെ വിലയില്ല" x={600} y={300} size={56} col={C.grey} p={pop(at('w_04', 0.2))} strike={ramp(at('w_04', 0.55))} />
      <Label text="മറന്നതാവാം" x={1250} y={260} col={C.mint} p={pop(at('w_04', 0.7))} />
      <Label text="ക്ഷീണം കൊണ്ടാവാം" x={1320} y={380} col={C.mint} p={pop(at('w_04', 0.85))} />
    </AbsoluteFill>
  );
};
export const S26: React.FC = () => { // w_05-w_06 3-line note; doctor
  const {at, pop, ramp} = useShot();
  const lines = ['എപ്പോൾ: 7:40 pm', 'എന്ത് വികാരം: ദേഷ്യം', 'എവിടെ നിന്ന്: ഓഫീസ് ഇമെയിൽ'];
  return (
    <Stage col={C.mint}>
      <Tag n="4" label="3 വരി കുറിപ്പ്" col={C.mint} p={pop(at('w_05', 0.02))} />
      <div style={{position: 'absolute', left: W / 2 - 420, top: 230, width: 840, padding: 40, background: '#f4efe4', borderRadius: 10, transform: 'rotate(-1.5deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        {lines.map((l, i) => <div key={l} style={{fontFamily: heavy, fontWeight: 900, fontSize: 48, color: INK, marginTop: i ? 20 : 0, opacity: pop(at('w_05', 0.35 + i * 0.15)), borderBottom: '3px solid #d8d0bf', paddingBottom: 8}}>{l}</div>)}
      </div>
      <Txt text="2 ആഴ്ചയിലേറെ എന്നും സങ്കടം? ഡോക്ടറെ കാണുക" x={W / 2} y={820} size={50} col={C.gold} p={ramp(at('w_06', 0.2))} />
    </Stage>
  );
};

// END
export const S27: React.FC = () => { // e_01-e_03 next bad day replay, he stops
  const {t, at, pop, ramp} = useShot();
  const home = ramp(at('e_02', 0.6), 0.5); const stop = ramp(at('e_03', 0.4), 0.8);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - home}}><Office t={t} bad={pop(at('e_02', 0.1))}>{arjun(460, {flip: true})}<Cloud x={460} y={headY()} s={0.6} t={t} rain={0.6} /></Office>
        <Label text="അടുത്ത മോശം ദിവസം" x={W / 2} y={140} col={C.cream} p={pop(at('e_01', 0.2))} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: home}}>
        <Bedroom t={t} zoom={1.08}>{arjun(420)}<Cloud x={420} y={headY()} s={0.8 * (1 - stop * 0.6)} t={t} rain={0.8 * (1 - stop)} bolt={stop < 0.5} /></Bedroom>
        <Label text="ദേഷ്യം തുടങ്ങിയത് ഓഫീസിൽ" x={1200} y={200} col={C.mint} p={pop(at('e_03', 0.7))} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const S28: React.FC = () => { // e_04-e_05 says it; tea and laughter
  const {t, at, pop, ramp} = useShot();
  const tea = ramp(at('e_05', 0.05), 0.8);
  return (
    <AbsoluteFill>
      <Living t={t} tea={tea}>{arjun(720, {lean: 3})}<Cloud x={720} y={headY()} s={0.3} t={t} rain={0} op={1 - tea} />{divya(1200, {flip: true, lean: -3})}</Living>
      <Bubble text="മൂഡ് ശരിയല്ല, നിന്റെ കുറ്റമല്ല. നിനക്ക് എങ്ങനെ ഉണ്ടായിരുന്നു?" x={W / 2} y={200} col={C.gold} size={38} p={pop(at('e_04', 0.2)) * (1 - tea)} />
      <Label text="തോർത്ത് അപ്പോഴും കട്ടിലിൽ" x={W / 2} y={160} col={C.screen} p={pop(at('e_05', 0.75))} />
    </AbsoluteFill>
  );
};
export const S29: React.FC = () => { // e_06 moral
  const {at, pop} = useShot();
  return (
    <Stage col={C.mint}>
      <Slab text="പങ്കാളിയെ മാറ്റാൻ പറ്റില്ല" x={W / 2} y={360} size={70} col={C.grey} p={pop(at('e_06', 0.05))} />
      <Slab text="ഉള്ളിലെ അലാറം തിരിച്ചറിയാം" x={W / 2} y={540} size={80} col={C.mint} rot={-2} p={pop(at('e_06', 0.4))} />
    </Stage>
  );
};
export const S30: React.FC = () => { // e_07 helpline
  const {at, ramp, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #0e2a2a, #05080a 75%)'}}>
      <Txt text="ടെലി മനസ്" x={W / 2} y={300} size={80} col={C.cream} p={ramp(at('e_07', 0.3))} />
      <Txt text="14416" x={W / 2} y={420} size={200} col={C.mint} p={pop(at('e_07', 0.55))} />
      <Txt text="സൗജന്യം, 24 മണിക്കൂറും" x={W / 2} y={680} size={50} col={C.cream} p={ramp(at('e_07', 0.75))} />
    </AbsoluteFill>
  );
};
export const S31: React.FC = () => { // e_08 + end hold, right third clear
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} dark={0.4} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1280, height: H, background: 'linear-gradient(90deg, rgba(0,0,0,0.75), rgba(0,0,0,0.0))'}} />
      <Txt text={'ചെറിയ കാര്യം\nവലിയ വഴക്കായിട്ടുണ്ടോ?'} x={80} y={300} size={84} p={pop(at('e_08', 0.05))} center={false} />
      <Txt text="അത് ശരിക്കും എവിടെ നിന്ന് തുടങ്ങി? കമന്റിൽ പറയൂ" x={80} y={560} size={40} col={C.gold} p={ramp(at('e_08', 0.5))} center={false} />
    </AbsoluteFill>
  );
};
