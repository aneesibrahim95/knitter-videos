import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video, Props} from './ExampleColdOpen';
import {Gallery} from './demo/Gallery';

const defaults: Props = {starts: [0.6, 6.4, 10.7, 13.27, 16.0, 21.94], durs: [5.5, 4, 2.3, 2.4, 5.6, 4.8], end: 28.2, audio: 'mix.wav'};

const Root: React.FC = () => (
  <>
  <Composition id="Gallery" component={Gallery} durationInFrames={90} fps={30} width={1920} height={1080} />
  <Composition
    id="Test30"
    component={Video}
    defaultProps={defaults}
    calculateMetadata={({props}) => ({durationInFrames: Math.round(props.end * 30)})}
    fps={30}
    width={1920}
    height={1080}
  />
  </>
);

registerRoot(Root);
