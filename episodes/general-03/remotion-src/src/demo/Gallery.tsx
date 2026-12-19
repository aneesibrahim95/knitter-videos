import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {W, H, Hills, Palm, KeralaHouse, Vallam, Water, Rain, Stars, Nilavilakku, PhoneGlow, Bus, Person} from '../art';

// Quick visual test of the kit's motifs; one panel per motif.
export const Gallery: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const panel = (i: number, bg: string, child: React.ReactNode, label: string) => (
    <div key={i} style={{position: 'absolute', left: (i % 3) * (W / 3), top: Math.floor(i / 3) * (H / 2), width: W / 3, height: H / 2, overflow: 'hidden', background: bg}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{transform: 'scale(0.3333)', transformOrigin: '0 0'}}>{child}</svg>
      <div style={{position: 'absolute', left: 12, top: 8, color: '#fff', font: '700 22px sans-serif'}}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      {panel(0, 'linear-gradient(#9fc3c4,#dfe9e2)', <><Hills y={700} amp={50} fill="#7fa6a6" seed="a" /><KeralaHouse x={650} y={900} w={620} fill="#29403f" /><Rain t={t} color="#eef6f4" seed="r" /><rect x={0} y={900} width={W} height={200} fill="#1f3332" /></>, 'House + monsoon')}
      {panel(1, 'linear-gradient(#f3c49a,#f9e3c5)', <><Hills y={600} amp={60} fill="#e2ad86" seed="b" /><Water y={760} fill="#c98a6a" streak="#ffe9cc" t={t} seed="w" /><Vallam x={600} y={790} w={700} fill="#3a2420" t={t} rowers={2} /><Palm x={250} y={770} h={480} lean={90} fill="#5b3a30" seed="p" /></>, 'Backwater vallam')}
      {panel(2, 'linear-gradient(#141a35,#2b2d58)', <><Stars t={t} color="#fff" seed="s" /><Hills y={820} amp={40} fill="#0d1026" seed="c" /><Nilavilakku x={960} y={980} h={520} fill="#0d1026" flame="#ffc35a" t={t} /></>, 'Night + nilavilakku')}
      {panel(3, 'linear-gradient(#2a1f2c,#171018)', <><PhoneGlow x={700} y={900} h={600} fill="#0b070b" glow="#9fd7ff" t={t} /><PhoneGlow x={1300} y={900} h={600} fill="#0b070b" glow="#9fd7ff" t={t} dir={-1} /></>, 'Couple on phones')}
      {panel(4, 'linear-gradient(#f0d6a8,#f7e8cc)', <><Hills y={640} amp={40} fill="#d9b483" seed="d" /><rect x={-100} y={880} width={W + 200} height={40} fill="#6a5340" /><Bus x={600} y={880} w={760} fill="#3b2d22" window="#ffe6b5" /><Person kind="womanChuridar" x={300} y={900} h={260} fill="#3b2d22" phase={t * 6} walk={1} /></>, 'Road + bus')}
      {panel(5, 'linear-gradient(#bfa3c2,#ecd3d4)', <>{Array.from({length: 6}, (_, i) => <Person key={i} kind={(['manMundu', 'womanSaree', 'manPants', 'womanChuridar', 'child', 'manMundu'] as const)[i]} x={350 + i * 240} y={900} h={420} fill="#3c2a44" phase={t * 6 + i} walk={1} />)}</>, 'People kit')}
    </AbsoluteFill>
  );
};
