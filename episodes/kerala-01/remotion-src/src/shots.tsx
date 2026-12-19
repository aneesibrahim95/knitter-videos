import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {W, H, Figure, Txt, Tag, Example, Chapter, Slab, useShot, clamp, lerp, rnd, heavy, INK} from './k';
import {Split, Phone, CallLine, Label, Person} from './zones';
import {C, Sky, Palm, KHouse, MiniHouse, Cutaway, Elder, Hostel, Meter, Switch, ROOMS, BEDS4} from './hs';

const Zoom: React.FC<{z0?: number; z1?: number; dur?: number; ox?: string; px?: number; children: React.ReactNode}> = ({z0 = 1, z1 = 1.08, dur = 10, ox = '50% 55%', px = 0, children}) => {
  const {t} = useShot(); const u = Math.min(1, t / dur);
  return <AbsoluteFill style={{transform: `translateX(${px * u}px) scale(${lerp(z0, z1, u)})`, transformOrigin: ox}}>{children}</AbsoluteFill>;
};
const BG: React.FC<{col?: string; children?: React.ReactNode}> = ({col = '#1d2244', children}) => <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, ${col}, #05070f 75%)`}}>{children}</AbsoluteFill>;
const Night: React.FC<{children?: React.ReactNode}> = ({children}) => <AbsoluteFill style={{background: 'linear-gradient(180deg,#050816,#0c1430 70%,#1b1f45)'}}>{children}</AbsoluteFill>;
const lightsOf = (ids: string[], v = 1) => Object.fromEntries(ids.map((i) => [i, v]));
const ALL = Object.keys(ROOMS);
const roomFig = (id: string, dx = 0.5, s = 0.42, female = false, rim: string = C.warm, key?: string) => { const r = ROOMS[id];
  return <Figure key={key ?? id + dx} x={r.x + r.w * dx} y={r.y + r.h - 6} s={s} rim={rim} female={female} />; };
const leelaIn = (id: string, dx = 0.35, s = 0.44, op = 1) => { const r = ROOMS[id]; return <Elder x={r.x + r.w * dx} y={r.y + r.h - 6} s={s} op={op} />; };
const Street: React.FC<{t: number; on?: (i: number) => number; children?: React.ReactNode}> = ({t, on = () => 0, children}) => (
  <Sky t={t} ground={860}>
    {Array.from({length: 9}).map((_, i) => <MiniHouse key={i} x={110 + i * 215} y={860 - (i % 2) * 10} s={1.1} tall={i % 3 !== 1} on={on(i)} />)}
    <Palm x={420} y={880} s={0.9} t={t} /><Palm x={1500} y={880} s={1.05} t={t} seed={3} />
    {children}
  </Sky>
);
const London: React.FC<{t: number; children?: React.ReactNode; col?: string}> = ({t, children, col = C.cold}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#040a18,#0b1a34 70%,#14284a)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 16}).map((_, i) => { const bw = 90 + rnd(i) * 80, bh = 200 + rnd(i + 5) * 380, x = i * 125 - 20;
        return <g key={i}><rect x={x} y={900 - bh} width={bw} height={bh} fill="#08101f" />{Array.from({length: 10}).map((_, j) => rnd(i * 30 + j) > 0.6 && <rect key={j} x={x + 14 + (j % 3) * 26} y={920 - bh + Math.floor(j / 3) * 40} width={12} height={16} fill={col} opacity={0.5} />)}</g>; })}
      {Array.from({length: 40}).map((_, i) => <line key={i} x1={rnd(i) * W} y1={((rnd(i + 3) * H + t * 500) % H)} x2={rnd(i) * W - 8} y2={((rnd(i + 3) * H + t * 500) % H) + 30} stroke="#9ab" strokeWidth={2} opacity={0.35} />)}
      <rect x={0} y={900} width={W} height={180} fill="#03060e" />
    </svg>
    {children}
  </AbsoluteFill>
);
const Blueprint: React.FC<{draw: number; names?: (string | null)[]; np?: number[]; children?: React.ReactNode}> = ({draw, names = [], np = [], children}) => {
  const ids = ['u1', 'u2', 'uh', 'u3', 'g1', 'lv', 'dn', 'g2', 'kt'];
  return (
    <AbsoluteFill style={{background: '#0d2a4a'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 40}).map((_, i) => <line key={i} x1={i * 50} y1={0} x2={i * 50} y2={H} stroke="#2a5080" strokeWidth={1} opacity={0.5} />)}
        {Array.from({length: 22}).map((_, i) => <line key={i} x1={0} y1={i * 50} x2={W} y2={i * 50} stroke="#2a5080" strokeWidth={1} opacity={0.5} />)}
        {ids.map((id, i) => { const r = ROOMS[id]; const per = 2 * (r.w + r.h); const q = interpolate(draw * 9, [i, i + 1.5], [0, 1], clamp);
          return <rect key={id} x={r.x} y={r.y} width={r.w} height={r.h} fill="none" stroke="#dff0ff" strokeWidth={6} strokeDasharray={per} strokeDashoffset={per * (1 - q)} />; })}
      </svg>
      {ids.map((id, i) => { const r = ROOMS[id]; const n = names[i]; const p = np[i] ?? 0; if (!n || p <= 0) return null;
        return <div key={id} style={{position: 'absolute', left: r.x, top: r.y + r.h / 2 - 40, width: r.w, textAlign: 'center', fontFamily: '"Manjari", sans-serif', fontWeight: 700, fontSize: n === '?' ? 90 : 54, color: n === '?' ? C.red : '#fff8e0', opacity: p, transform: `rotate(-3deg) scale(${0.8 + 0.2 * p})`}}>{n}</div>; })}
      {children}
    </AbsoluteFill>
  );
};
const Big: React.FC<{n: string; sub?: string; y?: number; col?: string; p?: number; ps?: number}> = ({n, sub, y = 380, col = C.warm, p = 1, ps = 1}) => (
  <>
    <div style={{position: 'absolute', left: 0, width: W, top: y, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 190, color: col, opacity: p, transform: `scale(${0.8 + 0.2 * p})`, textShadow: `0 0 60px ${col}88`}}>{n}</div>
    {sub && <Txt text={sub} x={W / 2} y={y + 250} size={52} col={C.cream} p={ps} />}
  </>
);

// ---------------- HOOK
export const A01: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Zoom z0={1} z1={1.12} dur={6} ox="50% 80%"><Street t={t}><KHouse x={960} y={1040} s={0.9} /></Street></Zoom>
    <Slab text="വലിയ വീട്. ആരുമില്ല." x={W / 2} y={150} size={92} col={C.cream} p={pop(at('h_01', 0.35), 0.5)} from={[0, -200]} /></AbsoluteFill>); };
export const A02: React.FC = () => { const {t, at, ramp, pop} = useShot(); const l = ramp(at('h_02', 0.6), 0.4);
  return (<AbsoluteFill><Zoom z0={1.05} z1={1.15}><Sky t={t} ground={950}><Palm x={260} y={960} t={t} s={1.2} /><Palm x={1700} y={960} t={t} s={1.1} seed={2} />
    <KHouse x={960} y={980} s={1.25} lit={[0, 0, 0, l, 0, 0, 0]} /><Elder x={960 - 410 * 1.25 + 160} y={980 - 120} s={0.2} op={l} /></Sky></Zoom>
    <Label text="കൊട്ടാരം പോലെ" x={W / 2} y={120} col={C.cream} p={pop(at('h_02', 0.05))} />
    <Label text="ഉള്ളിൽ ഒരാൾ മാത്രം" x={W / 2} y={215} col={C.warm} p={pop(at('h_02', 0.7))} /></AbsoluteFill>); };
export const A03: React.FC = () => { const {at, pop, ramp} = useShot();
  return (<BG><Zoom z0={1} z1={1.05}><KHouse x={960} y={760} s={0.8} lit={[0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6]} /></Zoom>
    <Slab text="വലിയ വീട് = സന്തോഷം?" x={W / 2} y={880} size={90} col={C.warm} p={pop(0.2)} strike={ramp(at('h_03', 0.62), 0.5)} />
    <Label text="സൈക്കോളജി പറയുന്നത് മറ്റൊന്ന്" x={W / 2} y={140} col={C.mint} p={pop(at('h_03', 0.68))} /></BG>); };
export const A04: React.FC = () => { const {t, at, pop} = useShot();
  const Q = ['എന്തിന് ഇത്ര വലിയ വീട്?', 'ബാക്കിയാവുന്നവർക്ക് എന്ത്?', 'നമുക്ക് എന്ത് ചെയ്യാം?'];
  const fr = [0.02, 0.3, 0.58];
  return (<AbsoluteFill><Zoom z0={1.1} z1={1.0}><Street t={t}><KHouse x={960} y={1040} s={0.9} /></Street></Zoom><AbsoluteFill style={{background: 'rgba(3,5,12,0.6)'}} />
    {Q.map((q, i) => <Slab key={i} text={`${i + 1}. ${q}`} x={W / 2} y={300 + i * 170} size={70} col={[C.warm, C.cream, C.mint][i]} p={pop(at('h_04', fr[i]))} from={[-300, 0]} rot={i % 2 ? 1.5 : -1.5} />)}</AbsoluteFill>); };

// ---------------- SCALE
export const CH1: React.FC = () => { const {at} = useShot(); return <Chapter n="1" title="എത്ര വീടുകൾ?" sub="കണക്കുകൾ" col={C.warm} at0={at('k_01')} />; };
const Grid: React.FC<{dark: (i: number) => number; hi?: (i: number) => number; z?: number}> = ({dark, hi = () => 0, z = 1}) => (
  <AbsoluteFill style={{transform: `scale(${z})`}}>
    {Array.from({length: 66}).map((_, i) => { const c = i % 11, r = Math.floor(i / 11); const x = 160 + c * 160, y = 390 + r * 100 + (c % 2) * 14;
      const d = dark(i); const h = hi(i);
      return <div key={i}><MiniHouse x={x} y={y} s={0.62} on={1 - d} tall={rnd(i) > 0.55} />{h > 0 && <div style={{position: 'absolute', left: x - 70, top: y - 112, width: 140, height: 116, border: `4px solid ${C.red}`, borderRadius: 10, opacity: h}} />}</div>; })}
  </AbsoluteFill>
);
export const A05: React.FC = () => { const {at, ramp, pop} = useShot(); const p = ramp(at('k_02', 0.2), 2.2);
  const n = (interpolate(ramp(at('k_02', 0.55), 1.0), [0, 1], [0, 12])).toFixed(0);
  return (<Night><Grid dark={(i) => (i % 9 === 4 ? p : 0)} hi={(i) => (i % 9 === 4 ? p * 0.6 : 0)} />
    <Big n={`${n} ലക്ഷം`} y={60} p={pop(at('k_02', 0.5))} />
    <Txt text="ആൾത്താമസമില്ലാത്ത വീടുകൾ · സെൻസസ് 2011" x={W / 2} y={970} size={44} col={C.cream} p={ramp(at('k_02', 0.6))} /></Night>); };
export const A06: React.FC = () => { const {at, ramp, pop} = useShot(); const h = ramp(at('k_03', 0.15), 0.8);
  const big = (i: number) => i % 9 === 4 && i % 2 === 0; const fut = ramp(at('k_03', 0.6), 1.5);
  return (<Night><Zoom z0={1} z1={1.06}><Grid dark={(i) => (i % 9 === 4 ? 1 : i % 13 === 7 ? fut : 0)} hi={(i) => (big(i) ? h : 0)} /></Zoom>
    <Label text="3 ലക്ഷത്തിലധികം: 4+ മുറി" x={W / 2} y={150} col={C.red} size={58} p={pop(at('k_03', 0.2))} />
    <Label text="ഇന്ന്: ഇതിലും കൂടുതൽ?" x={W / 2} y={960} col={C.cream} p={pop(at('k_03', 0.62))} /></Night>); };
export const A07: React.FC = () => { const {at, ramp, pop} = useShot(); const p = ramp(at('k_04', 0.5), 0.6);
  return (<BG col="#20203e"><Zoom z0={1} z1={1.05}>
    {Array.from({length: 10}).map((_, i) => <MiniHouse key={i} x={190 + i * 172} y={640} s={0.9} on={i === 6 ? 1 : 0.55} />)}
    {[0, 1].map((k) => <Person key={k} x={190 + 6 * 172 - 25 + k * 50} y={760} s={0.9} col={C.cream} op={p} />)}
    <div style={{position: 'absolute', left: 190 + 6 * 172 - 95, top: 470, width: 190, height: 320, border: `5px solid ${C.warm}`, borderRadius: 14, opacity: p}} /></Zoom>
    <Big n="10 വീട്ടിൽ 1" y={130} col={C.warm} p={pop(at('k_04', 0.55))} />
    <Txt text="പ്രായമായവർ മാത്രം · കേരള മൈഗ്രേഷൻ സർവേ 2023" x={W / 2} y={860} size={44} p={ramp(at('k_04', 0.65))} /></BG>); };
export const A08: React.FC = () => { const {at, pop, ramp} = useShot();
  return (<BG col="#2a1e3a"><Zoom z0={1.04} z1={1}>
    {Array.from({length: 7}).map((_, i) => <MiniHouse key={i} x={360 + i * 200} y={660} s={1} on={i === 3 ? 1 : 0.5} />)}
    <div style={{position: 'absolute', left: 360 + 3 * 200 - 100, top: 470, width: 200, height: 210, border: `5px solid ${C.warm}`, borderRadius: 14, opacity: ramp(at('k_05', 0.5))}} /></Zoom>
    <Label text="പത്തനംതിട്ട" x={W / 2} y={200} col={C.cream} size={64} p={pop(at('k_05', 0.05))} />
    <Big n="7 വീട്ടിൽ 1" y={720} col={C.warm} p={pop(at('k_05', 0.45))} /></BG>); };
export const A09: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Split split={0.5}
    L={<London t={t}><Figure x={860} rim={C.cold} /><Figure x={1080} rim={C.cold} female /></London>}
    R={<Sky t={t} ground={920}><KHouse x={960} y={960} s={1.1} lit={[0, 0, 0, 0.8, 0, 0, 0]} /><Elder x={720} y={960} s={0.62} /></Sky>} />
    <Label text="മക്കൾ പുറത്ത്" x={480} y={120} col={C.cold} p={pop(at('k_06', 0.02))} />
    <Label text="മാതാപിതാക്കൾ നാട്ടിൽ" x={1440} y={120} col={C.warm} p={pop(at('k_06', 0.2))} />
    <Label text="ഇടയിൽ ഒരു വലിയ വീട്" x={W / 2} y={980} col={C.cream} p={pop(at('k_06', 0.42))} /></AbsoluteFill>); };

// ---------------- STORY
export const A10: React.FC = () => { const {t, at, ramp, pop} = useShot();
  return (<AbsoluteFill><Zoom z0={1} z1={1.1} ox="35% 70%"><Sky t={t} ground={950} tint="#3a2440"><Palm x={1650} y={960} t={t} s={1.2} />
    <KHouse x={1150} y={960} s={1.15} lit={[0, 0, 0, 0.7, 0, 0, 0]} /><Elder x={520} y={960} s={1.05} /></Sky></Zoom>
    <Example p={ramp(0.1)} />
    <Label text="ലീല ടീച്ചർ, 74" x={520} y={180} col={C.warm} size={60} p={pop(at('s_02', 0.1))} />
    <Label text="ഭർത്താവ് മരിച്ചിട്ട് 3 വർഷം" x={520} y={280} col={C.cream} size={44} p={pop(at('s_02', 0.6))} /></AbsoluteFill>); };
export const A11: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Split split={0.5} L={<London t={t}><Figure x={960} rim={C.cold} armUp /><Phone x={960 + 136} y={900 - 586} /></London>}
    R={<London t={t * 0.5} col={C.mint}><Figure x={960} rim={C.mint} female /></London>} />
    <Label text="അനൂപ് · ലണ്ടൻ" x={480} y={120} col={C.cold} p={pop(at('s_03', 0.05))} /><Label text="ദിവ്യ · കാനഡ" x={1440} y={120} col={C.mint} p={pop(at('s_03', 0.5))} /></AbsoluteFill>); };
export const A12: React.FC = () => { const {at, ramp, pop} = useShot(); const d = ramp(at('s_04', 0.1), Math.max(1, at('s_04', 0.6) - at('s_04', 0.1)));
  return (<Blueprint draw={d}><Label text="12 വർഷം മുമ്പ്" x={W / 2} y={110} col={C.cream} p={pop(at('s_04', 0.02))} />
    {['2 നില', '9 മുറി', '5 ബെഡ്റൂം'].map((s, i) => <Slab key={i} text={s} x={560 + i * 400} y={950} size={64} col={[C.cream, C.warm, C.mint][i]} p={pop(at('s_04', 0.6 + i * 0.12))} />)}</Blueprint>); };
export const A13: React.FC = () => { const {t, at, pop, ramp} = useShot(); const p = ramp(at('s_05', 0.2), 1.2);
  return (<Night><Zoom z0={1.0} z1={1.05}><Cutaway t={t} lights={lightsOf(ALL, p)} />
    <AbsoluteFill style={{opacity: p * 0.85}}>{roomFig('u1', 0.45, 0.4)}{roomFig('u2', 0.55, 0.4, true)}{roomFig('u3', 0.4, 0.4)}{roomFig('u3', 0.65, 0.26, true, C.warm, 'kid')}{roomFig('g2', 0.5, 0.4, true)}{roomFig('lv', 0.3, 0.42)}{leelaIn('g1')}</AbsoluteFill></Zoom>
    <Label text="എല്ലാവർക്കും ഓരോ മുറി" x={W / 2} y={940} col={C.warm} p={pop(at('s_05', 0.35))} /></Night>); };
export const A14: React.FC = () => { const {at, pop, ramp} = useShot();
  return (<BG col="#2a2040"><Txt text="12 വർഷം" x={W / 2} y={170} size={80} p={ramp(0.1)} />
    {Array.from({length: 12}).map((_, i) => { const on = i === 2 || i === 7; const p = ramp(at('s_06', 0.1 + i * 0.04), 0.3); const hit = on ? ramp(at('s_06', 0.65), 0.4) : 0;
      return <div key={i} style={{position: 'absolute', left: 180 + i * 136, top: 420, width: 110, height: 150, borderRadius: 12, background: hit ? C.warm : '#151a30', border: `3px solid ${hit ? C.warm : '#3a4060'}`, opacity: p, boxShadow: hit ? `0 0 50px ${C.warm}` : 'none', fontFamily: heavy, fontWeight: 900, fontSize: 30, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{hit ? 'ഓണം' : ''}</div>; })}
    <Big n="2 ഓണം" y={660} col={C.warm} p={pop(at('s_06', 0.7))} /></BG>); };
export const A15: React.FC = () => { const {t, at, ramp, pop} = useShot(); const dust = ramp(at('s_07', 0.55), 1);
  return (<Night><Zoom z0={1.08} z1={1.0}><Cutaway t={t} lights={{g1: 1, kt: 0.8}} dust={{u1: dust, u2: dust, uh: dust, u3: dust}} />{leelaIn('g1', 0.4)}</Zoom>
    <Label text="ഒരു മുറി + അടുക്കള" x={W / 2} y={940} col={C.warm} p={pop(at('s_07', 0.15))} />
    <Label text="മുകളിലത്തെ നില: അടഞ്ഞുകിടക്കുന്നു" x={W / 2} y={120} col={C.cream} size={46} p={pop(at('s_07', 0.6))} /></Night>); };
export const A16: React.FC = () => { // s_08 THE lights (hero)
  const {t, at, ramp} = useShot();
  const L = BEDS4.map((_, i) => ramp(at('s_08', 0.55 + i * 0.1), 0.25));
  const lights = {g1: 1, kt: 0.4, ...Object.fromEntries(BEDS4.map((id, i) => [id, L[i]]))};
  const sx = interpolate(t, [0, at('s_08', 0.5)], [0, 1], clamp);
  return (<Night><Zoom z0={1.12} z1={1.0} dur={Math.max(3, at('s_08', 0.6))}><Cutaway t={t} lights={lights} />{leelaIn('g1', lerp(0.4, 0.85, sx))}</Zoom>
    {BEDS4.map((id, i) => <Switch key={id} x={ROOMS[id].x + ROOMS[id].w - 40} y={ROOMS[id].y + 110} on={L[i]} />)}
    <Label text="സന്ധ്യയ്ക്ക്, എല്ലാ ദിവസവും" x={W / 2} y={950} col={C.cream} p={ramp(at('s_08', 0.05))} /></Night>); };
export const A17: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Zoom z0={1.15} z1={1.0} ox="50% 60%"><Sky t={t} ground={940}><Palm x={250} y={960} t={t} s={1.2} /><Palm x={1720} y={960} t={t} s={1.1} seed={4} />
    <KHouse x={960} y={980} s={1.2} lit={[1, 1, 1, 0.7, 0, 1, 0]} /><Elder x={300} y={960} s={0.5} /></Sky></Zoom>
    <Slab text="ആളില്ലാത്ത പോലെ തോന്നരുതല്ലോ" x={W / 2} y={140} size={70} col={C.warm} p={pop(at('s_09', 0.35))} rot={-1.5} /></AbsoluteFill>); };

// ---------------- MIND
export const CH2: React.FC = () => { const {at} = useShot(); return <Chapter n="2" title="എന്തിനാണ് ഇത്ര വലിയ വീട്?" sub="മനസ്സിന്റെ ഒരു ട്രിക്ക്" col={C.mint} at0={at('m_01')} />; };
export const A18: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Zoom><London t={t}><Figure x={620} rim={C.cold} s={1.3} /><div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: 'radial-gradient(circle at 68% 62%, #ffc46b44, transparent 30%)'}} /><KHouse x={1250} y={830} s={0.55} lit={[1, 1, 1, 1, 1, 1, 1]} /></London></Zoom>
    <Label text="ഒരു പ്രവാസിയുടെ സ്വപ്നം" x={1250} y={300} col={C.warm} p={pop(at('m_02', 0.25))} />
    <Label text="മനസ്സിന്റെ ഒരു ട്രിക്ക്" x={W / 2} y={140} col={C.mint} p={pop(at('m_02', 0.72))} /></AbsoluteFill>); };
export const A19: React.FC = () => { const {t, at, pop} = useShot();
  return (<BG><Zoom z0={1.05} z1={1}><Hostel x={500} y={860} fancy /><Hostel x={1420} y={860} />
    {Array.from({length: 18}).map((_, i) => { const y = ((rnd(i) * 600 + t * 160 * (0.6 + rnd(i + 2))) % 700) + 150; return <div key={i} style={{position: 'absolute', left: 860 + rnd(i + 9) * 200, top: y, width: 50, height: 30, background: C.cream, opacity: 0.85, transform: `rotate(${t * 90 * (rnd(i) - 0.5) + i * 20}deg)`, borderRadius: 3}} />; })}</Zoom>
    <Label text="ഹാർവാർഡ് യൂണിവേഴ്സിറ്റി" x={W / 2} y={110} col={C.cream} p={pop(at('m_03', 0.05))} />
    <Label text="ഏത് ഹോസ്റ്റൽ? നറുക്കെടുപ്പ്" x={W / 2} y={970} col={C.gold} p={pop(at('m_03', 0.6))} /></BG>); };
export const A20: React.FC = () => { const {at, ramp, pop} = useShot(); const v = ramp(at('m_05', 0.1), 1.2);
  return (<BG><Hostel x={460} y={860} fancy /><Hostel x={1460} y={860} />
    <Meter x={860} y={840} v={0.15 + 0.78 * v} col={C.warm} /><Meter x={1060} y={840} v={0.15 + 0.05 * v} col={C.cold} />
    <Label text="നിങ്ങൾ എത്ര സന്തോഷിക്കും?" x={W / 2} y={140} col={C.cream} p={pop(at('m_04', 0.45))} />
    <Label text="പ്രതീക്ഷ" x={960} y={940} col={C.gold} p={pop(at('m_05', 0.2))} /></BG>); };
export const A21: React.FC = () => { const {at, ramp, pop} = useShot(); const v = ramp(at('m_06', 0.35), 1.2);
  return (<BG><Zoom z0={1} z1={1.06}><Hostel x={460} y={860} fancy /><Hostel x={1460} y={860} />
    <Meter x={860} y={840} v={lerp(0.93, 0.62, v)} col={C.warm} /><Meter x={1060} y={840} v={lerp(0.2, 0.6, v)} col={C.cold} /></Zoom>
    <Label text="ഒരു വർഷം കഴിഞ്ഞ്" x={W / 2} y={140} col={C.cream} p={pop(at('m_06', 0.02))} />
    <Slab text="വ്യത്യാസം ഏതാണ്ട് ഇല്ല" x={W / 2} y={960} size={66} col={C.mint} p={pop(at('m_06', 0.72))} /></BG>); };
export const A22: React.FC = () => { const {t, at, ramp, pop} = useShot(); const g = ramp(at('m_07', 0.45), 0.8);
  return (<BG col="#2a2440"><Zoom z0={1} z1={1.08}><Hostel x={960} y={700} />
    <div style={{position: 'absolute', left: 560, top: 640, width: 800, height: 380, background: `radial-gradient(ellipse at 50% 60%, ${C.warm}66, transparent 65%)`, opacity: g}} />
    {[0, 1, 2, 3, 4].map((i) => <Figure key={i} x={700 + i * 130} y={960} s={0.6 + (i % 2) * 0.05} rim={C.warm} female={i % 2 === 1} flip={i > 2} lean={Math.sin(t * 2 + i) * 2} />)}</Zoom>
    <Label text="കെട്ടിടമല്ല" x={W / 2} y={110} col={C.cream} p={pop(at('m_07', 0.05))} /><Label text="കൂട്ടുകാർ" x={W / 2} y={210} col={C.warm} size={64} p={pop(at('m_07', 0.5))} /></BG>); };
export const A23: React.FC = () => { const {at, pop} = useShot(); const chips = ['വലുപ്പം', 'മാർബിൾ', 'എത്ര ബെഡ്റൂം'];
  return (<BG><Zoom z0={1.1} z1={1}><KHouse x={960} y={840} s={0.95} lit={[0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]} /></Zoom>
    {chips.map((c, i) => <Slab key={i} text={c} x={[420, 1500, 960][i]} y={[330, 330, 960][i]} size={64} col={C.gold} p={pop(at('m_08', 0.6 + i * 0.13))} rot={[-4, 3, -1][i]} />)}
    <Label text="കണ്ണിൽ പെടുന്ന വ്യത്യാസങ്ങൾ" x={W / 2} y={110} col={C.cream} p={pop(at('m_08', 0.1))} /></BG>); };
export const A24: React.FC = () => { const {t, at, ramp, pop} = useShot(); const fadeP = ramp(at('m_09', 0.05), 1.5);
  return (<BG col="#202444"><KHouse x={960} y={720} s={0.75} lit={[0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Figure key={i} x={[240, 420, 1500, 1680, 330, 1590][i]} y={960} s={0.5} rim={lerp(1, 0, fadeP) > 0.5 ? C.warm : '#555b70'} op={lerp(1, 0.25, fadeP)} female={i % 2 === 0} lean={Math.sin(t + i) * 2} />)}
    <Label text="ആളുകളെ മറക്കും" x={W / 2} y={130} col={C.cream} p={pop(at('m_09', 0.15))} />
    <Slab text="ഇംപാക്ട് ബയസ്" x={W / 2} y={880} size={96} col={C.mint} p={pop(at('m_09', 0.78))} /></BG>); };
export const A25: React.FC = () => { const {at, pop, ramp} = useShot();
  const names = ['?', '?', null, '?', 'അമ്മ', null, null, '?', null];
  const np = names.map((_, i) => ramp(at('m_10', 0.5 + i * 0.04), 0.3));
  return (<Blueprint draw={1} names={names} np={np}><Label text="എണ്ണിയത് മുറികൾ" x={560} y={110} col={C.cream} p={pop(at('m_10', 0.05))} /><Label text="ആര് ഉറങ്ങും?" x={1400} y={110} col={C.red} p={pop(at('m_10', 0.55))} /></Blueprint>); };
export const A26: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Zoom z0={1} z1={1.08} ox="50% 70%"><Sky t={t} ground={950} tint="#3a2a44"><KHouse x={1080} y={960} s={1.05} lit={[1, 1, 1, 1, 1, 1, 1]} />
    {[0, 1, 2].map((i) => <Figure key={i} x={200 + i * 120} y={1010} s={0.55} rim={'#8a93a6'} flip female={i === 1} />)}</Sky></Zoom>
    <Slab text="ഞാൻ ജയിച്ചു" x={1080} y={180} size={80} col={C.gold} p={pop(at('m_11', 0.7))} rot={-2} />
    <Label text="നാട്ടുകാർ" x={320} y={420} col={C.cream} p={pop(at('m_11', 0.5))} /></AbsoluteFill>); };
export const A27: React.FC = () => { const {t, at, ramp, pop} = useShot(); const pl = ramp(0, 5);
  return (<AbsoluteFill><Sky t={t} ground={950} tint="#4a2a3a"><Palm x={300} y={960} t={t} s={1.1} /><KHouse x={1100} y={960} s={1.0} lit={[1, 1, 1, 1, 1, 1, 1]} />
    <svg width={W} height={H} style={{position: 'absolute'}}><g transform={`translate(${lerp(1900, -200, pl)},${lerp(160, 260, pl)}) rotate(-6)`}><path d="M0 20 L120 10 L160 20 L120 30 Z M60 14 L90 -30 L104 -30 L92 14 Z M60 26 L90 70 L104 70 L92 26 Z" fill="#c8d2e8" /></g></svg></Sky>
    <Label text="ഗൾഫ് പ്രവാസം" x={W / 2} y={110} col={C.cream} p={pop(at('m_12', 0.05))} />
    <Slab text="വിജയം = വീട്?" x={1100} y={300} size={80} col={C.gold} p={pop(at('m_12', 0.6))} /></AbsoluteFill>); };
const Glyph: React.FC<{k: 'house' | 'car' | 'ring' | 'phone'; x: number; y: number; p: number}> = ({k, x, y, p}) => (
  <svg width={220} height={180} viewBox="0 0 220 180" style={{position: 'absolute', left: x - 110, top: y - 90, opacity: p, transform: `scale(${0.6 + 0.4 * p})`}}>
    {k === 'house' && <><path d="M20 90 L110 20 L200 90 Z" fill={C.gold} /><rect x={45} y={90} width={130} height={80} fill={C.gold} /></>}
    {k === 'car' && <><path d="M15 120 L40 70 L170 70 L205 120 Z" fill={C.gold} /><rect x={10} y={110} width={200} height={34} rx={10} fill={C.gold} /><circle cx={55} cy={150} r={20} fill="#0b0f1e" /><circle cx={165} cy={150} r={20} fill="#0b0f1e" /></>}
    {k === 'ring' && <><circle cx={110} cy={110} r={55} fill="none" stroke={C.gold} strokeWidth={18} /><path d="M90 40 L110 15 L130 40 L110 60 Z" fill={C.cream} /></>}
    {k === 'phone' && <rect x={75} y={15} width={70} height={150} rx={12} fill={C.gold} />}
  </svg>
);
export const A28: React.FC = () => { const {at, pop} = useShot(); const ks: ('house' | 'car' | 'ring' | 'phone')[] = ['house', 'car', 'ring', 'phone'];
  return (<BG col="#2a2a1e"><Zoom z0={1} z1={1.05}>{ks.map((k, i) => <Glyph key={k} k={k} x={420 + i * 360} y={560} p={pop(at('m_13', 0.1 + i * 0.08))} />)}</Zoom>
    <Slab text="സ്റ്റാറ്റസ് സിഗ്നലിംഗ്" x={W / 2} y={250} size={92} col={C.gold} p={pop(at('m_13', 0.42))} />
    <Label text="എല്ലാ മനുഷ്യരും ചെയ്യും" x={W / 2} y={860} col={C.cream} p={pop(at('m_13', 0.75))} /></BG>); };
export const A29: React.FC = () => { const {t, at, pop, ramp} = useShot();
  return (<Night><Zoom z0={1.25} z1={1.15} ox="58% 40%"><Cutaway t={t} lights={{u2: ramp(0.2, 0.6)}} /></Zoom>
    <Label text="ഒരു ചെറിയ ടെസ്റ്റ്" x={W / 2} y={110} col={C.mint} p={pop(at('m_14', 0.02))} />
    <Slab text="ഈ മുറി നമുക്കോ?" x={W / 2} y={800} size={72} col={C.cream} p={pop(at('m_14', 0.62))} rot={-2} />
    <Slab text="കാണാൻ വരുന്നവർക്കോ?" x={W / 2} y={950} size={72} col={C.gold} p={pop(at('m_14', 0.8))} rot={2} /></Night>); };

// ---------------- INSIDE
export const CH3: React.FC = () => { const {at} = useShot(); return <Chapter n="3" title="ആ വലിയ വീടിനുള്ളിൽ" col={C.cold} at0={at('o_01')} />; };
export const A30: React.FC = () => { const {t, at, pop, ramp} = useShot(); const climb = ramp(at('o_02', 0.6), 2.5);
  return (<Night><Zoom z0={1.3} z1={1.45} ox="45% 65%"><Cutaway t={t} lights={{lv: 0.8, g1: 0.6}} dust={{u1: 1, u2: 1, u3: 1, uh: 1}} />
    <Elder x={lerp(700, 800, climb)} y={lerp(800, 680, climb)} s={0.42} /></Zoom>
    <Label text="9 മുറി · 74 വയസ്സ്" x={W / 2} y={120} col={C.cream} p={pop(at('o_02', 0.1))} /></Night>); };
export const A31: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Zoom z0={1} z1={1.15} ox="58% 75%"><Street t={t} on={(i) => (i === 5 ? 0.6 : 0)} /></Zoom>
    <Label text="രാത്രി, ഒറ്റയ്ക്ക്" x={W / 2} y={130} col={C.cold} p={pop(at('o_03', 0.1))} /><Label text="അടുത്ത വീടുകളും പൂട്ടി" x={W / 2} y={230} col={C.cream} size={44} p={pop(at('o_03', 0.6))} /></AbsoluteFill>); };
const Call: React.FC<{t: number; warm?: number}> = ({t, warm = 0}) => (
  <Split split={0.5} L={<London t={t}><Figure x={960} rim={C.cold} armUp /><Phone x={960 + 136} y={900 - 586} /></London>}
    R={<Night><Cutaway t={t} lights={{g1: 1}} /><AbsoluteFill style={{background: `rgba(255,170,80,${0.08 + warm * 0.12})`}} /><Elder x={960} y={1000} s={1.0} armUp flip /><Phone x={960 - 130} y={1000 - 510} col="#ffe2b0" /></Night>} />
);
export const A32: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Call t={t} /><CallLine x1={W / 2 - 300} x2={W / 2 + 300} y={260} t={t} />
    <Label text="ഞായറാഴ്ച" x={W / 2} y={110} col={C.cream} p={pop(at('o_04', 0.05))} />
    <Slab text="അമ്മേ, വീടിന് കുഴപ്പമൊന്നുമില്ലല്ലോ?" x={W / 2} y={940} size={60} col={C.cold} p={pop(at('o_04', 0.6))} /></AbsoluteFill>); };
export const A33: React.FC = () => { const {t, at, pop, ramp} = useShot();
  return (<AbsoluteFill><Call t={t} /><Slab text="ഒരു കുഴപ്പവുമില്ല" x={1440} y={940} size={60} col={C.warm} p={pop(at('o_05', 0.05))} />
    <Slab text="ടീച്ചർക്ക് എങ്ങനെയുണ്ട്?" x={W / 2} y={160} size={64} col={C.cream} p={pop(at('o_05', 0.55))} op={0.85} strike={ramp(at('o_05', 0.85), 0.4)} /></AbsoluteFill>); };
export const A34: React.FC = () => { const {at, pop} = useShot();
  return (<BG col="#3a1e2e"><Zoom z0={1} z1={1.08}><KHouse x={960} y={820} s={0.9} lit={[1, 1, 1, 1, 1, 1, 1]} />
    <svg width={W} height={H} style={{position: 'absolute', opacity: pop(at('o_06', 0.35))}}><path d="M960 330 C 900 250 800 290 830 370 C 850 420 960 470 960 470 C 960 470 1070 420 1090 370 C 1120 290 1020 250 960 330 Z" fill={C.red} opacity={0.85} /></svg></Zoom>
    <Slab text="വീട് = സ്നേഹത്തിന്റെ തെളിവ്?" x={W / 2} y={960} size={70} col={C.cream} p={pop(at('o_06', 0.4))} /></BG>); };
export const A35: React.FC = () => { const {t, at, ramp, pop} = useShot(); const tilt = ramp(at('o_07', 0.3), 1.2) * 12;
  return (<BG><svg width={W} height={H} style={{position: 'absolute'}}><rect x={950} y={300} width={20} height={600} fill="#8a93a6" />
    <g transform={`rotate(${-tilt} 960 300)`}><rect x={460} y={290} width={1000} height={16} fill="#c8d0e0" />
      <g transform={`translate(560 ${306 + 0})`}><line x1={0} y1={0} x2={0} y2={180} stroke="#8a93a6" strokeWidth={4} /><rect x={-140} y={180} width={280} height={14} fill="#c8d0e0" /></g>
      <g transform={`translate(1360 306)`}><line x1={0} y1={0} x2={0} y2={180} stroke="#8a93a6" strokeWidth={4} /><rect x={-140} y={180} width={280} height={14} fill="#c8d0e0" /></g></g></svg>
    {Array.from({length: 9}).map((_, i) => { const a = (-tilt * Math.PI) / 180; const bx = 560 - 960, by = 0; const x = 960 + bx * Math.cos(a) - by * Math.sin(a), y = 300 + bx * Math.sin(a);
      return <div key={i} style={{position: 'absolute', left: x - 120 + (i % 3) * 80, top: y + 120 - Math.floor(i / 3) * 56, width: 64, height: 48, background: '#3a4060', border: '3px solid #8a93a6', borderRadius: 4}} />; })}
    {[0, 1, 2].map((i) => { const a = (-tilt * Math.PI) / 180; const bx = 1360 - 960; const x = 960 + bx * Math.cos(a), y = 300 + bx * Math.sin(a);
      return <Person key={i} x={x - 70 + i * 70} y={y + 180} s={0.9} col={C.warm} />; })}
    <Label text="മുറികൾ" x={560} y={720} col="#c8d0e0" p={pop(at('o_07', 0.05))} /><Label text="ആളുകൾ" x={1360} y={720} col={C.warm} p={pop(at('o_07', 0.2))} />
    <Txt text="ഈ പ്രായത്തിൽ വേണ്ടത്" x={W / 2} y={100} size={56} p={ramp(0.1)} /></BG>); };

// ---------------- WHAT TO DO
export const CH4: React.FC = () => { const {at} = useShot(); return <Chapter n="4" title="നമുക്ക് എന്ത് ചെയ്യാം?" sub="പണിയുന്നതിന് മുമ്പ് 2 · പണിതതിന് ശേഷം 2" col={C.mint} at0={at('w_01')} />; };
export const W1: React.FC = () => { const {t, at, ramp, pop} = useShot();
  const names = ['അമ്മ', 'അച്ഛൻ', null, '?', 'ഞങ്ങൾ', null, null, '?', null];
  const np = names.map((_, i) => ramp(at('w_03', 0.15 + i * 0.05), 0.3));
  const leave = ramp(at('w_04', 0.35), 2);
  return (<Blueprint draw={ramp(0, 1.2)} names={names} np={np}>
    <Tag n="1" label="പത്ത് വർഷ ടെസ്റ്റ്" col={C.mint} p={ramp(at('w_02', 0.0))} />
    <Label text="10 വർഷം കഴിഞ്ഞ്, ഈ മുറിയിൽ ആര്?" x={W / 2} y={920} col={C.cream} size={48} p={pop(at('w_03', 0.05))} />
    {[0, 1].map((i) => <Figure key={i} x={lerp(1500, 2200, leave) + i * 110} y={1080} s={0.42} rim={C.cold} female={i === 1} op={ramp(at('w_04', 0.1)) * (1 - leave * 0.6)} />)}
    {leave > 0.05 && <Label text="മക്കൾ പുറത്ത് പോയാൽ?" x={1450} y={990} col={C.cold} size={44} p={pop(at('w_04', 0.4))} />}</Blueprint>); };
const Ico: React.FC<{x: number; y: number; p: number; label: string; k: string}> = ({x, y, p, label, k}) => (
  <div style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, textAlign: 'center', opacity: p, transform: `scale(${0.6 + 0.4 * p})`}}>
    <div style={{width: 120, height: 120, margin: '0 auto', borderRadius: 60, background: C.mint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 64, color: INK, boxShadow: `0 0 40px ${C.mint}88`}}>{k}</div>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 36, color: C.cream, marginTop: 10}}>{label}</div>
  </div>
);
export const W2: React.FC = () => { const {t, at, ramp, pop} = useShot(); const gf = ramp(at('w_07', 0.2), 0.6);
  const icons: [string, string, number, number][] = [['ആശുപത്രി', '+', 420, 300], ['ബന്ധുക്കൾ', '❤', 1500, 300], ['കൂട്ടുകാർ', '☺', 380, 720], ['ബസ് സ്റ്റോപ്പ്', '▣', 1540, 720]];
  return (<BG col="#173a3a"><Zoom z0={1} z1={1.06}>{gf < 0.05 ? <MiniHouse x={960} y={720} s={2.4} on={0.9} /> :
    <AbsoluteFill style={{opacity: gf, transform: 'scale(0.62)', transformOrigin: '50% 60%'}}><Cutaway t={t} lights={{g1: 1}} dust={{u1: 0.6, u2: 0.6, uh: 0.6, u3: 0.6}} /></AbsoluteFill>}</Zoom>
    <Tag n="2" label="വലുപ്പമല്ല, സ്ഥലം" col={C.mint} p={ramp(at('w_05', 0.0))} />
    {gf < 0.5 && icons.map(([l, k, x, y], i) => <Ico key={l} x={x} y={y} p={pop(at('w_06', 0.04 + i * 0.07)) * (1 - gf)} label={l} k={k} />)}
    {gf < 0.5 && <Label text="ചുറ്റുമുള്ള ആളുകൾ" x={W / 2} y={970} col={C.warm} p={pop(at('w_06', 0.75)) * (1 - gf)} />}
    {gf > 0.05 && <Label text="താഴെ ഒരു ബെഡ്റൂം + ബാത്റൂം" x={W / 2} y={970} col={C.warm} p={gf} />}</BG>); };
export const W3: React.FC = () => { const {t, at, ramp, pop} = useShot(); const d = ramp(at('w_08', 0.4), 1);
  const helper = ramp(at('w_10', 0.55), 0.6);
  return (<Night><Zoom z0={1.0} z1={1.25} ox="25% 70%" dur={Math.max(4, at('w_10', 1))}><Cutaway t={t} lights={{g1: 1, kt: 0.7, lv: 0.6, u1: 1 - d, u2: 1 - d, u3: 1 - d, uh: 1 - d}} />
    {leelaIn('g1', 0.4)}<Figure x={ROOMS.lv.x + 200} y={ROOMS.lv.y + ROOMS.lv.h - 6} s={0.42} rim={C.mint} female op={helper} /></Zoom>
    <Tag n="3" label="വീടിനെ ചെറുതാക്കുക" col={C.mint} p={ramp(at('w_08', 0.0))} />
    {[['പിടിക്കാൻ കമ്പി', 0.35], ['രാത്രി ചെറിയ ലൈറ്റ്', 0.7]].map(([s, f], i) => <Slab key={i} text={s as string} x={560 + i * 800} y={960} size={56} col={C.gold} p={pop(at('w_09', f as number))} />)}
    <Label text="ആഴ്ചയിൽ ഒരിക്കൽ ഒരു സഹായി" x={W / 2} y={170} col={C.mint} size={46} p={pop(at('w_10', 0.55))} /></Night>); };
export const W4: React.FC = () => { const {t, at, ramp, pop} = useShot(); const up = ramp(at('w_12', 0.1), 0.8); const nb = ramp(at('w_12', 0.55), 0.6); const call = ramp(at('w_13', 0.0), 0.5);
  return (<Night><Zoom z0={1} z1={1.06}><Cutaway t={t} lights={{g1: 1, kt: 0.6, lv: 0.8 * nb, u1: up, u2: up, uh: up}} />
    {leelaIn('g1', 0.4)}<AbsoluteFill style={{opacity: up}}>{roomFig('u1', 0.5, 0.4, true, C.mint)}{roomFig('uh', 0.4, 0.4, false, C.mint)}{roomFig('u2', 0.5, 0.24, false, C.mint, 'kid')}</AbsoluteFill>
    <AbsoluteFill style={{opacity: nb}}>{roomFig('lv', 0.3, 0.42, true, C.gold, 'nb')}</AbsoluteFill></Zoom>
    <Tag n="4" label="വീട്ടിലേക്ക് ആളുകളെ കൊണ്ടുവരിക" col={C.mint} p={ramp(at('w_11', 0.0))} />
    <Label text="എഴുതിയ എഗ്രിമെന്റോടെ" x={1250} y={190} col={C.cream} size={42} p={pop(at('w_12', 0.3))} />
    <Slab text="ഇന്ന് ആരെ കണ്ടു?" x={W / 2} y={950} size={66} col={C.cold} p={call} /></Night>); };
export const W5: React.FC = () => { const {at, pop, ramp} = useShot();
  return (<BG col="#173a3a"><Label text="എൽഡർ ലൈൻ" x={W / 2} y={260} col={C.cream} size={64} p={pop(at('w_14', 0.1))} />
    <Big n="14567" y={340} col={C.mint} p={pop(at('w_14', 0.65))} sub="60 കഴിഞ്ഞവർക്ക് · സൗജന്യം" ps={ramp(at('w_14', 0.3))} /></BG>); };

// ---------------- END
export const E1: React.FC = () => { const {t, at, ramp, pop} = useShot(); const up = ramp(at('e_02', 0.3), 0.8);
  return (<AbsoluteFill><Zoom z0={1.12} z1={1.0}><Sky t={t} ground={950} tint="#4a2a3a"><Palm x={260} y={960} t={t} s={1.2} /><Palm x={1700} y={960} t={t} s={1.1} seed={5} />
    <KHouse x={960} y={980} s={1.2} lit={[up, up, 0, 1, 0, 0.8, 0]} />
    <Figure x={1450} y={985} s={0.45} rim={C.mint} female op={up} /><Figure x={1530} y={985} s={0.27} rim={C.mint} op={up} /></Sky></Zoom>
    <Label text="ഒരു വർഷം കഴിഞ്ഞ്" x={W / 2} y={110} col={C.cream} p={pop(at('e_01', 0.1))} />
    <Label text="മുകളിൽ: ഒരു നഴ്സും കുടുംബവും" x={W / 2} y={210} col={C.mint} size={44} p={pop(at('e_02', 0.45))} /></AbsoluteFill>); };
export const E2: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Call t={t} warm={1} /><CallLine x1={W / 2 - 300} x2={W / 2 + 300} y={260} t={t} col={C.warm} />
    <Slab text="അമ്മ ഇന്ന് ആരോടൊക്കെ സംസാരിച്ചു?" x={W / 2} y={940} size={58} col={C.warm} p={pop(at('e_03', 0.55))} /></AbsoluteFill>); };
export const E3: React.FC = () => { const {t, at, ramp, pop} = useShot(); const l = ramp(at('e_04', 0.1), 1.2);
  return (<Night><Zoom z0={1} z1={1.08}><Cutaway t={t} lights={{g1: 1, kt: 0.8, lv: l, u1: l, u2: l, uh: l, dn: l * 0.7}} />
    {leelaIn('lv', 0.6)}<AbsoluteFill style={{opacity: l}}>{roomFig('u1', 0.5, 0.4, true, C.mint)}{roomFig('uh', 0.4, 0.4, false, C.mint)}{roomFig('u2', 0.5, 0.24, false, C.mint, 'kid')}{roomFig('lv', 0.3, 0.42, true, C.gold, 'nb')}</AbsoluteFill></Zoom>
    <Label text="ഇത്തവണ മുറികളിൽ ആളുകളുണ്ട്" x={W / 2} y={120} col={C.warm} p={pop(at('e_04', 0.6))} />
    <Slab text="വീടിനെ വീടാക്കുന്നത് ആളുകളാണ്" x={W / 2} y={950} size={66} col={C.cream} p={pop(at('e_05', 0.4))} /></Night>); };
export const E4: React.FC = () => { const {at, pop, ramp} = useShot();
  return (<BG col="#2a1e3a"><Label text="ടെലി മനസ്" x={W / 2} y={260} col={C.cream} size={64} p={pop(at('e_06', 0.1))} />
    <Big n="14416" y={340} col={C.warm} p={pop(at('e_06', 0.6))} sub="സൗജന്യം · 24 മണിക്കൂറും" ps={ramp(at('e_06', 0.3))} /></BG>); };
export const E5: React.FC = () => { const {t, at, pop} = useShot();
  return (<AbsoluteFill><Zoom z0={1.2} z1={1.0} dur={8}><Street t={t} on={(i) => (i === 2 || i === 6 ? 0.8 : 0)} /></Zoom>
    <Slab text="നിങ്ങളുടെ നാട്ടിൽ എത്ര?" x={W / 2} y={170} size={80} col={C.cream} p={pop(at('e_07', 0.05))} />
    <Label text="കമന്റിൽ പറയൂ" x={W / 2} y={300} col={C.warm} p={pop(at('e_07', 0.75))} /></AbsoluteFill>); };
