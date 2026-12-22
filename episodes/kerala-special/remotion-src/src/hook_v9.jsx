import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Composition, Html5Audio, registerRoot, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import '@fontsource/noto-sans-malayalam/malayalam-900.css';
import {hook, hookArt} from './acting_hook.js';

const fps = 30;
let strip;
async function read() {
  const doc = new DOMParser().parseFromString(await (await fetch(staticFile('StoryStrip_v8.html'))).text(), 'text/html');
  const {dict, shots} = JSON.parse(doc.querySelector('#boards').textContent);
  await document.fonts.load('900 43px "Noto Sans Malayalam"',String.fromCharCode(0xd15));
  const art = hookArt(dict, shots);
  return shots.slice(0,5).map(s => ({...s, art, html: s.body.map(i => dict[i]).join('\n').replace('<svg ', '<svg width="100%" height="100%" ')}));
}

function Shot({shot, frame}) {
  const box = useRef(null), pose = useRef(null);
  useLayoutEffect(() => {
    box.current.innerHTML = shot.html;
    pose.current = hook[shot.id](box.current.querySelector('svg'), shot.art);
  }, [shot]);
  useLayoutEffect(() => pose.current((frame - shot.startFrame) / fps, frame / fps), [frame, shot]);
  return <AbsoluteFill ref={box} />;
}

function Film() {
  const frame = useCurrentFrame();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Load v8 artwork'));
  const [shots, setShots] = useState(null);
  useEffect(() => { (strip ??= read()).then(setShots).catch(cancelRender); }, [cancelRender]);
  useEffect(() => { if (shots) continueRender(handle); }, [shots, handle, continueRender]);
  if (!shots) return null;
  const shot = shots.filter(s => hook[s.id]).reduce((last, s) => s.startFrame <= frame ? s : last);
  return <><Shot key={shot.id} shot={shot} frame={frame} />
    <Html5Audio src={staticFile('kerala-special_voice_master.flac')} /></>;
}

// The hook ends on the frame where s_01 begins.
registerRoot(() => <Composition id="KeralaSpecialHookV9" component={Film} width={1920} height={1080} fps={fps} durationInFrames={1122} />);
