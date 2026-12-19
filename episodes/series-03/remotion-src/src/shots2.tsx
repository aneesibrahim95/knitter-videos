// Experiments, Cyberball, self-fulfilling prophecy, three reactions, origins
import React from 'react';
import {useShot, camAt, drift, Num} from './kit';
import {Shot, Bubble, Speech, BigWord, Dial, Card, interpolate, clamp, C, font, heavy, Ink, D, Wash, rectD, Fig, T} from './s2';
import {Chat, Alarm, Loop, Meter, Table, Chair, Monitor, Player, Ball, arcPos, Globe, Cross, SNEHA, RAHUL, RED, REDW, BLUEW, TEALW, WARMW, NIGHTW} from './s3';

const STR = '#d9e0cf';
// K11 k1_01-k1_03: lab, 10-minute chat with a stranger (a plant)
export const K11: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.12], [at('k1_02', 1), 0, 0, 1.0], [at('k1_03', 1), 220, 0, 1.15]]);
  const talk = Math.floor(t * 0.9) % 2;
  return (
    <Shot cam={cam} tint={BLUEW}>
      <BigWord x={960} y={150} text="ലാബ്" size={64} p={ramp(0.1, 0.4)} />
      <Chair x={700} y={760} p={ramp(0, 0.6)} />
      <Chair x={1220} y={760} flip p={ramp(0, 0.6)} />
      <Fig x={700} y={760} s={1.4} pose="sit" fill={SNEHA} p={ramp(at('k1_02'), 0.6)} />
      <Fig x={1220} y={760} s={1.4} pose="sit" fill={STR} flip p={ramp(at('k1_02', 0.2), 0.6)} />
      {t > at('k1_02', 0.5) ? <Speech x={talk ? 820 : 1100} y={380} w={160} text="..." flip={!talk} /> : null}
      <T x={960} y={980} size={52} anchor="middle" p={ramp(at('k1_02', 0.6), 0.4)}>10 മിനിറ്റ്</T>
      <g opacity={ramp(at('k1_03', 0.4), 0.4)} transform="translate(1340,520) rotate(6)">
        <rect x={-10} y={-40} width={300} height={70} rx={10} fill="#fff7c9" stroke={C.ink} strokeWidth={3} />
        <text x={140} y={8} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={32} fill={C.ink}>ഗവേഷകരുടെ ആൾ</text>
      </g>
    </Shot>
  );
};
// K12 k1_04-k1_05: "he doesn't want to continue"; empty chair
export const K12: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  const gone = ramp(at('k1_04', 0.5), 0.6);
  return (
    <Shot cam={cam} tint={BLUEW}>
      <Chair x={700} y={760} />
      <Chair x={1220} y={760} flip />
      <Fig x={700} y={760} s={1.4} pose="sit" fill={SNEHA} />
      <Fig x={1220} y={760} s={1.4} pose="sit" fill={STR} flip o={1 - gone} />
      <Fig x={1600} y={840} s={1.5} fill="#e3d9c9" arm="hold" flip p={ramp(0, 0.6)} />
      <Speech x={1300} y={340} w={640} text="തുടരാൻ താല്പര്യമില്ല" p={ramp(at('k1_04', 0.4), 0.4)} flip />
      <BigWord x={1220} y={620} text="?" size={200} color={RED} p={ramp(at('k1_05', 0.2), 0.3)} />
      <T x={1220} y={980} size={44} anchor="middle" color={RED} p={ramp(at('k1_05', 0.3), 0.3)}>കാരണം പറഞ്ഞില്ല</T>
    </Shot>
  );
};
// K13 k1_06-k1_08: two moods for the same words
export const K13: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k1_08', 1), 0, 0, 1.1]]);
  const drop = interpolate(t, [at('k1_07', 0.1), at('k1_07', 0.6)], [0.8, 0.18], clamp);
  return (
    <Shot cam={cam}>
      <Wash d={rectD(1000, 160, 820, 800)} fill={REDW} p={ramp(at('k1_07'), 0.5)} />
      <Fig x={520} y={820} s={1.5} fill={RAHUL} p={ramp(0, 0.6)} />
      <Meter x={780} y={820} v={0.78} label="മൂഡ്" p={ramp(0.2, 0.4)} />
      <T x={600} y={260} size={40} anchor="middle" color={C.inkSoft} p={ramp(at('k1_06', 0.3), 0.4)}>സെൻസിറ്റിവിറ്റി കുറഞ്ഞവർ</T>
      <Fig x={1300} y={820} s={1.5} fill={SNEHA} p={ramp(at('k1_07'), 0.6)} />
      <Meter x={1560} y={820} v={drop} label="മൂഡ്" p={ramp(at('k1_07'), 0.4)} />
      <T x={1380} y={260} size={40} anchor="middle" color={RED} p={ramp(at('k1_07', 0.1), 0.4)}>സെൻസിറ്റിവിറ്റി കൂടിയവർ</T>
      <BigWord x={960} y={1010} text="അതേ വാക്കുകൾ" size={64} p={ramp(at('k1_08', 0.2), 0.4)} />
    </Shot>
  );
};
// K14 k1_09-k1_10: dating students, months; partner's coolness read as deliberate
export const K14: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 14, 0.05);
  const months = Math.floor(interpolate(t, [0.3, at('k1_09', 1)], [1, 4], clamp));
  const turn = ramp(at('k1_10', 0.1), 0.6);
  return (
    <Shot cam={cam}>
      <g transform="translate(330,360)" opacity={ramp(0, 0.4)}>
        <rect x={-130} y={-130} width={260} height={260} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <rect x={-130} y={-130} width={260} height={64} fill={RED} />
        <text x={0} y={60} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={110} fill={C.ink}>{months}</text>
        <T x={0} y={190} size={40} anchor="middle">മാസം</T>
      </g>
      <Fig x={1000} y={850} s={1.6} fill={SNEHA} />
      <Fig x={1300} y={850} s={1.6} fill={RAHUL} flip={turn < 0.5} />
      <Bubble x={900} y={420} w={420} text="മനഃപൂർവം" size={56} p={ramp(at('k1_10', 0.55), 0.4)} rot={-4} />
      <Alarm x={1580} y={420} s={0.6} ring={ramp(at('k1_10', 0.55), 0.3)} t={t} p={ramp(at('k1_10', 0.5), 0.3)} />
    </Shot>
  );
};
// K21 k2_01: just overthinking? weak?
export const K21: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.1], [at('k2_01', 1), 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <BigWord x={960} y={430} text="ഓവർതിങ്കിംഗ്?" size={130} p={ramp(at('k2_01', 0.1), 0.4)} />
      <BigWord x={960} y={700} text="ദൗർബല്യം?" size={130} color={RED} p={ramp(at('k2_01', 0.6), 0.4)} />
    </Shot>
  );
};
// K22 k2_02-k2_04: the online ball game; then you are left out
export const K22: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k2_04', 1), 0, 0, 1.08]]);
  const P: [number, number][] = [[960, 440], [560, 760], [1360, 760]];
  const excl = t > at('k2_04', 0.25);
  const seq = excl ? [1, 2] : [0, 1, 2, 0, 2, 1, 0];
  const per = 1.1;
  const k = Math.floor(t / per);
  const u = (t % per) / per;
  const a = seq[k % seq.length], b = seq[(k + 1) % seq.length];
  const pos = arcPos([P[a][0], P[a][1] - 120], [P[b][0], P[b][1] - 120], u, 140);
  return (
    <Shot cam={cam}>
      <Monitor x={960} y={560} w={1240} h={720} p={ramp(0, 0.5)}>
        <g transform="translate(-960,-560)">
          {P.map(([x, y], i) => <Player key={i} x={x} y={y + 60} label={i === 0 ? 'നിങ്ങൾ' : undefined} fill={i === 0 ? SNEHA : C.card} sad={i === 0 && excl ? ramp(at('k2_04', 0.6), 1) : 0} />)}
          {t > at('k2_03') ? <Ball x={pos[0]} y={pos[1]} /> : null}
        </g>
      </Monitor>
      <T x={960} y={110} size={46} anchor="middle" p={ramp(at('k2_02', 0.3), 0.4)}>ഒരു ഇന്റർനെറ്റ് കളി</T>
    </Shot>
  );
};
// K23 k2_05: 62 countries, 1,400+ people
export const K23: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  const n = Math.round(interpolate(t, [0.1, at('k2_05', 0.7)], [0, 62], clamp));
  return (
    <Shot cam={cam}>
      <Globe x={620} y={540} r={330} n={n} t={t} p={ramp(0, 0.4)} />
      <Num x={1380} y={480} text={String(n)} size={220} color={RED} p={ramp(0.1, 0.3)} />
      <T x={1380} y={570} size={50} anchor="middle" p={ramp(0.2, 0.4)}>രാജ്യങ്ങൾ</T>
      <Num x={1380} y={800} text="1,400+" size={140} p={ramp(at('k2_05', 0.55), 0.4)} />
      <T x={1380} y={880} size={44} anchor="middle" p={ramp(at('k2_05', 0.6), 0.4)}>ആളുകൾ</T>
    </Shot>
  );
};
// K24 k2_06-k2_07: a few minutes left out: mood, self-worth, belonging fall; even vs a computer
export const K24: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k2_07', 1), 0, 0, 1.1]]);
  const fall = (f: number) => interpolate(t, [at('k2_06', f), at('k2_06', f + 0.25)], [0.8, 0.25], clamp);
  return (
    <Shot cam={cam}>
      <Player x={360} y={720} fill={SNEHA} sad={1} s={1.5} />
      <Meter x={760} y={760} v={fall(0.05)} label="മൂഡ്" />
      <Meter x={980} y={760} v={fall(0.25)} label="ആത്മാഭിമാനം" />
      <Meter x={1200} y={760} v={fall(0.5)} label="ഒപ്പമുണ്ട്" />
      <g opacity={ramp(at('k2_07'), 0.5)} transform="translate(1600,440)">
        <rect x={-160} y={-110} width={320} height={220} rx={20} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <rect x={-90} y={-60} width={180} height={110} rx={12} fill="#cfe3ef" stroke={C.ink} strokeWidth={3} />
        <circle cx={-40} cy={-5} r={14} fill={C.ink} /><circle cx={40} cy={-5} r={14} fill={C.ink} />
        <T x={0} y={180} size={42} anchor="middle">കമ്പ്യൂട്ടർ</T>
      </g>
      <T x={1600} y={800} size={44} anchor="middle" color={RED} p={ramp(at('k2_07', 0.6), 0.4)}>എന്നിട്ടും വേദന</T>
    </Shot>
  );
};
// K25 k2_08-k2_10: a human alarm, louder in some
export const K25: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, -240, 0, 1.0], [at('k2_09', 1), -240, 0, 1.0], [at('k2_10', 0.3), 240, 0, 1.0]]);
  const fire = 0.7 + 0.3 * Math.sin(t * 9);
  return (
    <Shot cam={cam} dark={0.25}>
      <BigWord x={720} y={200} text="ദൗർബല്യമല്ല" size={76} p={ramp(0.1, 0.4)} />
      <BigWord x={720} y={560} text="മനുഷ്യസഹജം" size={110} color={RED} p={ramp(0.4, 0.4) * (1 - ramp(at('k2_09'), 0.4))} />
      {/* ancient group round a fire, one outside */}
      <g opacity={ramp(at('k2_09'), 0.6)}>
        <circle cx={600} cy={760} r={140 * fire} fill={C.amber} opacity={0.35} filter="url(#glow)" />
        <Ink w={4}><path d="M570,800 L600,720 L630,800 Z" fill={C.amber} /></Ink>
        {[[420, 820], [500, 860], [700, 860], [780, 820]].map(([x, y], i) => <Fig key={i} x={x} y={y} s={0.9} pose="sit" fill={C.warm} flip={i > 1} />)}
        <Fig x={1050} y={860} s={0.9} fill="#9aa3ad" o={0.8} />
        <Alarm x={1050} y={600} s={0.45} ring={0.6} t={t} />
      </g>
      {/* two people, two bell sizes */}
      <g opacity={ramp(at('k2_10'), 0.5)}>
        <Fig x={1500} y={860} s={1.3} fill={RAHUL} />
        <Alarm x={1500} y={560} s={0.35} ring={0.2} t={t} />
        <Fig x={1880} y={860} s={1.3} fill={SNEHA} />
        <Alarm x={1880} y={530} s={0.8} ring={1} t={t} />
      </g>
    </Shot>
  );
};
// K31 k3_01-k3_03: diaries; after a fight the partner pulls back
export const K31: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 12, 0.05);
  const page = Math.floor(interpolate(t, [at('k3_02', 0.3), at('k3_03', 0.3)], [1, 21], clamp));
  return (
    <Shot cam={cam}>
      <BigWord x={960} y={170} text="ഏറ്റവും പ്രധാനം" size={70} p={ramp(0.1, 0.4) * (1 - ramp(at('k3_02'), 0.4))} />
      <g transform="translate(620,560) rotate(-3)" opacity={ramp(at('k3_02'), 0.5)}>
        <rect x={-300} y={-230} width={600} height={460} fill="#fff7c9" stroke={C.ink} strokeWidth={4} />
        <line x1={0} y1={-230} x2={0} y2={230} stroke={C.ink} strokeWidth={4} />
        <T x={-150} y={-150} size={44} anchor="middle">ഡയറി</T>
        <T x={150} y={-150} size={44} anchor="middle">ദിവസം {page}</T>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-260},${-60 + i * 60} q40,-10 80,0 t80,0 t60,0`} stroke={C.inkSoft} strokeWidth={5} fill="none" />)}
        {[0, 1, 2, 3].map((i) => <path key={'r' + i} d={`M${40},${-60 + i * 60} q40,-10 80,0 t80,0 t60,0`} stroke={C.inkSoft} strokeWidth={5} fill="none" />)}
      </g>
      <g opacity={ramp(at('k3_03', 0.3), 0.5)}>
        <T x={1300} y={420} size={46} color={RED}>വഴക്ക്</T>
        <Ink w={6}><path d="M1480,410 L1560,410 M1540,390 L1560,410 L1540,430" /></Ink>
        <Fig x={1680} y={700} s={1.3} fill={RAHUL} flip />
        <Cross x={1680} y={480} s={0.4} p={ramp(at('k3_03', 0.6), 0.4)} />
        <T x={1680} y={830} size={40} anchor="middle">ദേഷ്യം, അകൽച്ച</T>
      </g>
    </Shot>
  );
};
// K32 k3_04-k3_06: lab conflict talk; her tone, his anger rises
export const K32: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k3_06', 1), 0, 0, 1.1]]);
  const v = interpolate(t, [at('k3_05'), at('k3_06', 0.6)], [0.2, 0.9], clamp);
  return (
    <Shot cam={cam} tint={BLUEW}>
      <Table x={960} y={720} w={700} />
      <Fig x={720} y={720} s={1.35} pose="sit" fill={SNEHA} />
      <Fig x={1200} y={720} s={1.35} pose="sit" fill={RAHUL} flip />
      <T x={960} y={180} size={48} anchor="middle" p={ramp(at('k3_04', 0.4), 0.4)}>ഒരു തർക്കവിഷയം</T>
      <g opacity={ramp(at('k3_05', 0.05), 0.3)}>
        <Ink w={6} color={RED}><path d="M720,420 l30,-40 l20,30 l30,-50 l20,40 l30,-30" /></Ink>
      </g>
      <Speech x={600} y={300} w={300} text="ദേഷ്യം" p={ramp(at('k3_05', 0.15), 0.3)} />
      <Speech x={560} y={180} w={380} text="കുറ്റം എന്റേതല്ല" p={ramp(at('k3_05', 0.45), 0.3)} />
      <Speech x={700} y={70} w={300} text="കളിയാക്കൽ" p={ramp(at('k3_05', 0.75), 0.3)} />
      <g transform="translate(1520,780)"><Dial x={0} y={0} r={170} v={v} p={ramp(at('k3_06'), 0.4)} label={false} /></g>
      <T x={1520} y={860} size={40} anchor="middle" p={ramp(at('k3_06'), 0.4)}>പങ്കാളിയുടെ ദേഷ്യം</T>
    </Shot>
  );
};
// K33 k3_07: relationships end sooner
export const K33: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.03);
  const g = interpolate(t, [0.2, at('k3_07', 0.9)], [0, 1], clamp);
  const lineLen = (stop: number) => 260 + Math.min(g, stop) * 1300;
  return (
    <Shot cam={cam}>
      <T x={260} y={380} size={40} color={C.inkSoft}>സെൻസിറ്റിവിറ്റി കുറഞ്ഞവർ</T>
      <path d={`M260,440 L${lineLen(1)},440`} stroke={C.green} strokeWidth={14} strokeLinecap="round" />
      <T x={260} y={680} size={40} color={RED}>സെൻസിറ്റിവിറ്റി കൂടിയവർ</T>
      <path d={`M260,740 L${lineLen(0.55)},740`} stroke={RED} strokeWidth={14} strokeLinecap="round" />
      {g > 0.56 ? <Ink w={6} color={RED}><path d={`M${lineLen(0.55) + 20},710 l30,30 l-30,30 M${lineLen(0.55) + 60},710 l-30,30 l30,30`} /></Ink> : null}
      <T x={960} y={960} size={44} anchor="middle" p={ramp(at('k3_07', 0.4), 0.4)}>ബന്ധം നേരത്തെ തകരാനുള്ള സാധ്യത</T>
    </Shot>
  );
};
// K34 k3_08-k3_09: the loop, named
export const K34: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.12], [at('k3_09', 1), 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <Loop x={960} y={500} r={330} labels={['പേടി', 'ദേഷ്യം / അകൽച്ച', 'പങ്കാളിയുടെ ദേഷ്യം', 'തിരസ്കരണം']} p={interpolate(t, [0.1, at('k3_08', 0.95)], [0, 1], clamp)} hot={3} size={40} />
      <Alarm x={960} y={500} s={0.6} ring={0.5} t={t} p={ramp(0.1, 0.4)} />
      <BigWord x={960} y={1010} text="സെൽഫ് ഫുൾഫില്ലിംഗ് പ്രോഫസി" size={76} p={ramp(at('k3_09', 0.05), 0.4)} />
    </Shot>
  );
};
// K35 k3_10-k3_11: clearer in women; in men, jealousy
export const K35: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, -200, 0, 1.0], [at('k3_11', 0.1), 200, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <g opacity={ramp(0, 0.5)}>
        <Fig x={560} y={820} s={1.5} fill={SNEHA} />
        <Alarm x={560} y={460} s={0.6} ring={0.7} t={t} />
        <T x={560} y={960} size={44} anchor="middle">സ്ത്രീകളിൽ വ്യക്തം</T>
      </g>
      <g opacity={ramp(at('k3_11'), 0.5)}>
        <Wash d={rectD(1080, 200, 760, 760)} fill="rgba(40,160,95,0.25)" />
        <Fig x={1300} y={820} s={1.5} fill={RAHUL} />
        <Fig x={1620} y={820} s={1.5} fill={SNEHA} arm="phone" flip />
        <Ink w={5} color={C.green}><path d="M1330,660 Q1470,560 1600,640" strokeDasharray="12 12" /></Ink>
        <T x={1460} y={960} size={52} anchor="middle" color={C.green}>അസൂയ</T>
      </g>
    </Shot>
  );
};
// K41 k4_01-k4_04: three reactions
export const K41: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.03);
  const P = [
    {id: 'k4_02', x: 360, label: 'ആക്രമിക്കും'},
    {id: 'k4_03', x: 960, label: 'സന്തോഷിപ്പിക്കും'},
    {id: 'k4_04', x: 1560, label: 'ഉള്ളിലേക്ക് വലിയും'},
  ];
  return (
    <Shot cam={cam}>
      <Alarm x={960} y={150} s={0.5} ring={ramp(0.2, 0.3)} t={t} p={ramp(0, 0.3)} />
      {P.map((pn, i) => {
        const p = ramp(at(pn.id), 0.5);
        return (
          <g key={i} opacity={0.2 + 0.8 * p}>
            <rect x={pn.x - 270} y={270} width={540} height={680} rx={24} fill={C.card} stroke={C.ink} strokeWidth={4} />
            {i === 0 ? (
              <g>
                <Fig x={pn.x - 60} y={800} s={1.3} fill={SNEHA} arm="reach" />
                <Ink w={7} color={RED}>{[0, 1, 2].map((k) => <path key={k} d={`M${pn.x + 60},${560 + k * 50} l${60 + Math.sin(t * 6 + k) * 10},0 m-20,-16 l20,16 l-20,16`} />)}</Ink>
              </g>
            ) : i === 1 ? (
              <g>
                <Fig x={pn.x - 60} y={800} s={1.3} fill={SNEHA} arm="reach" />
                <Fig x={pn.x + 130} y={800} s={1.3} fill={RAHUL} flip />
                <path d={`M${pn.x + 30},${640} l20,-20 a14,14 0 0,1 20,20 l-20,22 l-20,-22 a14,14 0 0,1 20,-20`} fill={RED} transform={`translate(0,${Math.sin(t * 3) * 6})`} />
              </g>
            ) : (
              <g>
                <Fig x={pn.x} y={820} s={1.3} pose="sit" fill={SNEHA} />
                <Ink w={5} o={0.6}><path d={`M${pn.x - 170},${880} Q${pn.x - 190},${460} ${pn.x},${440} Q${pn.x + 190},${460} ${pn.x + 170},${880}`} /></Ink>
                <Speech x={pn.x + 90} y={380} w={260} text="ഒന്നുമില്ല" size={32} flip />
              </g>
            )}
            <T x={pn.x} y={920} size={44} anchor="middle">{pn.label}</T>
          </g>
        );
      })}
    </Shot>
  );
};
// K42 k4_05-k4_06: same fear inside all three; the partner moves away
export const K42: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k4_06', 1), 0, 0, 1.1]]);
  const away = interpolate(t, [at('k4_06', 0.2), at('k4_06', 0.9)], [0, 1], clamp);
  return (
    <Shot cam={cam}>
      {[560, 960, 1360].map((x, i) => (
        <g key={i}>
          <Fig x={x} y={800} s={1.4} fill={SNEHA} />
          <Alarm x={x} y={620} s={0.28} ring={ramp(at('k4_05', 0.3), 0.3)} t={t + i} p={ramp(at('k4_05', 0.2 + i * 0.1), 0.3)} />
        </g>
      ))}
      <T x={960} y={260} size={52} anchor="middle" p={ramp(at('k4_05', 0.5), 0.4)}>എന്നെ വേണ്ടാതാകുമോ?</T>
      <Fig x={1650 + away * 220} y={810} s={1.45} fill={RAHUL} pose={away > 0 && away < 1 ? 'walk' : 'stand'} step={t * 7} p={ramp(at('k4_06'), 0.4)} />
    </Shot>
  );
};
// W1 w_01-w_03: where it comes from
export const W1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 12, 0.04);
  const flick = Math.sin(t * 2.5) > 0 ? 1 : 0.25;
  return (
    <Shot cam={cam} tint={WARMW}>
      <BigWord x={960} y={170} text="എവിടെ നിന്ന്?" size={72} p={ramp(0.1, 0.4)} />
      <g opacity={ramp(at('w_02'), 0.5)}>
        <Fig x={420} y={880} s={1.6} fill="#e3d9c9" />
        <Fig x={560} y={880} s={0.85} fill={SNEHA} />
        <circle cx={420} cy={520} r={70} fill={C.amber} opacity={0.6 * flick} filter="url(#soft)" />
        <T x={480} y={990} size={38} anchor="middle">ഉറപ്പില്ലാത്ത സ്നേഹം</T>
      </g>
      <g opacity={ramp(at('w_03'), 0.5)}>
        <Fig x={1200} y={880} s={0.85} fill={SNEHA} />
        {[1420, 1520, 1620].map((x, i) => <Fig key={i} x={x} y={880} s={0.85} fill={C.card} flip />)}
        <Speech x={1500} y={560} w={300} text="ഹഹഹ" size={34} flip />
        <T x={1420} y={990} size={38} anchor="middle">കളിയാക്കൽ, ഒറ്റപ്പെടൽ</T>
      </g>
    </Shot>
  );
};
// W2 w_04-w_07: learned, not fate; people who can pause suffer less
export const W2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('w_06', 1), 0, 0, 1.08]]);
  const pause = ramp(at('w_06', 0.2), 0.5);
  return (
    <Shot cam={cam}>
      <BigWord x={960} y={190} text="പഠിച്ചെടുത്ത പ്രതീക്ഷ" size={78} p={ramp(at('w_04', 0.3), 0.4)} />
      <g opacity={ramp(at('w_05'), 0.5)}>
        <Fig x={560} y={850} s={1.5} fill={SNEHA} />
        <Alarm x={560} y={540} s={0.5} ring={1} t={t} />
        <T x={560} y={980} size={40} anchor="middle" color={RED}>ഉടനെ റിയാക്ട്</T>
        <Fig x={1360} y={850} s={1.5} fill={SNEHA} />
        <Alarm x={1360} y={540} s={0.5} ring={1 - pause * 0.7} t={t} />
        <g opacity={pause} transform="translate(1520,520)">
          <circle r={60} fill={C.card} stroke={C.ink} strokeWidth={5} />
          <rect x={-22} y={-28} width={14} height={56} fill={C.ink} /><rect x={8} y={-28} width={14} height={56} fill={C.ink} />
        </g>
        <T x={1360} y={980} size={40} anchor="middle" color={C.green} p={pause}>ഒന്ന് നിർത്തി</T>
      </g>
      <T x={960} y={1050} size={44} anchor="middle" p={ramp(at('w_07', 0.3), 0.4)}>അലാറം അടിക്കും. എന്ത് ചെയ്യണം എന്ന് നമുക്ക് തീരുമാനിക്കാം.</T>
    </Shot>
  );
};
