// Hook, story (Sneha & Rahul), bridge, naming
import React from 'react';
import {useShot, camAt, drift, Stamp, Num} from './kit';
import {Shot, Room, Bubble, Speech, Clock, BigWord, Glasses, interpolate, clamp, C, font, heavy, Ink, D, Wash, rectD, Fig, T} from './s2';
import {Chat, BigPhone, Alarm, Saree, Loop, Block, Skyline, SunMoon, Table, Chair, Building, Meter, SNEHA, RAHUL, RED, REDW, BLUEW, TEALW, WARMW, NIGHTW} from './s3';

const OK = 'ഓക്കെ';

// H1 h_01: long message sent, then "ok" lands
export const H1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('h_01', 0.75), 0, 40, 1.15], [at('h_01', 1) + 0.8, 0, 50, 1.2]]);
  return (
    <Shot cam={cam}>
      <BigPhone x={960} y={540} s={0.78}>
        <Chat x={436} y={60} w={380} scribble={6} me p={ramp(0.05, 0.35)} ticks={2} blue />
        <Chat x={24} y={330} w={190} text={OK} size={54} p={ramp(at('h_01', 0.42), 0.3)} />
      </BigPhone>
      <BigWord x={1500} y={600} text="?" size={260} color={RED} p={ramp(at('h_01', 0.8), 0.3)} />
    </Shot>
  );
};
// H2 h_02-h_03: two readers of the same ok
export const H2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  const right = ramp(at('h_03'), 0.6);
  return (
    <Shot cam={cam}>
      <Wash d={rectD(80, 140, 840, 840)} fill={TEALW} p={ramp(0.1, 0.6)} />
      <Wash d={rectD(1000, 140, 840, 840)} fill={REDW} p={right} />
      <Ink w={4}><D p={ramp(0, 0.8)} d="M960,120 L950,500 L968,1000" /></Ink>
      <Chat x={300} y={250} w={190} text={OK} size={50} p={ramp(0.1, 0.3)} />
      <Fig x={500} y={860} s={1.6} fill={RAHUL} arm="phone" p={ramp(0.1, 0.8)} />
      <Bubble x={560} y={470} w={460} text="തിരക്കിലായിരിക്കും" size={38} p={ramp(at('h_02', 0.45), 0.4)} />
      <Chat x={1220} y={250} w={190} text={OK} size={50} p={right} />
      <Fig x={1420} y={860} s={1.6} fill={SNEHA} arm="phone" p={right} />
      <Bubble x={1390} y={500} w={420} text="എന്നോട് ദേഷ്യമാണ്" size={36} p={ramp(at('h_03', 0.45), 0.4)} rot={-4} />
      <Bubble x={1560} y={380} w={340} text="എന്നെ വേണ്ട" size={40} p={ramp(at('h_03', 0.8), 0.4)} rot={5} />
      <Alarm x={1740} y={760} s={0.7} ring={ramp(at('h_03', 0.5), 0.3)} t={t} p={ramp(at('h_03', 0.5), 0.3)} />
    </Shot>
  );
};
// H3 h_04-h_05: the loop: fear -> rejection
export const H3: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.12], [at('h_05', 1), 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <Fig x={960} y={760} s={1.3} fill={SNEHA} p={ramp(0, 0.9)} />
      <Alarm x={960} y={330} s={0.8} ring={ramp(at('h_05', 0.3), 0.3)} t={t} p={ramp(at('h_04', 0.3), 0.4)} />
      <Loop x={960} y={540} r={400} labels={['പേടി', 'പെരുമാറ്റം', 'തിരസ്കരണം']} p={interpolate(t, [at('h_05', 0.35), at('h_05', 0.95)], [0, 1], clamp)} hot={2} size={48} />
    </Shot>
  );
};
// S1 s_01-s_02: Sneha & Rahul, Kochi
export const S1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.15], [at('s_02', 1), 0, 20, 1.0]]);
  return (
    <Shot cam={cam} over={<Stamp p={ramp(0.1, 0.4)} />}>
      <Skyline y={760} p={ramp(0.1, 2)} />
      <Fig x={820} y={900} s={1.7} fill={SNEHA} p={ramp(at('s_02'), 0.9)} />
      <Fig x={1100} y={900} s={1.75} fill={RAHUL} flip p={ramp(at('s_02', 0.15), 0.9)} />
      <T x={820} y={1010} size={44} anchor="middle" p={ramp(at('s_02', 0.2), 0.4)}>സ്നേഹ</T>
      <T x={1100} y={1010} size={44} anchor="middle" p={ramp(at('s_02', 0.35), 0.4)}>രാഹുൽ</T>
      <BigWord x={960} y={260} text="കൊച്ചി" size={70} p={ramp(at('s_02', 0.7), 0.4)} />
    </Shot>
  );
};
// S2 s_03-s_04: three sarees fly into the phone; long message typed
export const S2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 12, 0.04);
  const fly = (i: number) => interpolate(t, [at('s_03', 0.55 + i * 0.12), at('s_03', 0.75 + i * 0.12)], [0, 1], clamp);
  const sar = [['#3d6fd1', '#f0a10a'], ['#c0306a', '#f3dca8'], ['#2a9d6a', '#d9342b']];
  return (
    <Shot cam={cam}>
      <Fig x={380} y={900} s={1.7} fill={SNEHA} arm="phone" p={ramp(0, 0.8)} />
      <T x={380} y={260} size={46} anchor="middle" p={ramp(0.2, 0.4)}>ചൊവ്വാഴ്ച · ഉച്ച</T>
      {sar.map(([c, b], i) => {
        const u = fly(i);
        const x0 = 260 + i * 150, y0 = 420, x1 = 1270, y1 = 330 + i * 150;
        return <Saree key={i} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 120} color={c} border={b} s={1 - u * 0.35} rot={-8 + i * 8} p={ramp(at('s_03', 0.2 + i * 0.08), 0.3)} />;
      })}
      <BigPhone x={1340} y={560} s={0.95}>
        <Chat x={436} y={420} w={380} scribble={5} me p={ramp(at('s_04', 0.1), 0.4)} ticks={2} />
      </BigPhone>
    </Shot>
  );
};
// S3 s_05-s_06: ten minutes; "ok"
export const S3: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('s_05', 0.6), 0, 60, 1.18], [at('s_06', 1), 40, 80, 1.3]]);
  const mins = interpolate(t, [0.1, at('s_05', 0.45)], [0, 10], clamp);
  return (
    <Shot cam={cam}>
      <Clock x={380} y={420} r={150} h={1} m={15 + mins} p={ramp(0, 0.4)} />
      <T x={380} y={660} size={54} anchor="middle" p={ramp(0.2, 0.4)}>+10 മിനിറ്റ്</T>
      <BigPhone x={1150} y={560} s={1.0}>
        <Chat x={436} y={20} w={380} scribble={5} me ticks={2} blue />
        <g transform="translate(0,-90)"><Chat x={436} y={300} w={330} scribble={3} me ticks={2} blue /></g>
        <Chat x={24} y={430} w={210} text={OK} size={58} p={ramp(at('s_05', 0.62), 0.25)} />
      </BigPhone>
      <T x={1600} y={880} size={48} anchor="middle" color={RED} p={ramp(at('s_06', 0.4), 0.4)}>ഇമോജി പോലുമില്ല</T>
    </Shot>
  );
};
// S4 s_07-s_08: reopening the message; guesses swirl
export const S4: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 14, 0.06);
  const opens = Math.floor(interpolate(t, [at('s_07', 0.1), at('s_08', 1)], [1, 9], clamp));
  const glow = 0.5 + 0.5 * Math.abs(Math.sin(t * 2.2));
  return (
    <Shot cam={cam} tint={REDW}>
      <Table x={760} y={700} w={600} />
      <Fig x={620} y={760} s={1.6} pose="sit" fill={SNEHA} arm="phone" />
      <rect x={640} y={500} width={34} height={56} rx={6} fill="#bfe9ff" stroke={C.ink} strokeWidth={3} opacity={glow} />
      <T x={700} y={420} size={60} anchor="middle" color={RED} weight={700} p={ramp(at('s_07', 0.3), 0.3)}>{'×' + opens}</T>
      <Bubble x={1300} y={300} w={560} text="ഇന്നലെ ഞാൻ പറഞ്ഞത്?" size={40} p={ramp(at('s_08', 0.1), 0.4)} rot={-3} />
      <Bubble x={1380} y={560} w={540} text="എന്റെ വീട്ടുകാർ?" size={42} p={ramp(at('s_08', 0.55), 0.4)} rot={4} />
    </Shot>
  );
};
// S5 s_09: by evening the doubt hardens into a block
export const S5: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.05], [at('s_09', 1) + 0.5, 0, -30, 1.12]]);
  const u = interpolate(t, [0, at('s_09', 0.6)], [0, 1], clamp);
  return (
    <Shot cam={cam} dark={u * 0.35}>
      <SunMoon x={1500} y={260} u={u} />
      <Bubble x={760} y={380} w={420} text="സംശയം" size={50} p={1 - ramp(at('s_09', 0.6), 0.3)} />
      <Block x={760} y={640} text="ഉറപ്പ്" p={ramp(at('s_09', 0.65), 0.35)} w={360} color="#c7ccd2" />
      <Fig x={760} y={960} s={1.2} fill={SNEHA} />
    </Shot>
  );
};
// S6 s_10-s_12: evening, cold welcome, three questions, fight
export const S6: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('s_12', 0.3), 30, 20, 1.08], [at('s_12', 1), 30, 20, 1.16]]);
  const walk = interpolate(t, [0.1, at('s_10', 0.4)], [0, 1], clamp);
  const fight = ramp(at('s_12', 0.55), 0.5);
  return (
    <Shot cam={cam} tint={fight > 0 ? `rgba(217,52,43,${0.28 * fight})` : undefined}>
      <Room x={160} y={90} w={1600} h={900} wash={NIGHTW} clock={[7, 50]} sofa />
      <Fig x={440} y={800} s={1.5} pose="sit" fill={SNEHA} arm="phone" flip={false} />
      <Fig x={1450 - walk * 420} y={850} s={1.6} pose={walk < 1 ? 'walk' : 'stand'} step={t * 7} fill={RAHUL} flip />
      <Speech x={1100} y={330} w={360} text="എന്ത് പറ്റി?" p={ramp(at('s_11', 0.0), 0.3)} flip />
      <Speech x={540} y={360} w={340} text="ഒന്നുമില്ല." p={ramp(at('s_11', 0.6), 0.3)} />
      <T x={1260} y={250} size={50} anchor="middle" color={RED} p={ramp(at('s_12', 0.1), 0.3)}>×3</T>
      <g opacity={fight}>
        <Ink w={7} color={RED}><path d="M760,520 l40,-30 l-10,40 l50,-20 l-20,40 M1060,500 l-40,-30 l10,40 l-50,-20 l20,40" /></Ink>
      </g>
    </Shot>
  );
};
// S7 s_13-s_15: rewind to noon: Rahul in a client meeting
export const S7: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.1], [at('s_14', 1), 0, 0, 1.0], [at('s_15', 1), 260, 60, 1.25]]);
  const rew = 1 - ramp(0, 0.6);
  return (
    <Shot cam={cam} tint={BLUEW}>
      <Wash d={rectD(240, 180, 520, 300)} fill="rgba(255,255,255,0.7)" />
      <Ink w={4}><path d="M240,180 L760,180 L760,480 L240,480 Z M300,420 L380,330 L460,380 L560,260 L700,300" /></Ink>
      <Table x={960} y={720} w={1100} />
      <Fig x={560} y={720} s={1.3} pose="sit" fill="#e3d9c9" />
      <Fig x={820} y={700} s={1.3} pose="stand" fill="#d9e0cf" arm="reach" />
      <Fig x={1350} y={720} s={1.35} pose="sit" fill={RAHUL} flip arm="phone" />
      <T x={1350} y={950} size={42} anchor="middle" p={ramp(at('s_14', 0.0), 0.4)}>രാഹുൽ · മീറ്റിംഗ്</T>
      <Chat x={1450} y={360} w={200} text={OK} size={50} me p={ramp(at('s_14', 0.6), 0.3)} />
      <Bubble x={1500} y={240} w={500} text="കണ്ടു, പിന്നെ നോക്കാം" size={38} p={ramp(at('s_15', 0.2), 0.4)} />
      <BigWord x={960} y={150} text="ഉച്ചയ്ക്ക്" size={64} p={ramp(at('s_13', 0.3), 0.4)} />
      {rew > 0 ? <rect x={-500} y={-500} width={3000} height={2200} fill="#fff" opacity={rew * 0.8} /> : null}
    </Shot>
  );
};
// S8 s_16-s_17: two rooms at night; the fear came true
export const S8: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('s_17', 1), 0, 0, 1.08]]);
  return (
    <Shot cam={cam} dark={0.2}>
      <Room x={80} y={140} w={860} h={800} wash={NIGHTW} clock={[11, 20]} sofa={false} />
      <Room x={980} y={140} w={860} h={800} wash={NIGHTW} clock={[11, 20]} sofa={false} />
      <Fig x={420} y={780} s={1.4} pose="sit" fill={SNEHA} />
      <Fig x={1500} y={780} s={1.4} pose="sit" fill={RAHUL} flip />
      <g opacity={ramp(at('s_17', 0.3), 0.5)}>
        <rect x={560} y={440} width={800} height={160} rx={20} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <text x={960} y={540} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={54} fill={C.ink}>പേടിച്ചത് തന്നെ സംഭവിച്ചു</text>
      </g>
    </Shot>
  );
};
// B1 b_01-b_02: from the last episode to this one
export const B1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, -200, 0, 1.0], [at('b_02', 0.3), 200, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <g transform="translate(560,520)">
        <rect x={-300} y={-260} width={600} height={520} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <Glasses x={0} y={-40} s={0.42} p={ramp(0, 0.6)} />
        <T x={0} y={150} size={44} anchor="middle">SERIES 02</T>
        <T x={0} y={210} size={40} anchor="middle" color={C.inkSoft}>ന്യൂറോട്ടിസിസം</T>
      </g>
      <Ink w={6}><D p={ramp(at('b_02'), 0.8)} d="M900,520 Q1100,420 1300,520 M1270,490 L1300,520 L1262,540" /></Ink>
      <g transform="translate(1660,520)" opacity={ramp(at('b_02', 0.3), 0.5)}>
        <rect x={-300} y={-260} width={600} height={520} fill={C.card} stroke={RED} strokeWidth={6} />
        <Alarm x={0} y={-50} s={0.9} ring={ramp(at('b_02', 0.7), 0.3)} t={t} />
        <T x={0} y={150} size={44} anchor="middle">SERIES 03</T>
        <T x={0} y={210} size={40} anchor="middle" color={RED}>ഒരു പ്രത്യേക പേടി</T>
      </g>
    </Shot>
  );
};
// N1 n_01-n_04: three things the mind does
export const N1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.03);
  const panels = [
    {id: 'n_02', label: 'പ്രതീക്ഷിക്കും', x: 360},
    {id: 'n_03', label: 'കാണും', x: 960},
    {id: 'n_04', label: 'റിയാക്ട് ചെയ്യും', x: 1560},
  ];
  return (
    <Shot cam={cam}>
      {panels.map((pn, i) => {
        const p = ramp(at(pn.id), 0.5);
        const active = t >= at(pn.id) && t < (i < 2 ? at(panels[i + 1].id) : 999);
        return (
          <g key={i} opacity={0.25 + 0.75 * p}>
            <rect x={pn.x - 260} y={220} width={520} height={640} rx={24} fill={active ? '#fff' : C.card} stroke={active ? RED : C.ink} strokeWidth={active ? 7 : 4} />
            <text x={pn.x - 220} y={300} fontFamily={heavy} fontWeight={900} fontSize={64} fill={RED}>{i + 1}</text>
            {i === 0 ? (
              <g>
                <Fig x={pn.x} y={720} s={1.2} fill={SNEHA} />
                <Ink w={4} color={RED}>{[0, 1, 2].map((k) => <path key={k} d={`M${pn.x - 60 - k * 40},${470 - k * 10} q60,-${40 + k * 20} 120,0`} opacity={0.4 + 0.3 * Math.sin(t * 3 + k)} transform={`translate(${k * 40},0)`} />)}</Ink>
              </g>
            ) : i === 1 ? (
              <g>
                <Chat x={pn.x - 90} y={420} w={180} text={OK} size={46} />
                <Ink w={7}><circle cx={pn.x} cy={480} r={120} /><path d={`M${pn.x + 85},${565} L${pn.x + 170},${660}`} strokeWidth={14} /></Ink>
              </g>
            ) : (
              <g>
                <Ink w={8} color={RED}><path d={`M${pn.x},420 l40,90 l90,-30 l-50,80 l80,60 l-100,10 l10,100 l-70,-70 l-70,70 l10,-100 l-100,-10 l80,-60 l-50,-80 l90,30 Z`} fill="rgba(217,52,43,0.25)" /></Ink>
              </g>
            )}
            <T x={pn.x} y={820} size={44} anchor="middle">{pn.label}</T>
          </g>
        );
      })}
    </Shot>
  );
};
// N2 n_05: the name
export const N2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.15], [at('n_05', 1), 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <Alarm x={960} y={330} s={1.1} ring={0.6} t={t} p={ramp(0, 0.4)} />
      <BigWord x={960} y={640} text="റിജക്ഷൻ സെൻസിറ്റിവിറ്റി" size={110} p={ramp(at('n_05', 0.1), 0.5)} />
      <T x={960} y={760} size={50} anchor="middle" color={C.inkSoft} p={ramp(at('n_05', 0.55), 0.5)}>തിരസ്കരിക്കപ്പെടുമോ എന്ന പേടി</T>
    </Shot>
  );
};
// N3 n_06-n_07: who studied it; a trait everyone has
export const N3: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, -60, 0, 1.0], [at('n_07', 0.1), 80, 0, 1.0]]);
  const dots = Array.from({length: 40}).map((_, i) => {
    const v = (Math.sin(i * 7.31) + Math.sin(i * 3.17)) / 2;
    return [1500 + v * 360, 640 - (i % 8) * 40];
  });
  return (
    <Shot cam={cam}>
      <Building x={460} y={820} s={0.85} p={ramp(0, 1.4)} />
      <T x={420} y={900} size={40} anchor="middle" p={ramp(at('n_06', 0.4), 0.4)}>കൊളംബിയ യൂണിവേഴ്സിറ്റി</T>
      <Fig x={760} y={840} s={1.3} fill="#e3d9c9" arm="hold" p={ramp(at('n_06', 0.3), 0.6)} />
      <g opacity={ramp(at('n_07'), 0.5)}>
        <Ink w={5}><path d="M1080,720 L1920,720" /></Ink>
        <T x={1100} y={780} size={34}>കുറവ്</T>
        <T x={1900} y={780} size={34} anchor="end">കൂടുതൽ</T>
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={i % 3 ? C.inkSoft : RED} opacity={ramp(at('n_07', 0.2 + (i / 40) * 0.5), 0.2)} />)}
        <T x={1500} y={300} size={56} anchor="middle" weight={700}>രോഗമല്ല</T>
      </g>
    </Shot>
  );
};
