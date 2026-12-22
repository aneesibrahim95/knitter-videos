// The full film: the approved hook as it stands, then the other 47 scenes.
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Composition, Html5Audio, registerRoot, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import '@fontsource/noto-sans-malayalam/malayalam-900.css';
import '@fontsource/noto-sans-malayalam/latin-900.css';
import {hook, hookArt} from './acting_hook.js';
import {loadArt, shell} from './cast.js';
import {scenes} from './scenes.js';

const fps = 30;
let strip;
async function read() {
  const doc = new DOMParser().parseFromString(await (await fetch(staticFile('StoryStrip_v8.html'))).text(), 'text/html');
  const {dict, shots} = JSON.parse(doc.querySelector('#boards').textContent);
  // Both subsets must be in before any card measures its text.
  await Promise.all(['A1?', String.fromCharCode(0xd15)].map(c => document.fonts.load('900 43px "Noto Sans Malayalam"', c)));
  const art = hookArt(dict, shots);
  loadArt(dict, shots);
  return shots.map(s => {
    if (hook[s.id]) {
      const html = s.body.map(i => dict[i]).join('\n').replace('<svg ', '<svg width="100%" height="100%" ');
      return {...s, html, mount: svg => hook[s.id](svg, art)};
    }
    if (!scenes[s.id]) throw new Error(`No animation for ${s.id}`);
    return {...s, html: shell(), mount: scenes[s.id]};
  });
}

function Shot({shot, frame}) {
  const box = useRef(null), pose = useRef(null);
  useLayoutEffect(() => {
    box.current.innerHTML = shot.html;
    pose.current = shot.mount(box.current.querySelector('svg'));
  }, [shot]);
  useLayoutEffect(() => { pose.current((frame - shot.startFrame) / fps, frame / fps); }, [frame, shot]);
  return <AbsoluteFill ref={box} />;
}

function Film() {
  const frame = useCurrentFrame();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Load artwork'));
  const [shots, setShots] = useState(null);
  useEffect(() => { (strip ??= read()).then(setShots).catch(cancelRender); }, [cancelRender]);
  useEffect(() => { if (shots) continueRender(handle); }, [shots, handle, continueRender]);
  if (!shots) return null;
  const shot = shots.reduce((last, s) => s.startFrame <= frame ? s : last);
  return <><Shot key={shot.id} shot={shot} frame={frame} />
    <Html5Audio src={staticFile('kerala-special_voice_master.flac')} /></>;
}

registerRoot(() => <Composition id="KeralaSpecialV10" component={Film} width={1920} height={1080} fps={fps} durationInFrames={13572} />);
