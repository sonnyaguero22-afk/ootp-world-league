// 1972: the two clubs that join (Culiacán, Karachi), Lima's All-Star Game and Taipei's World Baseball Classic.
// Each has an outline of its own; `data-edge` marks what the renderer trims to.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const COOP = 'font-family="Cooper Black, DejaVu Serif, serif"';
  const URDU = 'font-family="Segoe UI, Tahoma, DejaVu Sans, sans-serif" font-weight="bold"';
  const HAN = 'font-family="Microsoft JhengHei, Microsoft YaHei, WenQuanYi Zen Hei, sans-serif" font-weight="bold"';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const rad = a => a * Math.PI / 180;
  const pol = (x, y, r, a) => `${(x + r * Math.cos(rad(a))).toFixed(1)},${(y + r * Math.sin(rad(a))).toFixed(1)}`;
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const on = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 2}"${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const p = (d, fill, w = 5, s = K) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const mir = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Culiacán: the bell of a banda tuba, a cut tomato inside, the vine climbing its pipes ----------
  out['culiacan_tomateros.png'] = { colors: ['#C8231C', '#2E7D32', '#FFFFFF'],
    about: 'Culiacán is the capital of Sinaloa, and its freeze-free winters send tomatoes north when the fields of the United States are bare. Sinaloa is also the home of banda, the brass-band music that village players made their own in the 19th century, with clarinets, horns and the big tambora drum. The club\'s first mark plays both: the bell of a banda tuba, seen from the front row, with a cut tomato where the sound comes out and the vine climbing its pipes.',
    svg: () => { const R = '#C8231C', D = '#8E130F', G = '#2E7D32', DG = '#1B5320', B = '#E9B44C', BL = '#FBE3A0', BD = '#A8701C', cx = 250, cy = 212;
      const tube = (d, w) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${B}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${BD}" stroke-width="${w * 0.24}" transform="translate(0 ${w * 0.3})"/><path d="${d}" fill="none" stroke="${BL}" stroke-width="${w * 0.2}" transform="translate(0 ${-w * 0.2})"/>`;
      const locule = a => `<g transform="rotate(${a} ${cx} ${cy})"><path d="M250,184 C226,166 212,138 222,120 C232,106 268,106 278,120 C288,138 274,166 250,184 Z" fill="${R}" stroke="${D}" stroke-width="4"/><path d="M250,172 C236,158 228,138 234,126 C242,118 258,118 266,126 C272,138 264,158 250,172 Z" fill="#F0803C"/>${[[240, 132], [258, 130], [249, 146], [242, 156], [259, 153]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="5.6" fill="#FFF0B8" stroke="${BD}" stroke-width="1.5"/>`).join('')}</g>`;
      const leaf = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${p('M0,0 C6,-14 18,-12 20,-24 C28,-18 36,-28 48,-24 C46,-14 60,-10 70,0 C60,8 48,12 48,22 C38,26 30,16 20,22 C18,12 6,14 0,0 Z', G, 5)}<path d="M4,0 H58 M20,0 L28,-12 M20,0 L28,12 M38,0 L46,-10 M38,0 L46,10" stroke="${DG}" stroke-width="3" fill="none"/></g>`;
      const tom = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${R}" stroke="${K}" stroke-width="6"/><path d="M${x - r * 0.55},${y + 2} A${r * 0.6},${r * 0.6} 0 0 1 ${x - r * 0.1},${y - r * 0.5}" fill="none" stroke="#FF9C86" stroke-width="5" stroke-linecap="round"/><path d="M${x},${y - r + 4} l-14,-5 9,-3 -3,-10 8,6 8,-6 -3,10 9,3 Z" fill="${G}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
      const valve = x => `<rect x="${x - 15}" y="404" width="30" height="66" rx="5" fill="${B}" stroke="${K}" stroke-width="6"/><path d="M${x - 7},414 V460" stroke="${BL}" stroke-width="5"/><path d="M${x - 15},420 H${x + 15} M${x - 15},456 H${x + 15}" stroke="${BD}" stroke-width="4"/><rect x="${x - 10}" y="470" width="20" height="13" rx="4" fill="${W}" stroke="${K}" stroke-width="5"/>`;
      return `${edge(28, 12, 444, 478)}
        ${tube('M66,290 C54,470 160,466 250,466 C340,466 446,470 434,290', 36)}
        ${tube('M128,340 C130,420 190,416 250,416 C310,416 370,420 372,340', 26)}
        ${[214, 250, 286].map(valve).join('')}
        <circle cx="${cx}" cy="${cy}" r="194" fill="${B}" stroke="${K}" stroke-width="12"/>
        <circle cx="${cx}" cy="${cy}" r="184" fill="none" stroke="${BL}" stroke-width="5"/>
        <circle cx="${cx}" cy="${cy}" r="175" fill="${DG}" stroke="${K}" stroke-width="4"/>
        <circle cx="${cx}" cy="${cy}" r="118" fill="${B}" stroke="${K}" stroke-width="5"/>
        <circle cx="${cx}" cy="${cy}" r="108" fill="${R}" stroke="${K}" stroke-width="5"/>
        <circle cx="${cx}" cy="${cy}" r="98" fill="#F2644A"/>
        ${[0, 60, 120, 180, 240, 300].map(locule).join('')}
        <circle cx="${cx}" cy="${cy}" r="17" fill="#FFD9B0" stroke="${D}" stroke-width="4"/>
        ${on('cuTop', 'TOMATEROS', 'M121,212 A129,129 0 0 1 379,212', 49, W, { font: COOP, sp: 3 })}
        ${on('cuBot', 'CULIACÁN', 'M90,212 A160,160 0 0 0 410,212', 40, '#FFD766', { font: COOP, sp: 5 })}
        ${mir(`${leaf(76, 352, 200, 0.62)}${leaf(92, 392, 330, 0.8)}<path d="M62,330 C92,350 48,390 84,424" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M62,330 C92,350 48,390 84,424" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/>${tom(74, 440, 26)}${tom(122, 446, 21)}`)}`; } };

  // ---------- Karachi: a crown whose points are the sails of the harbor's boats ----------
  out['karachi_kings.png'] = { colors: ['#0E4C6D', '#E8B23A', '#FFFFFF'],
    about: 'Karachi is Pakistan\'s largest city and its great port on the Arabian Sea. In December 1971, in the war that made East Pakistan into Bangladesh, missile boats set the oil tanks at Keamari harbor on fire. The club began play the next spring, and its crown is made of the harbor itself: the points are the sails of wooden boats, and the band is printed in the manner of ajrak, the blue block-printed cloth of Sindh. The city\'s name is on the mainsail in Urdu, کراچی.',
    svg: () => { const B = '#0E4C6D', N = '#082F45', Y = '#E8B23A', YL = '#FFE09A', C = '#FFF9EA', S = '#2F8FB0', M = '#A3322B';
      const aj = (x, y, s, a = Y, b = C) => `<g transform="translate(${x} ${y}) scale(${s})">${range(8, i => `<path transform="rotate(${i * 45})" d="M0,-6 C-10,-14 -7,-24 0,-31 C7,-24 10,-14 0,-6 Z" fill="${i % 2 ? b : a}" stroke="${N}" stroke-width="2.5"/>`)}<circle r="8" fill="${M}" stroke="${N}" stroke-width="2.5"/><circle r="3" fill="${C}"/></g>`;
      const sail = (id, d, fill, marks) => `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${fill}"/><g clip-path="url(#${id})">${marks}</g><path d="${d}" fill="none" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`;
      const pearl = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${Y}" stroke="${K}" stroke-width="6"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="${C}"/>`;
      const spar = (x1, y1, x2, y2) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M${x1},${y1} L${x2},${y2}" stroke="#B9763A" stroke-width="7" stroke-linecap="round"/>`;
      const side = id => `${spar(76, 330, 76, 384)}${sail(id + 'o', 'M46,150 C16,214 20,286 38,334 Q76,314 118,338 Z', Y, `<path d="M46,150 C36,220 44,280 60,340 M46,150 C54,220 70,280 88,340" stroke="#B8811C" stroke-width="4" fill="none"/>${aj(62, 262, 0.72, B, C)}<path d="M10,304 Q70,284 130,308" stroke="${B}" stroke-width="8" fill="none"/>`)}${spar(44, 146, 122, 344)}
        ${spar(134, 330, 134, 384)}${sail(id + 'i', 'M112,76 C62,160 60,268 80,340 Q142,314 206,342 Z', S, `<path d="M112,76 C88,170 96,270 108,350 M112,76 C116,180 134,270 150,350" stroke="${B}" stroke-width="4" fill="none"/>${aj(114, 226, 0.95)}<path d="M50,300 Q130,272 215,304 M50,316 Q130,288 215,320" stroke="${C}" stroke-width="6" fill="none"/>`)}${spar(110, 70, 210, 348)}
        ${pearl(43, 140)}${pearl(109, 64)}`;
      const wave = (y, c, o) => `<path d="M${30 + o},${y} ${Array.from({ length: 11 }, () => 'q10,-14 20,-4 q10,10 22,2').join(' ')} V460 H${30 + o} Z" fill="${c}" stroke="${W}" stroke-width="4"/>`;
      const L = 'M30,318 Q250,408 470,318 L446,444 Q250,526 54,444 Z';
      return `${edge(22, 8, 456, 482)}
        <path d="M44,334 Q250,268 456,334 L440,380 H60 Z" fill="${N}" stroke="${K}" stroke-width="8"/>
        ${side('khL')}<g transform="translate(500 0) scale(-1 1)">${side('khR')}</g>
        ${spar(250, 30, 250, 384)}
        ${sail('khC', 'M250,44 C292,110 344,220 368,334 Q310,306 250,326 Q190,306 132,334 C156,220 208,110 250,44 Z', C, `<path d="M250,44 C222,140 196,240 188,330 M250,44 C278,140 304,240 312,330" stroke="#E3D3AC" stroke-width="4" fill="none"/>${aj(250, 164, 1.2, B, Y)}<path d="M120,304 Q190,278 250,298 Q310,278 380,304" stroke="${Y}" stroke-width="9" fill="none"/>`)}
        <text x="250" y="268" ${URDU} direction="rtl" font-size="56" fill="${B}" text-anchor="middle">کراچی</text>
        ${p('M254,20 C276,8 290,30 314,18 L308,40 C288,48 276,32 254,42 Z', M, 5)}${pearl(250, 20)}
        <defs><clipPath id="khSea"><path d="M56,326 H444 V410 H56 Z"/></clipPath></defs><g clip-path="url(#khSea)">${wave(350, S, -8)}${wave(368, B, -24)}</g>
        <defs><clipPath id="khBand"><path d="${L}"/></clipPath></defs>
        <g clip-path="url(#khBand)"><path d="${L}" fill="${B}"/>
          <path d="M30,326 Q250,416 470,326" fill="none" stroke="${Y}" stroke-width="16"/>
          <path d="M52,436 Q250,518 448,436" fill="none" stroke="${Y}" stroke-width="16"/>
          ${range(23, i => { const u = (i + 0.5) / 23, x = 30 + 440 * u, y = 326 + 180 * u * (1 - u); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${i % 2 ? M : B}"/>`; })}
          ${range(21, i => { const u = (i + 0.5) / 21, x = 52 + 396 * u, y = 436 + 164 * u * (1 - u); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${i % 2 ? M : B}"/>`; })}
          ${aj(74, 392, 0.85)}${aj(426, 392, 0.85)}</g>
        <path d="${L}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>
        ${on('khT', 'KARACHI', 'M80,372 Q250,428 420,372', 30, YL, { sans: true, sp: 9 })}
        ${on('khB', 'KINGS', 'M80,426 Q250,490 420,426', 60, W, { sp: 8, line: N, w: 7 })}`; } };

  // ---------- Lima: a carved cedar box balcony, a tapada looking out with one eye ----------
  out['allstar_1972.png'] = { colors: ['#8A4B22', '#1E8C8A'],
    about: 'Lima hosts the 1972 All-Star Game. The frame is a balcón de cajón, one of the closed wooden balconies that hang over the streets of the old city. They descend from the lattice windows of the Moors, and from behind them the household could watch the street without being watched. At the open window stands a tapada, one of the women of old Lima who went about in the saya and manto, a cloak that hid all of the face but one eye. She has the ball. The stars are in the lattice, and the board gives the game its name in Spanish, Juego de las Estrellas.',
    svg: () => { const B = '#8A4B22', BD = '#5A2C10', BL = '#B8703A', T = '#1E8C8A', TD = '#0E5554', C = '#FFF3DA', Y = '#F2B838', R = '#C8202F', SK = '#D99B6C';
      const cell = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-17,-17 L17,17 M17,-17 L-17,17 M0,-17 V17 M-17,0 H17" stroke="${BL}" stroke-width="4"/><path d="M0,-12 L3.4,-8.2 8.5,-8.5 8.2,-3.4 12,0 8.2,3.4 8.5,8.5 3.4,8.2 0,12 -3.4,8.2 -8.5,8.5 -8.2,3.4 -12,0 -8.2,-3.4 -8.5,-8.5 -3.4,-8.2 Z" fill="${Y}" stroke="${BD}" stroke-width="2"/></g>`;
      const bay = x => `<rect x="${x}" y="142" width="68" height="136" fill="${TD}" stroke="${K}" stroke-width="5"/>${range(8, i => cell(x + 17 + (i % 2) * 34, 159 + Math.floor(i / 2) * 34))}<rect x="${x}" y="142" width="68" height="136" fill="none" stroke="${K}" stroke-width="5"/>`;
      const post = x => `<rect x="${x - 7}" y="136" width="14" height="148" fill="${BL}" stroke="${K}" stroke-width="4"/><path d="M${x - 7},158 H${x + 7} M${x - 7},210 H${x + 7} M${x - 7},262 H${x + 7}" stroke="${BD}" stroke-width="4"/>`;
      const corbel = x => p(`M${x - 17},442 H${x + 17} V458 C${x + 17},476 ${x + 9},486 ${x},486 C${x - 9},486 ${x - 17},476 ${x - 17},458 Z`, BL, 6) + `<path d="M${x - 8},458 a8,8 0 1 1 8,8" fill="none" stroke="${BD}" stroke-width="4"/>`;
      const flower = (x, y, c) => `<g transform="translate(${x} ${y})">${range(5, i => `<circle cx="${(5 * Math.cos(rad(i * 72 - 90))).toFixed(1)}" cy="${(5 * Math.sin(rad(i * 72 - 90))).toFixed(1)}" r="3.6" fill="${c}"/>`)}<circle r="2.6" fill="${Y}"/></g>`;
      return `${edge(24, 14, 452, 476)}
        ${[84, 167, 250, 333, 416].map(corbel).join('')}
        ${p('M130,98 C140,62 176,62 192,46 C208,26 230,20 250,20 C270,20 292,26 308,46 C324,62 360,62 370,98 Z', B, 11)}
        <path d="M150,92 C158,72 184,72 202,54 C216,36 234,32 250,32 C266,32 284,36 298,54 C316,72 342,72 350,92" fill="none" stroke="${BL}" stroke-width="5"/>
        ${t('1972', 250, 84, 36, Y, 96, { line: BD, w: 6 })}
        <rect x="52" y="124" width="396" height="310" fill="${B}" stroke="${K}" stroke-width="12"/>
        ${bay(64)}${bay(142)}${bay(290)}${bay(368)}
        <path d="M218,278 V176 A32,32 0 0 1 282,176 V278 Z" fill="#2B1408" stroke="${K}" stroke-width="4"/>
        ${[60, 138, 214, 286, 362, 440].map(post).join('')}
        <g>${p('M196,282 C196,226 208,152 250,150 C292,152 304,226 304,282 Z', '#1C1A2B', 6)}
          <path d="M206,276 C210,220 220,170 250,164 M294,276 C290,226 284,196 272,176" fill="none" stroke="#4B4670" stroke-width="4"/>
          ${p('M236,196 C246,182 268,184 274,200 C276,214 268,226 258,232 C250,222 240,212 236,196 Z', SK, 4)}
          <path d="M244,194 C252,186 264,188 270,195" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
          <path d="M245,206 C252,197 264,198 270,206 C263,213 252,213 245,206 Z" fill="${W}" stroke="${K}" stroke-width="3"/><circle cx="258" cy="205" r="4.6" fill="${K}"/>
          ${flower(218, 236, R)}${flower(230, 256, C)}${flower(214, 266, R)}${flower(228, 218, C)}
          <path d="M296,282 C294,262 290,254 280,250" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M296,282 C294,262 290,254 280,250" fill="none" stroke="${SK}" stroke-width="12" stroke-linecap="round"/>
          ${baseball(266, 252, 21)}</g>
        ${p('M36,98 H464 L452,116 V130 H48 V116 Z', BL, 9)}
        ${range(20, i => `<rect x="${60 + i * 19.5}" y="112" width="9" height="13" fill="${BD}"/>`)}
        ${p('M40,278 H460 V298 H40 Z', BL, 8)}
        <rect x="68" y="308" width="364" height="116" fill="${T}" stroke="${K}" stroke-width="6"/>
        <rect x="76" y="316" width="348" height="100" fill="none" stroke="${Y}" stroke-width="3"/>
        ${t('LIMA', 250, 366, 54, C, 170, { line: TD, w: 6 })}
        ${mir(`<g transform="translate(120 347)">${range(8, i => `<path transform="rotate(${i * 45})" d="M0,-4 L-6,-13 0,-24 6,-13 Z" fill="${i % 2 ? Y : C}" stroke="${TD}" stroke-width="2"/>`)}<circle r="5" fill="${R}"/></g>`)}
        ${t('JUEGO DE LAS ESTRELLAS', 250, 386, 18, Y, 316, { sans: true })}
        ${t('ALL-STAR GAME', 250, 408, 18, W, 220, { sans: true })}
        ${p('M36,428 H464 V446 H36 Z', BL, 8)}`; } };

  // ---------- Taipei: a hero of the glove-puppet theater, bat over his shoulder ----------
  out['classic_1972.png'] = { colors: ['#C8202F', '#157F86'],
    about: 'Taipei held the Classic in March 1972. The emblem is a hero of budaixi, Taiwan\'s glove-puppet theater. In March 1970 a television station had put one on the air, the swordsman Shih Yen-wen, in a serial that ran to 583 episodes; in 1974 the government, which had kept the island under martial law since 1949, took it off, since the puppets spoke Taiwanese and not Mandarin. Baseball had heroes of its own by then: boys from Tainan had won the Little League World Series in August 1971. This one has put down his sword and taken up a bat, with the city\'s name, 台北, on his chest.',
    svg: () => { const R = '#C8202F', D = '#7E0F1B', T = '#157F86', TD = '#0B4A50', Y = '#F0B52E', C = '#FFF6E2', F = '#FBE6D2', H = '#17141C', BT = '#D29A5B';
      const cloud = (x, y, s, c = Y) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26,10 H24 C34,10 34,-4 24,-4 C24,-18 6,-20 2,-8 C-4,-18 -20,-12 -16,0 C-28,-2 -32,10 -22,10" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M4,0 a5,5 0 1 1 6,5" fill="none" stroke="${c}" stroke-width="4"/></g>`;
      const SK = 'M168,270 L332,270 C346,340 396,420 458,470 Q250,506 42,470 C104,420 154,340 168,270 Z';
      const sleeve = `${p('M212,196 C160,204 96,232 40,262 L62,352 C110,330 160,318 206,312 Z', T, 11)}<path d="M40,262 L62,352 L84,342 L62,250 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M56,266 L74,336" stroke="${R}" stroke-width="5" stroke-dasharray="7 7"/>${cloud(128, 262, 0.95)}${cloud(116, 306, 0.6, '#8FD3D0')}`;
      const hair = `<path d="M206,120 C190,160 194,200 180,238 C196,236 210,220 214,196 Z" fill="${H}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
      return `${edge(22, 12, 456, 484)}
        <g transform="translate(424 330) rotate(8)"><path d="M-8,0 V-120 C-9,-170 -22,-190 -22,-232 V-288 Q0,-312 22,-288 V-232 C22,-190 9,-170 8,-120 V0 Z" fill="${BT}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/><path d="M-10,-286 V-226" stroke="#F0C998" stroke-width="6" stroke-linecap="round"/><path d="M-20,-214 H20 M-17,-202 H17" stroke="${R}" stroke-width="5"/><ellipse cy="4" rx="16" ry="9" fill="${BT}" stroke="${K}" stroke-width="8"/></g>
        <defs><clipPath id="tpSk"><path d="${SK}"/></clipPath></defs>
        <path d="${SK}" fill="${R}"/><g clip-path="url(#tpSk)">
          <path d="M30,452 Q250,492 470,452 V520 H30 Z" fill="${Y}"/>${range(17, i => { const x = 34 + i * 27, u = (x - 30) / 440, y = 482 + 76 * u * (1 - u) - 23; return `<path d="M${x - 14},${y + 10} a14,14 0 0 1 28,0 M${x - 7},${y + 10} a7,7 0 0 1 14,0" fill="none" stroke="${T}" stroke-width="4"/>`; })}
          <path d="M30,450 Q250,490 470,450" fill="none" stroke="${K}" stroke-width="5"/></g>
        <path d="${SK}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>
        ${sleeve}<g transform="translate(500 0) scale(-1 1)">${sleeve}</g>
        ${p('M36,300 C18,296 16,320 34,328 C44,332 54,324 52,308 Z', F, 7)}
        ${baseball(48, 292, 25)}
        ${p('M426,296 C446,286 466,296 462,312 C464,328 440,336 428,324 Z', F, 7)}<path d="M434,306 H456 M434,316 H456" stroke="${K}" stroke-width="3"/>
        ${mir(hair)}
        ${p('M196,196 L250,214 L304,196 L330,300 H170 Z', T, 9)}
        ${p('M206,192 L250,226 L294,192 L304,204 L250,252 L196,204 Z', C, 6)}
        <circle cx="250" cy="126" r="58" fill="${F}" stroke="${K}" stroke-width="9"/>
        <circle cx="216" cy="146" r="11" fill="#F2A08E"/><circle cx="284" cy="146" r="11" fill="#F2A08E"/>
        <path d="M208,112 C216,100 230,100 238,108 M292,112 C284,100 270,100 262,108" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
        <path d="M210,128 C218,118 232,120 238,130 C228,136 218,135 210,128 Z M290,128 C282,118 268,120 262,130 C272,136 282,135 290,128 Z" fill="${W}" stroke="${K}" stroke-width="4"/><circle cx="226" cy="127" r="5" fill="${K}"/><circle cx="274" cy="127" r="5" fill="${K}"/>
        <path d="M250,132 V146 H244" fill="none" stroke="#B9785A" stroke-width="4" stroke-linecap="round"/>
        <path d="M238,161 Q250,154 262,161 Q250,173 238,161 Z" fill="${R}" stroke="${K}" stroke-width="3"/>
        ${p('M190,112 C188,66 214,44 250,44 C286,44 312,66 310,112 C294,88 272,82 250,82 C228,82 206,88 190,112 Z', H, 7)}
        ${p('M226,48 C222,24 234,18 250,18 C266,18 278,24 274,48 Z', H, 7)}${p('M218,44 H282 V58 H218 Z', Y, 5)}
        ${p('M190,98 C214,72 286,72 310,98 L306,112 C284,88 216,88 194,112 Z', Y, 5)}${p('M250,68 L262,83 L250,100 L238,83 Z', R, 5)}
        <rect x="203" y="246" width="94" height="52" rx="5" fill="${D}" stroke="${Y}" stroke-width="5"/>
        <text x="250" y="287" ${HAN} font-size="40" fill="${W}" text-anchor="middle">台北</text>
        ${p('M160,306 H340 V324 H160 Z', Y, 6)}
        ${t('TAIPEI', 250, 378, 52, W, 190, { line: D, w: 7 })}
        ${t('WORLD BASEBALL', 250, 409, 25, '#FFD98A', 236, { sans: true })}
        ${t('CLASSIC 1972', 250, 442, 29, W, 270, { sans: true, line: D, w: 5 })}`; } };

  return out;
};
