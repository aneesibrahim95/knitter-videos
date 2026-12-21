// Native 1080x1920 animated Short #3: s04_pause_without_ghosting (59.01s)
// World: Expressive Kurzgesagt-inspired rainy Kerala kitchen & living room (Manu & Meera, exact S04 palette).
// ZERO dead space, ZERO landscape box, ZERO platform chrome. Works on BOTH YouTube Shorts & Instagram Reels.
(function () {
  const { clamp, lerp, easeOut, easeInOut, seg, win, captionSvg, rainLayer, steamLayer } = window.KN;

  // Expressive Manu (teal shirt) & Meera (pink/gold sari) drawn natively for vertical close-ups
  function manu(x, y, s, opts = {}) {
    const breath = Math.sin((opts.t || 0) * 1.8) * 3;
    const brows = opts.calm ? 'M-22 -52 Q-12 -58 -4 -53 M12 -53 Q20 -58 28 -52' : 'M-24 -50 L-4 -42 M12 -42 L30 -50';
    const mouth = opts.talk ? `<ellipse cx="6" cy="-16" rx="11" ry="8" fill="#431407"/>` : (opts.calm ? `<path d="M-8 -18 Q6 -8 20 -18" stroke="#3b150e" stroke-width="4.5" fill="none" stroke-linecap="round"/>` : `<path d="M-8 -14 Q6 -22 20 -14" stroke="#3b150e" stroke-width="4.5" fill="none" stroke-linecap="round"/>`);
    const handRaise = opts.openPalm
      ? `<g transform="translate(86, 108) rotate(-14)">
           <rect x="-18" y="20" width="32" height="120" rx="14" fill="#2dd4bf"/>
           <circle cx="-2" cy="8" r="24" fill="#d99364"/>
           <path d="M-18 -8 L-18 -30 M-6 -14 L-6 -38 M6 -14 L6 -36 M18 -8 L18 -26" stroke="#d99364" stroke-width="9" stroke-linecap="round"/>
         </g>`
      : (opts.fist
        ? `<g transform="translate(76, 200)">
             <rect x="-16" y="-82" width="32" height="92" rx="14" fill="#2dd4bf"/>
             <circle cx="0" cy="18" r="24" fill="#d99364"/>
             <circle cx="0" cy="18" r="${(30 + Math.sin((opts.t || 0) * 10) * 8).toFixed(1)}" fill="none" stroke="#ff5a5f" stroke-width="5" opacity="0.82"/>
           </g>`
        : `<rect x="52" y="106" width="34" height="142" rx="16" fill="#2dd4bf"/>`);
    return `<g transform="translate(${x}, ${(y + breath).toFixed(1)}) scale(${s})">
      <!-- Body -->
      <path d="M-76 92 C-58 62 58 62 76 92 L88 300 L-88 300 Z" fill="#14b8a6"/>
      <path d="M-24 62 L24 62 L0 112 Z" fill="#0f766e"/>
      <rect x="-78" y="280" width="156" height="240" fill="#1e293b"/>
      ${handRaise}
      <rect x="-86" y="106" width="34" height="142" rx="16" fill="#0d9488"/>
      <!-- Neck & Head -->
      <rect x="-24" y="20" width="48" height="58" rx="14" fill="#c77e52"/>
      <ellipse cx="0" cy="-28" rx="54" ry="62" fill="#d99364"/>
      <!-- Hair & beard -->
      <path d="M-54 -40 C-56 -96 48 -106 54 -44 C36 -66 -18 -72 -54 -40 Z" fill="#141328"/>
      <path d="M-46 -6 C-36 30 36 30 46 -6 C30 10 -30 10 -46 -6 Z" fill="#1c1932" opacity="0.88"/>
      <!-- Eyes, brows, mouth -->
      <circle cx="-12" cy="-34" r="5.5" fill="#141328"/>
      <circle cx="20" cy="-34" r="5.5" fill="#141328"/>
      <path d="${brows}" stroke="#141328" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${mouth}
    </g>`;
  }

  function meera(x, y, s, opts = {}) {
    const breath = Math.sin((opts.t || 0) * 1.65 + 1.1) * 3;
    const brows = opts.relief ? 'M-28 -52 Q-18 -58 -8 -54 M8 -54 Q18 -58 28 -52' : (opts.worried ? 'M-30 -44 Q-18 -56 -8 -48 M8 -48 Q18 -56 30 -44' : 'M-28 -50 L-8 -44 M8 -44 L28 -50');
    const mouth = opts.relief ? `<path d="M-16 -14 Q0 -4 16 -14" stroke="#5b1526" stroke-width="4.5" fill="none" stroke-linecap="round"/>` : `<path d="M-14 -12 Q0 -19 14 -12" stroke="#5b1526" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    return `<g transform="translate(${x}, ${(y + breath).toFixed(1)}) scale(${s})">
      <!-- Hair back -->
      <ellipse cx="4" cy="-24" rx="64" ry="74" fill="#17122b"/>
      <circle cx="52" cy="18" r="28" fill="#17122b"/>
      <!-- Sari torso (rose-pink + gold border) -->
      <path d="M-66 94 C-46 64 46 64 66 94 L86 300 L-86 300 Z" fill="#e11d48"/>
      <path d="M-58 84 L58 296 L22 300 L-66 130 Z" fill="#ffd362" opacity="0.92"/>
      <path d="M-84 294 L84 294 L94 520 L-94 520 Z" fill="#be123c"/>
      <!-- Neck & Head -->
      <rect x="-20" y="22" width="40" height="54" rx="12" fill="#cb8459"/>
      <ellipse cx="0" cy="-28" rx="50" ry="58" fill="#e09c6c"/>
      <!-- Hair parting + bindi -->
      <path d="M-52 -38 C-48 -92 48 -92 52 -38 C28 -62 -28 -62 -52 -38 Z" fill="#17122b"/>
      <circle cx="-4" cy="-48" r="4" fill="#e11d48"/>
      <!-- Eyes, brows, mouth -->
      <circle cx="-20" cy="-34" r="5" fill="#17122b"/>
      <circle cx="12" cy="-34" r="5" fill="#17122b"/>
      <path d="${brows}" stroke="#17122b" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      ${mouth}
    </g>`;
  }

  function kitchenWindow(t, x, y, w, h) {
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="url(#rainSky)" stroke="#241c4a" stroke-width="18"/>
      ${rainLayer(t, 28, x, x + w, y, y + h, '#a5f3fc', 0.28)}
      <path d="M${x + w - 12} ${y + h} C${x + w - 30} ${y + h * 0.6} ${x + w - 60} ${y + h * 0.4} ${x + w - 90} ${y + h * 0.25}" stroke="#110e29" stroke-width="12" fill="none"/>
      <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#241c4a" stroke-width="10"/>
      <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="#241c4a" stroke-width="10"/>
    </g>`;
  }

  function clockFace(cx, cy, r, h, m, ringCol = '#ffd362') {
    const ma = (m / 60) * 360;
    const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r + 12}" fill="#17122e"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffbeb" stroke="${ringCol}" stroke-width="6"/>
      ${Array.from({ length: 12 }).map((_, i) => {
        const q = (i / 12) * Math.PI * 2;
        return `<line x1="${(cx + Math.sin(q) * r * 0.80).toFixed(1)}" y1="${(cy - Math.cos(q) * r * 0.80).toFixed(1)}" x2="${(cx + Math.sin(q) * r * 0.90).toFixed(1)}" y2="${(cy - Math.cos(q) * r * 0.90).toFixed(1)}" stroke="#1c153d" stroke-width="${i % 3 === 0 ? 6 : 2.5}"/>`;
      }).join('')}
      <line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(ha * Math.PI / 180) * r * 0.5).toFixed(1)}" y2="${(cy - Math.cos(ha * Math.PI / 180) * r * 0.5).toFixed(1)}" stroke="#1c153d" stroke-width="10" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(ma * Math.PI / 180) * r * 0.74).toFixed(1)}" y2="${(cy - Math.cos(ma * Math.PI / 180) * r * 0.74).toFixed(1)}" stroke="#e11d48" stroke-width="7" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="#1c153d"/>
    </g>`;
  }

  function stepBadge(num, label, col = '#ffd362', y = 246) {
    return `<g>
      <rect x="82" y="${y}" width="620" height="68" rx="34" fill="#120d29" fill-opacity="0.86" stroke="${col}" stroke-width="3"/>
      <circle cx="118" cy="${y + 34}" r="22" fill="${col}"/>
      <text x="118" y="${y + 43}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="26" font-weight="900" fill="#1c153d">${num}</text>
      <text x="158" y="${y + 44}" font-family="KnitterML, sans-serif" font-size="29" font-weight="900" fill="#fffcf2">${label}</text>
    </g>`;
  }

  function render(t, cap) {
    const dur = window.S04_DATA.duration;
    const defs = `<defs>
      <linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#261d52"/><stop offset="55%" stop-color="#3a2c70"/><stop offset="100%" stop-color="#231946"/></linearGradient>
      <linearGradient id="rainSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#172554"/><stop offset="100%" stop-color="#312e81"/></linearGradient>
      <linearGradient id="warmDoor" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffd362" stop-opacity="0.72"/><stop offset="100%" stop-color="#ff9f43" stop-opacity="0.06"/></linearGradient>
      <radialGradient id="pendant" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe79e" stop-opacity="0.48"/><stop offset="100%" stop-color="#ffe79e" stop-opacity="0"/></radialGradient>
      <radialGradient id="vigS" cx="50%" cy="48%" r="68%"><stop offset="58%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#0f0a24" stop-opacity="0.48"/></radialGradient>
    </defs>`;

    let scene = '';

    // Shot 1 (0 -> 15.8): Step 1 — Notice your body's signal (full rainy Kerala kitchen, Manu clenched fist + heartbeat ring!)
    if (t < 15.8) {
      const p = easeInOut(seg(t, 0, 15.8));
      const pulse = 0.5 + 0.5 * Math.sin(t * 7.5);
      const fistOn = t >= 1.8;
      scene = `<g transform="translate(510,980) scale(${lerp(1.0, 1.06, p).toFixed(4)}) translate(-510,-980)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#sWall)"/>
        <!-- Pendant bulb overhead -->
        <line x1="540" y1="0" x2="540" y2="145" stroke="#140e2d" stroke-width="8"/>
        <path d="M480 190 L600 190 L570 140 L510 140 Z" fill="#ffd362"/>
        <circle cx="540" cy="360" r="520" fill="url(#pendant)"/>
        ${kitchenWindow(t, 120, 355, 420, 410)}
        ${clockFace(790, 440, 76, 8, 30)}
        <!-- Kitchen shelf + subtle heartbeat wave -->
        <rect x="610" y="640" width="380" height="22" rx="6" fill="#231946"/>
        <rect x="645" y="575" width="44" height="65" rx="6" fill="#67eed5" opacity="0.72"/>
        <rect x="706" y="592" width="38" height="48" rx="6" fill="#ffd362" opacity="0.80"/>
        <!-- Characters standing opposite across kitchen counter -->
        ${manu(300, 930, 1.24, { t, fist: fistOn, calm: false })}
        ${meera(735, 945, 1.20, { t, worried: true })}
        <!-- Heartbeat ring around Manu's chest -->
        <circle cx="300" cy="1085" r="${(36 + pulse * 54).toFixed(1)}" fill="none" stroke="#ff5a5f" stroke-width="6" opacity="${(0.82 * (1 - pulse * 0.55)).toFixed(2)}"/>
        <!-- Countertop & tiled floor filling bottom -->
        <rect x="0" y="1195" width="1080" height="44" fill="#4c3d82"/>
        <rect x="0" y="1239" width="1080" height="681" fill="#1e1640"/>
        <rect x="140" y="1125" width="42" height="72" rx="8" fill="#cbd5e1" opacity="0.82"/>
        <rect x="200" y="1132" width="40" height="65" rx="8" fill="#94a3b8" opacity="0.78"/>
        ${stepBadge('1', 'ശരീരത്തിന്റെ സൂചന ശ്രദ്ധിക്കുക', '#ffd362', 238)}
      </g>`;
    } else if (t < 25.8) {
      // Shot 2 (15.8 -> 25.8): Step 2 — Say a pause word early (open calm palm + warm bubble)
      const p = easeOut(seg(t, 15.8, 17.5));
      const bubbleOp = win(t, 19.6, 25.6, 0.35, 0.35);
      scene = `<g transform="translate(500,960) scale(${lerp(1.04, 1.09, p).toFixed(4)}) translate(-500,-960)">
        <rect x="0" y="0" width="1080" height="1920" fill="url(#sWall)"/>
        <circle cx="480" cy="700" r="640" fill="url(#pendant)" opacity="0.82"/>
        ${kitchenWindow(t, 600, 340, 380, 400)}
        ${manu(350, 910, 1.50, { t, openPalm: true, calm: true, talk: t > 20.2 && t < 24.9 })}
        ${meera(830, 960, 1.18, { t, worried: false, relief: t > 22.8 })}
        <rect x="0" y="1220" width="1080" height="700" fill="#1e1640"/>
        ${bubbleOp > 0 ? `<g opacity="${bubbleOp.toFixed(3)}" transform="translate(110, 505)">
          <rect x="0" y="0" width="690" height="148" rx="42" fill="#fffcf2" stroke="#67eed5" stroke-width="6"/>
          <text x="345" y="64" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="35" font-weight="900" fill="#1c153d">"എനിക്കിപ്പോ ശ്രദ്ധിക്കാൻ പറ്റുന്നില്ല.</text>
          <text x="345" y="114" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="35" font-weight="900" fill="#0f766e">നമുക്കൊന്ന് നിർത്തിയാലോ?"</text>
        </g>` : ''}
        ${stepBadge('2', 'നേരത്തെ ഒരു വാക്ക് പറയുക', '#67eed5', 238)}
      </g>`;
    } else if (t < 41.9) {
      // Shot 3 (25.8 -> 41.9): Step 3 — Top slammed silent doorway (fear!) vs bottom glowing 8:30 -> 9:00 clock!
      const pClock = easeInOut(seg(t, 37.2, 40.8));
      const mins = lerp(30, 60, pClock);
      const hr = mins >= 59.5 ? 9 : 8;
      const mDisplay = mins >= 59.5 ? 0 : mins;
      const quoteOn = win(t, 37.2, 41.8, 0.3, 0.3);
      scene = `<g>
        <rect x="0" y="0" width="1080" height="1920" fill="#181236"/>
        <!-- TOP: Empty silent door causing anxious thoughts -->
        <rect x="0" y="0" width="1080" height="900" fill="#13102b"/>
        <rect x="290" y="340" width="230" height="470" rx="8" fill="#090717" stroke="#312e81" stroke-width="10"/>
        <text x="680" y="530" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#fda4af">ഒന്നും പറയാതെ</text>
        <text x="680" y="592" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="38" font-weight="900" fill="#fda4af">പോയാൽ… പേടി!</text>
        <line x1="0" y1="885" x2="1080" y2="885" stroke="#67eed5" stroke-width="5" opacity="0.65"/>
        <!-- BOTTOM: Clear return time clock -->
        <rect x="0" y="888" width="1080" height="1032" fill="#281d55"/>
        ${clockFace(270, 1110, 134, hr, mDisplay, '#67eed5')}
        <text x="650" y="1080" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="48" font-weight="900" fill="#ffd362">8:30 → 9:00</text>
        <text x="650" y="1148" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="34" font-weight="700" fill="#e2e8f0" opacity="${quoteOn.toFixed(2)}">"9 മണിക്ക് ഞാൻ വരാം"</text>
        ${stepBadge('3', 'തിരിച്ചുവരുന്ന സമയം പറയുക', '#ffd362', 238)}
      </g>`;
    } else if (t < 47.0) {
      // Shot 4 (41.9 -> 47.0): Step 4 — Return on time! Door opens with warm verandah glow
      const pOpen = easeOut(seg(t, 42.1, 44.2));
      const mx = lerp(175, 360, pOpen);
      scene = `<g>
        <rect x="0" y="0" width="1080" height="1920" fill="url(#sWall)"/>
        <!-- Warm golden light wedge spilling across tiled floor -->
        <polygon points="180,380 460,380 760,1520 120,1520" fill="url(#warmDoor)" opacity="${pOpen.toFixed(2)}"/>
        <rect x="170" y="380" width="260" height="770" fill="#24163e" stroke="#150e28" stroke-width="14"/>
        <rect x="170" y="380" width="${(260 * (1 - pOpen * 0.72)).toFixed(1)}" height="770" fill="#160f2d"/>
        ${clockFace(760, 465, 96, 9, 0, '#67eed5')}
        ${manu(mx, 875, 1.24, { t, calm: true })}
        ${meera(735, 895, 1.20, { t, relief: true })}
        <rect x="0" y="1150" width="1080" height="770" fill="#1b143b"/>
        ${stepBadge('4', 'പറഞ്ഞ സമയത്ത് തിരിച്ചെത്തുക', '#67eed5', 238)}
      </g>`;
    } else {
      // Shot 5 (47.0 -> 59.01): Calm evening sofa, two cups of steaming tea, open human question (platform-agnostic!)
      const p = easeInOut(seg(t, 47.0, 56.0));
      const endLine = win(t, 52.0, dur, 0.55, 0.0);
      scene = `<g transform="translate(510,960) scale(${lerp(1.04, 1.0, p).toFixed(4)}) translate(-510,-960)">
        <rect x="0" y="0" width="1080" height="1920" fill="#2f245e"/>
        <circle cx="510" cy="700" r="680" fill="url(#pendant)" opacity="0.82"/>
        ${clockFace(510, 430, 82, 9, 5, '#ffd362')}
        <!-- Sofa back -->
        <rect x="115" y="790" width="800" height="280" rx="46" fill="#3b2f75"/>
        ${manu(320, 860, 1.18, { t, calm: true })}
        ${meera(690, 865, 1.16, { t, relief: true })}
        <!-- Foreground sofa cushion + coffee table with 2 steaming tea cups -->
        <rect x="95" y="1065" width="840" height="160" rx="34" fill="#4c3d8f"/>
        <rect x="0" y="1200" width="1080" height="720" fill="#1c153d"/>
        <rect x="210" y="1265" width="600" height="28" rx="10" fill="#6d4c41"/>
        <!-- Two tea cups -->
        <rect x="370" y="1210" width="54" height="58" rx="10" fill="#fffbeb"/>
        <rect x="595" y="1210" width="54" height="58" rx="10" fill="#fffbeb"/>
        ${steamLayer(t, 397, 1200, 3, '#ffe7a8', 0.35)}
        ${steamLayer(t, 622, 1200, 3, '#ffe7a8', 0.35)}
        ${endLine > 0 ? `<g opacity="${endLine.toFixed(3)}">
          <text x="495" y="640" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="44" font-weight="900" fill="#fffcf2">നിങ്ങളുടെ വീട്ടിൽ ഇതിന്</text>
          <text x="495" y="712" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="52" font-weight="900" fill="#ffd362">പറ്റിയ വാക്ക് ഏതാണ്?</text>
        </g>` : ''}
      </g>`;
    }

    const hideCap = t >= 52.0;
    const capEl = hideCap ? '' : captionSvg(cap, t, { y: 1380, x: 495, accent: '#ffd362', fontSize: 44 });
    return `${defs}${scene}<rect x="0" y="0" width="1080" height="1920" fill="url(#vigS)" pointer-events="none"/>${capEl}`;
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.KN.mountPlayer({
      data: window.S04_DATA,
      previewTime: 3.0,
      beats: [
        { label: '1 · Signal', t: 2.5 },
        { label: '2 · Pause', t: 21.0 },
        { label: '3 · Time', t: 38.0 },
        { label: '4 · Return', t: 43.8 },
        { label: '5 · Tea', t: 53.5 },
      ],
      render,
    });
  });
})();
