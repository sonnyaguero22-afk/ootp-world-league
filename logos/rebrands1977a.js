// The 1977 primary marks of Los Angeles, Atlanta, Hollywood, Charleston and Phoenix. Same rules as logos/sixties.js:
// a different idea each, built on the city's own craft and architecture, no banner, no pinned baseball. `data-edge`
// marks the outline.
module.exports = () => {
  const out = {};
  const st = o => (o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : '');
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font}" font-weight="normal" font-size="${size}" fill="${fill}" text-anchor="middle"${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${st(o)}>${s}</text>`;
  const on = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font}" font-weight="normal" font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 2}"${st(o)}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const COOPER = 'Cooper Black, Rockwell Extra Bold, DejaVu Serif, serif', XSLAB = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', DECO = 'Broadway, Bernard MT Condensed, DejaVu Serif, serif', BRUSH = 'Brush Script MT, DejaVu Serif, serif';
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const dash = (d, c, w, da) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${da}"/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => (+v).toFixed(1), rad = Math.PI / 180;
  const xy = (cx, cy, r, a) => [cx + r * Math.cos(a * rad), cy + r * Math.sin(a * rad)];
  const pol = (cx, cy, r, a) => xy(cx, cy, r, a).map(n1).join(',');
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;
  const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`;
  const poly = a => 'M' + a.map(q => q.map(n1).join(',')).join(' L') + ' Z';
  const starD = (x, y, r, q = 0.45) => poly(Array.from({ length: 10 }, (_, i) => xy(x, y, i % 2 ? r * q : r, -90 + i * 36)));

  // ---------- Los Angeles: a dodger in a dry pool ----------
  out['los_angeles_dodgers_1977.png'] = { colors: ['#005A9C', '#FFFFFF'], about: 'California was in a hard drought in 1976 and 1977, and across Los Angeles backyard swimming pools stood empty. Teenagers from Santa Monica and Venice climbed the fences and rode them on skateboards, low, with a hand trailing near the wall, the way they surfed. The 1977 crest is one of those pools, kidney shaped, with its coping and its band of blue tile. The Dodger carves around it in tube socks with his glove out, and the shadow of a palm, the tree of the club\'s old marquees, falls across the bare floor.',
    svg: () => { const B = '#005A9C', Bd = '#003C70', D = '#06203F', L = '#7CC6EA', Lh = '#B5E2F6', Lm = '#4FA6D8', Ls = '#3A8CC0', C = '#FFF8E6', Cd = '#E2D3AE', S = '#E9A873', Sd = '#BC7443', H = '#F0BC45', Hd = '#C08520', G = '#A8602C', R = '#E4472E', W = '#fff';
      const P = 'M214,104 C186,92 186,40 128,30 C50,20 12,104 14,206 C18,372 116,476 252,476 C392,476 486,380 486,236 C486,146 446,96 384,96 C322,96 262,124 214,104 Z';
      const basin = f('M0,0 H500 V500 H0 Z', L) + f('M0,300 C80,250 130,262 220,300 S420,330 500,250 V500 H0 Z', Lh) + f('M0,0 H500 V150 C420,150 300,190 210,170 S90,130 0,230 Z', Lm);
      const fr = (a, l) => at(116, 196, a, f(`M0,-3 Q${l * 0.5},-34 ${l},${l * 0.12} L${l * 0.84},4 L${l * 0.8},20 L${l * 0.66},0 L${l * 0.58},18 L${l * 0.46},-6 L${l * 0.36},10 L${l * 0.26},-6 Z`, Ls));
      const palm = ln('M116,196 Q128,300 196,388', Ls, 15) + [-150, -100, -55, -8, 38, 160].map(a => fr(a, 82)).join('');
      const rim = ln(P, D, 122) + ln(P, B, 112) + dash(P, L, 112, '2 13') + ln(P, L, 87) + ln(P, B, 83) + dash(P, L, 83, '2 13') + ln(P, D, 66) + ln(P, C, 58) + dash(P, Cd, 58, '3 44');
      const limb = (d, c, w) => ln(d, D, w + 13) + ln(d, c, w);
      // the skater, drawn upright and tilted into the turn
      const board = p('M112,350 C122,372 142,374 160,374 H330 C350,374 370,372 382,348 C392,352 394,360 390,366 C378,390 352,392 334,392 H158 C136,392 116,390 104,366 C100,356 104,350 112,350 Z', R, 7, D)
        + [[166, 404], [326, 404]].map(([x, y]) => dot(x, y, 16, '#FFC93C', 7, D) + dot(x, y, 4, D)).join('');
      const shoe = x => p(`M${x - 24},374 V352 C${x - 14},346 ${x + 2},346 ${x + 10},352 C${x + 22},358 ${x + 38},358 ${x + 40},374 Z`, B, 6, D) + ln(`M${x - 20},370 H${x + 35}`, C, 4);
      const rear = limb('M214,276 L236,322', S, 32) + limb('M236,322 L196,350', S, 24) + limb('M224,331 L196,350', C, 25) + ln('M214,324 l12,18', B, 6) + shoe(192);
      const front = limb('M232,272 L322,280', S, 34) + limb('M322,280 L312,348', S, 25) + limb('M318,308 L312,348', C, 26) + ln('M305,312 l25,3 M304,322 l25,3', B, 5) + shoe(312);
      const shorts = p('M190,238 C182,262 186,292 200,304 L236,306 L250,294 L290,300 L292,262 L262,246 Z', B, 7, D) + ln('M285,266 L283,294 M206,296 L234,298', C, 5);
      const TS = 'M188,250 C196,212 218,178 250,166 C276,160 304,172 306,192 C306,214 284,240 268,258 C240,264 212,262 188,250 Z';
      const back = limb('M240,190 C204,196 178,210 164,226', B, 30) + limb('M164,226 L112,262', S, 21) + p('M118,250 C104,250 92,260 84,276 C88,282 94,280 99,275 C96,284 98,290 104,288 C116,286 126,276 128,264 Z', S, 6, D);
      const fore = limb('M288,192 C314,204 334,206 350,202', B, 30) + limb('M350,202 L388,176', S, 21)
        + p('M382,190 C364,172 362,144 376,130 C382,122 392,126 392,134 C392,116 398,102 408,102 C416,102 418,110 416,122 C420,106 430,98 438,104 C444,110 440,122 434,134 C444,124 454,124 456,134 C458,152 440,186 414,198 C402,202 390,198 382,190 Z', G, 7, D) + ln('M392,134 L394,154 M416,122 L412,148 M434,134 L426,156', D, 5) + ln('M380,172 C392,184 408,184 422,172', '#E0995A', 5);
      const tee = p(TS, C, 7, D) + ln('M206,254 C212,224 226,196 246,180', Cd, 7);
      const HD = 'M286,94 C318,92 336,112 334,140 C332,164 314,180 294,176 C272,172 260,152 262,128 C264,108 274,96 286,94 Z';
      const hair = p('M282,82 C254,86 240,104 226,108 C210,114 196,104 184,112 C196,116 200,124 188,132 C202,134 208,142 200,152 C216,150 222,160 222,172 C240,168 262,184 282,168 L300,110 Z', H, 7, D) + ln('M206,116 C224,122 242,112 256,106 M212,146 C230,142 244,138 256,130 M230,162 C244,160 256,156 266,148', Hd, 5);
      const face = p(HD, S, 6, D) + ln('M302,132 L315,136 M322,136 L330,133', D, 5) + dot(309, 143, 4.5, D) + dot(327, 142, 4, D) + ln('M320,146 L324,154', Sd, 4) + p('M298,157 C308,160 318,160 326,157 C322,170 306,172 298,157 Z', C, 4, D) + p('M276,132 C268,130 268,146 278,148 Z', S, 4, D);
      const cap = p('M262,118 C256,84 282,66 310,72 C334,78 344,94 342,112 C318,104 286,106 262,118 Z', B, 7, D) + p('M300,108 C324,98 356,100 374,116 C356,124 326,122 300,118 Z', Bd, 6, D) + ln('M300,76 C294,84 292,96 292,104', L, 4) + dot(302, 71, 5, L, 3, D);
      const man = `<g transform="translate(22 -24) scale(.95) rotate(-13 250 300)">${board + back + rear + front + shorts + tee + hair + face + cap + fore}</g>`;
      return edge(P, L, 16, D) + clip('la77', P, basin + palm + rim) + ln(P, D, 15) + man
        + on('la77t', 'DODGERS', 'M66,328 C104,404 176,440 256,440 C340,440 408,398 442,322', 62, W, { font: COOPER, line: D, w: 15 });
    } };

  // ---------- Atlanta: the engine that came back ----------
  out['atlanta_braves_1977.png'] = { colors: ['#002D59', '#D0043C'], about: 'Atlanta began as a stake in the ground: the spot surveyors picked in 1837 for the end of a railroad, and so its first name was Terminus. Sherman\'s army wrecked the lines and burned the city in 1864, heating the rails and twisting them round trees, and the trains were what brought it back. The 1977 crest meets one head on. The fire of the club\'s old phoenix pours out of the stack, and the round plate on the front of the boiler is a dogwood, the white blossom of the city\'s spring festival.',
    svg: () => { const N = '#002D59', Nl = '#2C62A0', D = '#0A1526', R = '#D0043C', O = '#F58220', Y = '#FFC845', C = '#FFF5DC', Br = '#E2A93B', G = '#5C6F86', Gl = '#A9B8C8';
      // the fire: right half as cubics, mirrored for the left
      const q0 = [250, 16], cub = [[262, 34, 280, 40, 292, 28], [300, 44, 322, 52, 342, 36], [346, 56, 366, 66, 392, 54], [390, 74, 408, 88, 436, 82], [428, 102, 446, 118, 474, 120], [460, 138, 466, 158, 488, 170], [470, 180, 470, 198, 482, 214], [464, 216, 456, 228, 460, 246], [440, 238, 424, 226, 416, 208], [402, 176, 360, 152, 316, 146]];
      let FULL = `M${q0} ` + cub.map(c => `C${c.join(' ')}`).join(' ') + ' H184';
      for (let j = cub.length - 1; j >= 0; j--) { const c = cub[j], e = j ? cub[j - 1].slice(4) : q0; FULL += ` C${500 - c[2]} ${c[3]} ${500 - c[0]} ${c[1]} ${500 - e[0]} ${e[1]}`; }
      FULL += ' Z';
      const inner = (k, dy, c) => `<g transform="translate(${n1(250 * (1 - k))} ${dy}) scale(${k})">${f(FULL, c)}</g>`;
      const fire = p(FULL, R, 8, D) + clip('at77f', FULL, inner(0.9, 20, O) + inner(0.8, 42, Y));
      const STACK = 'M206,124 H294 L278,160 V192 H222 V160 Z';
      const stack = p(STACK, N, 7, D) + p('M198,112 H302 V130 H198 Z', Br, 7, D) + ln('M236,140 V184', Nl, 7);
      const lamp = p('M214,170 H286 V226 H214 Z', R, 7, D) + p('M206,160 H294 V174 H206 Z', Br, 6, D) + dot(250, 200, 24, C, 7, D) + dot(250, 200, 15, Y) + ln('M240,194 a12,12 0 0 1 10,-6', '#fff', 5);
      const cx = 250, cy = 284, r = 82;
      const box = dot(cx, cy, r, N, 8, D) + range(20, i => dot(...xy(cx, cy, r - 12, i * 18).map(n1), 3.4, Br)) + dot(cx, cy, 58, G, 6, D) + dot(cx, cy, 50, 'none', 4, Gl);
      const petal = 'M0,-4 C-26,-10 -28,-36 -14,-46 C-9,-49 -5,-46 0,-39 C5,-46 9,-49 14,-46 C28,-36 26,-10 0,-4 Z';
      const bloom = [0, 90, 180, 270].map(a => at(cx, cy, a, p(petal, C, 5, D) + ln('M0,-12 V-28 M-7,-14 C-12,-22 -12,-28 -11,-34 M7,-14 C12,-22 12,-28 11,-34', '#E3C9B4', 2.6) + f('M-8,-45 C-5,-42 -2,-37 0,-34 C2,-37 5,-42 8,-45 C5,-46 3,-43 0,-39 C-3,-43 -5,-46 -8,-45 Z', '#A8483C'))).join('') + dot(cx, cy, 11, '#8DA63B', 4, D) + range(6, i => dot(...xy(cx, cy, 5.5, i * 60).map(n1), 1.8, Y));
      const cyl = p('M96,268 H172 V346 H96 Z', N, 7, D) + p('M88,258 H164 V276 H88 Z', Br, 6, D) + dot(128, 312, 25, G, 6, D) + dot(128, 312, 12, Br, 4, D) + p('M108,258 V236 H124 V258 Z', R, 6, D) + dot(116, 230, 9, Br, 5, D);
      const beam = p('M58,344 H442 V396 H58 Z', R, 8, D) + ln('M66,352 H434 M66,388 H434', Y, 3.5) + flip(dot(78, 370, 6, Y, 3, D));
      const PIL = 'M128,396 H372 L436,482 H64 Z';
      const pilot = p(PIL, D, 8, D) + clip('at77p', PIL, flip(range(5, i => { const a = 132 + i * 25, b = 62 + i * 39; return f(`M${a},396 h15 L${b + 27},486 h-26 Z`, C) + f(`M${a + 10},396 h5 L${b + 27},486 h-9 Z`, Gl); })) + f('M243,396 H257 L264,486 H236 Z', Y)) + ln(PIL, D, 8);
      const foot = p('M52,474 H448 V490 H52 Z', Br, 7, D);
      const under = [FULL, STACK, 'M198,112 H302 V226 H198 Z', circ(cx, cy, r), 'M88,258 H412 V346 H88 Z', 'M58,344 H442 V396 H58 Z', PIL, 'M52,474 H448 V490 H52 Z'].map(d => edge(d, D, 24, D)).join('') + flip(p('M106,224 H126 V262 H106 Z', D, 26, D));
      return under + fire + flip(cyl) + stack + box + bloom + lamp + pilot + foot + beam
        + on('at77t', 'ATLANTA', 'M66,186 C104,126 172,100 250,100 C328,100 396,126 434,186', 58, C, { font: COOPER, line: N, w: 13, sp: 3 })
        + tx('BRAVES', 250, 385, 42, C, { font: XSLAB, len: 236 });
    } };

  // ---------- Hollywood: the star behind the glasses ----------
  out['hollywood_stars_1977.png'] = { colors: ['#B01E3A', '#E0B23A'], about: 'In Hollywood you can tell who the star is by how hard she is trying not to be seen. The lady of the 1977 crest has her headscarf tied under her chin and her collar up. It does not help: her dark glasses are cut like the brass-edged stars set in the terrazzo of the Walk of Fame since 1960, and the lenses show her what she is walking into, the searchlights of a premiere on one side and the palms of the boulevard on the other. She signed the picture herself.',
    svg: () => { const R = '#B01E3A', Rd = '#7A1028', Rl = '#DA4A5F', Y = '#E0B23A', Yl = '#FFE08A', Yd = '#A5771A', D = '#1C0D18', C = '#FFF6E4', S = '#B9764A', Sl = '#D39465', Sd = '#8A4F2E', H = '#2C1620', N = '#23264F', P = '#F3A6A6';
      const cx = 250, cy = 208;
      const SC = 'M250,18 C146,18 62,92 58,204 C56,270 84,330 134,366 C168,388 212,400 250,402 C288,400 332,388 366,366 C416,330 444,270 442,204 C438,92 354,18 250,18 Z';
      const COAT = 'M30,488 C34,420 74,378 142,352 C170,392 214,410 250,412 C286,410 330,392 358,352 C426,378 466,420 470,488 Z';
      const FACE = 'M250,96 C184,96 150,144 152,212 C154,282 196,346 250,352 C304,346 346,282 348,212 C350,144 316,96 250,96 Z';
      const folds = flip(ln('M126,346 C104,322 92,300 86,276', Rd, 7) + ln('M112,350 C90,330 78,306 72,280', Rl, 5));
      const spots = [-158, -135, -112, -90, -68, -45, -22, 178, 2].map(a => f(starD(...xy(cx, cy, 176, a), 10), Yl)).join('');
      // the scarf's printed border, wide enough for the name
      const BAND = 'M250,46 C158,46 92,112 92,206 C92,284 146,356 250,378 C354,356 408,284 408,206 C408,112 342,46 250,46 Z';
      const band = p(BAND, Y, 6, D) + flip(ln('M100,246 L138,236 M108,272 L146,256 M121,298 L157,278 M141,322 L172,298 M168,344 L192,318', R, 8));
      const hair = p('M250,96 C176,96 142,146 142,212 C142,286 190,352 250,362 C310,352 358,286 358,212 C358,146 324,96 250,96 Z', H, 6, D);
      const face = p(FACE, S, 5, D) + clip('ho77f', FACE, f('M150,96 H206 C184,150 184,290 236,356 H150 Z', Sd, ' opacity="0.45"') + f('M282,110 C330,140 344,220 318,290 C330,220 322,160 282,110 Z', Sl))
        + p('M250,98 C200,94 160,120 150,190 C164,172 188,160 212,156 C250,150 286,128 296,104 C300,130 326,150 350,186 C344,122 306,96 250,98 Z', H, 5, D) + ln('M172,156 C200,146 236,136 262,112 M168,136 C188,126 214,122 232,108 M306,118 C318,132 328,142 338,154', '#6A3A44', 5);
      const SL = starD(190, 220, 72, 0.58), SR = starD(310, 220, 72, 0.58);
      const lensL = clip('ho77l', SL, f('M110,130 H260 V300 H110 Z', N) + f('M176,276 L132,150 L160,146 L186,276 Z M196,276 L208,140 L236,150 L206,276 Z', Yl) + f('M184,276 L178,140 L198,140 L194,276 Z', '#7C82C4') + f('M110,254 H270 V300 H110 Z', D));
      const pt = (x, y, k, c) => at(x, y, 0, ln('M0,2 Q3,34 -2,80', c, 6) + [[-26, -8, -34, 10], [-20, -20, -30, -14], [0, -22, 4, -34], [20, -20, 30, -12], [26, -8, 34, 12]].map(([a, b, e, g]) => ln(`M0,0 Q${a * 0.7},${b - 4} ${e},${g}`, c, 8)).join(''), k);
      const lensR = clip('ho77r', SR, f('M240,130 H390 V300 H240 Z', '#E2703F') + f('M240,130 H390 V196 H240 Z', R) + dot(314, 236, 26, Yl) + f('M240,254 H390 V300 H240 Z', D) + pt(291, 206, 0.8, D) + pt(334, 216, 0.7, D));
      const glasses = [SL, SR].map(d => ln(d, D, 26) + ln(d, C, 13)).join('') + ln('M238,207 Q250,199 262,207', D, 20) + ln('M238,207 Q250,199 262,207', C, 8) + lensL + lensR + [SL, SR].map(d => ln(d, D, 4)).join('') + ln('M160,213 L172,203 M280,213 L292,203', '#fff', 6);
      const mouth = ln('M240,272 Q250,280 260,272', Sd, 5) + p('M216,304 C228,294 240,292 250,298 C260,292 272,294 284,304 C272,326 228,326 216,304 Z', R, 4, D) + ln('M220,304 Q250,310 280,304', D, 4) + ln('M240,316 H256', P, 4) + dot(300, 292, 4, D);
      const coat = p(COAT, D, 7, D) + flip(p('M142,352 C96,368 58,398 42,450 C74,424 116,414 158,424 C196,434 226,430 250,412 C214,410 170,392 142,352 Z', R, 6, D) + ln('M136,366 C104,380 78,400 62,426', Rl, 5));
      const knot = flip(p('M242,384 C222,372 194,378 176,398 C190,410 222,414 242,398 Z', Y, 6, D) + ln('M232,390 C216,386 204,390 194,398', Yd, 4)) + p('M234,376 H266 L262,408 H238 Z', Yl, 6, D);
      return edge(SC, D, 24, D) + edge(COAT, D, 24, D) + coat + p(SC, R, 7, D) + clip('ho77s', SC, folds + spots) + band + hair + face + mouth + glasses + knot
        + on('ho77t', 'HOLLYWOOD', 'M121,222 C113,134 172,84 250,84 C328,84 387,134 379,222', 35, D, { font: DECO, sp: 3 })
        + tx('Stars', 248, 482, 100, Yl, { font: BRUSH, line: D, w: 13 });
    } };

  // ---------- Charleston: the tree that caught cannonballs ----------
  out['charleston_palmettos_1977.png'] = { colors: ['#243B78', '#F08FA0'], about: 'On June 28, 1776, British warships opened fire on an unfinished fort on Sullivan\'s Island, at the mouth of Charleston harbor. Its walls were palmetto logs with sand packed between them, and the spongy wood did not splinter: it swallowed the cannonballs, and that night the fleet gave up. That is why the palmetto is on South Carolina\'s flag. In the 1977 crest it is on the wall in person, in the blue coat of the men who held the fort and with their silver crescent on its cap, taking a cannonball in a catcher\'s mitt.',
    svg: () => { const B = '#243B78', D = '#101B3C', P = '#F08FA0', Pl = '#FBC9CF', G = '#1E7F55', Gl = '#6CC48E', Gd = '#0E3F2C', T = '#C89A62', Tl = '#E6C28E', Td = '#8C6136', C = '#FFF6E6', M = '#A4552B', Ml = '#D08347', Y = '#F6C453', K = '#23242E', R = '#C73A3A';
      const AN = [-54, -36, -18, 0, 18, 36, 54], bl = (l, a) => l * (1 - Math.abs(a) / 210);
      const fans = [[200, 150, 160, 96], [300, 150, 20, 96], [200, 142, 196, 116], [300, 142, -16, 116], [216, 134, 232, 116], [284, 134, -52, 116], [250, 134, -90, 112]];
      const fanEdge = fans.map(([x, y, a, l]) => at(x, y, a, ln(AN.map(q => `M0,0 L${pol(0, 0, bl(l, q), q)}`).join(' '), D, 30))).join('');
      const fanArt = fans.map(([x, y, a, l], i) => at(x, y, a, AN.map(q => { const L = bl(l, q); return p(`M0,0 L${pol(0, 0, L * 0.55, q - 10)} L${pol(0, 0, L, q)} L${pol(0, 0, L * 0.55, q + 10)} Z`, i % 2 ? G : '#2A9062', 5, Gd); }).join('') + AN.map(q => ln(`M${pol(0, 0, l * 0.3, q)} L${pol(0, 0, bl(l, q) * 0.72, q)}`, Gl, 3)).join(''))).join('');
      const TR = 'M194,128 C190,200 188,280 182,372 H318 C312,280 310,200 306,128 Z';
      const trunk = p(TR, T, 8, D) + clip('ch77t', TR, range(18, i => ln(`M170,${16 + i * 26} L330,${96 + i * 26} M330,${16 + i * 26} L170,${96 + i * 26}`, Td, 4)) + f('M286,120 H330 V380 H300 C300,300 296,200 286,120 Z', Td, ' opacity="0.45"') + f('M190,120 H206 C202,200 200,300 196,380 H180 Z', Tl, ' opacity="0.7"')) + ln(TR, D, 8);
      const cap = p('M186,134 C206,120 294,120 314,134 L310,182 C290,172 210,172 190,182 Z', K, 7, D) + ln('M196,142 C218,132 282,132 304,142', '#4A4C5E', 4) + p('M182,176 C206,162 294,162 318,176 C316,188 312,192 308,192 C290,182 210,182 192,192 C188,192 184,188 182,176 Z', D, 6, D) + f('M271,132 A21,21 0 1 1 229,132 A21,14 0 0 0 271,132 Z', '#E8ECF4');
      const face = flip(p('M206,204 C216,194 236,196 244,212 C240,228 214,230 206,204 Z', C, 5, D) + dot(230, 212, 6.5, D) + ln('M200,196 L244,204', D, 9)) + p('M250,212 C240,222 236,234 242,240 C248,244 254,244 260,240 C266,232 258,222 250,212 Z', Ml, 5, D) + p('M216,250 C236,258 268,258 286,248 C284,274 226,280 216,250 Z', C, 5, D) + ln('M234,256 V268 M250,258 V272 M267,256 V268', D, 3);
      const coat = p('M190,284 H310 V390 H190 Z', C, 6, D) + dot(250, 318, 5, Y, 3, D) + dot(250, 338, 5, Y, 3, D) + flip(p('M188,284 L172,300 L170,390 H240 L236,300 Z', B, 7, D) + p('M188,284 L236,300 L244,346 L214,330 Z', R, 6, D) + dot(214, 306, 4, Y) + dot(226, 322, 4, Y));
      const limb = (d, c, w) => ln(d, D, w + 14) + ln(d, c, w);
      const armL = limb('M186,308 C160,320 138,306 124,284', B, 34) + limb('M128,290 L118,274', R, 36);
      const MT = 'M38,214 C32,190 36,166 48,160 C58,154 68,160 70,170 C70,146 80,134 92,136 C104,138 108,150 106,166 C112,150 124,146 131,156 C137,168 132,182 130,190 C138,178 152,178 156,192 C160,216 152,252 136,272 C114,292 72,290 54,268 C44,252 40,232 38,214 Z';
      const mitt = p(MT, M, 8, D) + ln('M62,266 C82,282 112,280 130,262', Ml, 6) + ln('M70,170 V184 M106,166 L105,180 M130,190 L126,198', D, 5);
      const ball = dot(94, 224, 28, K, 7, D) + ln('M78,220 A17,17 0 0 1 92,207', '#8A8FA6', 7);
      const pow = p(poly(Array.from({ length: 24 }, (_, i) => xy(94, 224, i % 2 ? 36 : 46, i * 15))), Y, 5, R);
      const armR = limb('M314,308 C340,322 366,318 384,300', B, 34) + limb('M376,308 L390,294', R, 36);
      const FLG = 'M400,150 C424,136 446,166 482,150 V232 C446,248 424,218 400,232 Z';
      const flag = ln('M400,132 V372', D, 20) + ln('M400,132 V372', Tl, 8) + p(FLG, B, 8, D) + f('M464,184 A23,23 0 1 1 420,184 A23,17 0 0 0 464,184 Z', C) + dot(400, 130, 9, Y, 6, D);
      const hand = p('M382,276 C378,264 390,256 402,260 C416,258 422,268 418,278 C422,290 414,300 402,298 C390,302 380,292 382,276 Z', T, 7, D) + ln('M390,272 H412 M390,284 H412', Td, 4);
      const log = (y, h, c) => p(`M44,${y} H456 a${h / 2},${h / 2} 0 0 1 0,${h} H44 a${h / 2},${h / 2} 0 0 1 0,${-h} Z`, c, 7, D) + range(14, k => ln(`M${66 + k * 28},${y + 9} l7,${h - 18}`, Td, 3.5)) + flip(dot(42, y + h / 2, h / 2 - 1, Tl, 6, D) + dot(42, y + h / 2, h / 2 - 11, 'none', 4, Td));
      const wall = log(350, 34, '#D3A66E') + log(450, 36, '#D3A66E') + log(383, 68, T);
      const sun = circ(250, 212, 168);
      const rays = range(12, i => f(`M250,300 L${pol(250, 300, 330, 180 + i * 15)} L${pol(250, 300, 330, 187.5 + i * 15)} Z`, Pl));
      return fanEdge + edge('M200,12 H300 V60 H200 Z', 'none', 0, 'none') + edge(sun, D, 24, D) + edge('M20,350 H480 V486 H20 Z', D, 18, D) + edge(MT, D, 26, D) + edge(FLG, D, 26, D) + ln('M400,132 V372', D, 34)
        + clip('ch77s', sun, f(sun, P) + rays) + ln(sun, D, 6) + fanArt + flag + trunk + coat + cap + face + armL + mitt + pow + ball + armR + hand + wall
        + tx('PALMETTOS', 250, 435, 56, C, { font: COOPER, line: D, w: 13, len: 376 }) + tx('CHARLESTON', 250, 477, 25, D, { font: XSLAB, line: '#D3A66E', w: 9, len: 240 });
    } };

  // ---------- Phoenix: the firebird as desert architecture ----------
  out['phoenix_firebirds_1977.png'] = { colors: ['#B33A1E', '#F0B323'], about: 'In 1937 Frank Lloyd Wright bought desert land northeast of Phoenix, and he and his apprentices built Taliesin West there with what lay around: boulders set in wooden forms with concrete poured about them, sloping walls, and tilted redwood beams with white canvas stretched between to let in the light. The 1977 crest raises the firebird by the same plan. Its feathers are the slanting beams, its body is folded in triangles, and it rises from a wall of desert stone where the old mark had flames.',
    svg: () => { const R = '#B33A1E', Rd = '#7A2210', O = '#E46A24', Y = '#F0B323', Yl = '#FFDD85', C = '#FFF3D8', D = '#24120F', T = '#2A9C95', Tl = '#86D0C6', M = '#EBD6B6';
      const n = 7, lerp = (a, b, t) => a + (b - a) * t, X = [118, 80, 54, 38, 28, 24, 26], Yt = [22, 62, 106, 152, 200, 250, 300], w = 13.5;
      const bs = X.map((x, i) => { const t = i / (n - 1), bx = lerp(238, 196, t), by = lerp(196, 336, t), y = Yt[i], dx = bx - x, dy = by - y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, ux = dx / L, uy = dy / L;
        const q = (a, b, k) => [a + nx * k, b + ny * k];
        return { a: [q(bx, by, -w), q(x, y, -w), q(x + ux * 20, y + uy * 20, w), q(bx, by, w)], sq: [x + ux * 23, y + uy * 23], ang: Math.atan2(dy, dx) / rad, hi: [q(bx, by, -5), q(x + ux * 42, y + uy * 42, -5)] }; });
      const CANVAS = poly([[250, 180], [118, 24], ...bs.slice(1).map(b => b.a[1]), [26, 330], [196, 350], [250, 360]]);
      const wing = p(CANVAS, C, 7, D) + bs.slice().reverse().map((b, k) => { const i = n - 1 - k; return p(poly(b.a), i % 2 ? O : R, 6, D) + ln(`M${b.hi[0].map(n1)} L${b.hi[1].map(n1)}`, i % 2 ? Yl : '#E2795A', 4) + at(...b.sq, b.ang, p('M-6,-6 H6 V6 H-6 Z', i % 2 ? Tl : Y, 4, D)); }).join('');
      const BODY = poly([[250, 128], [300, 208], [292, 300], [250, 372], [208, 300], [200, 208]]);
      const body = p(BODY, Y, 8, D) + clip('ph77b', BODY, [0, 1, 2, 3].map(i => { const y = 224 + i * 34; return p(`M196,${y - 16} L250,${y + 20} L304,${y - 16} V${y + 2} L250,${y + 38} L196,${y + 2} Z`, [R, C, T, R][i], 5, D); }).join('') + f('M250,120 H310 V380 H250 Z', D, ' opacity="0.16"')) + ln(BODY, D, 8);
      const HEAD = poly([[212, 196], [202, 134], [222, 94], [268, 76], [316, 88], [344, 116], [342, 150], [322, 132], [290, 136], [288, 196], [250, 218]]);
      const CREST = poly([[218, 112], [166, 104], [198, 88], [160, 58], [208, 66], [196, 20], [240, 52], [258, 18], [276, 82]]);
      const head = p(CREST, Y, 8, D) + f(poly([[222, 104], [194, 99], [212, 88], [190, 70], [222, 74], [212, 44], [242, 66], [254, 42], [262, 80]]), O) + p(HEAD, R, 8, D) + f(poly([[208, 160], [250, 146], [250, 212], [215, 193]]), Rd) + f(poly([[250, 146], [289, 138], [285, 194], [250, 212]]), O) + ln('M207,160 L250,146 L290,138 M250,146 V212', D, 5) + p(HEAD, 'none', 8, D)
        + p(poly([[290, 82], [316, 88], [344, 116], [342, 150], [322, 132], [290, 136], [280, 112]]), Y, 7, D) + ln('M290,120 L324,122', D, 4) + p(poly([[228, 106], [272, 116], [262, 128], [240, 126]]), C, 4, D) + dot(255, 119, 5, D) + ln('M222,98 L278,112', D, 9);
      // desert masonry: boulders in pale concrete
      const WALL = 'M52,346 H448 L484,488 H16 Z', RC = ['#A9694A', '#C99A72', '#8D7C78', '#D9B796', '#B7836C'];
      const rock = (x, y, a, h, c, s) => { const k = v => ((s * 37 + v * 53) % 11) - 5; return p(`M${x + 6},${y + k(1)} L${x + a * 0.5},${y - 3 + k(2) * 0.6} L${x + a - 4},${y + 3 + k(3) * 0.5} L${x + a + k(4) * 0.5},${y + h * 0.6} L${x + a - 8},${y + h + k(5) * 0.4} L${x + a * 0.4},${y + h + 1} L${x + 2},${y + h - 5} L${x + k(6) * 0.5},${y + h * 0.4} Z`, c, 4, D); };
      let rocks = '', s = 0; for (const [y, h] of [[362, 22], [392, 24], [424, 24], [456, 26]]) for (let x = 4 + (y % 5) * 6; x < 500; s++) { const a = 34 + (s * 17) % 30; rocks += rock(x, y, a, h, RC[(s * 3 + (y > 400 ? 1 : 0)) % 5], s); x += a + 8; }
      const wall = p(WALL, M, 8, D) + clip('ph77w', WALL, rocks) + ln(WALL, D, 8) + p('M40,336 H460 L464,356 H36 Z', T, 7, D) + range(17, i => f(`M${50 + i * 24},341 l8,10 l8,-10 Z`, Tl));
      // straight-line lettering
      const GL = { P: [50, 'M0,100 V0 H50 V56 H0'], H: [52, 'M0,0 V100 M52,0 V100 M0,50 H52'], O: [56, 'M28,0 L56,34 V66 L28,100 L0,66 V34 Z'], E: [46, 'M46,0 H0 V100 H46 M0,50 H36'], N: [54, 'M0,100 V0 L54,100 V0'], I: [0, 'M0,0 V100'], X: [56, 'M0,0 L56,100 M56,0 L0,100'] };
      const k = 0.66, gap = 27, name = [...'PHOENIX']; let px = 250 - (name.reduce((a, c) => a + GL[c][0] * k, 0) + gap * 6) / 2; const pos = name.map(c => { const v = px; px += GL[c][0] * k + gap; return v; });
      const letters = [[D, 30], [C, 13]].map(([c, wd]) => name.map((ch, i) => `<g transform="translate(${n1(pos[i])} 390) scale(${k})"><path d="${GL[ch][1]}" fill="none" stroke="${c}" stroke-width="${n1(wd / k)}" stroke-linejoin="round" stroke-linecap="square"/></g>`).join('')).join('');
      return edge('M200,0 H300 V40 H200 Z', 'none', 0, 'none') + flip(edge(CANVAS, D, 26, D) + bs.map(b => p(poly(b.a), D, 26, D)).join('')) + edge(WALL, D, 22, D) + edge(CREST, D, 26, D) + edge(HEAD, D, 26, D)
        + flip(wing) + body + head + wall + letters;
    } };

  return out;
};
