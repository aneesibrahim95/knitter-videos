import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
const Root: React.FC = () => (
  <>
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1280} height={720} />
  <Composition id="S03" component={Video} defaultProps={{tm: {} as any}} calculateMetadata={async ({props}: any) => ({durationInFrames: Math.round((props.tm.end || 10) * 30)})} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
