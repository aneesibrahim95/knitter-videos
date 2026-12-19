import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';
import {INK, W, H, InkDefs, PaperTexture, WashBand, SkyWash, WashClouds, InkPalm, InkHouse, InkVallam, InkWater, Lamp, InkRain} from './ink';
import {Person} from './art';

export type FrameProps = {grade: 'monsoon' | 'tealOrange'; t?: number};
const font = 'Manjari, sans-serif';
const heavy = '"Noto Sans Malayalam", sans-serif';

const Stage: React.FC<{grade: FrameProps['grade']; children: React.ReactNode; overlay?: React.ReactNode}> = ({grade, children, overlay}) => (
  <AbsoluteFill style={{background: INK.paper, overflow: 'hidden'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <InkDefs />
    </svg>
    <AbsoluteFill style={{filter: grade === 'tealOrange' ? 'url(#tealOrange)' : undefined}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <InkDefs />
        {children}
      </svg>
    </AbsoluteFill>
    <PaperTexture />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(10,14,30,0.42) 100%)'}} />
    {overlay}
  </AbsoluteFill>
);

const Label: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 72, top: 60, padding: '8px 20px 4px', border: `2px solid ${INK.paper}`, color: INK.paper, fontFamily: font, fontWeight: 700, fontSize: 30, letterSpacing: 0.5, background: 'rgba(13,21,48,0.35)'}}>{text}</div>
);
const Tag: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', right: 40, top: 28, color: 'rgba(255,255,255,0.5)', fontFamily: 'sans-serif', fontSize: 18}}>{text}</div>
);

// ---------- Frame 1: cold open, year 2. Night, rain, the lit house, two phones, boat at the jetty ----------
export const F1: React.FC<FrameProps> = ({grade, t: tIn}) => {
  const f = useCurrentFrame();
  const t = tIn ?? f / 30;
  const horizon = 560;
  return (
    <Stage grade={grade} overlay={<><Label text="ഒരു ഉദാഹരണം" /><Tag text={`G03 style frame 1 · cold open · ${grade}`} /></>}>
      <SkyWash top={INK.indigoDeep} mid={INK.indigo} bottom={INK.slate} horizon={horizon} />
      <WashClouds t={t} fill={INK.indigoDeep} seed="c1" n={9} y0={60} y1={330} size={320} opacity={0.7} />
      <WashBand y0={horizon - 40} y1={horizon + 30} fill={INK.green} seed="far" amp={22} opacity={0.75} />
      {[90, 230, 1560, 1700, 1830].map((x, i) => (
        <InkPalm key={i} x={x} y={horizon + 10} h={180 + (i % 3) * 40} lean={i % 2 ? -0.12 : 0.1} color={INK.indigoDeep} seed={'fp' + i} t={t} />
      ))}
      <InkWater y={horizon + 20} top={INK.slate} deep={INK.indigoDeep} line={INK.mist} t={t} seed="w1" />
      {/* bank + house, closer */}
      <WashBand y0={horizon - 6} y1={horizon + 70} fill={INK.green} seed="bank" amp={8} opacity={0.95} />
      <InkHouse x={380} y={horizon + 40} w={780} wall={INK.slate} roof={INK.rust} line={INK.ink} />
      <g filter="url(#washSoft)" opacity={0.5}>
        <rect x={460} y={horizon + 90} width={190} height={260} fill={INK.amber} />
        <rect x={865} y={horizon + 90} width={190} height={260} fill={INK.amber} />
      </g>
      {/* right window: two figures at a table, turned away, phone glows */}
      <clipPath id="win2"><rect x={864} y={horizon - 159} width={203} height={119} /></clipPath>
      <g clipPath="url(#win2)">
        <Person kind="womanChuridar" x={905} y={horizon - 10} h={118} fill={INK.ink} dir={-1} />
        <Person kind="manPants" x={1020} y={horizon - 10} h={126} fill={INK.ink} dir={1} />
        <rect x={866} y={horizon - 60} width={198} height={12} fill={INK.ink} />
        <circle cx={892} cy={horizon - 98} r={30} fill="#bfe3ff" opacity={0.6} filter="url(#glowF)" />
        <circle cx={1034} cy={horizon - 104} r={30} fill="#bfe3ff" opacity={0.6} filter="url(#glowF)" />
        <rect x={886} y={horizon - 104} width={9} height={14} fill="#eaf7ff" />
        <rect x={1030} y={horizon - 110} width={9} height={14} fill="#eaf7ff" />
        <ellipse cx={965} cy={horizon - 64} rx={22} ry={6} fill={INK.paper} opacity={0.8} />
      </g>
      {/* jetty + tied boat */}
      <g filter="url(#inkline)" stroke={INK.ink} strokeWidth={6}>
        <line x1={1190} y1={horizon + 50} x2={1460} y2={horizon + 50} />
        {[1210, 1290, 1370, 1450].map((x) => <line key={x} x1={x} y1={horizon + 40} x2={x} y2={horizon + 120} strokeWidth={5} />)}
      </g>
      <InkVallam x={1230} y={horizon + 170} w={460} hull={INK.indigoDeep} line={INK.ink} t={t} />
      <line x1={1450} y1={horizon + 50} x2={1450} y2={horizon - 30} stroke={INK.ink} strokeWidth={5} /><Lamp x={1450} y={horizon - 40} r={110} t={t} />
      <InkRain t={t} color={INK.mistLight} seed="r1" n={240} opacity={0.32} />
      {/* foreground grass silhouettes */}
      <WashBand y0={H - 70} y1={H + 40} fill={INK.indigoDeep} seed="fg" amp={24} opacity={0.95} />
    </Stage>
  );
};

// ---------- Frame 2: chapter 2, one vallam, three things. Dawn, cracks in the hull, weather on the horizon ----------
export const F2: React.FC<FrameProps> = ({grade, t: tIn}) => {
  const f = useCurrentFrame();
  const t = tIn ?? f / 30;
  const horizon = 600;
  const word = (x: number, y: number, ml: string, color: string) => (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: heavy, fontWeight: 900, fontSize: 46, color, textShadow: '0 2px 10px rgba(0,0,0,0.35)'}}>{ml}</div>
  );
  return (
    <Stage
      grade={grade}
      overlay={
        <>
          {word(1340, 150, 'കാലാവസ്ഥ', INK.paper)}
          {word(560, 820, 'വള്ളത്തിന്റെ പണി', INK.amberHot)}
          {word(1150, 900, 'തുഴയുന്ന രീതി', INK.paper)}
          <Tag text={`G03 style frame 2 · the vallam model · ${grade}`} />
        </>
      }
    >
      <SkyWash top={INK.blue} mid={'#e9b98a'} bottom={'#f6dcb8'} horizon={horizon} />
      {/* storm on the right horizon */}
      <WashClouds t={t} fill={INK.slate} seed="st" n={6} y0={120} y1={330} size={260} opacity={0.7} />
      <WashClouds t={t} fill={INK.indigoDeep} seed="st2" n={4} y0={180} y1={300} size={260} opacity={0.8} />
      <g filter="url(#inkline)" opacity={0.45}>
        {Array.from({length: 70}).map((_, i) => {
          const x = 1260 + random('rc' + i) * 560;
          return <line key={i} x1={x} y1={300 + random('rt' + i) * 60} x2={x - 30} y2={horizon - 5} stroke={INK.indigo} strokeWidth={1.6} />;
        })}
      </g>
      <circle cx={420} cy={horizon - 40} r={70} fill={INK.amberHot} opacity={0.9} filter="url(#wash)" />
      <WashBand y0={horizon - 26} y1={horizon + 20} fill={INK.greenLight} seed="far2" amp={14} opacity={0.7} />
      {[90, 200, 1680, 1820].map((x, i) => (
        <InkPalm key={i} x={x} y={horizon + 4} h={150 + (i % 2) * 40} lean={i % 2 ? -0.1 : 0.12} color={INK.green} seed={'p2' + i} t={t} />
      ))}
      <InkWater y={horizon + 10} top={'#7fa3c4'} deep={INK.slate} line={INK.indigo} t={t} seed="w2" glints={INK.amberHot} />
      <InkVallam x={620} y={horizon + 210} w={760} hull={'#5a3a28'} line={INK.ink} t={t} people={['womanChuridar', 'manMundu']} cracks={3} crackColor={INK.amberHot} />
      {/* ink arrows from words to parts */}
      <g filter="url(#inkline)" stroke={INK.paper} strokeWidth={3} fill="none" opacity={0.85}>
        <path d="M1480,215 Q1520,260 1500,330" />
        <path d="M760,815 Q800,790 860,770" stroke={INK.amberHot} />
        <path d="M1280,895 Q1260,860 1250,830" />
      </g>
    </Stage>
  );
};

// ---------- Frame 3: chapter 3, 168 boats set off; 56 drift away into grey ----------
export const F3: React.FC<FrameProps> = ({grade, t: tIn}) => {
  const f = useCurrentFrame();
  const t = tIn ?? f / 30;
  const horizon = 330;
  // 168 boats heading to the horizon; 56 (seeded) peel off to the sides and pale into mist
  const boats: {x: number; y: number; w: number; drift: boolean; k: number}[] = [];
  const order = Array.from({length: 168}).map((_, i) => i).sort((a, b) => random('d' + a) - random('d' + b));
  const dset = new Set(order.slice(0, 56));
  for (let k = 0; k < 168; k++) {
    const depth = random('dep' + k) ** 0.8; // 0 far, 1 near
    const y = horizon + 40 + depth ** 1.6 * 600;
    const lane = (random('lane' + k) - 0.5) * (260 + depth * 900);
    const drift = dset.has(k);
    const side = lane >= 0 ? 1 : -1;
    const x = W / 2 + lane + (drift ? side * (260 + depth * 520 + random('dd' + k) * 200) : 0);
    boats.push({x, y: y - (drift ? 10 : 0), w: 30 + depth * 100, drift, k});
  }
  boats.sort((a, b) => a.y - b.y);
  return (
    <Stage
      grade={grade}
      overlay={
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 64, color: INK.indigoDeep}}>
            168 ദമ്പതികൾ <span style={{color: INK.slate, fontWeight: 700, fontSize: 44}}> · 13 വർഷം</span>
          </div>
          <div style={{position: 'absolute', right: 90, top: 200, fontFamily: heavy, fontWeight: 900, fontSize: 56, color: INK.slate}}>
            56 <span style={{fontFamily: font, fontWeight: 700, fontSize: 36}}>പിരിഞ്ഞു</span>
          </div>
          <Tag text={`G03 style frame 3 · 168 boats · ${grade}`} />
        </>
      }
    >
      <SkyWash top={INK.mistLight} mid={'#efe2c9'} bottom={'#f3e6cc'} horizon={horizon} />
      <WashBand y0={horizon - 18} y1={horizon + 14} fill={INK.greenLight} seed="far3" amp={10} opacity={0.6} />
      <InkWater y={horizon + 6} top={'#bccde0'} deep={INK.mist} line={INK.slate} t={t} seed="w3" />
      <defs>
        <linearGradient id="mistG" x1="0" x2="1">
          <stop offset="0" stopColor={INK.mistLight} stopOpacity={0.7} />
          <stop offset="0.3" stopColor={INK.mistLight} stopOpacity={0} />
          <stop offset="0.7" stopColor={INK.mistLight} stopOpacity={0} />
          <stop offset="1" stopColor={INK.mistLight} stopOpacity={0.7} />
        </linearGradient>
      </defs>
      <rect x={0} y={horizon} width={W} height={H - horizon} fill="url(#mistG)" />
      {boats.map((b) => (
        <g key={b.k} opacity={b.drift ? 0.45 : 1} transform={b.drift ? `rotate(${(random('dr' + b.k) - 0.5) * 24},${b.x + b.w / 2},${b.y})` : undefined}>
          <InkVallam x={b.x - b.w / 2} y={b.y} w={b.w} hull={b.drift ? INK.mist : INK.rust} line={b.drift ? INK.slate : INK.ink} t={t + b.k} />
        </g>
      ))}
    </Stage>
  );
};
