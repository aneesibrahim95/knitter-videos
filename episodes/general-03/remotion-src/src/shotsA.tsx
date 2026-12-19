// Cold open + Chapter 1 (the 30,000 number)
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {INK, W, H, Bust, Plate, InkVallam, InkHouse, Lamp} from './ink';
import {useShot, camAt, Layer, Example, Slip, Word, BigNum, count, fmtIN, heavy, font, clamp} from './kit';
import {Backwater, Room, PaperBg} from './scenes';

export const Chapter: React.FC<{n: string; title: string; p: number; dark?: boolean}> = ({n, title, p, dark = true}) => (
  <div style={{position: 'absolute', left: 72, top: 56, opacity: p, display: 'flex', alignItems: 'center', gap: 18, transform: `translateX(${(1 - p) * -30}px)`}}>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 64, color: INK.amberHot, textShadow: '0 3px 12px rgba(0,0,0,0.4)'}}>{n}</div>
    <div style={{fontFamily: font, fontWeight: 700, fontSize: 38, color: dark ? INK.paper : INK.ink, borderLeft: `3px solid ${INK.amberHot}`, paddingLeft: 18, paddingTop: 6}}>{title}</div>
  </div>
);
/** chapter title visible for ~3.5 s from shot start */
export const chP = (t: number) => interpolate(t, [0.2, 0.8, 3.6, 4.2], [0, 1, 1, 0], clamp);

// The couple at the table. warm: facing each other, laughing. cold: heads down on phones.
export const Couple: React.FC<{t: number; cold: number; turn?: number}> = ({t, cold, turn = 0}) => {
  const laugh = (1 - cold) * Math.max(0, Math.sin(t * 5)) * 4;
  return (
    <g>
      <Bust x={760} y={770} h={330} fill={INK.ink} dir={1} female head={cold * 0.9} phone={cold} lean={-0.04 * (1 - cold)} bob={-laugh} arm={(1 - cold) * 0.3} />
      <Bust x={1160} y={770} h={350} fill={INK.ink} dir={-1} head={cold * 0.9} phone={cold} bob={-laugh * 0.8} arm={(1 - cold) * 0.2} lean={turn * 0.05} />
      <Plate x={900} y={768} w={120} steam={1 - cold} t={t} />
      <Plate x={1030} y={768} w={120} steam={1 - cold} t={t} />
    </g>
  );
};

// A1 month 6, warm dinner (c_01–c_04)
export const A1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, -30, 1.0], [end('c_04') + 0.5, 20, 10, 1.1]]);
  return (
    <AbsoluteFill>
      <Room cam={cam} t={t} mood={0} rain={0.3}>
        <Couple t={t} cold={0} />
      </Room>
      <Example p={ramp(at('c_01'))} />
      <Slip x={1380} y={70} text="ആറ് മാസം" p={ramp(at('c_02', 0.5))} />
    </AbsoluteFill>
  );
};

// A2 two years later, cold dinner (c_05–c_08)
export const A2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 30, 0, 1.12], [end('c_08') + 0.6, -10, -10, 1.04]]);
  return (
    <AbsoluteFill>
      <Room cam={cam} t={t} mood={1} rain={0.8} lamp={0.7}>
        <Couple t={t} cold={1} />
      </Room>
      <Slip x={1380} y={70} text="രണ്ട് വർഷം കഴിഞ്ഞ്" p={ramp(at('c_05'))} />
      <Word x={140} y={820} text="വഴക്കില്ല." size={54} p={ramp(at('c_07'))} />
      <Word x={480} y={820} text="ബഹളമില്ല." size={54} p={ramp(at('c_08'))} />
    </AbsoluteFill>
  );
};

// A3 outside in the rain; "a peaceful family" (c_09–c_11)
export const A3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('c_10'), 0, 0, 1.0], [end('c_11'), -40, -150, 1.55]]);
  return (
    <AbsoluteFill>
      <Backwater
        cam={cam}
        t={t}
        tod="night"
        rain={1}
        horizon={600}
        far={
          <g>
            <InkHouse x={560} y={640} w={720} wall={INK.slate} roof={INK.rust} line={INK.ink} />
            <clipPath id="a3win"><rect x={1006} y={456} width={187} height={108} /></clipPath>
            <g clipPath="url(#a3win)">
              <Bust x={1050} y={566} h={100} fill={INK.ink} dir={-1} female head={0.9} phone={1} />
              <Bust x={1150} y={566} h={106} fill={INK.ink} dir={1} head={0.9} phone={1} />
            </g>
          </g>
        }
        mid={
          <g>
            <InkVallam x={1330} y={790} w={420} hull={INK.indigoDeep} line={INK.ink} t={t} />
            <line x1={1720} y1={720} x2={1720} y2={600} stroke={INK.ink} strokeWidth={5} />
            <Lamp x={1720} y={590} r={110} t={t} />
          </g>
        }
      />
      <Slip x={120} y={150} text={'"നല്ല സമാധാനമുള്ള കുടുംബം."'} p={ramp(at('c_09', 0.3)) * (1 - ramp(at('c_10'), 0.4))} />
      <Word x={W / 2} y={820} center text="വഴക്കല്ല" size={96} color={INK.amberHot} p={ramp(at('c_11', 0.55))} />
    </AbsoluteFill>
  );
};

// Two boats: fighting vs silent
export const TwoBoats: React.FC<{t: number; hiL: number; hiR: number; rockL?: number; rockR?: number; talk?: number}> = ({t, hiL, hiR, rockL = 0, rockR = 0, talk = 1}) => (
  <g>
    {/* left: arguing */}
    <g opacity={0.45 + 0.55 * hiL}>
      <ellipse cx={500} cy={720} rx={360} ry={70} fill={INK.mist} opacity={0.6} filter="url(#washSoft)" />
      <InkVallam x={250} y={700} w={500} hull={INK.rust} line={INK.ink} t={t} />
      <Bust x={390} y={690} h={150} fill={INK.ink} dir={1} female arm={0.6 + 0.3 * Math.sin(t * 6)} />
      <Bust x={600} y={690} h={160} fill={INK.ink} dir={-1} arm={0.6 + 0.3 * Math.sin(t * 6 + 2)} />
      <g stroke={INK.rust} strokeWidth={4} fill="none" filter="url(#inkline)" opacity={talk}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${470 + i * 18},${520 - i * 22} l12,-14 l-10,-10 l14,-12`} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 4 + i))} />
        ))}
      </g>
      {rockL > 0 && <ellipse cx={500} cy={800} rx={60 * rockL} ry={20 * rockL} fill={INK.ink} opacity={0.8} filter="url(#wash)" />}
    </g>
    {/* right: silent, turned away */}
    <g opacity={0.45 + 0.55 * hiR}>
      <ellipse cx={1420} cy={720} rx={360} ry={70} fill={INK.mist} opacity={0.6} filter="url(#washSoft)" />
      <InkVallam x={1170} y={700} w={500} hull={INK.slate} line={INK.ink} t={t + 1} />
      <Bust x={1290} y={690} h={150} fill={INK.ink} dir={-1} female head={0.8} phone={1} />
      <Bust x={1540} y={690} h={160} fill={INK.ink} dir={1} head={0.8} phone={1} />
      {rockR > 0 && <ellipse cx={1420} cy={800} rx={60 * rockR} ry={20 * rockR} fill={INK.ink} opacity={0.8} filter="url(#wash)" />}
    </g>
  </g>
);

// A4 who divorces? (c_12–c_14)
export const A4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('c_14'), 0, 0, 1.06]]);
  const swap = ramp(at('c_12', 0.72), 0.8);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        <TwoBoats t={t} hiL={1 - swap} hiR={0.5 + swap * 0.5} />
      </PaperBg>
      <Word x={W / 2} y={110} center text="ആരാണ് പിരിയുക?" size={78} color={INK.indigoDeep} shadow={false} p={ramp(0.15, 0.5)} />
      <Slip x={300} y={260} text={'"ഏറ്റവും കൂടുതൽ വഴക്കിടുന്നവർ?"'} p={ramp(at('c_12', 0.3)) * (1 - swap * 0.7)} />
    </AbsoluteFill>
  );
};

// A5 the question returns (c_13–c_14), hook moved to the front on 11 Dec 2026
export const A5: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.03], [end('c_14'), 0, 0, 1.1]]);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam}>
        <TwoBoats t={t} hiL={0.25} hiR={1} talk={0.3} />
      </PaperBg>
      <Word x={W / 2} y={110} center text="ഡിവോഴ്സിന്റെ ആദ്യ ലക്ഷണം?" size={70} color={INK.indigoDeep} shadow={false} p={ramp(at('c_13', 0.1))} />
    </AbsoluteFill>
  );
};

// B1 headline floats on the water (k_01–k_02)
export const B1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('k_02'), 60, 20, 1.12]]);
  const bob = Math.sin(t * 1.3) * 6;
  const p = ramp(at('k_02'), 0.8);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="day" horizon={460} />
      <div style={{position: 'absolute', left: 460, top: 560 + bob + (1 - p) * 60, width: 1000, padding: '26px 34px', background: '#f3ecdd', transform: `rotate(${-3 + Math.sin(t) * 0.8}deg) perspective(900px) rotateX(38deg)`, boxShadow: '0 30px 40px rgba(20,40,70,0.35)', opacity: p}}>
        <div style={{fontFamily: 'serif', fontSize: 22, color: '#555', borderBottom: '2px solid #333', paddingBottom: 6}}>കേരളം · വാർത്ത</div>
        <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 64, color: '#111', lineHeight: 1.15, marginTop: 10}}>കേരളത്തിൽ വർഷം 30,000 ഡിവോഴ്സ്</div>
        <div style={{height: 10, background: '#ccc', marginTop: 16, width: '90%'}} />
        <div style={{height: 10, background: '#ccc', marginTop: 10, width: '75%'}} />
      </div>
      <Chapter n="1" title="മുപ്പതിനായിരം എന്ന നമ്പർ" p={chP(t)} />
    </AbsoluteFill>
  );
};

// B2 the wrong division (k_03)
export const B2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('k_03'), 0, 0, 1.05]]);
  const a = ramp(at('k_03', 0.05));
  const b = ramp(at('k_03', 0.35));
  const c = ramp(at('k_03', 0.7));
  return (
    <AbsoluteFill>
      <PaperBg cam={cam} />
      <BigNum x={W / 2 - 40} y={250} center text={fmtIN(count(t, at('k_03', 0.05), 30000))} color={INK.rust} size={120} p={a} label="ഹർജികൾ" labelColor={INK.ink} />
      <Word x={W / 2} y={420} center text="÷" size={90} color={INK.slate} shadow={false} p={b} />
      <BigNum x={W / 2 - 40} y={520} center text={fmtIN(count(t, at('k_03', 0.35), 110000))} color={INK.indigo} size={120} p={b} label="കല്യാണങ്ങൾ" labelColor={INK.ink} />
      <Word x={W / 2} y={760} center text={'= "നൂറിൽ 27"?'} size={84} color={INK.ink} shadow={false} p={c} />
    </AbsoluteFill>
  );
};

// a stack of case files
const Files: React.FC<{x: number; y: number; n: number; t: number; slide?: number}> = ({x, y, n, t, slide = 0}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const off = i % 3 === 0 ? slide * (500 + random('fs' + i) * 200) : 0;
      return (
        <g key={i} transform={`translate(${off},${-off * 0.15}) rotate(${(random('fr' + i) - 0.5) * 6 + off * 0.02},${x},${y - i * 26})`} opacity={1 - (off > 0 ? slide * 0.2 : 0)}>
          <rect x={x - 170} y={y - i * 26 - 24} width={340} height={24} fill={i % 2 ? '#d8c39a' : '#e4d3ad'} filter="url(#wash)" />
          <rect x={x - 170} y={y - i * 26 - 24} width={340} height={24} fill="none" stroke={INK.ink} strokeWidth={2} filter="url(#inkline)" />
          <line x1={x - 20} y1={y - i * 26 - 24} x2={x - 20} y2={y - i * 26} stroke={INK.rust} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

// B3 petitions, not divorces (k_04–k_06)
export const B3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 40, 1.05], [end('k_06'), 0, 0, 1.0]]);
  const stamp = ramp(at('k_05'), 0.3);
  const slide = ramp(at('k_06'), 1.2);
  return (
    <AbsoluteFill>
      <PaperBg cam={cam} tint={'#e6d3b0'} tint2={INK.mistLight}>
        {/* verandah pillars */}
        {[260, 560, 1360, 1660].map((x) => (
          <g key={x}>
            <rect x={x} y={140} width={70} height={720} fill="#cdbb98" filter="url(#wash)" />
            <rect x={x} y={140} width={70} height={720} fill="none" stroke={INK.ink} strokeWidth={3} filter="url(#inkline)" />
          </g>
        ))}
        <rect x={150} y={860} width={1620} height={30} fill="#9c8661" filter="url(#wash)" />
        <Files x={960} y={860} n={16} t={t} slide={slide} />
      </PaperBg>
      <Slip x={1040} y={180} text="ഹർജികൾ" p={ramp(at('k_04', 0.4))} />
      <div style={{position: 'absolute', left: 640, top: 380, opacity: stamp, transform: `rotate(-12deg) scale(${1.6 - 0.6 * stamp})`, border: `6px solid ${INK.rust}`, color: INK.rust, fontFamily: heavy, fontWeight: 900, fontSize: 60, padding: '6px 26px', background: 'rgba(239,230,210,0.6)'}}>ഡിവോഴ്സ് അല്ല</div>
      <Slip x={1430} y={520} text="ഒത്തുതീർപ്പ്" p={ramp(at('k_06', 0.4))} />
    </AbsoluteFill>
  );
};

// B4 different years arrive at one shore (k_07–k_08)
export const B4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, -60, 0, 1.0], [end('k_08'), 60, 0, 1.06]]);
  const years = ['2006', '2011', '2015', '2019', '2022'];
  const go = ramp(at('k_07', 0.2), 3);
  const cross = ramp(at('k_08', 0.5), 0.4);
  return (
    <AbsoluteFill>
      <Backwater
        cam={cam}
        t={t}
        tod="dusk"
        horizon={420}
        mid={
          <g>
            {years.map((y, i) => {
              const sy = 520 + i * 105;
              const x = interpolate(go, [0, 1], [120, 1240 - i * 30]);
              return (
                <g key={y}>
                  <line x1={60} y1={sy + 10} x2={x + 40} y2={sy + 10} stroke={INK.paper} strokeWidth={2} strokeDasharray="10 12" opacity={0.6} />
                  <InkVallam x={x} y={sy} w={200} hull={INK.rust} line={INK.ink} t={t + i} />
                  <text x={150} y={sy - 6} fontFamily={heavy} fontWeight={900} fontSize={34} fill={INK.paper}>{y}</text>
                </g>
              );
            })}
            <rect x={1480} y={480} width={22} height={560} fill={INK.ink} opacity={0.8} />
          </g>
        }
      />
      <Slip x={1520} y={470} text="ഈ വർഷത്തെ ഹർജി" p={ramp(at('k_07', 0.6))} />
      <div style={{position: 'absolute', left: 720, top: 120, opacity: ramp(at('k_08')), fontFamily: heavy, fontWeight: 900, fontSize: 80, color: INK.paper, textShadow: '0 3px 14px rgba(0,0,0,0.45)'}}>
        ÷ = നിരക്ക്
        <div style={{position: 'absolute', left: -20, right: -20, top: 52, height: 10, background: INK.amberHot, transform: `scaleX(${cross}) rotate(-6deg)`, transformOrigin: 'left'}} />
      </div>
    </AbsoluteFill>
  );
};

// B5 living apart, uncounted (k_09–k_10)
export const B5: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [end('k_10'), -80, 0, 1.08]]);
  const apart = ramp(at('k_09', 0.4), 1.2);
  return (
    <AbsoluteFill>
      <Backwater
        cam={cam}
        t={t}
        tod="night"
        horizon={600}
        palms
        far={
          <g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <InkHouse x={180 + i * 430} y={620} w={240} wall={INK.slate} roof={INK.rust} line={INK.ink} lit={i === 1 || i === 3 ? 1 - apart * 0.6 : 1} />
              </g>
            ))}
            {/* the second home: a lit window apart on the far right */}
            <g opacity={apart}>
              <InkHouse x={1700} y={620} w={160} wall={INK.slate} roof={INK.rust} line={INK.ink} />
            </g>
          </g>
        }
      />
      <Slip x={1300} y={150} text="ഒരു കണക്കിലും ഇല്ല" p={ramp(at('k_10'))} />
    </AbsoluteFill>
  );
};

// B6 the real problem, look inside (k_11–k_12)
export const B6: React.FC = () => {
  const {t, at, end} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k_12', 0.3), 0, 0, 1.05], [end('k_12') + 0.4, 485, -45, 2.6]]);
  return (
    <AbsoluteFill>
      <Backwater
        cam={cam}
        t={t}
        tod="night"
        horizon={600}
        rain={0.5}
        mid={<InkHouse x={640} y={640} w={640} wall={INK.slate} roof={INK.rust} line={INK.ink} />}
      />
    </AbsoluteFill>
  );
};
