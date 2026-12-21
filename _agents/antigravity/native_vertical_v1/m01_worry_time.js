// Native 1080x1920 animated Short #2: m01_worry_time (48.64s)
// World: Tall Kerala night bedroom -> Wooden desk ruled notepad -> Golden 6:00 PM dusk clock -> Calm sleep.
// ZERO dead space, ZERO landscape box, ZERO platform chrome. Works on BOTH YouTube Shorts & Instagram Reels.
(function () {
  const { clamp, lerp, easeOut, easeInOut, seg, win, rnd, captionSvg, steamLayer } = window.KN;

  function fanTop(t, cx = 540, cy = 120, speed = 1.9) {
    const a = t * speed * 360;
    let blades = '';
    for (let i = 0; i < 3; i++) {
      const r = ((a + i * 120) * Math.PI) / 180;
      const bx = Math.cos(r) * 320, by = Math.sin(r) * 40;
      const bx2 = Math.cos(r - 0.32) * 320, by2 = Math.sin(r - 0.32) * 40;
      blades += `<path d="M0 0 L${bx.toFixed(1)} ${(by - 12).toFixed(1)} L${bx.toFixed(1)} ${(by + 12).toFixed(1)} Z" fill="#04060d" opacity="0.92"/>`;
      blades += `<path d="M0 0 L${bx2.toFixed(1)} ${by2.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)} Z" fill="#04060d" opacity="0.22"/>`;
    }
    return `<g transform="translate(${cx},${cy})">
      <rect x="-8" y="-130" width="16" height="120" fill="#04060d"/>
      ${blades}
      <ellipse cx="0" cy="0" rx="54" ry="22" fill="#070a18" stroke="#1e2752" stroke-width="2"/>
    </g>`;
  }

  function wallClock(cx, cy, r, h, m, accent = '#ffd166', arcFrac = 0) {
    const ma = (m / 60) * 360;
    const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const q = (i / 12) * Math.PI * 2;
      ticks += `<line x1="${(cx + Math.sin(q) * r * 0.80).toFixed(1)}" y1="${(cy - Math.cos(q) * r * 0.80).toFixed(1)}" x2="${(cx + Math.sin(q) * r * 0.92).toFixed(1)}" y2="${(cy - Math.cos(q) * r * 0.92).toFixed(1)}" stroke="#0b1022" stroke-width="${i % 3 === 0 ? 7 : 3}" stroke-linecap="round"/>`;
    }
    // 15-min arc highlight (6:00 -> 6:15 = 90 deg from top)
    let arc = '';
    if (arcFrac > 0) {
      const ang = arcFrac * Math.PI * 0.5;
      const ex = cx + Math.sin(ang) * r * 0.72;
      const ey = cy - Math.cos(ang) * r * 0.72;
      arc = `<path d="M${cx} ${cy} L${cx} ${(cy - r * 0.72).toFixed(1)} A${(r * 0.72).toFixed(1)} ${(r * 0.72).toFixed(1)} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)} Z" fill="${accent}" opacity="0.45"/>`;
    }
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#050814"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#e6ecf8" filter="url(#softGlow)"/>
      ${arc}${ticks}
      <line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(ha * Math.PI / 180) * r * 0.48).toFixed(1)}" y2="${(cy - Math.cos(ha * Math.PI / 180) * r * 0.48).toFixed(1)}" stroke="#0b1022" stroke-width="11" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(ma * Math.PI / 180) * r * 0.74).toFixed(1)}" y2="${(cy - Math.cos(ma * Math.PI / 180) * r * 0.74).toFixed(1)}" stroke="#0b1022" stroke-width="7" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="10" fill="#ff5a5a"/>
    </g>`;
  }

  function worrySlip(x, y, rot, label, op = 1) {
    return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)})" opacity="${op.toFixed(3)}">
      <rect x="-112" y="-38" width="224" height="76" rx="14" fill="#fff2d2" stroke="#ffb547" stroke-width="3" filter="url(#softGlow)"/>
      <text x="0" y="13" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="31" font-weight="900" fill="#1d2a4a">${label}</text>
    </g>`;
  }

  function render(t, cap) {
    const dur = window.M01_DATA.duration;
    const defs = `<defs>
      <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090e2b"/><stop offset="56%" stop-color="#151c4a"/><stop offset="100%" stop-color="#1e1836"/></linearGradient>
      <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#222a5c"/><stop offset="48%" stop-color="#7c4252"/><stop offset="100%" stop-color="#e3944c"/></linearGradient>
      <linearGradient id="mWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1b3275"/><stop offset="100%" stop-color="#4165ba"/></linearGradient>
      <linearGradient id="woodDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a1810"/><stop offset="50%" stop-color="#3c2216"/><stop offset="100%" stop-color="#1e100a"/></linearGradient>
      <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffd282" stop-opacity="0.62"/><stop offset="48%" stop-color="#ffaa42" stop-opacity="0.20"/><stop offset="100%" stop-color="#ffaa42" stop-opacity="0"/></radialGradient>
      <radialGradient id="moonBeam" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#b5ceff" stop-opacity="0.34"/><stop offset="100%" stop-color="#b5ceff" stop-opacity="0"/></radialGradient>
      <filter id="softGlow" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="amberRim" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="4" dy="-2" stdDeviation="4" flood-color="#ffb547" flood-opacity="0.88"/></filter>
      <radialGradient id="vigM" cx="50%" cy="48%" r="68%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#03050f" stop-opacity="0.52"/></radialGradient>
    </defs>`;

    let scene = '';

    // Shot 1 (0 -> 8.2): Tall Kerala night bedroom — ceiling fan top, moonlit grilled window, swirling thoughts rising
    if (t < 8.2) {
      const p = easeInOut(seg(t, 0, 8.2));
      const sway = Math.sin(t * 0.85) * 10;
      const slips = [
        { tx: 290, ty: 560, lbl: 'ലോൺ?', ph: 0 },
        { tx: 710, ty: 500, lbl: 'ഫീസ്?', ph: 1.7 },
        { tx: 495, ty: 420, lbl: 'നാളെ?', ph: 3.1 },
      ];
      scene = `<g transform="translate(540,960) scale(${lerp(1, 1.05, p).toFixed(4)}) translate(-540,-960)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#mSky)"/>
        ${fanTop(t, 540, 120, 2.0)}
        <!-- Moonlit Kerala grilled window -->
        <ellipse cx="640" cy="480" rx="460" ry="380" fill="url(#moonBeam)"/>
        <rect x="520" y="300" width="350" height="390" fill="url(#mWin)" stroke="#060812" stroke-width="20"/>
        <circle cx="775" cy="390" r="42" fill="#f8f5e6" opacity="0.92"/>
        <!-- Swaying coconut fronds outside window -->
        <path d="M870 530 Q${760 + sway} 470 ${640 + sway} 550" stroke="#0c183c" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M870 560 Q${750 + sway} 540 ${620 + sway} 620" stroke="#0c183c" stroke-width="12" fill="none" stroke-linecap="round"/>
        <!-- Grill bars -->
        ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${520 + i * 70 - 3}" y="300" width="6" height="390" fill="#060812"/>`).join('')}
        <rect x="500" y="690" width="390" height="18" fill="#060812"/>
        <!-- Wall clock -->
        ${wallClock(230, 385, 76, 1, 45)}
        <!-- Swirling worry slips drifting gently -->
        ${slips.map((sl) => {
          const op = win(t, 0.4 + sl.ph * 0.25, 8.2, 0.5, 0.2);
          return worrySlip(sl.tx + Math.sin(t * 1.3 + sl.ph) * 20, sl.ty + Math.cos(t * 1.1 + sl.ph) * 16, Math.sin(t * 0.9 + sl.ph) * 6, sl.lbl, op);
        }).join('')}
        <!-- Bed + bedside lamp + awake person -->
        <circle cx="215" cy="1000" r="390" fill="url(#lampGlow)"/>
        <rect x="110" y="1090" width="190" height="300" fill="#070a16"/>
        <path d="M148 1090 L262 1090 L242 1010 L168 1010 Z" fill="#ffd282" opacity="0.92"/>
        <rect x="200" y="990" width="10" height="24" fill="#070a16"/>
        <!-- Bed headboard & mattress filling bottom edge -->
        <rect x="330" y="930" width="44" height="470" rx="10" fill="#060812"/>
        <rect x="360" y="1160" width="760" height="160" rx="18" fill="#171e4c"/>
        <g transform="translate(500, ${1080 + Math.sin(t * 2.0) * 4})" filter="url(#amberRim)">
          <ellipse cx="0" cy="-76" rx="58" ry="64" fill="#0b1020"/>
          <path d="M-60 -66 C-72 -136 -20 -158 26 -150 C68 -142 74 -96 58 -60 Z" fill="#04060d"/>
          <circle cx="-58" cy="-54" r="24" fill="#04060d"/>
          <path d="M-66 -4 C-38 -24 44 -24 74 0 L92 100 L-76 100 Z" fill="#04060d"/>
        </g>
        <path d="M360 1200 Q650 1130 1100 1210 L1100 1920 L360 1920 Z" fill="#232c68"/>
        <rect x="0" y="1390" width="1080" height="530" fill="#080b1c"/>
        <!-- Subtle title pill integrated in open moon space (NO giant banner) -->
        <g opacity="${win(t, 0.5, 7.8, 0.4, 0.4).toFixed(3)}">
          <rect x="255" y="750" width="480" height="86" rx="43" fill="#080d22" fill-opacity="0.82" stroke="#ffd166" stroke-width="3"/>
          <text x="495" y="807" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="40" font-weight="900" fill="#ffd166">വറി ടൈം: 3 സ്റ്റെപ്പുകൾ</text>
        </g>
      </g>`;
    } else if (t < 31.1) {
      // Shot 2 & 3 (8.2 -> 31.1): Full-height wooden desk & cream ruled notepad — Step 1 writes down, Step 2 ticks & circles!
      const pDrop = easeOut(seg(t, 10.6, 13.8));
      const pStep1 = easeOut(seg(t, 10.6, 11.4));
      const pStep2 = easeOut(seg(t, 16.4, 17.3));
      const pTick1 = easeOut(seg(t, 22.8, 24.4));
      const pTick2 = easeOut(seg(t, 24.2, 25.8));
      const pCircle = easeInOut(seg(t, 26.8, 29.0));
      const paperZoom = lerp(1.0, 1.07, easeInOut(seg(t, 16.2, 30.8)));

      // Circle draw length
      const circLen = 920;
      const circOff = circLen * (1 - pCircle);

      scene = `<g transform="translate(500,820) scale(${paperZoom.toFixed(4)}) translate(-500,-820)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#woodDesk)"/>
        <!-- Subtle wood grain lines -->
        ${Array.from({ length: 14 }).map((_, i) => `<line x1="0" y1="${i * 150 + 40}" x2="1080" y2="${i * 150 + 25}" stroke="#1a0d08" stroke-width="4" opacity="0.45"/>`).join('')}
        <!-- Warm desk lamp cone from top-left -->
        <ellipse cx="480" cy="700" rx="680" ry="780" fill="url(#lampGlow)" opacity="0.72"/>
        <!-- Notepad filling center vertical canvas generously -->
        <rect x="108" y="290" width="794" height="980" rx="22" fill="#0d0705" opacity="0.42" transform="translate(14,18)"/>
        <rect x="108" y="290" width="794" height="980" rx="22" fill="#f7eed9"/>
        <!-- Spiral binding rings at top -->
        ${Array.from({ length: 10 }).map((_, i) => `<rect x="${155 + i * 74}" y="264" width="16" height="54" rx="8" fill="#1e293b"/>`).join('')}
        <!-- Ruled lines -->
        ${Array.from({ length: 10 }).map((_, i) => `<line x1="148" y1="${455 + i * 82}" x2="862" y2="${455 + i * 82}" stroke="#d6cab0" stroke-width="3"/>`).join('')}
        <!-- Header on notepad -->
        <text x="505" y="405" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="44" font-weight="900" fill="#1d2a4a">ഇന്നത്തെ ടെൻഷനുകൾ</text>
        <!-- Step badge -->
        <g opacity="${pStep1.toFixed(3)}">
          <rect x="148" y="482" width="320" height="58" rx="29" fill="#1d2a4a"/>
          <text x="308" y="522" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="29" font-weight="900" fill="#ffd166">1. എഴുതിയിടുക</text>
        </g>
        <!-- 3 worries land cleanly on ruled lines -->
        <g opacity="${easeOut(seg(t, 11.2, 12.2)).toFixed(3)}" transform="translate(0, ${lerp(-180, 0, easeOut(seg(t, 11.2, 12.4))).toFixed(1)})">
          <text x="172" y="612" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#1d2a4a">1. വീടിന്റെ ലോൺ</text>
        </g>
        <g opacity="${easeOut(seg(t, 12.2, 13.2)).toFixed(3)}" transform="translate(0, ${lerp(-160, 0, easeOut(seg(t, 12.2, 13.4))).toFixed(1)})">
          <text x="172" y="776" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#1d2a4a">2. അമ്മുവിന്റെ ഫീസ്</text>
        </g>
        <g opacity="${easeOut(seg(t, 13.2, 14.2)).toFixed(3)}" transform="translate(0, ${lerp(-140, 0, easeOut(seg(t, 13.2, 14.4))).toFixed(1)})">
          <text x="172" y="942" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#1d2a4a">3. ജോലി കോൺട്രാക്ട്</text>
        </g>

        <!-- Step 2: Check actionable, circle uncontrollable! -->
        ${pStep2 > 0 ? `<g opacity="${pStep2.toFixed(3)}">
          <rect x="492" y="482" width="376" height="58" rx="29" fill="#0f766e"/>
          <text x="680" y="522" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="27" font-weight="900" fill="#ffffff">2. നാളെ ചെയ്യാമോ?</text>
        </g>` : ''}
        <!-- Green mint action steps -->
        ${pTick1 > 0 ? `<g opacity="${pTick1.toFixed(3)}">
          <text x="196" y="688" font-family="KnitterML, sans-serif" font-size="29" font-weight="900" fill="#0f766e">✓ നാളെ ബാങ്കിൽ വിളിക്കുക</text>
        </g>` : ''}
        ${pTick2 > 0 ? `<g opacity="${pTick2.toFixed(3)}">
          <text x="196" y="852" font-family="KnitterML, sans-serif" font-size="29" font-weight="900" fill="#0f766e">✓ ഞായറാഴ്ച സംസാരിക്കുക</text>
        </g>` : ''}
        <!-- Hand-drawn coral/red circle around uncontrollable item #3 -->
        ${pCircle > 0 ? `<g>
          <ellipse cx="430" cy="930" rx="296" ry="58" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circLen}" stroke-dashoffset="${circOff.toFixed(1)}"/>
          <text x="430" y="1044" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="34" font-weight="900" fill="#dc2626" opacity="${seg(t, 28.0, 29.0).toFixed(2)}">→ നാളത്തെ വറി ടൈമിലേക്ക്</text>
        </g>` : ''}
        <!-- Pen resting diagonally bottom right -->
        <g transform="translate(760,1135) rotate(-32)" opacity="${(pDrop > 0 ? 1 : 0.6)}">
          <rect x="-150" y="-12" width="260" height="24" rx="10" fill="#1e293b"/>
          <polygon points="110,-11 154,0 110,11" fill="#e2c799"/>
          <polygon points="140,-4 156,0 140,4" fill="#0f172a"/>
        </g>
      </g>`;
    } else if (t < 39.8) {
      // Shot 4 (31.1 -> 39.8): Midnight dissolves into warm golden 6:00 PM Kerala dusk + 15-min arc!
      const pSweep = easeInOut(seg(t, 31.6, 35.8));
      const curMin = lerp(0, 15, easeOut(seg(t, 35.4, 37.6)));
      const pArc = easeOut(seg(t, 35.4, 37.6));
      scene = `<g>
        <rect x="0" y="0" width="1080" height="1920" fill="url(#duskSky)"/>
        <!-- Soft sunset horizon behind distant Kerala palms -->
        <circle cx="505" cy="1120" r="210" fill="#ffe19a" opacity="0.28"/>
        <path d="M0 1320 Q280 1230 540 1300 T1080 1280 L1080 1920 L0 1920 Z" fill="#1b1420"/>
        <path d="M120 1320 C140 1100 170 960 200 840" stroke="#130e17" stroke-width="24" fill="none"/>
        <path d="M200 840 Q80 760 -20 880 M200 840 Q320 740 420 850 M200 840 Q300 860 390 980" stroke="#130e17" stroke-width="18" fill="none" stroke-linecap="round"/>
        <!-- Step 3 pill -->
        <rect x="195" y="300" width="600" height="78" rx="39" fill="#0d1326" fill-opacity="0.78" stroke="#ffd166" stroke-width="3"/>
        <text x="495" y="352" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#ffd166">3. പിറ്റേന്ന് ഒരു സമയം ഫിക്സ് ചെയ്യൂ</text>
        <!-- Giant centered clock sweeping to 6:00 PM + 15-min arc -->
        ${wallClock(495, 760, 228, 6, curMin, '#ff9f43', pArc)}
        <g opacity="${easeOut(seg(t, 34.4, 35.6)).toFixed(3)}">
          <text x="495" y="1120" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="56" font-weight="900" fill="#fff7e6">വൈകുന്നേരം 6:00 PM</text>
          <text x="495" y="1186" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#ffd166">15 മിനിറ്റ് മാത്രം</text>
        </g>
        <!-- Warm evening chai cup resting on foreground sill -->
        ${steamLayer(t, 820, 1480, 3, '#fff3dc', 0.25)}
      </g>`;
    } else {
      // Shot 5 (39.8 -> 48.64): Calm night bedroom — paper folded safely by lamp, worries gone, peaceful rest
      const pCalm = easeInOut(seg(t, 39.8, 45.0));
      const endLine = win(t, 43.2, dur, 0.55, 0.0);
      scene = `<g transform="translate(540,980) scale(${lerp(1.03, 1.0, pCalm).toFixed(4)}) translate(-540,-980)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#mSky)"/>
        ${fanTop(t, 540, 120, 1.2)}
        <ellipse cx="640" cy="480" rx="440" ry="340" fill="url(#moonBeam)" opacity="0.72"/>
        <rect x="520" y="300" width="350" height="390" fill="url(#mWin)" stroke="#060812" stroke-width="20"/>
        <circle cx="775" cy="390" r="42" fill="#f8f5e6" opacity="0.92"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${520 + i * 70 - 3}" y="300" width="6" height="390" fill="#060812"/>`).join('')}
        ${wallClock(230, 385, 76, 1, 50, '#7af0c8')}
        <!-- Dimmed warm lamp + folded paper resting quietly -->
        <circle cx="215" cy="1000" r="320" fill="url(#lampGlow)" opacity="${lerp(0.85, 0.42, pCalm).toFixed(2)}"/>
        <rect x="110" y="1090" width="190" height="300" fill="#070a16"/>
        <path d="M148 1090 L262 1090 L242 1010 L168 1010 Z" fill="#ffd282" opacity="${lerp(0.9, 0.48, pCalm).toFixed(2)}"/>
        <!-- Folded notepad safely tucked -->
        <rect x="128" y="1074" width="76" height="16" rx="4" fill="#f7eed9" transform="rotate(-6 166 1082)"/>
        <!-- Peaceful lying figure -->
        <rect x="330" y="930" width="44" height="470" rx="10" fill="#060812"/>
        <rect x="360" y="1160" width="760" height="160" rx="18" fill="#171e4c"/>
        <g transform="translate(515, ${1165 + Math.sin(t * 1.1) * 3})" filter="url(#amberRim)">
          <ellipse cx="0" cy="-36" rx="58" ry="44" fill="#0b1020"/>
          <path d="M52 -32 C180 -64 380 -56 540 -14 L540 30 L52 30 Z" fill="#060a18"/>
        </g>
        <path d="M360 1200 Q650 1150 1100 1210 L1100 1920 L360 1920 Z" fill="#232c68"/>
        <rect x="0" y="1390" width="1080" height="530" fill="#080b1c"/>
        ${endLine > 0 ? `<g opacity="${endLine.toFixed(3)}">
          <text x="495" y="810" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="48" font-weight="900" fill="#fff7e6">ഇത് എഴുതിവെച്ചിട്ടുണ്ട്.</text>
          <text x="495" y="886" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="56" font-weight="900" fill="#7af0c8">നാളെ 6 മണിക്ക് നോക്കാം.</text>
          <text x="495" y="1020" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="28" font-weight="700" fill="#cbd5e1" opacity="0.88">ആവശ്യം വരുമ്പോൾ ഓർക്കാൻ സേവ് ചെയ്തുവെക്കാം</text>
        </g>` : ''}
      </g>`;
    }

    const hideCap = t >= 43.2;
    const capEl = hideCap ? '' : captionSvg(cap, t, { y: 1380, x: 495, accent: '#ffd166', fontSize: 44 });
    return `${defs}${scene}<rect x="0" y="0" width="1080" height="1920" fill="url(#vigM)" pointer-events="none"/>${capEl}`;
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.KN.mountPlayer({
      data: window.M01_DATA,
      previewTime: 1.5,
      beats: [
        { label: '1 · Bedroom', t: 1.5 },
        { label: '2 · Write', t: 12.5 },
        { label: '3 · Circle', t: 28.0 },
        { label: '4 · 6 PM', t: 36.2 },
        { label: '5 · Calm', t: 44.5 },
      ],
      render,
    });
  });
})();
