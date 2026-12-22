// 1993: Santiago, Rosario and Port of Spain redrawn (a dancer under his handkerchief, a fox with the ace of clubs, a pan
// in the fire that tempers it), and alternate marks for Minnesota, Milwaukee, Shanghai and Dhaka: a pair of mittens, a
// pretzel, a claw round a magnolia and a rickshaw bell. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none', a = 0) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${a ? ` transform="rotate(${a} ${n1(x)} ${n1(y)})"` : ''}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const ell = (cx, cy, rx, ry) => `M${n1(cx - rx)},${n1(cy)} A${n1(rx)},${n1(ry)} 0 1 1 ${n1(cx + rx)},${n1(cy)} A${n1(rx)},${n1(ry)} 0 1 1 ${n1(cx - rx)},${n1(cy)} Z`;

  // ---------- Santiago: the dancer under his handkerchief ----------
  out['santiago_huasos_1993.png'] = { colors: ['#A51E2D', '#1F3A5F', '#FFFFFF'],
    about: 'The huaso at the cueca, his handkerchief flying over his chupalla. The cueca has been Chile\'s national dance by decree since September 1979, under Pinochet. From 1978 women whose relatives his dictatorship had made disappear danced it alone, the cueca sola, and it was seen again in the television campaign for the No that voted him out in 1988. Democracy came back in March 1990, but this is no political badge: it replaces a spur that the club had worn for twenty-one years.',
    svg: () => { const R = '#A51E2D', RD = '#74101D', RL = '#CF4152', N = '#1F3A5F', ND = '#12243E', NL = '#40669A', K = '#0B1526', W = '#FFFFFF', S = '#D3DCE6', SD = '#A3B2C4', SDD = '#5D7085', T = '#E2B45C', TD = '#B07F2D', TL = '#F6DA96', SK = '#D79A6B', SKD = '#A9683E', SKL = '#EDBD92', C = '#FBF1DA';
      const HK = 'M100,214 C92,176 58,160 44,120 C34,88 54,60 86,44 C124,24 156,40 196,24 C240,4 290,-14 330,8 C366,28 396,20 452,2 C442,34 446,56 466,84 C430,84 408,98 384,112 C350,130 330,104 296,96 C262,88 240,106 208,112 C176,118 150,120 140,142 C132,162 138,186 134,214 Z';
      const PON = 'M196,292 C150,300 112,328 90,374 L52,424 C180,480 320,480 448,424 L412,372 C390,326 352,300 306,292 Z';
      const ARM = 'M128,350 C112,318 98,284 94,250 L142,238 C150,264 166,288 194,304 L176,360 Z';
      const HEM = 'M34,398 C170,452 330,452 466,398 L452,478 C320,526 180,526 48,478 Z';
      const HEAD = 'M182,170 C178,214 182,246 200,270 C216,290 236,300 254,300 C276,300 298,286 312,266 C326,244 328,212 322,170 Z';
      const CR = 'M184,152 L190,98 C192,88 200,86 212,86 L300,92 C312,93 318,98 318,108 L322,164 Z';
      const FIST = 'M88,206 C84,190 98,180 112,184 C130,180 146,190 146,206 C150,226 142,242 126,246 C104,250 90,236 88,206 Z';
      const sil = (c, w) => [HK, PON, ARM, HEM, HEAD, CR, FIST].map(d => p(d, c, w, c)).join('') + el(253, 164, 152, 27, c, w, c, 4);
      const stripe = (o, c, w) => ln(`M${250 + o * .55},280 C${250 + o * .8},340 ${250 + o * 1.1},400 ${250 + o * 1.35},470`, c, w);
      return box(12, -24, 476, 558) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the handkerchief
        + p(HK, W, 9, K) + clip('sa93h', HK, p('M112,220 C108,176 84,160 88,128 C94,92 132,96 164,84 C200,70 226,40 272,46 C318,52 330,84 372,78 C404,72 430,60 460,72 L470,100 L380,130 L200,130 L146,220 Z', S) + p('M126,220 C122,180 108,160 118,136 C130,112 172,112 206,96 C236,82 262,72 296,82 C326,92 344,112 384,98 L380,130 L200,130 L146,220 Z', SD)
          + p('M104,214 C100,170 70,150 72,112 C76,80 122,76 160,64 C196,52 226,22 276,26 C316,30 338,60 376,54 C406,48 424,36 446,26 L440,40 C420,54 398,66 372,68 C330,70 312,42 272,42 C226,44 198,72 160,84 C120,96 92,96 90,124 C90,154 116,170 118,214 Z', W))
        + ln('M112,196 C108,166 80,148 80,116 C84,88 126,86 160,74 C196,62 226,34 272,34', SD, 5) + ln('M330,24 C360,40 390,38 432,22', S, 5) + ln('M54,116 C48,92 66,74 92,62', S, 5) + ln(HK, K, 9)
        // chamanto: the stripes run down over the shoulders
        + p(PON, R, 9, K) + clip('sa93p', PON, p('M40,280 H140 L60,470 H20 Z', RD) + p('M390,280 H470 V480 H440 Z', RD) + [-1, 1].map(s => stripe(s * 60, TL, 34) + stripe(s * 60, N, 24) + stripe(s * 60, NL, 5) + stripe(s * 112, C, 13) + stripe(s * 112, RL, 4) + stripe(s * 156, TL, 18) + stripe(s * 156, N, 11)).join(''))
        // shirt
        + p('M206,268 L204,296 L252,344 L302,292 L300,268 Z', SKD, 7, K) + p('M200,284 L172,304 L226,356 L252,342 Z M304,284 L334,302 L280,356 L252,342 Z', W, 8, K) + p('M226,346 L252,340 L280,346 L264,440 H242 Z', W, 7, K) + dot(253, 366, 4.5, SDD) + dot(253, 390, 4.5, SDD) + ln(PON, K, 9)
        // raised arm
        + p(ARM, N, 9, K) + clip('sa93a', ARM, p('M128,360 C108,318 100,284 96,240 H116 C122,290 146,326 176,350 Z', ND) + ln('M136,250 C144,274 160,294 186,312', NL, 7)) + p('M86,240 L144,226 L148,250 L92,264 Z', W, 8, K)
        + p(FIST, SK, 8, K) + clip('sa93f', FIST, p('M84,226 C104,240 130,238 150,220 V250 H84 Z', SKD)) + ln('M104,190 V210 M119,188 V210 M133,192 V210', K, 5)
        // head
        + p(HEAD, SK, 9, K) + clip('sa93g', HEAD, p('M176,166 H206 C200,216 214,264 254,302 H180 Z', SKD) + p('M180,160 H330 V196 C280,204 220,200 180,186 Z', '#8A5230') + p('M262,216 L276,250 L250,254 Z', SKL))
        + ln('M204,206 C214,198 230,198 240,204 M272,207 C284,200 300,202 308,210', K, 7)
        + p('M210,221 C220,211 234,212 240,221 C230,228 218,228 210,221 Z', W, 5, K) + p('M274,224 C282,214 296,215 304,224 C294,231 282,231 274,224 Z', W, 5, K) + dot(223, 219, 5.5, K) + dot(286, 222, 5.5, K)
        + ln('M262,216 C268,230 274,240 268,246 C262,250 254,250 249,246', K, 5) + p('M226,270 C246,278 270,278 288,268 C284,286 272,292 256,292 C242,292 230,284 226,270 Z', W, 5, K)
        + p('M208,274 C214,256 236,250 256,258 C274,250 294,254 304,272 C290,266 272,270 257,270 C240,270 222,268 208,274 Z', '#2B1710', 5, K)
        // hat
        + p(CR, T, 9, K) + clip('sa93c', CR, p('M180,80 H214 L206,170 H180 Z', TD) + range(9, i => ln(`M${196 + i * 15},88 L${192 + i * 16},170`, i % 2 ? TL : TD, 3)) + p('M184,126 L322,136 L324,166 H180 Z', R) + p('M184,140 L322,150 L324,170 H180 Z', RD)) + ln('M186,126 L320,135', K, 6) + ln(CR, K, 9)
        + el(253, 164, 152, 27, T, 9, K, 4) + `<clipPath id="sa93b"><ellipse cx="253" cy="164" rx="148" ry="23" transform="rotate(4 253 164)"/></clipPath><g clip-path="url(#sa93b)">` + el(253, 178, 156, 24, TD, 0, 'none', 4) + el(253, 160, 150, 21, T, 0, 'none', 4) + ln('M112,154 C190,170 310,178 394,172', TD, 4) + ln('M116,146 C140,156 164,162 186,164', TL, 6) + '</g>' + p('M185,146 L321,156 L323,165 C280,170 226,166 183,155 Z', RD) + ln('M183,155 C226,166 280,170 323,165', K, 6)
        // the name on the hem
        + p(HEM, N, 9, K) + clip('sa93m', HEM, ln('M34,406 C170,460 330,460 466,406', NL, 7) + ln('M44,474 C180,522 320,522 456,474', T, 7)) + ln(HEM, K, 9)
        + path('sa93w', 'M48,466 C180,516 320,516 452,466') + on('sa93w', 68, W, 'Rockwell, DejaVu Serif, serif', 'HUASOS', 320, ' font-weight="800"' + halo(K, 9)); } };

  // ---------- Rosario: the fox winks ----------
  out['rosario_canallas_1993.png'] = { colors: ['#00337F', '#FFD100', '#FFFFFF'],
    about: 'A canalla is a scoundrel, and the scoundrel of many Argentine folk tales is Juan el Zorro, the fox who gets the better of his uncle the tiger again and again. Here he is playing truco, the country\'s game of cards and bluffing, in which partners pass each other signals by pulling faces. A wink says that you hold the ace of clubs. For once the fox is telling the truth: he has it over his shoulder, and it makes a very good bat. How Rosario came to have Canallas at all has never been settled; the usual story is of a football match refused to help the city\'s lepers.',
    svg: () => { const B = '#00337F', BD = '#001D4D', BL = '#2F66C2', BLL = '#8FB4F2', Y = '#FFD100', YD = '#D99A00', YL = '#FFE975', K = '#050E24', W = '#FFFFFF', S = '#D5E0F2', G = '#A9683E', GD = '#6E3C1E', GL = '#D79A6B', LF = '#3E8E4B', LL = '#7CC07A';
      const SH = 'M44,322 C120,302 380,302 456,322 C462,404 420,470 250,520 C80,470 38,404 44,322 Z';
      const EL = 'M142,158 C112,104 104,48 112,-4 C162,18 204,56 226,104 Z', ER = 'M358,158 C388,104 396,48 388,-4 C338,18 296,56 274,104 Z';
      const HD = 'M250,88 C316,84 356,116 368,164 C386,186 408,204 436,212 C416,224 406,234 402,242 C414,250 424,256 436,260 C404,276 374,282 348,284 C322,316 292,340 250,346 C208,340 178,316 152,284 C126,282 96,276 64,260 C76,256 86,250 98,242 C94,234 84,224 64,212 C92,204 114,186 132,164 C144,116 184,84 250,88 Z';
      // the ace of clubs: a knotty green cudgel
      const CL = 'M330,330 L420,80 C410,62 412,30 432,12 C456,-8 492,2 498,34 C504,60 492,84 470,96 L390,340 Z';
      const sil = (c, w) => [SH, EL, ER, HD, CL].map(d => p(d, c, w, c)).join('');
      const ear = id => p(EL, Y, 9, K) + clip(id, EL, p('M100,-10 L132,10 C130,70 140,120 160,160 H100 Z', YD)) + p('M154,128 C136,96 130,62 132,32 C160,48 182,72 194,100 Z', B, 6, K) + p('M154,128 C146,108 146,86 150,66 C164,80 172,92 176,108 Z', BL) + ln(EL, K, 9);
      return box(26, -22, 494, 562) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // cudgel
        + p(CL, G, 9, K) + clip('ro93k', CL, p('M330,340 L424,86 C408,50 416,24 436,8 L450,10 C434,40 440,66 450,86 L362,340 Z', GL) + p('M400,340 L478,96 C500,80 510,50 496,20 L520,10 V340 Z', GD) + ln('M436,40 C446,34 456,36 460,46 M466,66 C474,62 482,66 482,74 M426,120 C434,116 442,120 442,128 M420,176 C428,174 434,180 432,188', GD, 6)) + ln(CL, K, 9)
        + p('M412,100 L380,74 L366,92 L402,128 Z', G, 8, K) + el(373, 83, 8, 13, GL, 6, K, 38) + p('M474,92 C492,96 512,112 510,144 C486,140 470,124 474,92 Z', LF, 8, K) + ln('M480,102 C486,114 494,124 502,134', LL, 5)
        // shield
        + p(SH, B, 10, K) + clip('ro93s', SH, p('M250,300 H470 V530 H250 Z', BD) + ln('M56,334 C130,316 370,316 444,334 C448,400 408,458 250,506 C92,458 52,400 56,334 Z', Y, 9)) + ln(SH, K, 10)
        // head
        + ear('ro93e') + mirror(ear('ro93f'))
        + p(HD, Y, 10, K) + clip('ro93h', HD, p('M60,200 C110,206 142,184 160,150 C150,210 160,270 190,320 L60,300 Z', YD)
          + p('M236,84 H264 C262,130 270,170 262,200 H238 C230,170 238,130 236,84 Z', YL)
          + both(p('M60,216 C120,226 168,226 196,246 C214,262 226,290 236,350 L150,330 L60,290 Z', W) + p('M60,256 C110,270 140,268 166,264 L196,320 L150,330 L60,290 Z', S)) + p('M196,300 H304 V350 H196 Z', S)) + ln(HD, K, 10)
        + ln('M156,120 C170,100 200,95 232,97', YL, 7)
        // muzzle
        + p('M222,190 C236,180 264,180 278,190 C286,214 296,234 310,252 C296,284 270,296 250,296 C230,296 204,284 190,252 C204,234 214,214 222,190 Z', Y) + p('M190,252 C206,236 216,214 222,196 L238,196 C232,226 222,250 206,272 Z', YD)
        + p('M206,268 C222,252 238,250 250,256 C262,250 278,252 294,268 C288,290 270,300 250,300 C230,300 212,290 206,268 Z', W)
        // sly mouth, up on one side
        + p('M196,284 C214,300 236,304 254,302 C290,300 318,286 334,254 C334,296 306,326 262,328 C230,328 206,310 196,284 Z', BD, 7, K) + clip('ro93m', 'M196,284 C214,300 236,304 254,302 C290,300 318,286 334,254 C334,296 306,326 262,328 C230,328 206,310 196,284 Z', p('M190,276 C214,296 236,300 254,298 C290,296 316,282 336,250 L340,276 C318,304 290,314 256,314 C226,314 206,302 190,276 Z', W) + ln('M222,296 V320 M244,300 V322 M268,300 V322 M290,292 V316 M310,278 V304', K, 3.5)) + ln('M190,280 C196,284 200,288 204,292 M328,250 C334,250 340,248 344,244', K, 7) + ln('M250,272 V300', K, 5)
        + p('M218,246 C226,232 274,232 282,246 C282,262 264,274 250,276 C236,274 218,262 218,246 Z', K) + el(240, 246, 10, 5, BLL)
        // the open eye, and the wink: his right one, as the game has it
        + mirror(p('M150,190 C168,168 204,170 222,204 C198,216 168,214 150,190 Z', W, 8, K) + dot(192, 192, 14, B) + dot(192, 192, 8, K) + dot(196, 187, 4, W) + p('M144,178 C164,154 206,156 228,196 L222,206 C200,180 172,178 150,192 Z', K)
          + ln('M284,198 C300,214 330,214 350,190', K, 13) + ln('M344,200 L360,206 M334,208 L344,220', K, 7)
          + ln('M146,154 C164,136 192,134 214,148', BD, 11) + ln('M288,168 C306,158 334,158 350,168', BD, 11))
        // the name
        + path('ro93p', 'M66,404 C180,424 320,424 434,404') + on('ro93p', 74, Y, "'Cooper Black', 'Rockwell Extra Bold', Rockwell, serif", 'CANALLAS', 330, halo(K, 11))
        + text(250, 462, 34, W, 'Rockwell, DejaVu Serif, serif', 'ROSARIO', ' font-weight="800"' + fit(150)); } };

  // ---------- Port of Spain: the pan in the fire ----------
  out['port_of_spain_steelpans_1993.png'] = { colors: ['#CE1126', '#000000', '#FFFFFF'],
    about: 'A pan is finished in fire. The maker hammers the bottom of an oil drum down into a bowl, grooves the notes into it and burns it, by custom over old car tires, so that the steel will hold its tuning. The 1993 mark is a pan in that fire, with its rings of notes on its face. On 30 August 1992, in his address for the thirtieth anniversary of independence, Prime Minister Patrick Manning had declared the steel pan the national instrument of Trinidad and Tobago.',
    svg: () => { const R = '#CE1126', RD = '#8A0716', RL = '#F0434F', RLL = '#FF9A8A', HOT = '#FFE3C9', K = '#0A0506', W = '#FFFFFF', S = '#BFC5CC', SL = '#E8ECEF', SD = '#7F8790', SDD = '#4B5158', SX = '#2B2F34';
      const FL = 'M34,330 C2,280 8,226 44,184 C44,208 52,222 66,230 C50,166 70,108 116,72 C112,100 118,116 130,126 C140,74 178,40 206,-16 C228,16 232,40 224,66 C252,54 266,30 268,2 C306,36 318,66 312,98 C334,90 344,74 346,52 C388,88 398,130 392,164 C410,154 420,140 422,120 C458,160 472,200 460,236 C472,228 480,218 484,204 C504,256 494,300 466,336 Z';
      const F2 = 'M54,330 C34,290 36,254 52,226 C62,250 78,258 94,254 C76,200 88,146 114,120 C120,148 134,158 152,154 C152,108 178,76 202,34 C212,64 204,88 210,104 C240,100 268,82 284,48 C304,82 300,110 296,128 C324,126 346,114 358,96 C378,130 376,164 368,190 C392,190 412,180 424,162 C444,196 446,228 434,256 C448,258 460,254 470,246 C478,280 468,308 450,332 Z';
      const PX = 250, PY = 226, A = 176, BB = 124;
      const RIM = ell(PX, PY, A, BB), SK = `M${PX - A},${PY} C${PX - A},${PY + 40} ${PX - A + 4},${PY + 70} ${PX - A + 10},${PY + 96} C120,392 380,392 ${PX + A - 10},${PY + 96} C${PX + A - 4},${PY + 70} ${PX + A},${PY + 40} ${PX + A},${PY} Z`;
      const PL = 'M10,336 C160,372 340,372 490,336 L480,432 C330,470 170,470 20,432 Z', P2 = 'M112,430 H388 L370,506 C290,522 210,522 130,506 Z';
      const sil = (c, w) => [FL, SK, PL, P2].map(d => p(d, c, w, c)).join('');
      // a note: a panel of the bowl between two grooves, wider toward the rim, with a hammered oval in the middle
      const bow = (t, a) => [PX + A * t * Math.cos(a * Math.PI / 180), PY + 5 + (1 - t) * 26 + BB * t * Math.sin(a * Math.PI / 180)];
      const note = (r0, r1, a, da) => { const q = (t, b) => bow(t, b).map(n1).join(','), g = da * r0 / r1 * .25, d = `M${q(r0, a - da + g)} L${q(r1, a - da)} Q${q(r1 * 1.04, a)} ${q(r1, a + da)} L${q(r0, a + da - g)} Q${q(r0 * 1.02, a)} ${q(r0, a - da + g)} Z`, [x, y] = bow((r0 + r1) / 2, a), far = Math.sin(a * Math.PI / 180), rot = n1(Math.atan2((y - PY - 14), (x - PX)) * 180 / Math.PI + 90), w = A * r1 * da / 57.3 * .62, h = (r1 - r0) * (Math.abs(far) > .7 ? BB : A * .86) * .27, base = far < -.3 ? '#959DA5' : far < .4 ? '#AEB5BC' : '#CDD2D7';
        return p(d, base, 4, SX) + el(x, y, w, h, far < -.3 ? S : SL, 3.5, SD, rot) + el(x - w * .2, y - h * .25, w * .45, h * .36, W, 0, 'none', rot); };
      return box(-12, -34, 524, 572) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(FL, R, 10, K) + clip('ps93f', FL, p('M480,180 C500,260 480,320 440,336 L420,300 C460,270 470,230 480,180 Z M40,184 C-10,240 6,300 34,334 L64,330 C40,290 36,240 40,184 Z', RD)) + p(F2, RL) + at(250, 232, 0, .92, at(-250, -200, 0, 1, p(F2, RLL))) + at(250, 250, 0, .87, at(-250, -200, 0, 1, p(F2, HOT))) + ln(FL, K, 10)
        // skirt and bowl
        + p(SK, SX, 10, K) + clip('ps93s', SK, p('M60,226 H120 V400 H60 Z', SDD) + p('M150,300 H176 V400 H150 Z M380,250 H400 V400 H380 Z', SDD))
        + p(RIM, S, 10, K) + ln('M84,196 C104,142 172,108 250,108 C300,108 344,122 376,146', W, 7)
        + p(ell(PX, PY + 4, A - 17, BB - 14), SDD, 7, K) + clip('ps93b', ell(PX, PY + 4, A - 17, BB - 14), p(ell(PX, PY + 26, A - 24, BB - 18), SDD) + p(ell(PX, PY + 40, A - 40, BB - 36), SD)) + range(12, i => note(.52, .89, i * 30 - 90, 14.2)) + range(6, i => note(.16, .49, i * 60 - 60, 28))
        // the name
        + p(P2, R, 9, K) + path('ps93q', 'M122,499 C200,513 300,513 378,499') + on('ps93q', 31, W, "'Arial Black', DejaVu Sans, sans-serif", 'PORT OF SPAIN', 210, ' font-weight="900"')
        + p(PL, K, 10, K) + clip('ps93p', PL, p('M0,330 C160,376 340,376 500,330 V346 C340,392 160,392 0,346 Z', R)) + ln(PL, K, 10)
        + path('ps93w', 'M22,424 C170,460 330,460 478,424') + on('ps93w', 74, W, "'Arial Black', DejaVu Sans, sans-serif", 'STEELPANS', 420, ' font-weight="900"'); } };

  // ---------- Minnesota: a pair of mittens ----------
  out['minnesota_twins_alt_1993.png'] = { colors: ['#031F40', '#E20E32', '#FFFFFF'],
    about: 'Mittens come in pairs too: one in the club\'s navy, one in its red, on a string so that neither twin gets lost. The star knitted into them is the eight-petaled rose of Selbu in Norway, which a girl named Marit Emstad made popular when she wore it to church on her mittens in 1857. Nearly one in five Norwegian Americans lives in Minnesota. The star will pass for the North Star too, which the club put on its marks of 1894 and 1924.',
    svg: () => { const N = '#031F40', ND = '#010F22', NL = '#1D4B82', R = '#E20E32', RD = '#A00620', RL = '#FF4A60', W = '#FFFFFF', S = '#CBD5E2', K = '#010B18';
      const q = 11, h = 9.4;                                          // one stitch
      const star = (x, y) => { let a = Math.abs(x), b = Math.abs(y); if (b > a) [a, b] = [b, a]; return b >= 1 && a > b && b <= 4 && b >= a - 4; };
      const HAND = 'M-92,150 V-60 C-92,-140 -52,-184 0,-184 C52,-184 92,-140 92,-60 V150 Z';
      const TH = 'M84,96 L84,6 C104,-10 112,-34 122,-54 C134,-76 168,-68 168,-38 C168,10 140,62 84,96 Z';
      const CUFF = 'M-84,146 H84 C94,146 98,152 98,162 V214 C98,224 92,228 84,228 H-84 C-92,228 -98,224 -98,214 V162 C-98,152 -94,146 -84,146 Z';
      const st = (X, Y, c) => { const v = n1(h * .62), u = n1(q / 2 - .5); return `<path d="M${n1(X)},${n1(Y)}l${u},${v}v${v}l-${u},-${v}zM${n1(X + q)},${n1(Y)}l-${u},${v}v${v}l${u},-${v}z" fill="${c}"/>`; };
      const mit = (id, C, CD, CL) => {
        const col = (x, j) => { const y = j - 1; if (star(x, y)) return W; if (y === 11 || y === -10) return x % 2 ? W : C; if (y === 13) return W; if (y === -12) return x % 4 === 0 ? W : C; if (y === -14) return Math.abs(x) % 4 === 2 ? W : C; return C; };
        const net = (f, n0, n, m0, m) => range(n, a => range(m, b => st((a + n0) * q - q / 2, (b + m0) * h, f(a + n0, b + m0))));
        return p(TH, CD, 10, K) + clip(id + 't', TH, net((i, j) => (i + j) % 4 === 0 && j % 2 === 0 ? W : C, 7, 10, -8, 20)) + ln(TH, K, 10)
          + p(HAND, CD, 10, K) + clip(id + 'h', HAND, net(col, -9, 19, -20, 37) + p('M-92,160 V-60 C-92,-140 -52,-190 0,-190 C-44,-170 -66,-130 -66,-60 V160 Z', CL, 0, 'none', ' opacity=".35"') + p('M92,160 V-60 C92,-130 60,-184 10,-190 C50,-160 70,-120 70,-60 V160 Z', CD, 0, 'none', ' opacity=".4"')) + ln(HAND, K, 10)
          // ribbed cuff
          + p(CUFF, W, 10, K) + clip(id + 'c', CUFF, p('M-100,172 H100 V186 H-100 Z M-100,198 H100 V206 H-100 Z', C) + range(18, i => ln(`M${-93 + i * 11},146 V230`, i % 2 ? S : '#8FA0B4', 2.6)) + p('M-100,216 H100 V230 H-100 Z', S, 0, 'none', ' opacity=".8"')) + ln(CUFF, K, 10); };
      const L = s => at(146, 214, -13, 1, `<g transform="scale(-1 1)">${s}</g>`), Rr = s => at(354, 214, 13, 1, s);
      const CORD = 'M112,440 C150,524 350,524 388,440';
      const sil = (c, w) => ln(CORD, c, w + 12) + [L, Rr].map(f => f([HAND, TH, CUFF].map(d => p(d, c, w, c)).join(''))).join('');
      return box(-66, -8, 632, 520) + sil(K, 38) + sil(W, 24) + sil(K, 10)
        + ln(CORD, K, 20) + ln(CORD, W, 11) + ln(CORD, R, 11, ' stroke-dasharray="1 19"')
        + L(mit('mn93l', N, ND, NL)) + Rr(mit('mn93r', R, RD, RL)); } };

  // ---------- Milwaukee: a B in dough ----------
  out['milwaukee_brewers_alt_1993.png'] = { colors: ['#0A2351', '#B6922E', '#FFFFFF'],
    about: 'A cap insignia: a pretzel stood on its end, which makes a B. The salt is the point of it. In the days of the corner saloon a Milwaukee working man got a free lunch with his five-cent beer, and saloons everywhere found the pretzel the perfect thing to put out, since it was cheap, kept well and left a man thirsty. The brown is the club\'s gold, baked.',
    svg: () => { const ND = '#050F27', G = '#B6922E', GD = '#8A4C12', GDD = '#4A2306', GL = '#DDBB5C', GLL = '#F6E09C', W = '#FFFFFF', S = '#CFD6E4';
      // one rope: the belly is the stem of the letter, each arm goes round a bowl, crosses in the middle and lies on the stem
      const STEM = 'M150,104 C124,150 122,330 150,400', UP = 'M150,104 C176,40 372,24 380,142 C384,212 318,236 262,254 C214,270 176,284 144,298', LO = 'M150,400 C178,474 402,486 408,360 C410,284 326,264 268,246 C218,230 178,216 142,204';
      const sil = (c, w) => [STEM, UP, LO].map(d => ln(d, c, w)).join('');
      const rope = (d, w) => ln(d, ND, w + 18) + ln(d, GDD, w) + `<g transform="translate(-2 -4)">${ln(d, GD, w - 12)}</g><g transform="translate(-4 -8)">${ln(d, G, w - 26)}</g><g transform="translate(-7 -13)">${ln(d, GL, w - 50)}</g>`;
      const salt = (x, y, a, s = 1) => at(x, y, a, s, p('M-9,-5 L-2,-9 L9,-5 L8,5 L0,9 L-9,5 Z', W, 4, GDD) + p('M-9,5 L0,1 L8,5 L0,9 Z', S));
      return box(48, -4, 440, 520) + sil(ND, 122) + sil(W, 104) + sil(ND, 88)
        + rope(LO, 70) + rope(UP, 70) + rope(STEM, 78)
        + ln('M196,58 C250,40 340,56 356,120', GLL, 8) + ln('M386,340 C380,312 350,294 318,282', GLL, 8) + ln('M196,436 C256,456 350,444 374,396', GLL, 7)
        // the split along the belly
        + p('M136,158 C120,210 120,290 138,350 C160,300 162,210 136,158 Z', GLL, 7, GDD) + p('M140,186 C132,230 132,280 142,322 C154,284 154,226 140,186 Z', '#FFF4D0') + ln('M140,204 C136,240 137,270 143,300', GL, 4)
        + [[206, 84, 10], [246, 62, 40], [294, 80, -10], [330, 70, 30], [376, 112, 5], [366, 160, 60], [332, 208, 20], [288, 228, -15], [236, 262, 30], [340, 270, 15], [384, 300, 50], [414, 346, 0], [390, 396, 35], [350, 436, 10], [296, 432, -20], [244, 454, 25], [196, 420, 0], [214, 214, 10], [118, 128, 20], [122, 380, 45], [160, 92, 0], [166, 380, 10]].map(a => salt(...a)).join(''); } };

  // ---------- Shanghai: the claw and the magnolia ----------
  out['shanghai_dragons_alt_1993.png'] = { colors: ['#008CC1', '#BE1E2D', '#FFFFFF'],
    about: 'The dragon\'s claw, holding a white magnolia as if it were his pearl. Shanghai chose the magnolia as its city flower in October 1986, after a public poll in which it beat the rose, the peach blossom, the begonia and the azalea. It opens in March, on bare wood, before the leaves come.',
    svg: () => { const B = '#008CC1', BD = '#005A85', BL = '#4FC3EA', R = '#BE1E2D', RD = '#820F1C', RL = '#E5545F', K = '#04202F', W = '#FFFFFF', S = '#DDE6EC', SD = '#AEC0CC', G = '#F4C542', GD = '#C08A14', GR = '#7FA63A';
      const pd = (l, w) => `M0,0 C${-w},${-l * .3} ${-w},${-l * .78} ${w * .1},${-l} C${w * 1.05},${-l * .74} ${w * .9},${-l * .28} 0,0 Z`;
      const pet = (a, l, w, y = 262) => at(250, y, a, 1, p(pd(l, w), W, 8, K) + p(`M0,-8 C${w * .3},${-l * .3} ${w * .5},${-l * .6} ${w * .12},${-l * .93} C${w * .93},${-l * .72} ${w * .8},${-l * .28} 0,-8 Z`, S) + ln(`M0,${-l * .18} C${-w * .15},${-l * .4} ${-w * .1},${-l * .6} ${w * .04},${-l * .82}`, SD, 4) + ln(`M${-w * .3},${-l * .32} C${-w * .42},${-l * .5} ${-w * .36},${-l * .62} ${-w * .22},${-l * .74}`, SD, 3));
      const OUTER = [[-64, 236, 60], [64, 236, 60], [0, 278, 74], [-34, 262, 62], [34, 262, 62]];
      const ARM = 'M186,520 C196,470 190,430 172,392 C160,352 190,318 250,316 C310,318 340,352 328,392 C310,430 304,470 314,520 Z';
      const T1 = 'M196,372 C120,384 52,340 40,262', T2 = 'M206,346 C150,340 104,300 98,226', C1 = 'M12,268 C0,214 26,160 76,146 C58,184 62,224 72,258 Z', C2 = 'M72,232 C64,180 92,132 142,124 C122,156 122,192 128,222 Z';
      const TUF = 'M176,400 C140,398 110,420 92,456 C116,446 130,448 140,456 C122,470 112,490 112,516 C136,494 160,486 196,488 Z';
      const sil = (c, w) => OUTER.map(([a, l, u, y = 262]) => at(250, y, a, 1, p(pd(l, u), c, w, c))).join('') + p(ARM, c, w, c) + both(ln(T1, c, 55 + w) + ln(T2, c, 51 + w) + p(C1, c, w, c) + p(C2, c, w, c) + p(TUF, c, w, c));
      const toe = (id, d, w, C, shade, sc) => ln(d, K, w) + ln(d, BD, w - 14) + `<g transform="translate(-3 -5)">${ln(d, B, w - 24)}</g><g transform="translate(-8 -13)">${ln(d, BL, 8)}</g>` + sc.map(([x, y, a]) => at(x, y, a, 1, ln('M-15,-4 C-8,8 8,8 15,-4', K, 5))).join('')
        + p(C, G, 8, K) + clip(id, C, p(shade, GD)) + ln(C, K, 8);
      const side = id => p(TUF, R, 8, K) + clip(id + 'u', TUF, p('M190,430 C150,440 120,480 112,520 H200 Z', RD) + ln('M170,412 C144,414 122,428 108,444', RL, 6)) + ln(TUF, K, 8)
        + toe(id + 'a', T1, 64, C1, 'M40,280 C30,230 40,180 80,140 L90,260 Z', [[50, 306, 62], [84, 342, 44], [130, 366, 22]]) + toe(id + 'b', T2, 60, C2, 'M100,240 C94,190 104,150 146,118 L140,230 Z', [[108, 268, 66], [136, 306, 46], [172, 332, 24]]);
      return box(-2, -26, 504, 560) + sil(K, 40) + sil(W, 26) + sil(K, 10)
        + OUTER.map(a => pet(...a)).join('')
        // the heart of the flower
        + range(13, i => { const a = -170 + i * 13.3, [x, y] = polar(250, 206, 58, a), d = `M250,216 L${n1(x)},${n1(y)}`; return ln(d, K, 11) + ln(d, i % 2 ? RL : G, 5.5); }) + p('M224,226 C222,184 236,146 250,134 C264,146 278,184 276,226 Z', GR, 6, K) + ln('M240,170 L250,178 L260,170 M236,190 L250,199 L264,190', K, 4)
        + pet(-52, 172, 56, 336) + pet(52, 172, 56, 336) + pet(0, 128, 62, 344)
        + side('sh93l') + mirror(side('sh93r'))
        // palm and wrist
        + p(ARM, B, 9, K) + clip('sh93m', ARM, p('M150,520 V360 C170,330 190,322 214,320 C190,360 200,400 214,440 L206,520 Z', BL) + p('M350,520 V340 L300,322 C322,370 300,420 290,450 L294,520 Z', BD) + range(6, r => range(7, i => ln(`M${152 + i * 32 + (r % 2) * 16},${392 + r * 22} q16,20 32,0`, K, 4.5))) + p('M214,440 C226,430 274,430 286,440 L294,524 H206 Z', S) + ln('M212,456 C236,448 264,448 288,456 M210,476 C236,468 264,468 290,476 M208,497 C236,489 264,489 292,497', SD, 5)) + ln(ARM, K, 9); } };

  // ---------- Dhaka: the bell ----------
  out['dhaka_rickshaws_alt_1993.png'] = { colors: ['#D81B60', '#FFC72C', '#141012', '#FFFFFF'],
    about: 'The bell off the handlebar, painted like the rest of the machine. In the lanes of Old Dhaka the ringing of rickshaw bells is the sound of the traffic. The band says ক্রিং ক্রিং, kring kring, which is how a bell rings in Bengali. The petals on the dome and the streamers on the handlebar come from the painted panels and tassels of the rickshaws themselves.',
    svg: () => { const P = '#D81B60', PD = '#99093F', PLL = '#FFC0D8', Y = '#FFC72C', YD = '#D8920A', YL = '#FFE58A', K = '#141012', W = '#FFFFFF', C = '#C9D0D6', CL = '#F1F4F6', CD = '#838C95', CDD = '#4C545C', G = '#0E8F6A', GD = '#08614A', B = '#1E6FB8';
      const DOME = 'M62,276 C62,128 142,42 250,42 C358,42 438,128 438,276 Z', RIM = 'M44,268 C170,300 330,300 456,268 C466,290 464,322 450,342 C326,374 174,374 50,342 C36,322 34,290 44,268 Z';
      const KN = 'M222,46 C220,20 232,4 250,4 C268,4 280,20 278,46 Z';
      const LEV = 'M400,316 L432,322 C446,350 462,362 474,380 L508,372 C524,368 534,384 526,398 L500,440 C492,452 474,450 468,438 C456,410 436,392 404,384 Z';
      const BAR = 'M20,404 H410 V450 H20 Z', NECK = 'M196,350 H304 L318,466 C318,484 306,494 290,494 H210 C194,494 182,484 182,466 Z', TS = 'M-7,0 L-9,86 L0,96 L9,86 L7,0 Z';
      const tass = g => range(7, i => at(34, 436, (i - 3) * 10, 1, g(i)));
      const sil = (c, w) => [DOME, RIM, KN, LEV, BAR, NECK].map(d => p(d, c, w, c)).join('') + tass(() => p(TS, c, w, c));
      // petals of the painted lotus run down the dome from the knob
      const petal = (x0, x1, y1, w, c, d, l) => { const mx = (x0 + x1) / 2; return p(`M${x0},58 C${mx - w},120 ${x1 - w},180 ${x1},${y1} C${x1 + w},180 ${mx + w},120 ${x0},58 Z`, c, 7, K) + p(`M${x0},70 C${mx + w * .1},130 ${x1 + w * .2},190 ${x1},${y1 - 14} C${x1 + w * .7},180 ${mx + w * .7},124 ${x0},70 Z`, d) + ln(`M${x0},88 C${mx - w * .2},130 ${x1 - w * .2},170 ${x1},${y1 - 46}`, l, 5); };
      return box(-46, -14, 594, 566) + sil(K, 40) + sil(W, 26) + sil(K, 9)
        + tass(i => p(TS, [P, Y, G, P, Y, B, P][i], 6, K)) + p(BAR, C, 9, K) + clip('dh93b', BAR, p('M0,404 H420 V416 H0 Z', CL) + p('M0,434 H420 V452 H0 Z', CD)) + p('M8,396 H92 V458 H8 Z', PD, 9, K) + p('M14,402 H86 V420 H14 Z', P) + ln('M30,400 V454 M50,400 V454 M70,400 V454', K, 5)
        + p(LEV, C, 9, K) + clip('dh93l', LEV, p('M400,376 C440,384 466,410 474,450 L520,440 L534,390 L500,420 C480,390 450,366 420,360 Z', CD) + ln('M486,392 L510,386', W, 8)) + ln(LEV, K, 9)
        + p(NECK, C, 9, K) + clip('dh93n', NECK, p('M180,350 H214 V500 H180 Z', CL) + p('M274,350 H330 V500 H274 Z', CD) + p('M180,350 H330 V384 H180 Z', CDD)) + dot(250, 432, 25, CD, 8, K) + dot(248, 429, 15, CL) + ln('M236,440 L262,420', K, 7)
        // dome
        + p(DOME, GD, 10, K) + clip('dh93d', DOME, range(9, i => dot(74 + i * 44, 258, 15, i % 2 ? Y : W, 5, K) + dot(74 + i * 44, 258, 5, P))
          + petal(206, 92, 226, 34, Y, YD, YL) + petal(294, 408, 226, 34, Y, YD, YL) + petal(220, 138, 254, 44, P, PD, PLL) + petal(280, 362, 254, 44, P, PD, PLL) + petal(236, 192, 262, 42, Y, YD, YL) + petal(264, 308, 262, 42, Y, YD, YL) + petal(250, 250, 270, 52, P, PD, PLL)
          + p('M80,250 C76,150 130,78 200,58 C140,100 104,160 100,250 Z', W, 0, 'none', ' opacity=".5"') + p('M438,280 C438,180 400,90 330,56 C380,120 404,190 402,280 Z', K, 0, 'none', ' opacity=".25"')) + ln(DOME, K, 10)
        + p(KN, C, 9, K) + clip('dh93k', KN, p('M216,0 H240 V50 H216 Z', CL) + p('M262,0 H284 V50 H262 Z', CD)) + p('M200,44 C230,34 270,34 300,44 L304,62 C270,72 230,72 196,62 Z', CL, 8, K) + ln('M212,58 C236,64 264,64 288,58', CD, 5)
        // the band
        + p(RIM, Y, 10, K) + clip('dh93r', RIM, p('M36,266 C170,298 330,298 464,266 V280 C330,312 170,312 36,280 Z', YL) + p('M36,334 C170,366 330,366 464,334 V360 C330,390 170,390 36,360 Z', YD)) + ln(RIM, K, 10)
        + path('dh93t', 'M52,325 C176,353 324,353 448,325') + on('dh93t', 52, PD, "'Nirmala UI', sans-serif", '&#2453;&#2509;&#2480;&#2495;&#2434; &#2453;&#2509;&#2480;&#2495;&#2434;', 280, ' font-weight="700"'); } };

  return out;
};
