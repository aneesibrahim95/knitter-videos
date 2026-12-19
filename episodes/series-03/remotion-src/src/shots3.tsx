// Skill, replay, partner, limits, try this week, next
import React from 'react';
import {useShot, camAt, drift, Num, Stamp} from './kit';
import {Shot, Room, Bubble, Speech, BigWord, Notepad, Boat, Water, Card, interpolate, clamp, C, font, heavy, Ink, D, Wash, rectD, Fig, T} from './s2';
import {Chat, BigPhone, Alarm, Saree, Scale, Cross, Tick, Meter, SNEHA, RAHUL, RED, REDW, BLUEW, TEALW, WARMW, NIGHTW} from './s3';

const OK = 'ഓക്കെ';
const Step: React.FC<{n: number; title: string; p: number}> = ({n, title, p}) => (
  <g opacity={p} transform={`translate(120,${130 + (1 - p) * 20})`}>
    <circle cx={50} cy={0} r={50} fill={RED} stroke={C.ink} strokeWidth={4} />
    <text x={50} y={22} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={62} fill="#fff">{n}</text>
    <text x={130} y={22} fontFamily={heavy} fontWeight={900} fontSize={60} fill={C.ink} stroke={C.paper} strokeWidth={8} paintOrder="stroke">{title}</text>
  </g>
);

// A1 a_01: four steps on the notepad
export const A1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.1], [at('a_01', 1), 0, 0, 1.0]]);
  const L = ['1. തിരിച്ചറിയുക', '2. തെളിവ് നോക്കുക', '3. ഉടനെ റിയാക്ട് ചെയ്യരുത്', '4. നേരിട്ട് ചോദിക്കുക'];
  return (
    <Shot cam={cam}>
      <Notepad x={960} y={560} title="അലാറം അടിക്കുമ്പോൾ" lines={L} lp={L.map((_, i) => ramp(at('a_01', 0.45) + i * 0.35, 0.3))} p={ramp(0, 0.4)} />
    </Shot>
  );
};
// A2 a_02-a_04: step 1, spot it
export const A2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  const opens = Math.floor(interpolate(t, [at('a_03', 0.05), at('a_03', 0.45)], [1, 10], clamp));
  return (
    <Shot cam={cam}>
      <Step n={1} title="അലാറം തിരിച്ചറിയുക" p={ramp(0, 0.4)} />
      <Fig x={560} y={880} s={1.7} fill={SNEHA} arm="phone" />
      <circle cx={560} cy={700} r={40 + 8 * Math.sin(t * 6)} fill={RED} opacity={0.4 * ramp(at('a_03', 0.5), 0.4)} filter="url(#soft)" />
      <T x={760} y={460} size={64} color={RED} p={ramp(at('a_03', 0.05), 0.3)}>{'×' + opens}</T>
      <T x={760} y={720} size={40} p={ramp(at('a_03', 0.55), 0.3)}>നെഞ്ചിൽ ഭാരം</T>
      <g opacity={ramp(at('a_04', 0.1), 0.4)}>
        <rect x={1060} y={420} width={720} height={260} rx={24} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <text x={1420} y={530} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={60} fill={RED}>ഇതൊരു തോന്നൽ</text>
        <text x={1420} y={620} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={50} fill={C.ink}>തെളിവല്ല</text>
      </g>
    </Shot>
  );
};
// A3 a_05-a_07: step 2, evidence + three other reasons
export const A3: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('a_06', 1), 0, 0, 1.0], [at('a_07', 0.2), 0, 0, 1.0]]);
  const sc = 1 - ramp(at('a_07', 0.05), 0.5);
  const R = ['മീറ്റിംഗ്', 'ഡ്രൈവിംഗ്', 'ക്ഷീണം'];
  return (
    <Shot cam={cam}>
      <Step n={2} title="തെളിവ് നോക്കുക" p={ramp(0, 0.4)} />
      <g opacity={sc}>
        <Scale x={960} y={420} tilt={interpolate(t, [at('a_06', 0.3), at('a_06', 0.9)], [0, 0.6], clamp)} left="അനുകൂലം" right="എതിര്" lItems={['ഓക്കെ മാത്രം']} rItems={['ഇന്നലെ എല്ലാം ശരി', 'എപ്പോഴും മറുപടി തരും']} lp={[ramp(at('a_06', 0.2), 0.3)]} rp={[ramp(at('a_06', 0.5), 0.3), ramp(at('a_06', 0.7), 0.3)]} />
      </g>
      <g opacity={1 - sc}>
        <Chat x={860} y={260} w={200} text={OK} size={54} />
        {R.map((r, i) => (
          <Card key={i} x={480 + i * 480} y={720} w={380} h={200} p={ramp(at('a_07', 0.45 + i * 0.13), 0.3)} rot={-3 + i * 3}>
            <text x={0} y={20} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={54} fill={C.ink}>{r}</text>
          </Card>
        ))}
      </g>
    </Shot>
  );
};
// A4 a_08-a_09: step 3, wait out the loud minutes
export const A4: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  const fade = interpolate(t, [at('a_09', 0.2), at('a_09', 1)], [1, 0.15], clamp);
  const ring = interpolate(t, [at('a_09', 0.2), at('a_09', 1)], [0, 1], clamp);
  return (
    <Shot cam={cam}>
      <Step n={3} title="ഉടനെ റിയാക്ട് ചെയ്യരുത്" p={ramp(0, 0.4)} />
      <Alarm x={560} y={600} s={1.1 * (0.6 + 0.4 * fade)} ring={fade} t={t} />
      <BigPhone x={1380} y={620} s={0.7}>
        <rect x={30} y={600} width={400} height={80} rx={40} fill="#dfe5ea" stroke={C.ink} strokeWidth={3} />
        <text x={230} y={652} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={36} fill={C.inkSoft}>അയക്കരുത്</text>
      </BigPhone>
      <g transform="translate(1380,620)" opacity={ramp(at('a_09'), 0.4)}>
        <circle r={150} fill="none" stroke={C.inkFaint} strokeWidth={14} />
        <circle r={150} fill="none" stroke={C.green} strokeWidth={14} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} transform="rotate(-90)" />
      </g>
    </Shot>
  );
};
// A5 a_10-a_12: step 4, ask without blame
export const A5: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('a_12', 1), 0, 0, 1.08]]);
  return (
    <Shot cam={cam}>
      <Step n={4} title="കുറ്റപ്പെടുത്താതെ ചോദിക്കുക" p={ramp(0, 0.4)} />
      <g opacity={ramp(at('a_11'), 0.4)}>
        <Speech x={560} y={420} w={560} text="നീ എന്താ ഇങ്ങനെ?" size={44} />
        <Cross x={560} y={420} s={1.1} p={ramp(at('a_11', 0.25), 0.4)} />
      </g>
      <g opacity={ramp(at('a_11', 0.35), 0.4)}>
        <rect x={980} y={300} width={820} height={260} rx={30} fill="#e7f6e9" stroke={C.green} strokeWidth={5} />
        <text x={1390} y={400} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={42} fill={C.ink}>എനിക്കൊരു ടെൻഷൻ തോന്നി,</text>
        <text x={1390} y={470} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={42} fill={C.ink}>എല്ലാം ഓക്കെ അല്ലേ?</text>
        <Tick x={1760} y={300} s={0.8} p={ramp(at('a_11', 0.8), 0.4)} />
      </g>
      <Fig x={760} y={950} s={1.2} fill={SNEHA} p={ramp(at('a_12'), 0.5)} />
      <Fig x={1160} y={950} s={1.2} fill={RAHUL} flip p={ramp(at('a_12'), 0.5)} />
      <path d="M940,700 l20,-20 a14,14 0 0,1 20,20 l-20,22 l-20,-22 a14,14 0 0,1 20,-20" fill={C.green} opacity={ramp(at('a_12', 0.5), 0.4)} transform="translate(0,0) scale(1)" />
    </Shot>
  );
};
// R1 r_01-r_03: replay Tuesday; Sneha catches the alarm
export const R1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.08], [at('r_03', 1), 0, 0, 1.0]]);
  const press = ramp(at('r_03', 0.25), 0.5);
  return (
    <Shot cam={cam} over={<Stamp text="വീണ്ടും, ചൊവ്വാഴ്ച" p={ramp(0, 0.4)} />}>
      <BigPhone x={560} y={560} s={0.8}>
        <Chat x={436} y={60} w={380} scribble={5} me ticks={2} blue />
        <Chat x={24} y={330} w={210} text={OK} size={58} p={ramp(at('r_02', 0.1), 0.3)} />
      </BigPhone>
      <Fig x={1300} y={900} s={1.6} fill={SNEHA} arm={press > 0.1 ? 'reach' : 'down'} />
      <Alarm x={1460} y={560} s={0.7} ring={ramp(at('r_02', 0.5), 0.3) * (1 - press * 0.8)} t={t} />
      <T x={1400} y={300} size={52} anchor="middle" p={ramp(at('r_03', 0.4), 0.4)}>എന്റെ അലാറം, തെളിവല്ല</T>
    </Shot>
  );
};
// R2 r_04-r_05: evidence; remembers the meeting
export const R2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  return (
    <Shot cam={cam}>
      <Scale x={860} y={380} tilt={interpolate(t, [at('r_04', 0.2), at('r_04', 0.9)], [0, 0.8], clamp)} left="അനുകൂലം" right="എതിര്" lItems={['ഓക്കെ മാത്രം']} rItems={['ഇന്നലെ നന്നായി പിരിഞ്ഞു', 'രാവിലെ ഒരുമിച്ച് ചായ']} lp={[1]} rp={[ramp(at('r_04', 0.25), 0.3), ramp(at('r_04', 0.6), 0.3)]} />
      <Fig x={1550} y={900} s={1.4} fill={SNEHA} p={ramp(0, 0.4)} />
      <Bubble x={1550} y={480} w={420} text="വലിയ മീറ്റിംഗ്!" size={46} p={ramp(at('r_05', 0.4), 0.4)} />
    </Shot>
  );
};
// R3 r_06-r_07: evening, asked kindly; the blue saree
export const R3: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('r_07', 1), 0, 0, 1.08]]);
  return (
    <Shot cam={cam}>
      <Room x={160} y={90} w={1600} h={900} wash={WARMW} clock={[7, 50]} sofa />
      <Fig x={520} y={800} s={1.5} pose="sit" fill={SNEHA} />
      <Fig x={900} y={850} s={1.6} fill={RAHUL} flip />
      <Speech x={600} y={300} w={720} text="ഞാനൊന്ന് പേടിച്ചു, മീറ്റിംഗ് എങ്ങനെ?" size={38} p={ramp(at('r_06', 0.3), 0.4)} />
      <Speech x={1120} y={420} w={540} text="സോറി! നീല സാരിയാണ് നല്ലത്" size={36} p={ramp(at('r_07', 0.3), 0.4)} flip />
      <Saree x={1450} y={700} color="#3d6fd1" border="#f0a10a" s={0.9} hi={ramp(at('r_07', 0.6), 0.3)} p={ramp(at('r_07', 0.5), 0.3)} />
    </Shot>
  );
};
// R4 r_08: two evenings side by side
export const R4: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.06], [at('r_08', 1) + 0.6, 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <Wash d={rectD(80, 180, 820, 720)} fill={NIGHTW} />
      <Wash d={rectD(1020, 180, 820, 720)} fill={WARMW} />
      <Fig x={300} y={760} s={1.2} pose="sit" fill={SNEHA} />
      <Ink w={4}><path d="M490,260 L490,880" /></Ink>
      <Fig x={680} y={760} s={1.2} pose="sit" fill={RAHUL} flip />
      <Fig x={1330} y={760} s={1.2} pose="sit" fill={SNEHA} />
      <Fig x={1530} y={760} s={1.2} pose="sit" fill={RAHUL} flip />
      <T x={490} y={960} size={44} anchor="middle">വഴക്ക്</T>
      <T x={1430} y={960} size={44} anchor="middle">വഴക്കില്ല</T>
      <BigWord x={960} y={140} text="അതേ മെസ്സേജ്, അതേ പേടി" size={60} p={ramp(0.1, 0.4)} />
    </Shot>
  );
};
// P1 p_01-p_04: if your partner is the sensitive one
export const P1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = drift(t, 10, 0.04);
  return (
    <Shot cam={cam}>
      <T x={960} y={140} size={56} anchor="middle" p={ramp(0.1, 0.4)}>പങ്കാളിക്കാണെങ്കിൽ?</T>
      <Fig x={360} y={900} s={1.5} fill={RAHUL} arm="phone" />
      <g opacity={ramp(at('p_02'), 0.4)}>
        <Speech x={720} y={330} w={460} text="ഓവർതിങ്കിംഗ്!" size={44} />
        <Cross x={720} y={330} s={1} p={ramp(at('p_02', 0.3), 0.4)} />
      </g>
      <Chat x={1800} y={300} w={480} text="തിരക്കിലാണ്, പിന്നെ വിളിക്കാം" size={40} me p={ramp(at('p_03', 0.1), 0.4)} ticks={2} max={14} />
      <Tick x={1600} y={560} s={0.8} p={ramp(at('p_03', 0.6), 0.4)} />
      <g opacity={ramp(at('p_04'), 0.5)}>
        <T x={1300} y={820} size={42} anchor="middle">ഭാരം ഒരാളുടെ മാത്രമല്ല</T>
        <Fig x={1150} y={1030} s={0.8} fill={RAHUL} />
        <Fig x={1450} y={1030} s={0.8} fill={SNEHA} flip />
      </g>
    </Shot>
  );
};
// M1 m_01-m_03: real rejection exists; abuse is not your sensitivity
export const M1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('m_03', 0.1), 0, 0, 1.0]]);
  const flag = ramp(at('m_03'), 0.5);
  return (
    <Shot cam={cam} dark={flag * 0.15}>
      <BigWord x={960} y={540} text="ഒരു കാര്യം കൂടി" size={100} p={ramp(0.05, 0.3) * (1 - ramp(at('m_02'), 0.3))} />
      <g opacity={1 - flag}>
        <BigWord x={960} y={420} text="തെളിവ് നോക്കുന്നത്" size={80} p={ramp(at('m_02', 0.4), 0.4)} />
        <BigWord x={960} y={580} text="സത്യം കാണാൻ" size={110} color={C.green} p={ramp(at('m_02', 0.7), 0.4)} />
      </g>
      <g opacity={flag}>
        <Ink w={6} color={RED}><path d="M420,960 L420,240" /><path d="M420,240 L760,300 L420,380 Z" fill={RED} /></Ink>
        {['കുറ്റപ്പെടുത്തൽ', 'നിയന്ത്രണം', 'അപമാനം'].map((w, i) => <T key={i} x={900} y={360 + i * 130} size={64} p={ramp(at('m_03', 0.15 + i * 0.12), 0.3)}>{w}</T>)}
        <T x={900} y={820} size={46} color={RED} p={ramp(at('m_03', 0.7), 0.4)}>ഇത് നിങ്ങളുടെ സെൻസിറ്റിവിറ്റിയല്ല</T>
      </g>
    </Shot>
  );
};
// M2 m_04-m_05: help line
export const M2: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.05], [at('m_05', 1), 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <T x={960} y={220} size={50} anchor="middle" p={ramp(0.1, 0.4)}>ഉത്കണ്ഠ · വിഷാദം</T>
      <Fig x={960} y={900} s={1.3} fill={SNEHA} p={ramp(0, 0.6) * (1 - ramp(at('m_05'), 0.4))} />
      <g opacity={ramp(at('m_05', 0.1), 0.4)}>
        <rect x={510} y={330} width={900} height={480} rx={30} fill={C.card} stroke={C.ink} strokeWidth={5} />
        <text x={960} y={560} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={200} fill={C.ink}>14416</text>
        <text x={960} y={660} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={50} fill={C.ink}>ടെലി മാനസ്</text>
        <text x={960} y={740} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={40} fill={C.inkSoft}>സൗജന്യം · 24 മണിക്കൂർ</text>
      </g>
    </Shot>
  );
};
// T1 t_01-t_04: try this week
export const T1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.08], [at('t_04', 1), 0, 0, 1.0]]);
  return (
    <Shot cam={cam}>
      <g transform="translate(960,560) rotate(-2)" opacity={ramp(0, 0.4)}>
        <rect x={-560} y={-380} width={1120} height={760} fill="#fff7c9" stroke={C.ink} strokeWidth={4} />
        <text x={0} y={-290} textAnchor="middle" fontFamily={heavy} fontWeight={900} fontSize={54} fill={C.ink}>ഈ ആഴ്ച ചെയ്തുനോക്കാൻ</text>
        <line x1={0} y1={-220} x2={0} y2={340} stroke={C.ink} strokeWidth={4} />
        <line x1={-520} y1={-140} x2={520} y2={-140} stroke={C.ink} strokeWidth={3} />
        <text x={-280} y={-170} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={44} fill={RED} opacity={ramp(at('t_03', 0.05), 0.3)}>അനുകൂലം</text>
        <text x={280} y={-170} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={44} fill={C.green} opacity={ramp(at('t_03', 0.35), 0.3)}>എതിര്</text>
        {[0, 1, 2].map((i) => <path key={i} d={`M-480,${-60 + i * 90} q40,-10 80,0 t80,0 t80,0`} stroke={C.inkSoft} strokeWidth={6} fill="none" opacity={ramp(at('t_03', 0.15 + i * 0.05), 0.2)} />)}
        {[0, 1, 2, 3].map((i) => <path key={'r' + i} d={`M60,${-60 + i * 90} q40,-10 80,0 t80,0 t80,0 t80,0`} stroke={C.inkSoft} strokeWidth={6} fill="none" opacity={ramp(at('t_03', 0.45 + i * 0.05), 0.2)} />)}
        <text x={0} y={330} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={44} fill={C.ink} opacity={ramp(at('t_03', 0.8), 0.3)}>എന്നിട്ട് മാത്രം മറുപടി</text>
      </g>
      <g opacity={ramp(at('t_04', 0.2), 0.4)}>
        <rect x={1400} y={900} width={440} height={110} rx={20} fill={RED} />
        <text x={1620} y={972} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={46} fill="#fff">കമന്റിൽ എഴുതൂ</text>
      </g>
    </Shot>
  );
};
// E1 e_01-e_02: next episode: flooding
export const E1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('e_01', 1), 0, 0, 1.12], [at('e_02', 1) + 3, 0, 0, 1.0]]);
  const beat = (x: number) => {
    const ph = (x / 60 + t * 3 * (1 + ramp(at('e_01', 0.2), 2))) % 6;
    return ph < 1 ? -Math.sin(ph * Math.PI) * 160 : ph < 1.5 ? Math.sin((ph - 1) * Math.PI * 2) * 60 : 0;
  };
  const pts = Array.from({length: 97}).map((_, i) => `${i === 0 ? 'M' : 'L'}${i * 20},${520 + beat(i * 20)}`).join(' ');
  const next = ramp(at('e_02', 0.3), 0.5);
  return (
    <Shot cam={cam} tint={next > 0 ? undefined : REDW}>
      <g opacity={1 - next}>
        <Ink w={6} color={RED}><path d={pts} /></Ink>
        <Fig x={960} y={950} s={1.3} fill={SNEHA} />
      </g>
      <g opacity={next}>
        <Boat x={960} y={520} s={1.4} rock={Math.sin(t * 1.5) * 4} />
        <Water y={620} t={t} color="rgba(60,110,200,0.5)" />
        <BigWord x={960} y={260} text="അടുത്ത എപ്പിസോഡ്" size={80} />
        <T x={960} y={880} size={46} anchor="middle">SERIES 04</T>
      </g>
    </Shot>
  );
};
