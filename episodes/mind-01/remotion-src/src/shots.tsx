import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, Figure, Txt, Tag, Example, Chapter, Slab, Heart, useShot, clamp, lerp, rnd, heavy, font, INK, Room} from './k';
import {DubaiRoom, Verandah, Split, Label, Clock, Phone} from './zones';
import {M, Bedroom, BinduInBed, Lying, TopDown, Slip, Orbit, Notepad, Line, Tick, Ring, Countdown, House, Head, WallClock, Fan} from './w';

const bindu = (x: number, p: Partial<React.ComponentProps<typeof Figure>> = {}) => <Figure x={x} rim={M.amber} female {...p} />;
const WORRIES = ['ലോൺ', 'ഫീസ്', 'ആരോഗ്യം', 'കോൺട്രാക്ട്?', 'ജോലി?', 'അമ്മയുടെ മരുന്ന്', 'നീറ്റ്', 'EMI'];
const sweep = (t: number, a: number, b: number, from: number, to: number) => interpolate(t, [a, b], [from, to], clamp);

/* ================= HOOK ================= */
export const A01: React.FC = () => { // h_01 light off, thoughts start
  const {t, at, pop} = useShot();
  const off = t > 0.5 ? 0 : 1;
  const n = sweep(t, 0.9, at('h_01', 1) + 0.3, 0, 4);
  return (
    <AbsoluteFill>
      <TopDown t={t} light={off} zoom={1.15 - t * 0.012}>
        <Orbit items={WORRIES.slice(0, 4)} cx={960} cy={300} rx={420} ry={190} t={t} vis={(i) => Math.min(1, Math.max(0, n - i))} />
      </TopDown>
      <AbsoluteFill style={{background: '#ffcf7a', opacity: off * 0.12}} />
      <Slab text="ലൈറ്റ് ഓഫ് ചെയ്താൽ..." x={W / 2} y={760} size={78} col={M.cream} p={pop(0.6, 0.5)} from={[0, 200]} />
      <Slab text="ചിന്ത തുടങ്ങും, അല്ലേ?" x={W / 2} y={900} size={92} col={M.amber} rot={-2} p={pop(at('h_01', 0.6), 0.5)} from={[0, 300]} />
    </AbsoluteFill>
  );
};
export const A02: React.FC = () => { // h_02 everything rushes in
  const {t, at} = useShot();
  const n = sweep(t, 0.2, at('h_02', 0.9), 2, 8);
  return (
    <TopDown t={t + 6} zoom={1.12 + t * 0.01}>
      <Orbit items={WORRIES} cx={960} cy={320} rx={560} ry={300} t={t + 3} speed={0.35 + t * 0.04} vis={(i) => Math.min(1, Math.max(0, n - i))} />
    </TopDown>
  );
};
export const A03: React.FC = () => { // h_03 1:45 clock
  const {t, at, ramp} = useShot();
  const z = 1 + ramp(0.1, Math.max(1, at('h_03', 0.8))) * 1.6;
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={z} origin="17% 24%" clock={[1, 45]}><BinduInBed lean={-3} /></Bedroom>
      <Txt text="1:45 AM" x={W / 2} y={760} size={120} col={M.moon} p={ramp(at('h_03', 0.55))} />
    </AbsoluteFill>
  );
};
export const A04: React.FC = () => { // h_04 9 of 10 never happened
  const {t, at, ramp, pop} = useShot();
  const fade = ramp(at('h_04', 0.55), 1.6);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1c1840, #05060f 75%)'}}>
      {Array.from({length: 10}).map((_, i) => { const keep = i === 6; const x = 260 + (i % 5) * 350, y = 330 + Math.floor(i / 5) * 230;
        const d = keep ? 0 : fade; const p = pop(0.1 + i * 0.07, 0.4);
        return <Slip key={i} text={['ലോൺ', 'രോഗം', 'ജോലി', 'ഫീസ്', 'അപകടം', 'റിസൽട്ട്', 'കോൺട്രാക്ട്', 'വഴക്ക്', 'നാണക്കേട്', 'പണം'][i] + '?'} x={x} y={y - d * 60 + Math.sin(t + i) * 6} rot={(rnd(i) - 0.5) * 12} p={p} op={1 - d * 0.88} glow={keep ? M.amber : '#556'} s={0.85} />; })}
      <Slab text="10-ൽ 9 എണ്ണവും സംഭവിച്ചില്ല" x={W / 2} y={860} size={84} col={M.mint} rot={-1.5} p={pop(at('h_04', 0.6), 0.5)} from={[0, 260]} />
      <Txt text="ഒരു പഠനം" x={W / 2} y={120} size={44} col={M.grey} p={ramp(0.3)} />
    </AbsoluteFill>
  );
};
export const A05: React.FC = () => { // h_05 three questions + silent series tag
  const {t, at, pop, ramp} = useShot();
  const qs = [['എന്തുകൊണ്ട് രാത്രി?', 0.0, M.cream], ['എങ്ങനെ നിർത്താം?', 0.22, M.amber], ['ഒരുമിച്ച് ചെയ്തുനോക്കാം', 0.5, M.mint]] as const;
  const tag = ramp(at('h_05', 1) + 0.15, 0.4) * (1 - ramp(at('h_05', 1) + 1.6, 0.4));
  return (
    <AbsoluteFill>
      <Bedroom t={t} dim={0.45} zoom={1.05}><BinduInBed /></Bedroom>
      {qs.map(([q, f, c], i) => <Slab key={i} text={q} x={W / 2} y={330 + i * 190} size={76} col={c} rot={[-2, 1.5, -1][i]} p={pop(at('h_05', f), 0.5) * (1 - tag)} from={[i % 2 ? 400 : -400, 0]} />)}
      <AbsoluteFill style={{opacity: tag, background: 'rgba(4,6,16,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 92, color: M.cream}}>മനസ്സിന്റെ ടൂൾകിറ്റ്</div>
        <div style={{fontFamily: heavy, fontWeight: 700, fontSize: 46, color: M.amber, marginTop: 10}}>1 · രാത്രിയിലെ ഓവർതിങ്കിംഗ്</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ================= STORY ================= */
export const B01: React.FC = () => { // s_01-s_02 Thrissur house -> Bindu | Suresh in Saudi
  const {t, at, ramp, pop} = useShot();
  const sp = ramp(at('s_02', 0.0), 0.8);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - sp}}><House t={t} /><Label text="തൃശ്ശൂർ" x={W / 2} y={980} col={M.amber} p={pop(0.4)} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: sp}}>
        <Split split={0.55} L={<Verandah t={t} zoom={1.05}>{bindu(960)}</Verandah>} R={<DubaiRoom t={t} zoom={1.05}><Figure x={960} rim={M.blue} /></DubaiRoom>} />
        <Label text="ബിന്ദു, 46" x={560} y={180} col={M.amber} p={pop(at('s_02', 0.1))} />
        <Label text="സുരേഷ് · സൗദി · 15 വർഷം" x={1480} y={180} col={M.blue} size={44} p={pop(at('s_02', 0.55))} />
      </AbsoluteFill>
      <Example p={ramp(0.2)} />
    </AbsoluteFill>
  );
};
export const B02: React.FC = () => { // s_03 the family
  const {t, at, pop} = useShot();
  const ppl: [number, string, string, Partial<React.ComponentProps<typeof Figure>>, number][] = [
    [520, 'അമ്മു · പ്ലസ് ടു', M.rose, {female: true, s: 0.95}, 0.0], [900, 'ബിന്ദു', M.amber, {female: true}, 0.0], [1260, 'അർജുൻ · ബിടെക്', M.mint, {s: 1.12}, 0.3], [1600, 'അമ്മ', M.violet, {female: true, s: 0.92, lean: 6}, 0.82]];
  return (
    <AbsoluteFill>
      <Room mood="warm" zoom={1.02 + t * 0.006} lamp={0.8}>
        {ppl.map(([x, , rim, o, f], i) => <div key={i} style={{opacity: i === 1 ? 1 : pop(at('s_03', f), 0.6)}}><Figure x={x} rim={rim} {...o} /></div>)}
      </Room>
      {ppl.map(([x, lab, col, , f], i) => i === 1 ? null : <Label key={i} text={lab} x={x} y={i % 2 ? 180 : 250} col={col} size={42} p={pop(at('s_03', f) + 0.2)} />)}
      <Example />
    </AbsoluteFill>
  );
};
export const B03: React.FC = () => { // s_04 the day rush
  const {t, at, pop} = useShot();
  const d = at('s_04', 1);
  const x = 300 + ((t * 520) % 1400);
  const hrs = 5 + (t / Math.max(1, d)) * 12;
  const items = [['അടുക്കള', 0.25], ['അമ്മയുടെ മരുന്ന്', 0.45], ['അമ്മുവിന്റെ ബസ്', 0.62]] as const;
  return (
    <AbsoluteFill>
      <Verandah t={t} day zoom={1.04}>{bindu(x, {flip: Math.floor(t * 0.37) % 2 === 1, lean: 6})}</Verandah>
      <WallClock x={1790} y={150} r={68} h={Math.floor(hrs)} m={(hrs % 1) * 60} glow={M.amber} />
      {items.map(([s, f], i) => <Slab key={i} text={s} x={420 + i * 520} y={300 + (i % 2) * 90} size={58} col={[M.cream, M.amber, M.rose][i]} rot={[-3, 2, -1][i]} p={pop(at('s_04', f), 0.45)} from={[0, -200]} />)}
    </AbsoluteFill>
  );
};
export const B04: React.FC = () => { // s_05 everyone asleep, fan, mind starts
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={1.08 - t * 0.008} clock={[1, 10]}><BinduInBed lean={-2} /></Bedroom>
      <Txt text="ഫാനിന്റെ ശബ്ദം മാത്രം" x={W / 2} y={940} size={48} col={M.moon} p={ramp(at('s_05', 0.3))} />
      <Slip text="?" x={830} y={330} p={pop(at('s_05', 0.8), 0.6)} rot={-6} s={1.1} />
    </AbsoluteFill>
  );
};
export const B05: React.FC = () => { // s_06 three named worries
  const {t, at} = useShot();
  const items = ['വീടിന്റെ ലോൺ?', 'അമ്മുവിന്റെ ഫീസ്?', 'കോൺട്രാക്ട് പുതുക്കുമോ?'];
  const fr = [0.0, 0.33, 0.66];
  return (
    <TopDown t={t + 20} zoom={1.1}>
      <Orbit items={items} cx={960} cy={330} rx={470} ry={230} t={t + 1} speed={0.3} vis={(i) => interpolate(t, [at('s_06', fr[i]), at('s_06', fr[i]) + 0.5], [0, 1], clamp)} s={1.05} />
    </TopDown>
  );
};
export const B06: React.FC = () => { // s_07-s_08 the what-if chain branching
  const {t, at, ramp} = useShot();
  const nodes: [number, number, string, number, number][] = [ // x,y,text,parent,appear
    [960, 200, 'കോൺട്രാക്ട് പുതുക്കിയില്ലെങ്കിൽ?', -1, at('s_07', 0.25)],
    [520, 420, 'ജോലി കിട്ടിയില്ലെങ്കിൽ?', 0, at('s_07', 0.5)],
    [1400, 420, 'എനിക്ക് എന്തെങ്കിലും വന്നാൽ?', 0, at('s_07', 0.75)],
    [300, 650, 'ലോൺ?', 1, at('s_08', 0.15)], [720, 680, 'കല്യാണം?', 1, at('s_08', 0.3)],
    [1200, 660, 'അമ്മ?', 2, at('s_08', 0.45)], [1620, 650, 'കുട്ടികൾ?', 2, at('s_08', 0.6)],
    [180, 880, '?', 3, at('s_08', 0.7)], [520, 900, '?', 3, at('s_08', 0.75)], [860, 900, '?', 4, at('s_08', 0.8)], [1100, 890, '?', 5, at('s_08', 0.85)], [1420, 900, '?', 6, at('s_08', 0.9)], [1760, 880, '?', 6, at('s_08', 0.95)],
  ];
  const zoom = 1 + ramp(at('s_08', 0), 3) * 0.12;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 30%, #1d1a48, #05060f 75%)'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {nodes.map(([x, y, , par, a], i) => par < 0 ? null : <line key={i} x1={nodes[par][0]} y1={nodes[par][1]} x2={lerp(nodes[par][0], x, ramp(a, 0.4))} y2={lerp(nodes[par][1], y, ramp(a, 0.4))} stroke={M.amber} strokeWidth={4} opacity={0.6} />)}
        </svg>
        {nodes.map(([x, y, s, , a], i) => <Slip key={i} text={s} x={x} y={y + Math.sin(t * 1.4 + i) * 6} p={ramp(a + 0.2, 0.4)} rot={(rnd(i) - 0.5) * 10} s={i < 3 ? 0.9 : 0.75} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const B07: React.FC = () => { // s_09 name it
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <TopDown t={t + 40} zoom={1.2}><Orbit items={WORRIES} cx={960} cy={320} rx={600} ry={320} t={t} speed={0.6} /></TopDown>
      <AbsoluteFill style={{background: 'rgba(3,4,12,0.55)'}} />
      <Slab text="ഓവർതിങ്കിംഗ്" x={W / 2} y={420} size={120} col={M.amber} rot={-2} p={pop(at('s_09', 0.15), 0.5)} from={[0, -300]} />
      <Slab text="വറി = ആകുലത" x={W / 2} y={640} size={80} col={M.cream} rot={1.5} p={pop(at('s_09', 0.65), 0.5)} from={[0, 300]} />
    </AbsoluteFill>
  );
};

/* ================= KERALA SCALE ================= */
const KeralaMap: React.FC<{t: number; lit: number}> = ({t, lit}) => {
  const pts = Array.from({length: 160}).map((_, i) => { const u = rnd(i * 3.1); const along = u; const x = 760 + along * 380 + (rnd(i * 5.7) - 0.5) * 120 * (0.6 + along); const y = 100 + along * 880; return [x, y] as const; });
  return (
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <path d="M700 90 C760 80 820 120 840 200 C880 330 940 450 1000 560 C1060 680 1120 800 1170 990 L1110 1000 C1040 880 960 760 880 640 C800 520 740 400 700 260 C690 200 680 120 700 90 Z" fill="#101640" stroke={M.amber} strokeWidth={3} strokeOpacity={0.5} />
      {pts.map(([x, y], i) => { const on = rnd(i * 9.3) < lit; return <circle key={i} cx={x} cy={y} r={on ? 6 : 3} fill={on ? M.amber : '#3a4580'} opacity={on ? 0.6 + 0.4 * Math.sin(t * 2 + i) : 0.6} style={on ? {filter: `drop-shadow(0 0 8px ${M.amber})`} : undefined} />; })}
    </svg>
  );
};
export const C01: React.FC = () => { // k_01-k_02 >5 in 100
  const {t, at, ramp, pop} = useShot();
  const lit = ramp(at('k_02', 0.5), 1.4) * 6;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 40% 50%, #141a44, #05060f 75%)'}}>
      <AbsoluteFill style={{transform: 'translateX(-420px)'}}><KeralaMap t={t} lit={ramp(0.3, 1.2) * 0.25} /></AbsoluteFill>
      <Txt text="ബിന്ദു ഒറ്റയ്ക്കല്ല" x={1280} y={140} size={64} p={ramp(0.2)} f={heavy} />
      {Array.from({length: 100}).map((_, i) => { const c = i % 10, r = Math.floor(i / 10); const on = i < lit;
        return <div key={i} style={{position: 'absolute', left: 980 + c * 62, top: 300 + r * 62, width: 40, height: 40, borderRadius: 20, background: on ? M.amber : '#2a3366', opacity: interpolate(t, [at('k_02', 0) + i * 0.012, at('k_02', 0) + i * 0.012 + 0.3], [0, 1], clamp), boxShadow: on ? `0 0 20px ${M.amber}` : undefined}} />; })}
      <Slab text="100-ൽ 5-ലധികം" x={1260} y={990} size={70} col={M.amber} p={pop(at('k_02', 0.7), 0.5)} from={[0, 200]} />
      <Txt text="ദേശീയ മാനസികാരോഗ്യ സർവേ, കേരളം" x={1260} y={210} size={36} col={M.grey} p={ramp(at('k_02', 0.15))} f={font} />
    </AbsoluteFill>
  );
};
export const C02: React.FC = () => { // k_03 twice depression
  const {at, ramp, pop} = useShot();
  const a = ramp(at('k_03', 0.0), 1.0), b = ramp(at('k_03', 0.3), 1.0);
  const bar = (x: number, v: number, p: number, col: string, lab: string) => <>
    <div style={{position: 'absolute', left: x, top: 860 - v * 100 * p, width: 260, height: v * 100 * p, background: col, borderRadius: '10px 10px 0 0', boxShadow: `0 0 40px ${col}66`}} />
    <Txt text={lab} x={x + 130} y={890} size={46} col={M.cream} p={p} /></>;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #161a40, #05060f 75%)'}}>
      {bar(560, 5.43, a, M.amber, 'ടെൻഷൻ / ആങ്സൈറ്റി')}
      {bar(1100, 2.49, b, M.violet, 'ഡിപ്രഷൻ')}
      <Slab text="ഇരട്ടിയിലധികം" x={W / 2} y={170} size={90} col={M.cream} rot={-2} p={pop(at('k_03', 0.55), 0.5)} from={[0, -200]} />
    </AbsoluteFill>
  );
};
export const C03: React.FC = () => { // k_04 many more awake at night
  const {t, at, ramp} = useShot();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #141a44, #05060f 75%)'}}>
      <KeralaMap t={t} lit={0.06 + ramp(at('k_04', 0.45), 1.8) * 0.6} />
      <Txt text="ചികിത്സ വേണ്ടവർ മാത്രം" x={440} y={300} size={52} col={M.cream} p={ramp(at('k_04', 0.05))} />
      <Txt text={"ഉറക്കം കളയുന്നവർ:\nഎത്രയോ കൂടുതൽ"} x={1480} y={600} size={56} col={M.amber} p={ramp(at('k_04', 0.55))} />
    </AbsoluteFill>
  );
};

/* ================= WHY AT NIGHT ================= */
export const CH1: React.FC = () => { const {at} = useShot(); return <Chapter n="1" title="എന്തുകൊണ്ട് രാത്രി?" col={M.moon} at0={at('w_01')} />; };
export const D01: React.FC = () => { // w_02 day: head full of tasks; night: empty
  const {t, at, ramp} = useShot();
  const night = ramp(at('w_02', 0.5), 0.9);
  const tasks = ['അടുക്കള', 'മരുന്ന്', 'ബസ്', 'തുണി', 'ബില്ല്'];
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${night > 0.5 ? '#0b1030' : '#ffb070'}, ${night > 0.5 ? '#1d1838' : '#ffe0a8'})`}}>
      <AbsoluteFill style={{background: '#0b1030', opacity: night}} />
      <Head x={820} y={560} s={1.25} rim={night > 0.5 ? M.moon : M.amber} />
      {tasks.map((s, i) => <Slab key={i} text={s} x={760 + (i % 2) * 220 - 80} y={340 + i * 80} size={44} col={M.cream} rot={(rnd(i) - 0.5) * 8} p={1 - night} glow={false} />)}
      <Txt text={night > 0.5 ? 'രാത്രി: മനസ്സിന് മുന്നിൽ ഒന്നുമില്ല' : 'പകൽ: ശ്രദ്ധ മുഴുവൻ ജോലികളിൽ'} x={W / 2} y={940} size={52} col={night > 0.5 ? M.moon : '#2a1408'} p={1} />
      <AbsoluteFill style={{opacity: 0.4 * Math.sin(night * Math.PI), background: '#000'}} />
      <div style={{display: 'none'}}>{t}</div>
    </AbsoluteFill>
  );
};
export const D02: React.FC = () => { // w_03 worries queue up
  const {t, at, ramp} = useShot();
  const items = ['ലോൺ', 'ഫീസ്', 'കോൺട്രാക്ട്', 'അർജുന്റെ ജോലി', 'അമ്മയുടെ BP', 'നാളത്തെ ബസ്'];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0b1030, #1d1838)'}}>
      <Head x={1500} y={560} s={1.1} rim={M.moon} />
      {items.map((s, i) => { const a = at('w_03', 0) + i * 0.35; const x = lerp(-300, 1150 - i * 205, ramp(a, 1.2)); return <Slip key={i} text={s} x={x} y={560 + (i % 2 ? -70 : 70) + Math.sin(t * 2 + i) * 8} rot={(rnd(i) - 0.5) * 10} s={0.68} p={ramp(a, 0.4)} />; })}
    </AbsoluteFill>
  );
};
export const D03: React.FC = () => { // w_04-w_05 brain keeps reminding until a plan
  const {t, at, ramp, pop} = useShot();
  const plan = ramp(at('w_04', 0.45), 0.4);
  const ring = (1 - plan) * (0.5 + 0.5 * Math.sin(t * 12));
  const soft = ramp(at('w_05', 0.1), 0.6);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #1a1d4a, #05060f 75%)'}}>
      <Slip text="ചെയ്തുതീർക്കാത്ത കാര്യം" x={W / 2} y={420 + ring * 6} rot={ring * 4 - 2} s={1.3} glow={plan > 0.5 ? M.mint : M.red} />
      {[0, 1, 2].map((i) => <Txt key={i} text="!" x={W / 2 - 460 + i * 460} y={220 + (i % 2) * 40} size={110} col={M.red} p={(1 - plan) * (Math.sin(t * 8 + i * 2) > 0 ? 1 : 0.3)} />)}
      <Slab text="പ്ലാൻ ✓" x={W / 2 + 330} y={560} size={70} col={M.mint} rot={-8} p={pop(at('w_04', 0.45), 0.4)} from={[200, -200]} />
      <Txt text="പ്ലാൻ ഉണ്ടാകുന്നതുവരെ ബ്രെയിൻ ഓർമ്മിപ്പിക്കും" x={W / 2} y={760} size={50} p={ramp(at('w_04', 0.1)) * (1 - soft)} />
      <Txt text="ഉപദ്രവിക്കാനല്ല: 'മറക്കരുത്'" x={W / 2} y={760} size={58} col={M.amber} p={soft} />
    </AbsoluteFill>
  );
};
export const D04: React.FC = () => { // w_06 2 am, nothing can be done
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} clock={[2, 0]} zoom={1.04}><BinduInBed lean={-4} /></Bedroom>
      <Slab text="ബാങ്ക്: അടച്ചിരിക്കുന്നു" x={560} y={470} size={52} col="#9aa7b4" rot={-3} p={pop(at('w_06', 0.35))} glow={false} />
      <Slab text="കോൺട്രാക്ട്: സൗദിയിൽ" x={1360} y={600} size={52} col="#9aa7b4" rot={2} p={pop(at('w_06', 0.6))} glow={false} />
      <Txt text="2:00 AM" x={W / 2} y={140} size={80} col={M.moon} p={ramp(0.1)} />
    </AbsoluteFill>
  );
};
export const D05: React.FC = () => { // w_07 loop
  const {t, at, ramp} = useShot();
  const items = ['ലോൺ?', 'ഫീസ്?', 'കോൺട്രാക്ട്?', 'ലോൺ?', 'ഫീസ്?', 'കോൺട്രാക്ട്?'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #1a1640, #05060f 75%)'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}><ellipse cx={960} cy={540} rx={560} ry={300} fill="none" stroke={M.amber} strokeWidth={4} strokeDasharray="10 22" strokeDashoffset={-t * 80} opacity={0.5} /></svg>
      <Orbit items={items} cx={960} cy={540} rx={560} ry={300} t={t} speed={0.9} />
      <Txt text="ഒരേ വട്ടം" x={W / 2} y={500} size={86} col={M.cream} p={ramp(at('w_07', 0.5))} />
    </AbsoluteFill>
  );
};
export const D06: React.FC = () => { // w_08-w_09 body: heart + stress hormones
  const {t, at, ramp} = useShot();
  const g = ramp(at('w_09', 0.3), 2.0);
  return (
    <AbsoluteFill>
      <Bedroom t={t} dim={0.35} zoom={1.1} origin="50% 75%"><Lying x={700} y={770} s={1.05} /></Bedroom>
      <Heart x={260} y={330} t={t} w={680} amp={0.8 + g * 0.6} speed={1.2 + g * 1.4} col={M.red} />
      <Txt text="ഹൃദയമിടിപ്പ്" x={600} y={170} size={52} col={M.red} p={ramp(at('w_09', 0.15))} />
      <div style={{position: 'absolute', left: 1240, top: 200, width: 90, height: 420, borderRadius: 45, border: `4px solid ${M.cream}55`, overflow: 'hidden', opacity: ramp(at('w_09', 0.4))}}>
        <div style={{position: 'absolute', bottom: 0, width: '100%', height: `${20 + g * 70}%`, background: `linear-gradient(0deg, ${M.amber}, ${M.red})`}} />
      </div>
      <Txt text="സ്ട്രെസ് ഹോർമോൺ" x={1285} y={640} size={44} col={M.amber} p={ramp(at('w_09', 0.45))} />
      <Txt text="ശരീരവും അറിയുന്നുണ്ട്" x={W / 2} y={900} size={58} p={ramp(at('w_08', 0.2)) * (1 - ramp(at('w_09', 0.1)))} />
    </AbsoluteFill>
  );
};
export const D07: React.FC = () => { // w_10 alarm with no danger
  const {t, at, ramp, pop} = useShot();
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <AbsoluteFill>
      <Bedroom t={t} zoom={1.0 + t * 0.01}><BinduInBed lean={-3} /></Bedroom>
      <AbsoluteFill style={{background: `radial-gradient(circle at 40% 55%, rgba(255,60,60,${0.25 * pulse}), rgba(0,0,0,0) 55%)`}} />
      <Slab text="അപകടം: ഒന്നുമില്ല" x={1350} y={330} size={58} col={M.cream} rot={-2} p={pop(at('w_10', 0.1))} />
      <Slab text="ശരീരം: അലാറം ഓൺ" x={1350} y={470} size={58} col={M.red} rot={2} p={pop(at('w_10', 0.35))} />
      <Txt text="ഉണർന്നിരിക്കുന്ന ശരീരത്തിന് ഉറങ്ങാൻ പറ്റില്ല" x={W / 2} y={930} size={50} col={M.moon} p={ramp(at('w_10', 0.65))} />
    </AbsoluteFill>
  );
};
export const D08: React.FC = () => { // w_11 push away, comes back bigger
  const {t, at, ramp, pop} = useShot();
  const push = ramp(at('w_11', 0.3), 0.6), back = ramp(at('w_11', 0.7), 0.8);
  const x = 960 + push * 900 - back * 900; const s = 1 + back * 0.9;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #1a1d4a, #05060f 75%)'}}>
      <Head x={420} y={600} s={1.0} rim={M.amber} />
      <Slab text="ചിന്തിക്കരുത്!" x={W / 2} y={170} size={80} col={M.cream} p={pop(at('w_11', 0.05))} strike={ramp(at('w_11', 0.75), 0.5)} />
      <Slip text="കോൺട്രാക്ട്?" x={x} y={560} s={s} rot={back * -6} glow={back > 0.5 ? M.red : M.amber} />
    </AbsoluteFill>
  );
};
export const D09: React.FC = () => { // w_12 give it a time
  const {t, at, ramp, pop} = useShot();
  const go = ramp(at('w_12', 0.55), 1.0);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #1a1d4a, #05060f 75%)'}}>
      <div style={{position: 'absolute', left: 1180, top: 520, width: 420, height: 300, border: `6px solid ${M.mint}`, borderTop: 'none', borderRadius: '0 0 20px 20px', opacity: pop(at('w_12', 0.4))}} />
      <Label text="നാളെ 6:00" x={1390} y={880} col={M.mint} p={pop(at('w_12', 0.45))} />
      <Slip text="കോൺട്രാക്ട്?" x={lerp(600, 1390, go)} y={lerp(420, 640, go) + Math.sin(t * 2) * 6 * (1 - go)} s={1.1 - go * 0.2} rot={(1 - go) * -5} />
      <Txt text="നിർത്തേണ്ട. ഒരു സമയം കൊടുക്കാം." x={W / 2} y={160} size={64} col={M.cream} p={ramp(at('w_12', 0.3))} />
    </AbsoluteFill>
  );
};

/* ================= THE TOOL ================= */
export const CH2: React.FC = () => { const {at} = useShot(); return <Chapter n="2" title="വറി ടൈം" sub="ടെൻഷനടിക്കാൻ ഒരു നിശ്ചിത സമയം" col={M.mint} at0={at('t_01')} />; };
export const E01: React.FC = () => { // t_02 US students worrying half the day
  const {t, at, ramp, pop} = useShot();
  const half = ramp(at('t_02', 0.3), 1.2);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e1838, #1c2a50)'}}>
      {[0, 1, 2, 3, 4].map((i) => <Figure key={i} x={260 + i * 170} y={960} s={0.85} rim={M.blue} female={i % 2 === 1} lean={(rnd(i) - 0.5) * 6} />)}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={1420} cy={460} r={240} fill="#1a2250" stroke={M.cream} strokeWidth={6} />
        <path d={`M1420 460 L1420 220 A240 240 0 ${half > 0.5 ? 1 : 0} 1 ${1420 + Math.sin(half * Math.PI) * 240} ${460 - Math.cos(half * Math.PI) * 240} Z`} fill={M.red} opacity={0.85} />
      </svg>
      <Txt text="ദിവസത്തിന്റെ പകുതി: ടെൻഷൻ" x={1420} y={760} size={50} col={M.cream} p={ramp(at('t_02', 0.4))} />
      <Label text="അമേരിക്ക · വിദ്യാർത്ഥികൾ" x={600} y={180} col={M.blue} size={44} p={pop(at('t_02', 0.2))} />
    </AbsoluteFill>
  );
};
export const E02: React.FC = () => { // t_03 same time, same place, 30 min; postpone the rest
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill>
      <Room mood="lab" zoom={1.03}><Figure x={960} rim={M.mint} armUp /></Room>
      <Slab text="ഒരേ സമയം" x={420} y={260} size={62} col={M.mint} rot={-3} p={pop(at('t_03', 0.15))} />
      <Slab text="ഒരേ സ്ഥലം" x={420} y={400} size={62} col={M.mint} rot={2} p={pop(at('t_03', 0.25))} />
      <Slab text="30 മിനിറ്റ്" x={420} y={540} size={62} col={M.cream} rot={-1} p={pop(at('t_03', 0.35))} />
      <Slip text="ബാക്കി സമയം → മാറ്റിവെക്കുക" x={1420} y={800} p={pop(at('t_03', 0.7), 0.5)} glow={M.mint} s={0.9} />
      <div style={{display: 'none'}}>{t}{ramp(0)}</div>
    </AbsoluteFill>
  );
};
export const E03: React.FC = () => { // t_04 4 weeks later worry time fell
  const {at, ramp, pop} = useShot();
  const days = Math.round(ramp(at('t_04', 0.0), 1.4) * 28);
  const fall = ramp(at('t_04', 0.5), 1.0);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #142a40, #05060f 75%)'}}>
      {Array.from({length: 28}).map((_, i) => <div key={i} style={{position: 'absolute', left: 220 + (i % 7) * 100, top: 280 + Math.floor(i / 7) * 100, width: 80, height: 80, borderRadius: 10, background: i < days ? M.mint : '#22304a', opacity: 0.9, fontFamily: heavy, fontWeight: 900, fontSize: 30, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>)}
      <Txt text="4 ആഴ്ച" x={570} y={150} size={64} col={M.mint} p={ramp(0.1)} />
      <div style={{position: 'absolute', left: 1220, top: 860 - 480 * (1 - fall * 0.4), width: 160, height: 480 * (1 - fall * 0.4), background: M.red, borderRadius: '10px 10px 0 0'}} />
      <Txt text="ടെൻഷനടിക്കുന്ന സമയം ↓" x={1300} y={900} size={46} p={pop(at('t_04', 0.5))} />
    </AbsoluteFill>
  );
};
export const E04: React.FC = () => { // t_05 many countries, honest: small effect
  const {t, at, ramp, pop} = useShot();
  const g = ramp(at('t_05', 0.45), 0.8);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #141a44, #05060f 75%)'}}>
      {Array.from({length: 7}).map((_, i) => { const a = (i / 7) * Math.PI * 2 + t * 0.15; return <div key={i} style={{position: 'absolute', left: 560 + Math.cos(a) * 280 - 14, top: 420 + Math.sin(a) * 160 - 14, width: 28, height: 28, borderRadius: 14, background: M.mint, opacity: pop(at('t_05', 0.02 + i * 0.04)), boxShadow: `0 0 20px ${M.mint}`}} />; })}
      <Txt text="പല രാജ്യങ്ങളിൽ" x={560} y={640} size={52} col={M.mint} p={ramp(at('t_05', 0.1))} />
      <Slab text="മാജിക്കല്ല" x={1380} y={300} size={80} col={M.cream} rot={-2} p={pop(at('t_05', 0.42))} />
      <div style={{position: 'absolute', left: 1180, top: 450, width: 400, height: 40, borderRadius: 20, background: '#22304a', opacity: g}}><div style={{width: `${30 * g}%`, height: '100%', borderRadius: 20, background: M.amber}} /></div>
      <Txt text="കുറവ്: ചെറുത്" x={1380} y={510} size={46} col={M.amber} p={g} />
      <Txt text="സ്ഥിരമായി ചെയ്താൽ വ്യത്യാസം" x={1380} y={660} size={46} col={M.cream} p={ramp(at('t_05', 0.75))} />
    </AbsoluteFill>
  );
};
export const E05: React.FC = () => { // t_06-t_07 three steps; 1 write
  const {at, ramp, pop} = useShot();
  const steps = ['1  എഴുതുക', '2  ചോദിക്കുക', '3  സമയം വെക്കുക'];
  const one = ramp(at('t_07', 0.0), 0.5);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #120c22, #2a1730)'}}>
      <AbsoluteFill style={{opacity: 1 - one}}>{steps.map((s, i) => <Slab key={i} text={s} x={W / 2} y={320 + i * 180} size={76} col={[M.amber, M.cream, M.mint][i]} rot={[-2, 1, -1][i]} p={pop(at('t_06', 0.1 + i * 0.25), 0.45)} from={[i % 2 ? 300 : -300, 0]} />)}</AbsoluteFill>
      <AbsoluteFill style={{opacity: one}}>
        <Notepad p={one} title="ഇന്നത്തെ ടെൻഷനുകൾ">
          <Line row={1} text="1. വീടിന്റെ ലോൺ" p={ramp(at('t_07', 0.45), 0.8)} />
          <Line row={2} text="2. അമ്മുവിന്റെ ഫീസ്" p={ramp(at('t_07', 0.62), 0.8)} />
          <Line row={3} text="3. കോൺട്രാക്ട്" p={ramp(at('t_07', 0.8), 0.8)} />
        </Notepad>
        <Tag n="1" label="എഴുതുക" col={M.amber} p={one} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const E06: React.FC = () => { // t_08 sleep lab
  const {t, at, ramp, pop} = useShot();
  const s1 = ramp(at('t_08', 0.6), 0.6), s2 = ramp(at('t_08', 0.85), 0.6);
  const bed = (x: number, lab: string, col: string, z: number) => (
    <>
      <div style={{position: 'absolute', left: x - 300, top: 560, width: 600, height: 70, borderRadius: 14, background: '#1c2a50'}} />
      <Lying x={x - 260} y={570} s={0.75} rim={col} />
      <svg width={W} height={H} style={{position: 'absolute'}}><path d={`M${x - 250} 520 C${x - 200} 380 ${x + 100} 360 ${x + 220} 300`} stroke={col} strokeWidth={3} fill="none" opacity={0.6} /><rect x={x + 200} y={260} width={90} height={70} rx={8} fill="#0b1020" stroke={col} strokeWidth={3} /></svg>
      <Label text={lab} x={x} y={760} col={col} size={42} p={pop(at('t_08', 0.15))} />
      <Txt text="Z z z" x={x} y={420 - z * 30} size={64} col={M.moon} p={z * (0.6 + 0.4 * Math.sin(t * 3))} />
    </>
  );
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #070b20, #121a3a)'}}>
      {bed(520, 'നാളെ ചെയ്യാനുള്ളത്', M.mint, s1)}
      {bed(1400, 'ഇന്നലെ ചെയ്തത്', M.grey, s2)}
      <Txt text="സ്ലീപ്പ് ലാബ് പഠനം · 5 മിനിറ്റ് എഴുത്ത്" x={W / 2} y={120} size={50} p={ramp(0.1)} />
      <Slab text="വേഗത്തിൽ ഉറങ്ങി" x={520} y={900} size={58} col={M.mint} p={pop(at('t_08', 0.72))} />
    </AbsoluteFill>
  );
};
export const E07: React.FC = () => { // t_09-t_10 the question, step or circle
  const {at, ramp, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #120c22, #2a1730)'}}>
      <Notepad title="ഇന്നത്തെ ടെൻഷനുകൾ">
        <Line row={1} text="1. വീടിന്റെ ലോൺ" p={1} />
        <Line row={2} text="2. അമ്മുവിന്റെ ഫീസ്" p={1} />
        <Line row={3} text="3. കോൺട്രാക്ട്" p={1} />
        <Line row={1} x={560} text="→ സ്റ്റെപ്പ്" col="#1f9a62" p={ramp(at('t_10', 0.1), 0.6)} />
        <Ring x={105} y={282} w={360} h={84} p={ramp(at('t_10', 0.45), 0.8)} />
        <Line row={6} text="നാളെ എന്തെങ്കിലും ചെയ്യാൻ പറ്റുമോ?" col="#7a4a2a" size={44} p={ramp(at('t_09', 0.35), 1.0)} />
      </Notepad>
      <Tag n="2" label="ചോദിക്കുക" col={M.cream} p={pop(at('t_09', 0))} />
      <Label text="പറ്റും → സ്റ്റെപ്പ്" x={1640} y={420} col={M.mint} size={40} p={pop(at('t_10', 0.1))} />
      <Label text="പറ്റില്ല → വട്ടം" x={1640} y={540} col={M.red} size={40} p={pop(at('t_10', 0.45))} />
    </AbsoluteFill>
  );
};
export const E08: React.FC = () => { // t_11 6 pm slot
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Verandah t={t} day zoom={1.04}><Figure x={960} rim={M.amber} female /></Verandah>
      <Tag n="3" label="സമയം വെക്കുക" col={M.mint} p={pop(at('t_11', 0))} />
      <Clock time="6:00 PM" place="15 മിനിറ്റ്" x={W / 2} y={170} col={M.cream} p={ramp(at('t_11', 0.3))} />
      <Slab text="ഉറങ്ങുന്ന സമയത്ത് വേണ്ട" x={W / 2} y={940} size={56} col={M.red} rot={-1.5} p={pop(at('t_11', 0.75))} />
    </AbsoluteFill>
  );
};
export const E09: React.FC = () => { // t_12 night line
  const {t, at, ramp, pop} = useShot();
  const go = ramp(at('t_12', 0.6), 1.0);
  return (
    <AbsoluteFill>
      <TopDown t={t + 60} zoom={1.12} fan={1.4}>
        <Slip text="കോൺട്രാക്ട്?" x={lerp(960, 1700, go)} y={lerp(420, 120, go)} s={1 - go * 0.6} op={1 - go * 0.7} p={pop(0.2)} />
      </TopDown>
      <Slab text="ഇത് എഴുതിവെച്ചിട്ടുണ്ട്." x={W / 2} y={760} size={66} col={M.cream} p={pop(at('t_12', 0.45))} />
      <Slab text="നാളെ 6 മണിക്ക് നോക്കാം" x={W / 2} y={900} size={72} col={M.mint} rot={-2} p={pop(at('t_12', 0.7))} />
    </AbsoluteFill>
  );
};

/* ================= PRACTICE ================= */
export const CH3: React.FC = () => { const {at} = useShot(); return <Chapter n="3" title="ഇപ്പോൾ തന്നെ ചെയ്തുനോക്കാം" sub="ഒരു പേപ്പറും പേനയും" col={M.amber} at0={at('p_01')} />; };
const YourPad: React.FC<{children?: React.ReactNode; title?: string}> = ({children, title = 'എന്റെ ലിസ്റ്റ്'}) => (
  <Notepad x={600} w={900} title={title}>
    <Line row={1} text="1." p={1} col="#9fb4d8" /><Line row={2} text="2." p={1} col="#9fb4d8" /><Line row={3} text="3." p={1} col="#9fb4d8" />
    {children}
  </Notepad>
);
export const F01: React.FC = () => { // p_02 write 3 things + countdown during long gap
  const {t, at, pop} = useShot();
  const pen = Math.sin(t * 6) * 10;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #120c22, #2a1730)'}}>
      <YourPad />
      <svg width={W} height={H} style={{position: 'absolute'}}><g transform={`translate(${760 + pen * 3} ${420 + pen}) rotate(35)`}><rect x={0} y={0} width={26} height={260} rx={8} fill="#2a5aa8" /><path d="M0 260 L13 300 L26 260 Z" fill="#f6ecd6" /></g></svg>
      <Slab text="മനസ്സിനെ അലട്ടുന്ന 3 കാര്യങ്ങൾ" x={1490} y={260} size={44} col={M.amber} p={pop(at('p_02', 0.05))} />
      <Label text="വേണമെങ്കിൽ പോസ് ചെയ്യാം" x={1480} y={400} col={M.cream} size={40} p={pop(at('p_02', 0.7))} />
      <Countdown x={1480} y={640} t={t} t0={at('p_02', 1) + 0.1} secs={8} />
    </AbsoluteFill>
  );
};
export const F02: React.FC = () => { // p_03 Bindu's list
  const {at, ramp} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1020, #2a1730)'}}>
      <Notepad x={960} title="ബിന്ദുവിന്റെ ലിസ്റ്റ്" rot={1}>
        <Line row={1} text="1. വീടിന്റെ ലോൺ" p={ramp(at('p_03', 0.3), 0.6)} />
        <Line row={2} text="2. അമ്മുവിന്റെ ഫീസ്" p={ramp(at('p_03', 0.55), 0.6)} />
        <Line row={3} text="3. സുരേഷേട്ടന്റെ കോൺട്രാക്ട്" p={ramp(at('p_03', 0.75), 0.6)} />
      </Notepad>
    </AbsoluteFill>
  );
};
export const F03: React.FC = () => { // p_04-p_07 question, then sort Bindu's list
  const {t, at, ramp, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1020, #2a1730)'}}>
      <Notepad x={820} title="ബിന്ദുവിന്റെ ലിസ്റ്റ്" rot={1} w={1180}>
        <Line row={1} text="1. വീടിന്റെ ലോൺ" p={1} />
        <Line row={2} text="2. അമ്മുവിന്റെ ഫീസ്" p={1} />
        <Line row={3} text="3. സുരേഷേട്ടന്റെ കോൺട്രാക്ട്" p={1} />
        <Line row={1} x={560} text="→ നാളെ ബാങ്കിൽ വിളിക്കുക" col="#1f9a62" size={40} p={ramp(at('p_05', 0.3), 1.0)} />
        <Tick x={1050} y={215} p={ramp(at('p_05', 0.85), 0.4)} />
        <Line row={2} x={600} text="→ ഞായർ: സുരേഷേട്ടനോട്" col="#1f9a62" size={40} p={ramp(at('p_06', 0.4), 1.0)} />
        <Tick x={1050} y={285} p={ramp(at('p_06', 0.85), 0.4)} />
        <Ring x={105} y={282} w={700} h={84} p={ramp(at('p_07', 0.45), 0.8)} />
        <Line row={4} x={260} text="→ നാളെ 6:00 PM" col="#d0342c" size={44} p={ramp(at('p_07', 0.7), 0.6)} />
      </Notepad>
      <Slab text="നാളെ ചെയ്യാൻ പറ്റുമോ?" x={W / 2} y={110} size={60} col={M.cream} p={pop(at('p_04', 0.3)) * (1 - ramp(at('p_05', 0), 0.4))} />
      <Countdown x={1660} y={540} t={t} t0={at('p_04', 1) + 0.1} secs={5} />
    </AbsoluteFill>
  );
};
export const F04: React.FC = () => { // p_08 your turn: step or circle + time
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #120c22, #2a1730)'}}>
      <YourPad>
        <Line row={1} x={420} text="→ സ്റ്റെപ്പ്" col="#1f9a62" size={42} p={1} />
        <Ring x={105} y={212} w={120} h={84} p={1} />
        <Line row={2} x={420} text="→ നാളെ 6:00" col="#d0342c" size={42} p={1} />
      </YourPad>
      <Slab text="നിങ്ങളുടെ ഊഴം" x={1480} y={260} size={62} col={M.amber} p={pop(at('p_08', 0.05))} />
      <Countdown x={1480} y={560} t={t} t0={at('p_08', 1) + 0.1} secs={6} />
    </AbsoluteFill>
  );
};
export const F05: React.FC = () => { // p_09 fold it away
  const {t, at, ramp} = useShot();
  const fold = ramp(at('p_09', 0.15), 1.2);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #120c22, #2a1730)'}}>
      <Notepad x={960 + fold * 500} y={560 + fold * 200} fold={fold} title="എന്റെ ലിസ്റ്റ്" />
      <Txt text="ഇന്നത്തേക്ക് ഇത്രയും മതി" x={W / 2} y={460} size={72} col={M.cream} p={ramp(at('p_09', 0.55))} />
      <div style={{display: 'none'}}>{t}</div>
    </AbsoluteFill>
  );
};

/* ================= END ================= */
export const G01: React.FC = () => { // e_01-e_02 next evening, verandah, 6 pm
  const {t, at, pop, ramp} = useShot();
  return (
    <AbsoluteFill>
      <Verandah t={t} day zoom={1.02 + t * 0.005}><Figure x={900} rim={M.amber} female armUp /><div style={{position: 'absolute', left: 1020, top: 330, width: 90, height: 120, background: M.paper, transform: 'rotate(10deg)', boxShadow: '0 0 30px #ffcf7a88'}} /></Verandah>
      <Clock time="6:00 PM" place="പിറ്റേന്ന്" x={1500} y={160} col={M.cream} p={ramp(0.2)} />
      <Label text="✓ ബാങ്കിൽ വിളിച്ചു" x={460} y={250} col={M.mint} size={44} p={pop(at('e_02', 0.1))} />
      <Label text="ബാക്കി: ഒരു വട്ടം മാത്രം" x={460} y={370} col={M.red} size={44} p={pop(at('e_02', 0.55))} />
    </AbsoluteFill>
  );
};
export const G02: React.FC = () => { // e_03 15 minutes, plan B, fold
  const {at, ramp} = useShot();
  const fold = ramp(at('e_03', 0.8), 1.0);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #3a1a10, #7a3a18)'}}>
      <Notepad x={900 + fold * 400} title="ബിന്ദുവിന്റെ ലിസ്റ്റ്" rot={1} fold={fold} w={1180}>
        <Line row={1} text="1. വീടിന്റെ ലോൺ  ✓" p={1} col="#6a7a8a" />
        <Line row={2} text="2. അമ്മുവിന്റെ ഫീസ്  ✓" p={1} col="#6a7a8a" />
        <Line row={3} text="3. സുരേഷേട്ടന്റെ കോൺട്രാക്ട്" p={1} />
        <Ring x={105} y={282} w={700} h={84} p={1} />
        <Line row={5} text="പ്ലാൻ ബി:" col="#d0342c" p={ramp(at('e_03', 0.4), 0.5)} />
        <Line row={6} x={170} text="ചെലവ് ചുരുക്കാം, ഒരു വർഷത്തെ കരുതൽ" size={44} p={ramp(at('e_03', 0.5), 1.2)} />
        <Line row={7} x={170} text="അർജുന് ഒരു താൽക്കാലിക ജോലി" size={44} p={ramp(at('e_03', 0.62), 1.2)} />
      </Notepad>
      <Txt text="15 മിനിറ്റ്" x={1600} y={110} size={72} col={M.cream} p={ramp(at('e_03', 0.1))} />
    </AbsoluteFill>
  );
};
export const G03: React.FC = () => { // e_04 that night: "tomorrow 6"
  const {t, at, ramp, pop} = useShot();
  const go = ramp(at('e_04', 0.6), 1.1);
  return (
    <AbsoluteFill>
      <TopDown t={t + 90} zoom={1.1} fan={1.6}>
        <Slip text="കോൺട്രാക്ട്?" x={lerp(960, 1720, go)} y={lerp(380, 100, go)} s={1 - go * 0.6} op={1 - go * 0.8} p={pop(at('e_04', 0.1))} />
      </TopDown>
      <Slab text="ഇത് നാളെ ആറ് മണിക്ക്" x={W / 2} y={880} size={80} col={M.mint} rot={-2} p={pop(at('e_04', 0.55))} />
    </AbsoluteFill>
  );
};
export const G04: React.FC = () => { // e_05 practice nights: fewer slips each night
  const {t, at, pop} = useShot();
  const nights = [6, 4, 2];
  return (
    <AbsoluteFill style={{background: '#04060f'}}>
      {nights.map((n, k) => (
        <div key={k} style={{position: 'absolute', left: 40 + k * 627, top: 210, width: 600, height: 560, overflow: 'hidden', borderRadius: 16, opacity: pop(at('e_05', k * 0.25), 0.5), border: `3px solid ${M.moon}44`}}>
          <div style={{position: 'absolute', left: -660, top: -260, transform: 'scale(0.62)', transformOrigin: '960px 540px', width: W, height: H}}>
            <TopDown t={t + k * 7} zoom={1.1}><Orbit items={WORRIES.slice(0, n)} cx={960} cy={420} rx={380} ry={200} t={t + k} speed={0.5} s={1.1} /></TopDown>
          </div>
          <Txt text={`രാത്രി ${k + 1}`} x={300} y={470} size={46} col={M.cream} p={1} />
        </div>))}
      <Txt text="ചിന്ത വരും. ശാന്തമായി നാളത്തേക്ക് മാറ്റുക." x={W / 2} y={860} size={56} col={M.amber} p={pop(at('e_05', 0.6))} />
    </AbsoluteFill>
  );
};
export const G05: React.FC = () => { // e_06 moral
  const {t, at, pop} = useShot();
  return (
    <AbsoluteFill>
      <Bedroom t={t} fan={1.2} clock={[11, 0]} zoom={1.06}><Lying x={700} y={770} s={1.05} /></Bedroom>
      <Slab text="ചിന്ത വരുന്നത് നിർത്താൻ പറ്റില്ല" x={W / 2} y={330} size={66} col={M.cream} rot={-1.5} p={pop(at('e_06', 0.05))} />
      <Slab text="എപ്പോൾ എന്ന് നമുക്ക് തീരുമാനിക്കാം" x={W / 2} y={490} size={72} col={M.mint} rot={1.5} p={pop(at('e_06', 0.5))} />
    </AbsoluteFill>
  );
};
export const G06: React.FC = () => { // e_07-e_08 safety + Tele-MANAS
  const {at, ramp, pop} = useShot();
  const tm = ramp(at('e_08', 0.0), 0.6);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1a2a4a, #05060f 75%)'}}>
      <AbsoluteFill style={{opacity: 1 - tm}}>
        <Txt text="2 ആഴ്ചയിലധികം ഉറക്കമില്ലെങ്കിൽ" x={W / 2} y={300} size={66} p={ramp(at('e_07', 0.05))} />
        <Txt text="പകൽ ഒന്നും ചെയ്യാൻ പറ്റുന്നില്ലെങ്കിൽ" x={W / 2} y={420} size={66} p={ramp(at('e_07', 0.35))} />
        <Slab text="ഡോക്ടർ / സൈക്കോളജിസ്റ്റ്" x={W / 2} y={640} size={76} col={M.cream} p={pop(at('e_07', 0.7))} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: tm}}>
        <Txt text="ടെലി മനസ്സ് · സൗജന്യം" x={W / 2} y={300} size={60} col={M.mint} p={1} />
        <Txt text="14416" x={W / 2} y={420} size={200} col={M.cream} p={pop(at('e_08', 0.3))} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const G07: React.FC = () => { // e_09 comment prompt + end screen space
  const {t, at, ramp, pop} = useShot();
  const es = ramp(at('e_09', 1) + 0.6, 0.8);
  return (
    <AbsoluteFill>
      <Bedroom t={t} fan={1.0} clock={[11, 5]} dim={0.3 + es * 0.4} zoom={1.03}><BinduInBed /></Bedroom>
      <AbsoluteFill style={{opacity: 1 - es}}>
        <Slab text="ഇന്ന് രാത്രി ചെയ്തുനോക്കൂ" x={W / 2} y={330} size={72} col={M.amber} p={pop(at('e_09', 0.05))} />
        <Slab text="വട്ടമിട്ടത് ഏത്? കമന്റിൽ" x={W / 2} y={490} size={64} col={M.cream} rot={-1.5} p={pop(at('e_09', 0.45))} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: es}}>
        <Txt text="മനസ്സിന്റെ ടൂൾകിറ്റ്" x={W / 2} y={110} size={70} col={M.cream} p={1} />
        <Txt text="Tele-MANAS 14416" x={W / 2} y={960} size={40} col={M.mint} p={1} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
