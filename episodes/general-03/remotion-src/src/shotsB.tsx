// Chapter 2 (the vallam model) + Chapter 3 (disillusionment)
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {INK, W, H, Bust, InkVallam, Lamp, WashClouds, InkRain} from './ink';
import {useShot, camAt, Layer, Example, Slip, Word, BigNum, count, heavy, font, clamp} from './kit';
import {Backwater, Room, PaperBg} from './scenes';
import {Chapter, chP, Couple, TwoBoats} from './shotsA';

const ANU_JITHIN = ['womanChuridar', 'manMundu'] as const;

// C1 a hundred studies (v_01)
export const C1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('v_01'), 0, -20, 1.08]]);
  const n = Math.round(interpolate(t, [at('v_01', 0.05), at('v_01', 0.5)], [0, 100], clamp));
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        {Array.from({length: n}).map((_, i) => {
          const col = i % 10;
          const row = Math.floor(i / 10);
          const x = 560 + col * 82 + (random('bx' + i) - 0.5) * 10;
          const y = 820 - row * 54;
          const c = [INK.rust, INK.slate, INK.green, INK.indigo, '#a5743f'][i % 5];
          return (
            <g key={i} transform={`rotate(${(random('br' + i) - 0.5) * 4},${x},${y})`}>
              <rect x={x} y={y - 44} width={70} height={44} fill={c} filter="url(#wash)" />
              <rect x={x} y={y - 44} width={70} height={44} fill="none" stroke={INK.ink} strokeWidth={2} />
              <line x1={x + 8} y1={y - 22} x2={x + 62} y2={y - 22} stroke={INK.paper} strokeWidth={2} opacity={0.7} />
            </g>
          );
        })}
      </PaperBg>
      <BigNum x={W / 2} y={70} center text={`${n}+`} color={INK.indigoDeep} size={120} label="ദീർഘകാല പഠനങ്ങൾ" labelColor={INK.ink} p={ramp(at('v_01', 0.05))} />
      <Chapter n="2" title="ഒരു വള്ളം, മൂന്ന് കാര്യങ്ങൾ" p={chP(t)} dark={false} />
    </AbsoluteFill>
  );
};

// C2 imagine a boat (v_02–v_04)
export const C2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 60, 1.0], [end('v_04'), 0, 0, 1.12]]);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="dawn" horizon={560} mid={<InkVallam x={580} y={800} w={760} hull={'#5a3a28'} line={INK.ink} t={t} people={[...ANU_JITHIN]} />} />
      <Example p={ramp(at('v_03'))} text="അനു · ജിതിൻ" />
      <Word x={W / 2} y={120} center text="3" size={140} color={INK.amberHot} p={ramp(at('v_04', 0.6))} />
    </AbsoluteFill>
  );
};

// C3 the build of the boat: vulnerabilities as cracks (v_05–v_12)
export const C3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, -100, 120, 1.25], [at('v_08'), 0, 140, 1.4], [end('v_12'), 0, 40, 1.15]]);
  const cracks = (at('v_10') < t ? 3 : at('v_09') < t ? 2 : at('v_08') < t ? 1 : 0) as number;
  const tags = [
    ['ദേഷ്യം · ടെൻഷൻ · സങ്കടം', 'v_08'],
    ['പിരിഞ്ഞ മാതാപിതാക്കൾ', 'v_09'],
    ['ചെറുപ്രായ കല്യാണം', 'v_10'],
  ] as const;
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="dawn" horizon={520} mid={<InkVallam x={580} y={800} w={760} hull={'#5a3a28'} line={INK.ink} t={t * 0.6} people={[...ANU_JITHIN]} cracks={cracks} crackColor={INK.amberHot} rowing={0.4} />} />
      <Word x={110} y={80} text="ഒന്ന് · വള്ളത്തിന്റെ പണി" size={52} p={ramp(at('v_05'))} />
      <Slip x={110} y={170} text="വൾനറബിലിറ്റി" p={ramp(at('v_07', 0.4))} bg={INK.amberHot} />
      {tags.map(([txt, id], i) => (
        <Slip key={id} x={1250} y={180 + i * 90} text={txt} size={36} p={ramp(at(id))} />
      ))}
      <Word x={W / 2} y={940} center text="വിള്ളൽ ≠ മുങ്ങൽ" size={60} color={INK.paper} p={ramp(at('v_12', 0.4))} />
    </AbsoluteFill>
  );
};

// C4 the weather: stress (v_13–v_15)
export const C4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const storm = ramp(at('v_13', 0.3), 2);
  const cam = camAt(t, [[0, 0, -60, 1.0], [end('v_15'), 0, -100, 1.08]]);
  const words = ['ജോലി', 'പണം', 'രോഗം', 'കുടുംബം'];
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod={storm > 0.5 ? 'storm' : 'dawn'} rain={storm} horizon={600} seed="c4"
        mid={<InkVallam x={640} y={850} w={640} hull={'#5a3a28'} line={INK.ink} t={t * (1 + storm)} people={[...ANU_JITHIN]} cracks={3} crackColor={INK.amberHot} />} />
      <Word x={110} y={80} text="രണ്ട് · കാലാവസ്ഥ" size={52} p={ramp(at('v_13'))} />
      {words.map((w, i) => (
        <Slip key={w} x={250 + i * 380} y={300 + (i % 2) * 60} text={w} size={40} p={ramp(at('v_14', i * 0.22))} bg={INK.mistLight} />
      ))}
      <Slip x={110} y={170} text="സ്ട്രെസ്" p={ramp(at('v_15'))} bg={INK.amberHot} />
    </AbsoluteFill>
  );
};

// C5 the rowing: in rhythm vs out of rhythm (v_16–v_18)
export const C5: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('v_18'), 0, 0, 1.05]]);
  const spin = Math.sin(t * 0.9) * 14 * ramp(at('v_17', 0.5), 1);
  const x2 = 400 + ((t * 70) % 1800) - 300;
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="day" horizon={300} palms={false} seed="c5"
        mid={
          <g>
            <g transform={`translate(${x2 - 400},0)`}>
              <InkVallam x={400} y={560} w={520} hull={'#5a3a28'} line={INK.ink} t={t} people={[...ANU_JITHIN]} apart={0} />
            </g>
            <g transform={`rotate(${spin},1220,880)`}>
              <InkVallam x={960} y={880} w={520} hull={INK.slate} line={INK.ink} t={t} people={[...ANU_JITHIN]} apart={1} />
            </g>
          </g>
        }
      />
      <Word x={110} y={60} text="മൂന്ന് · തുഴയുന്ന രീതി" size={52} color={INK.indigoDeep} shadow={false} p={ramp(at('v_16'))} />
      <Slip x={130} y={420} text="ഒരേ താളം" size={36} p={ramp(at('v_17', 0.1))} />
      <Slip x={1450} y={760} text="രണ്ട് ദിശ" size={36} p={ramp(at('v_17', 0.6))} />
      <Slip x={110} y={150} text="അഡാപ്റ്റേഷൻ" p={ramp(at('v_18'))} bg={INK.amberHot} />
    </AbsoluteFill>
  );
};

// C6 split: good boat in a storm vs cracked boat on calm water (v_19–v_21)
export const C6: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.05], [end('v_21'), 0, 0, 1.12]]);
  const l = ramp(at('v_20'));
  const r = ramp(at('v_21'));
  const rock = Math.sin(t * 2.4) * 9;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)', opacity: 0.5 + 0.5 * l}}>
        <Backwater cam={cam} t={t} tod="storm" rain={1} horizon={540} seed="c6a"
          mid={<g transform={`rotate(${rock},480,820)`}><InkVallam x={240} y={820} w={480} hull={'#6b4a32'} line={INK.ink} t={t * 2} people={[...ANU_JITHIN]} /></g>} />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)', opacity: 0.5 + 0.5 * r}}>
        <Backwater cam={cam} t={t} tod="day" horizon={540} seed="c6b"
          mid={<g transform={`translate(${(t * 14) % 160},0)`}><InkVallam x={1150} y={820} w={480} hull={INK.slate} line={INK.ink} t={t * 0.5} people={[...ANU_JITHIN]} cracks={3} crackColor={INK.amberHot} /></g>} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 958, top: 0, width: 4, height: H, background: INK.paper, opacity: 0.8}} />
      <Word x={110} y={80} text="ഈ മൂന്നും ഒരുമിച്ച്" size={52} p={ramp(at('v_19'))} />
    </AbsoluteFill>
  );
};

// D1 168 boats, 56 drift away (h_01–h_04)
export const D1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, -40, 1.0], [end('h_04'), 0, 20, 1.06]]);
  const horizon = 330;
  const shown = Math.round(interpolate(t, [at('h_02', 0.2), at('h_02', 0.9)], [0, 168], clamp));
  const dr = ramp(at('h_04', 0.1), 2.2);
  const order = Array.from({length: 168}).map((_, i) => i).sort((a, b) => random('d' + a) - random('d' + b));
  const dset = new Set(order.slice(0, 56));
  const boats = Array.from({length: 168}).map((_, k) => {
    const depth = random('dep' + k) ** 0.8;
    const y = horizon + 40 + depth ** 1.6 * 600;
    const lane = (random('lane' + k) - 0.5) * (260 + depth * 900);
    const drift = dset.has(k);
    const side = lane >= 0 ? 1 : -1;
    const x = W / 2 + lane + (drift ? side * (260 + depth * 520 + random('dd' + k) * 200) * dr : 0);
    return {x, y: y - (drift ? 10 * dr : 0), w: 30 + depth * 100, drift, k};
  }).sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="day" horizon={horizon} palms={false} seed="d1"
        mid={
          <g>
            {boats.filter((b) => b.k < shown).map((b) => (
              <g key={b.k} opacity={b.drift ? 1 - 0.55 * dr : 1} transform={b.drift ? `rotate(${(random('dr' + b.k) - 0.5) * 24 * dr},${b.x + b.w / 2},${b.y})` : undefined}>
                <InkVallam x={b.x - b.w / 2} y={b.y} w={b.w} hull={b.drift && dr > 0.5 ? INK.mist : INK.rust} line={b.drift && dr > 0.5 ? INK.slate : INK.ink} t={t + b.k} />
              </g>
            ))}
          </g>
        }
      />
      <Chapter n="3" title="വഴക്കല്ല, പിന്നെ എന്ത്?" p={chP(t)} dark={false} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 72, color: INK.indigoDeep, opacity: ramp(at('h_02', 0.2))}}>
        {count(t, at('h_02', 0.2), 168, 1.4)} ദമ്പതികൾ
        <span style={{color: INK.slate, fontWeight: 700, fontSize: 48, opacity: ramp(at('h_03'))}}> · 13 വർഷം</span>
      </div>
      <BigNum x={1500} y={330} text={String(count(t, at('h_04', 0.2), 56, 1.2))} color={INK.slate} size={96} label="പിരിഞ്ഞു" labelColor={INK.ink} p={ramp(at('h_04', 0.2))} />
    </AbsoluteFill>
  );
};

// D2 the first two years (h_05–h_06)
export const D2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('h_06'), -200, 0, 1.3]]);
  const draw = ramp(at('h_05', 0.05), 1.4);
  const hi = ramp(at('h_05', 0.55));
  const yr = (i: number) => 240 + i * 110;
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        <line x1={240} y1={560} x2={240 + 1430 * draw} y2={560} stroke={INK.ink} strokeWidth={5} filter="url(#inkline)" />
        {Array.from({length: 14}).map((_, i) => (
          <g key={i} opacity={draw > i / 13 ? 1 : 0}>
            <line x1={yr(i)} y1={545} x2={yr(i)} y2={575} stroke={INK.ink} strokeWidth={3} />
            <text x={yr(i)} y={615} textAnchor="middle" fontFamily={heavy} fontWeight={700} fontSize={26} fill={INK.ink}>{i}</text>
          </g>
        ))}
        <rect x={240} y={420} width={220} height={240} fill={INK.amberHot} opacity={0.45 * hi} filter="url(#wash)" />
        {/* two boat paths diverging inside the first two years */}
        <path d={`M240,500 C320,500 380,470 ${240 + 1430 * draw},${470 - 260 * draw}`} stroke={INK.slate} strokeWidth={4} fill="none" strokeDasharray="12 10" />
        <path d={`M240,500 C320,500 380,505 ${240 + 1430 * draw},505`} stroke={INK.rust} strokeWidth={4} fill="none" />
      </PaperBg>
      <Slip x={240} y={300} text="ആദ്യ 2 വർഷം" p={hi} bg={INK.amberHot} />
      <Word x={W / 2} y={760} center text="പ്രശ്നം വഴക്കായിരുന്നില്ല" size={72} color={INK.indigoDeep} shadow={false} p={ramp(at('h_06'))} />
    </AbsoluteFill>
  );
};

// D3 the slow turning away (h_07–h_12)
export const D3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 80, 1.2], [end('h_12'), 0, 60, 1.35]]);
  const cool = ramp(at('h_07'), 6);
  const signs = [
    ['സ്നേഹപ്രകടനം കുറയുന്നു', 'h_07'],
    ['"ശ്രദ്ധിക്കുന്നില്ല"', 'h_08'],
    ['"ഈ ബന്ധം വേണോ?"', 'h_09'],
  ] as const;
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod={cool > 0.6 ? 'evening' : 'dawn'} horizon={520} seed="d3"
        mid={
          <g>
            <InkVallam x={520} y={820} w={880} hull={'#5a3a28'} line={INK.ink} t={t * 0.5} rowing={0} />
            <Bust x={760 - cool * 90} y={800} h={230} fill={INK.ink} dir={cool > 0.4 ? -1 : 1} female head={cool * 0.7} />
            <Bust x={1160 + cool * 90} y={800} h={245} fill={INK.ink} dir={cool > 0.25 ? 1 : -1} head={cool * 0.7} phone={ramp(at('h_08'))} />
          </g>
        }
      />
      {signs.map(([txt, id], i) => (
        <Slip key={id} x={120} y={140 + i * 92} text={txt} size={38} p={ramp(at(id))} />
      ))}
      <Word x={W / 2} y={60} center text="ഡിസ്ഇല്യൂഷൻമെന്റ്" size={76} color={INK.amberHot} p={ramp(at('h_11'))} />
      <Word x={W / 2} y={160} center text="മോഹഭംഗം" size={60} color={INK.paper} p={ramp(at('h_12'))} />
    </AbsoluteFill>
  );
};

// D4 water seeping in (h_13–h_14)
export const D4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 160, 1.6], [end('h_14'), 0, 180, 1.8]]);
  const water = ramp(at('h_14', 0.1), 2.5);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="night" horizon={470} seed="d4"
        mid={
          <g>
            <InkVallam x={560} y={820} w={800} hull={'#4a3326'} line={INK.ink} t={t * 0.4} water={0.35 + water * 0.5} rowing={0} />
            {Array.from({length: 6}).map((_, i) => (
              <circle key={i} cx={760 + i * 70} cy={860 - ((t * 30 + i * 20) % 40)} r={4} fill={INK.mistLight} opacity={0.7 * water} />
            ))}
          </g>
        }
      />
      <Word x={W / 2} y={140} center text="ഒച്ചയില്ല. ബഹളമില്ല." size={64} p={ramp(at('h_13'))} />
    </AbsoluteFill>
  );
};

// D5 back at the dinner table: the silence (h_15)
export const D5: React.FC = () => {
  const {t, end} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.15], [end('h_15') + 0.5, 0, 0, 1.05]]);
  return (
    <AbsoluteFill>
      <Room cam={cam} t={t} mood={1} rain={0.8} lamp={0.6} water={1}>
        <Couple t={t} cold={1} />
      </Room>
      <Example />
    </AbsoluteFill>
  );
};

// D6 the high start and the fall (h_16–h_19)
export const D6: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('h_19'), 0, 0, 1.06]]);
  const draw = ramp(at('h_17', 0), 2);
  const slide = ramp(at('h_19', 0), 1.6);
  const curve = (x: number) => (x < 520 ? 360 - (x - 200) * (140 / 320) : 220 + 600 * (1 - Math.exp(-(x - 520) / 200)));
  const pts: string[] = [];
  for (let x = 200; x <= 200 + 1500 * draw; x += 20) pts.push(`${x},${curve(x)}`);
  const bx = 520 + slide * 600;
  const by = curve(bx);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        <polyline points={pts.join(' ')} fill="none" stroke={INK.rust} strokeWidth={10} strokeLinecap="round" filter="url(#inkline)" />
        <path d={`M200,560 L${200 + 1500 * draw},540`} stroke={INK.green} strokeWidth={8} fill="none" strokeDasharray="2 0" filter="url(#inkline)" opacity={0.8} />
        {draw > 0.2 && (
          <g transform={`rotate(${slide > 0 ? 28 * Math.min(1, slide * 3) : 0},${bx},${by})`}>
            <InkVallam x={bx - 70} y={by - 18} w={140} hull={INK.rust} line={INK.ink} t={t} />
          </g>
        )}
      </PaperBg>
      <Slip x={250} y={140} text="തീവ്രമായ തുടക്കം" p={ramp(at('h_17', 0.3))} />
      <Slip x={1250} y={640} text="സ്ഥിരമായ തുടക്കം" p={ramp(at('h_18'))} bg={INK.mistLight} />
      <Word x={1100} y={860} text="താഴ്ചയാണ് തളർത്തിയത്" size={56} color={INK.rust} shadow={false} p={ramp(at('h_19', 0.3))} />
    </AbsoluteFill>
  );
};

// D7 saying it vs swallowing it (h_20–h_23)
export const D7: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('h_23'), 0, 0, 1.05]]);
  const shrink = 1 - ramp(at('h_22', 0.4), 1.5) * 0.8;
  const grow = 1 + ramp(at('h_23'), 1.5) * 1.4;
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        <TwoBoats t={t} hiL={1} hiR={ramp(at('h_23'))} rockL={shrink} rockR={grow} talk={1} />
      </PaperBg>
      <Word x={W / 2} y={100} center text="നല്ല ദാമ്പത്യങ്ങളിലും വഴക്കുണ്ട്" size={60} color={INK.indigoDeep} shadow={false} p={ramp(at('h_21'))} />
      <Slip x={300} y={880} text="നേരിട്ട് പറയുന്നു" size={36} p={ramp(at('h_22'))} />
      <Slip x={1220} y={880} text="ഉള്ളിലൊതുക്കുന്നു" size={36} p={ramp(at('h_23'))} bg={INK.amberHot} />
    </AbsoluteFill>
  );
};

// D8 violence is different; helplines (h_24–h_28). Calm, no SFX.
export const D8: React.FC = () => {
  const {t, at, ramp} = useShot();
  const card = ramp(at('h_28', 0.2), 0.8);
  return (
    <AbsoluteFill style={{background: INK.indigoDeep}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${INK.indigo} 0%, ${INK.indigoDeep} 70%)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Lamp x={960} y={250} r={180} t={t * 0.3} />
      </svg>
      <Word x={W / 2} y={380} center text="വഴക്ക് ≠ അക്രമം" size={84} color={INK.paper} p={ramp(at('h_25'))} />
      <Word x={W / 2} y={500} center text="അത് ഒരിക്കലും സാധാരണമല്ല" size={50} color={INK.mist} p={ramp(at('h_27'))} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 650, display: 'flex', justifyContent: 'center', opacity: card}}>
        <div style={{border: `3px solid ${INK.amberHot}`, padding: '22px 48px 14px', fontFamily: heavy, fontWeight: 900, fontSize: 54, color: INK.paper, background: 'rgba(13,21,48,0.5)'}}>
          സഹായത്തിന്: <span style={{color: INK.amberHot}}>മിത്ര 181</span> · <span style={{color: INK.amberHot}}>എമർജൻസി 112</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
