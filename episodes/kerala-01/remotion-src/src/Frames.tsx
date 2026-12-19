import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {W, H, Txt, Example} from './k';
import {Label} from './zones';
import {C, Sky, Palm, KHouse, MiniHouse, Cutaway, Elder, Hostel, Meter, BEDS4} from './hs';
export const Frames: React.FC = () => {
  const f = useCurrentFrame(); const t = 3;
  if (f === 0) return ( // hook street
    <Sky t={t} ground={860}>
      {Array.from({length: 9}).map((_, i) => <MiniHouse key={i} x={110 + i * 215} y={860 - (i % 2) * 10} s={1.1} tall={i % 3 !== 1} on={i === 6 ? 0.9 : 0} />)}
      <Palm x={420} y={880} s={0.9} t={t} /><Palm x={1500} y={880} s={1.05} t={t} seed={3} />
      <KHouse x={960} y={1040} s={0.9} lit={[0, 0, 0, 0, 0, 0, 0]} />
    </Sky>
  );
  if (f === 1) return ( // cutaway lights
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#050816,#0c1430 70%,#1b1f45)'}}>
      <Cutaway t={t} lights={{u1: 1, u2: 1, u3: 1, g2: 1, g1: 0.35, kt: 0.2}} />
      <Elder x={410} y={795} s={0.42} />
      <Label text="ആരും ഇല്ലാത്ത മുറികൾ" x={960} y={950} col={C.warm} size={54} />
      <Example />
    </AbsoluteFill>
  );
  return ( // harvard lottery result
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1d2244, #05070f 75%)'}}>
      <Hostel x={560} y={820} fancy /><Hostel x={1360} y={820} />
      <Meter x={880} y={800} v={0.62} col={C.warm} /><Meter x={1040} y={800} v={0.6} col={C.cold} />
      <Label text="ഒരു വർഷം കഴിഞ്ഞ്" x={960} y={160} col={C.cream} size={56} />
      <Txt text="വ്യത്യാസം ഏതാണ്ട് ഇല്ല" x={W / 2} y={880} size={60} col={C.mint} />
    </AbsoluteFill>
  );
};
