// Takeaway + outro
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {INK, W, H, Bust, InkVallam, InkHouse, Lamp} from './ink';
import {useShot, camAt, Example, Slip, Word, clamp} from './kit';
import {Backwater, Room} from './scenes';
import {Couple} from './shotsA';

const ANU_JITHIN = ['womanChuridar', 'manMundu'] as const;

// G1 what can they do? (t_01)
export const G1: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, -40, 1.0], [end('t_01') + 0.5, 0, 30, 1.1]]);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="evening" horizon={560} seed="g1"
        mid={<g>
          <line x1={1240} y1={640} x2={1700} y2={640} stroke={INK.ink} strokeWidth={8} filter="url(#inkline)" />
          {[1260, 1360, 1460, 1560, 1660].map((x) => <line key={x} x1={x} y1={640} x2={x} y2={740} stroke={INK.ink} strokeWidth={6} />)}
          <line x1={1690} y1={640} x2={1690} y2={540} stroke={INK.ink} strokeWidth={5} />
          <Lamp x={1690} y={530} r={110} t={t} />
          <InkVallam x={560} y={820} w={720} hull={'#5a3a28'} line={INK.ink} t={t} people={[...ANU_JITHIN]} rowing={0.3} />
        </g>} />
      <Word x={W / 2} y={120} center text="എന്ത് ചെയ്യാം?" size={84} color={INK.amberHot} p={ramp(at('t_01', 0.4))} />
    </AbsoluteFill>
  );
};

// G2 one: watch for distance, not fights (t_02–t_05)
export const G2: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 100, 1.3], [end('t_05'), 0, 100, 1.4]]);
  const gap = 0.6 + 0.4 * Math.sin(t * 0.7);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="evening" horizon={500} seed="g2"
        mid={<g>
          <InkVallam x={420} y={830} w={1080} hull={'#5a3a28'} line={INK.ink} t={t * 0.4} rowing={0} />
          <Bust x={560} y={810} h={220} fill={INK.ink} dir={-1} female head={0.6} />
          <Bust x={1360} y={810} h={235} fill={INK.ink} dir={1} head={0.6} phone={1} />
          <g opacity={ramp(at('t_02', 0.4))} stroke={INK.amberHot} strokeWidth={4} filter="url(#inkline)">
            <line x1={640} y1={620} x2={640 + 640 * gap} y2={620} strokeDasharray="14 10" />
          </g>
        </g>} />
      <Word x={110} y={70} text="ഒന്ന് · അകൽച്ച ശ്രദ്ധിക്കുക" size={54} p={ramp(at('t_02'))} />
      <Slip x={1250} y={180} text="സംസാരം കുറയുന്നു" size={36} p={ramp(at('t_03'))} />
      <Slip x={1250} y={270} text="സ്നേഹപ്രകടനം ഇല്ല" size={36} p={ramp(at('t_04'))} />
      <Slip x={1250} y={360} text={'"എന്തായാലും കുഴപ്പമില്ല"'} size={36} p={ramp(at('t_05'))} />
    </AbsoluteFill>
  );
};

// G3 two: face the weather together (t_06–t_07)
export const G3: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, -60, 0, 1.0], [end('t_07'), 60, -20, 1.1]]);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="storm" rain={0.7} horizon={560} seed="g3"
        mid={<g transform={`translate(${(t * 40) % 300 - 100},0)`}>
          <InkVallam x={520} y={840} w={720} hull={'#5a3a28'} line={INK.ink} t={t * 1.4} people={['womanChuridar', 'manMundu']} apart={0} />
        </g>} />
      <Word x={110} y={70} text="രണ്ട് · ഒരുമിച്ച് നേരിടുക" size={54} p={ramp(at('t_06'))} />
      <Word x={W / 2} y={900} center text="ശത്രു പങ്കാളിയല്ല, കാലാവസ്ഥയാണ്" size={62} color={INK.amberHot} p={ramp(at('t_07', 0.2))} />
    </AbsoluteFill>
  );
};

// G4 three: see a counsellor early, not at the court verandah (t_08–t_11)
export const G4: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const late = ramp(at('t_10'), 1.2);
  const cam = camAt(t, [[0, -120, 0, 1.0], [at('t_10'), -120, 0, 1.0], [end('t_11'), 200, 20, 1.12]]);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="dusk" horizon={560} seed="g4" palms={false}
        far={<g>
          {/* counsellor's lamp on the near shore */}
          <rect x={300} y={480} width={40} height={140} fill={INK.ink} opacity={0.8} />
          <Lamp x={320} y={470} r={130} t={t} />
          {/* court building on the far right */}
          <g opacity={late}>
            <rect x={1360} y={360} width={460} height={240} fill="#cdbb98" filter="url(#wash)" />
            <path d="M1330,360 L1590,270 L1850,360 Z" fill="#b8a27a" filter="url(#wash)" />
            {[1390, 1470, 1550, 1630, 1710, 1780].map((x) => <rect key={x} x={x} y={380} width={22} height={220} fill="#e9dcc0" stroke={INK.ink} strokeWidth={2} />)}
          </g>
        </g>}
        mid={<g transform={`translate(${late * 700},${late * 30}) rotate(${late * 6},960,840)`}>
          <InkVallam x={560} y={840} w={680} hull={'#5a3a28'} line={INK.ink} t={t * 0.6} people={[...ANU_JITHIN]} water={0.3 + late * 0.6} rowing={1 - late} />
        </g>} />
      <Word x={110} y={70} text="മൂന്ന് · നേരത്തെ സഹായം" size={54} p={ramp(at('t_08'))} />
      <Slip x={150} y={170} text="കൗൺസിലർ" size={38} p={ramp(at('t_08', 0.5)) * (1 - late)} bg={INK.amberHot} />
      <Slip x={1420} y={170} text="കോടതി വരാന്ത" size={38} p={late} />
      <Word x={W / 2} y={900} center text="പകുതി മുങ്ങിയ ശേഷം" size={60} color={INK.paper} p={ramp(at('t_11'))} />
    </AbsoluteFill>
  );
};

// G5 small changes add up; caught early, it can be turned around (t_12–t_14)
export const G5: React.FC = () => {
  const {t, at, end, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.05], [end('t_14') + 0.5, 0, -20, 1.12]]);
  const warm = ramp(at('t_14', 0.2), 2.5);
  return (
    <AbsoluteFill>
      <Room cam={cam} t={t} mood={1} rain={0.3} lamp={0.6}>
        <Bust x={760} y={770} h={330} fill={INK.ink} dir={1} female head={0.9 * (1 - warm)} phone={1 - warm} />
        <Bust x={1160} y={770} h={350} fill={INK.ink} dir={-1} head={0.9 * (1 - warm)} phone={1 - Math.min(1, warm * 1.4)} />
      </Room>
      <AbsoluteFill style={{opacity: warm}}>
        <Room cam={cam} t={t} mood={0} rain={0} lamp={1}>
          <Bust x={760} y={770} h={330} fill={INK.ink} dir={1} female head={0.9 * (1 - warm)} phone={1 - warm} />
          <Bust x={1160} y={770} h={350} fill={INK.ink} dir={-1} head={0.9 * (1 - warm)} phone={1 - Math.min(1, warm * 1.4)} />
        </Room>
      </AbsoluteFill>
      <Word x={W / 2} y={110} center text="ഒറ്റ ദിവസം കൊണ്ടല്ല" size={70} p={ramp(at('t_12')) * (1 - ramp(at('t_14'), 0.5))} />
      <Word x={W / 2} y={110} center text="നേരത്തെ ശ്രദ്ധിച്ചാൽ, തിരിച്ചുപിടിക്കാം" size={66} color={INK.amberHot} p={ramp(at('t_14', 0.3))} />
    </AbsoluteFill>
  );
};

// O1 outro + end-screen hold: the two of them on the jetty, right third clear (o_01–end)
export const O1: React.FC = () => {
  const {t, at, ramp} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [12, -80, 0, 1.05]]);
  return (
    <AbsoluteFill>
      <Backwater cam={cam} t={t} tod="night" horizon={470} seed="o1"
        mid={<g>
          <path d="M-100,760 L900,760 L900,782 L-100,782 Z" fill={INK.ink} filter="url(#inkline)" />
          {[60, 240, 420, 600, 780].map((x) => <line key={x} x1={x} y1={780} x2={x} y2={930} stroke={INK.ink} strokeWidth={9} />)}
          <Bust x={470} y={762} h={240} fill={INK.ink} dir={1} female lean={0.08} />
          <Bust x={590} y={762} h={255} fill={INK.ink} dir={-1} lean={-0.05} />
          <line x1={860} y1={762} x2={860} y2={600} stroke={INK.ink} strokeWidth={6} />
          <Lamp x={860} y={590} r={150} t={t} />
          <InkVallam x={160} y={960} w={520} hull={'#4a3326'} line={INK.ink} t={t} />
        </g>} />
      <Slip x={120} y={120} text="അടുത്തത്: അമ്മയും ഭാര്യയും" p={ramp(at('o_01', 0.5)) * (1 - ramp(at('o_03', 1), 0.8))} />
      <Slip x={120} y={210} text="നിങ്ങളുടെ അനുഭവം കമന്റിൽ" size={34} p={ramp(at('o_03')) * (1 - ramp(at('o_03', 1) + 3, 0.8))} />
    </AbsoluteFill>
  );
};
