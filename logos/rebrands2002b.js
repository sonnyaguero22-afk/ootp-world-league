// 2002: Bordeaux (a blackbird whose body is a bunch of grapes), Bogotá (a spectacled bear with the sword in its teeth), Tel Aviv
// (the Hebrew nickname grown out of prickly pear) and Abidjan (a pirogue bow on). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const mirror = s => g('translate(500 0) scale(-1 1)', s);
  const both = s => s + mirror(s);
  const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  // ---------- Bordeaux: the merle in the merlot ----------
  out['bordeaux_vignerons_2002.png'] = { colors: ['#8A1538', '#C5A253'],
    about: "A blackbird whose breast is a bunch of grapes. Merlot, the most planted grape in Bordeaux, was praised as a wine of the Libourne country in 1784, and its name is thought to be a diminutive of merle, the French for blackbird. Some say it is because the grape is as dark as the bird, others because the bird gets to the grapes first; blackbirds do eat them. A real one is black, with a bill and an eye ring of orange and yellow, and here the black is a dark wine red. The club wore a plain bunch of grapes from 1921 to 1978, so the new crest is partly the first one, with somebody in it.",
    svg: () => { const R = '#8A1538', RL = '#B52F55', RH = '#E27B95', RD = '#5E0C25', K = '#24060F', Y = '#C5A253', YL = '#E3C983', YH = '#F6E8BF', YD = '#8C6C2A', W = '#FFFFFF', O = '#F2A51F', OL = '#FFD169', OD = '#B8700E', FN = 'Perpetua Titling MT, Felix Titling, serif';
      const SH = 'M40,42 C110,62 180,54 250,22 C320,54 390,62 460,42 C470,150 476,250 446,344 C416,436 340,500 250,548 C160,500 84,436 54,344 C24,250 30,150 40,42 Z';
      const IN = 'M64,72 C130,84 192,76 250,50 C308,76 370,84 436,72 C444,162 448,252 422,336 C394,418 326,474 250,518 C174,474 106,418 78,336 C52,252 56,162 64,72 Z';
      const HEAD = 'M156,196 C150,152 184,126 226,128 C268,130 296,156 300,196 C304,236 300,262 296,290 L176,300 C172,262 160,232 156,196 Z';
      const BK1 = 'M168,152 C140,140 112,138 78,146 C104,158 130,172 160,180 Z', BK2 = 'M162,176 C140,176 116,184 96,200 C126,204 146,204 166,198 Z';
      const TAIL = 'M352,330 C400,360 450,404 494,462 L466,470 L462,492 L434,484 L420,500 C384,456 350,414 318,384 Z';
      const WING = 'M268,226 C318,222 366,256 382,306 C392,342 400,372 420,404 C392,402 372,396 356,386 C352,398 348,404 340,412 C318,398 300,380 286,360 C262,326 246,270 268,226 Z';
      const B = [[196,250,28],[172,286,27],[222,278,28],[270,270,28],[160,328,28],[206,320,30],[256,316,30],[304,310,28],[178,368,28],[226,362,30],[276,358,30],[322,352,27],[206,404,28],[254,402,29],[300,396,27],[232,440,27],[276,436,26],[254,472,24]];
      const berry = ([x, y, r], i) => dot(x, y, r, i % 3 ? R : '#74102E', 7, K) + `<clipPath id="bxb${i}"><circle cx="${x}" cy="${y}" r="${r - 3}"/></clipPath><g clip-path="url(#bxb${i})">${dot(x + 7, y + 8, r, RD)}${dot(x - 3, y - 4, r * .86, i % 3 ? R : '#74102E')}${dot(x - 6, y - 8, r * .5, RL)}</g>` + `<ellipse cx="${x - 9}" cy="${y - 11}" rx="7" ry="4.6" fill="${RH}" transform="rotate(-35 ${x - 9} ${y - 11})"/>`;
      const all = (c, w) => p(SH, c, w, c) + p(TAIL, c, w, c) + p(BK1, c, w, c) + p(BK2, c, w, c);
      return `<defs>${lin('bxg', [[0, YH], [.35, YL], [.7, Y], [1, YD]])}<path id="bxt" d="M78,136 C150,104 350,104 422,136"/></defs>` + box(-2, -8, 526, 586)
        + all(K, 44) + all(W, 30) + all(K, 13)
        + p(SH, 'url(#bxg)', 9, K) + p(IN, Y, 8, K) + clip('bxi', IN, range(9, i => p(`M${54 + i * 44},30 h22 V540 h-22 Z`, YL)) + p('M250,40 H470 V540 H250 Z', YD, 0, 'none', ' opacity=".18"')) + p(IN, 'none', 7, K)
        // the cane it sits on
        + p(TAIL, '#3A0A19', 9, K) + clip('bxta', TAIL, ln('M340,356 C390,392 430,430 466,470 M330,372 C370,408 406,446 434,484', R, 9) + ln('M352,340 C404,374 452,416 486,456', RL, 5))+ p(TAIL, 'none', 7, K)
        + B.map(berry).reverse().join('')
        // the head
        + p(HEAD, '#3A0A19', 9, K) + clip('bxh', HEAD, p('M150,190 C150,140 190,110 236,118 C262,124 280,140 288,160 C250,136 200,140 184,176 C176,200 184,230 196,262 L160,280 Z', R) + p('M176,138 C200,118 240,118 264,140 C236,132 206,136 184,156 Z', RL) + range(5, i => ln(`M${206 + i * 20},${214 + (i % 2) * 14} q8,14 0,26 M${196 + i * 22},${250 + (i % 2) * 10} q8,14 0,26`, R, 6))) + p(HEAD, 'none', 8, K)
        + p(BK2, OD, 8, K) + p(BK1, O, 8, K) + ln('M100,148 C124,148 144,152 160,158', OL, 6)
        + dot(212, 168, 23, O, 6, K) + dot(212, 168, 13, K) + dot(207, 163, 5, W)
        // berries again over the neck, then the wing
        + B.slice(0, 5).map((b, i) => berry(b, i + 40)).join('')
        + p(WING, '#3A0A19', 9, K) + clip('bxw', WING, p('M262,220 C318,216 366,250 384,306 C350,272 306,262 262,276 Z', R) + p('M270,226 C310,224 346,244 366,272 C336,252 304,244 268,250 Z', RL) + ln('M276,292 C318,296 356,330 408,400 M282,322 C312,334 336,360 358,390 M292,352 C308,366 324,384 342,410', K, 13) + ln('M282,296 C322,302 356,336 398,392 M290,328 C316,340 336,364 354,386', RL, 6)) + p(WING, 'none', 8, K)
        + onPath('bxt', 56, K, FN, 'BORDEAUX', 326, ` font-weight="700"${halo(K, 3)}`); } };

  // ---------- Bogotá: the sword comes back ----------
  out['bogota_libertadores_2002.png'] = { colors: ['#E3A81E', '#22305E'],
    about: "The spectacled bear, the only bear of South America, takes its name from the pale rings around its eyes. No two have quite the same marks, and that is how researchers counted 66 of them on the páramo of Chingaza, some 35 kilometers from Bogotá and the source of most of the city's water. This one has a sword in its teeth. On January 17, 1974, the M-19 guerrillas stole Simón Bolívar's sword from the museum in his old house in Bogotá, the Quinta de Bolívar, and it was not handed back until January 31, 1991, after the group had laid down its arms. The bear means to hold on to it. The blade is the club's own drawing, not Bolívar's, and carries the club's name.",
    svg: () => { const N = '#22305E', NL = '#3D5196', NH = '#7189CF', ND = '#141D3D', K = '#0B1022', Y = '#E3A81E', YL = '#F7CD5E', YH = '#FFEBB0', YD = '#A8740C', C = '#FBEFD0', W = '#FFFFFF', S = '#C9D2E4', SL = '#EEF2FA', SD = '#8E9BB8', R = '#9E2B3C', RL = '#D0505E', RD = '#7A1C2B', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const HALF = 'M250,22 C304,20 346,38 376,72 L402,84 L396,104 C414,134 420,166 418,196 L444,214 L424,232 L446,262 L418,268 L428,302 L396,300 L394,340 H250 Z';
      const EAR = 'M330,60 C340,14 392,-4 424,22 C454,50 442,102 404,120 Z', EARI = 'M352,64 C360,38 390,28 408,44 C424,62 418,88 398,100 Z';
      // the pale markings: a ring round the eye that runs down beside the muzzle
      const MARK = 'M266,100 C290,74 338,74 364,102 C386,130 384,172 364,200 C380,224 384,254 370,290 L322,300 C336,262 330,234 312,216 C332,204 348,186 350,162 C352,130 324,110 296,116 C284,118 272,126 266,138 Z';
      const MUZ = 'M250,176 C290,174 320,198 330,232 C340,264 336,286 326,300 C306,292 292,280 280,284 C268,288 260,292 250,292 C240,292 232,288 220,284 C208,280 194,292 174,300 C164,286 160,264 170,232 C180,198 210,174 250,176 Z';
      const JAW = 'M96,430 C100,452 112,478 132,492 L126,508 L156,512 C178,546 214,562 250,566 C286,562 322,546 344,512 L374,508 L368,492 C388,478 400,452 404,430 Z', THR = 'M150,440 C160,492 204,530 250,540 C296,530 340,492 350,440 Z', GUM = 'M160,440 C172,474 206,492 250,494 C294,492 328,474 340,440 Z';
      const BL = 'M-90,296 C20,336 130,344 250,344 C370,344 470,334 552,312 L560,426 C470,450 370,460 250,460 C100,460 -40,428 -150,322 C-126,322 -104,312 -90,296 Z';
      const GR = 'M556,276 L586,276 L604,462 L572,468 Z', GRIP = 'M596,334 L694,310 L708,364 L604,390 Z', POM = 'M686,298 C712,284 738,302 742,332 C746,362 726,384 700,380 Z', KN = 'M586,440 C612,496 704,470 730,380 L704,374 C688,432 622,448 600,420 Z';
      const HT = s => g('translate(250 342) scale(1.24) translate(-250 -336)', s), Z = 1.24;
      const sil = (c, w) => HT(p(HALF, c, w / Z, c) + mirror(p(HALF, c, w / Z, c)) + both(p(EAR, c, w / Z, c))) + [JAW, BL, GR, GRIP, POM, KN].map(d => p(d, c, w, c)).join('');
      return `<defs>${lin('bgs', [[0, W], [.4, SL], [.62, S], [1, SD]])}${lin('bgy', [[0, YH], [.4, YL], [.7, Y], [1, YD]])}<path id="bgp" d="M-62,402 C40,434 150,444 250,444 C350,444 450,434 548,412"/></defs>` + box(-174, -98, 942, 690)
        + sil(K, 54) + sil(W, 38) + sil(K, 16)
        // the lower jaw
        + p(JAW, N, 11, K) + clip('bgj', JAW, p('M90,430 C100,500 180,560 250,572 V552 C190,540 136,494 128,430 Z', NL) + p('M250,540 C310,526 350,480 356,430 H410 C400,510 330,560 250,574 Z', ND)) + p(THR, 'url(#bgy)', 8, K) + p(GUM, RD, 8, K) + p('M196,452 H304 C296,476 276,482 250,482 C224,482 204,476 196,452 Z', RL)
        + HT(both(p(EAR, N, 9, K) + p(EARI, ND, 0) + ln('M346,46 C360,20 392,12 412,28', NL, 9))
          + both(p(HALF, N, 9, K)) + both(clip('bgh', HALF, p('M240,16 C304,16 346,36 380,74 L364,84 C330,56 292,44 240,44 Z', NL) + p('M396,104 L450,210 V340 H398 C414,270 412,180 386,110 Z', ND) + [[268, 58], [296, 64], [322, 78], [394, 214], [396, 250], [390, 284]].map(([x, y]) => ln(`M${x},${y} l9,15`, NL, 6)).join('')))
          + p('M244,28 H256 V50 H244 Z', NL) + p('M244,44 H256 V120 H244 Z', N)
          + p('M160,280 H340 V350 H160 Z', RD) + p('M190,300 H310 V350 H190 Z', '#4A0E18')
          + both(p(MARK, 'url(#bgy)', 7, K) + ln('M290,96 C318,86 346,100 360,124', YH, 7))
          // eyes
          + both(p('M276,164 C284,152 308,140 338,138 C338,160 318,174 296,174 C286,173 279,170 276,164 Z', W, 6, K) + dot(308, 157, 11, Y, 4, K) + dot(308, 157, 5.5, K) + dot(304, 152, 2.6, W) + p('M258,168 C262,148 304,126 350,120 C352,128 350,136 346,142 C316,140 286,152 274,176 Z', K, 3, K))
          + p(MUZ, C, 8, K) + clip('bgm', MUZ, p('M160,310 C150,262 172,206 206,186 C186,226 184,270 200,300 Z M340,310 C350,262 328,206 294,186 C314,226 316,270 300,300 Z', YL)) + p('M206,192 C224,176 276,176 294,192 C296,216 272,236 250,238 C228,236 204,216 206,192 Z', K, 6, K) + ln('M222,192 C238,184 262,184 278,192', NH, 7) + ln('M250,236 V284', K, 8)
          + both(ln('M302,204 C314,212 320,224 322,236 M304,226 C312,234 316,242 316,252', YD, 6) + [[272, 256], [288, 250], [290, 266]].map(([x, y]) => dot(x, y, 3.2, YD)).join(''))
          // the upper teeth
          + both(p('M250,294 H266 V320 Q258,330 250,320 Z M266,291 H282 V318 Q274,328 266,318 Z', W, 5, K)))
        // the sword
        + p(BL, 'url(#bgs)', 11, K) + ln('M-96,320 C20,398 150,449 250,449 C360,449 460,440 550,418', SD, 7) + ln('M-82,308 C30,344 140,354 250,354 C360,354 460,346 544,324', W, 7)
        + onPath('bgp', 92, ND, 'Rockwell Condensed, Rockwell, serif', 'LIBERTADORES', 560, ` font-weight="700"${halo(ND, 4)}`)
        + p(KN, 'url(#bgy)', 10, K) + p(GRIP, N, 10, K) + clip('bgg', GRIP, range(7, i => ln(`M${606 + i * 16},${326 - i * 4} l14,70`, Y, 6))) + p(POM, 'url(#bgy)', 10, K) + p(GR, 'url(#bgy)', 10, K) + ln('M576,296 L592,446', YH, 7)
        // the four fangs close on it
        + both(p('M296,284 C316,284 336,290 346,300 C342,332 334,352 322,372 C308,350 298,320 296,284 Z', W, 9, K) + ln('M332,308 C330,326 326,342 321,354', S, 7))
        + both(p('M296,476 C298,456 304,444 314,430 C326,444 334,458 334,474 C322,484 306,484 296,476 Z', W, 9, K)); } };

  // ---------- Tel Aviv: צברים, grown ----------
  out['tel_aviv_sabras_2002.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF', '#FFEA01'],
    about: "The club's name in Hebrew, צברים, Sabras, written from right to left in the pads of the prickly pear, with the fruit growing along the top. The orange tail under it is the kind an American baseball script has, except that it starts at the left and sweeps right, because in Hebrew the word ends at the left. Sabra has meant someone born in the country since the 1930s, thorny outside and sweet inside. The plant itself is an immigrant, from Mexico. Palestinian villages used it for centuries to hedge their land, and in Arabic the same word also means patience; both peoples count it as their own.",
    svg: () => { const B = '#1F5FA8', BL = '#3F86D2', BH = '#8FC0F2', BD = '#143F75', K = '#0A1D38', O = '#E8743B', OL = '#FF9F68', OH = '#FFCBA6', OD = '#A8461A', Y = '#FFEA01', W = '#FFFFFF', FN = 'Rockwell Extra Bold, Rockwell, serif';
      // pads: [x1, y1, x2, y2, width]; the letters read right to left: tsadi, bet, resh, yod, final mem
      const L = {
        tsadi: [[92, 134, 142, 0, 84], [66, 126, 128, 262, 84], [70, 132, 0, 6, 88], [142, 296, -6, 296, 88]],
        bet: [[116, 150, 114, 276, 82], [118, 166, 118, 32, 86], [0, 12, 126, 18, 84], [-14, 296, 152, 296, 84]],
        resh: [[112, 170, 106, 304, 80], [114, 182, 114, 36, 86], [0, 12, 116, 18, 84]],
        yod: [[16, 146, 4, 6, 90]],
        mem: [[-4, 160, 0, 290, 84], [124, 160, 122, 290, 84], [-2, 172, 0, 30, 84], [126, 172, 124, 30, 84], [-8, 12, 130, 12, 84], [-8, 298, 130, 298, 84]] };
      const at = { mem: 30, yod: 258, resh: 352, bet: 562, tsadi: 806 };
      const pads = Object.entries(at).flatMap(([k, dx]) => L[k].map(([a, b, c, d, w]) => [a + dx, b, c + dx, d, w]));
      // a pad: narrow where it joins, broad towards the far end
      const pad = ([a, b, c, d, w]) => { const l = Math.hypot(c - a, d - b) + 52, t = Math.atan2(d - b, c - a) * 180 / Math.PI, h = w / 2, q = l / 2; return [(a + c) / 2, (b + d) / 2, t, `M${n1(-q)},0 C${n1(-q)},${n1(-h * .7)} ${n1(-q * .5)},${n1(-h * .84)} 0,${n1(-h * 1.02)} C${n1(q * .45)},${n1(-h * 1.24)} ${n1(q)},${n1(-h * 1.14)} ${n1(q)},0 C${n1(q)},${n1(h * 1.14)} ${n1(q * .45)},${n1(h * 1.24)} 0,${n1(h * 1.02)} C${n1(-q * .5)},${n1(h * .84)} ${n1(-q)},${n1(h * .7)} ${n1(-q)},0 Z`, l, w]; };
      const PD = pads.map(pad);
      const fruits = [[22, -42, -14], [92, -50, 3], [166, -38, 16], [258, -54, 4], [352, -42, -12], [426, -50, 6], [562, -42, -12], [634, -50, 2], [790, -44, -24], [958, -50, 18]];
      const fr = 'M-24,26 C-33,-4 -27,-34 -17,-44 H17 C27,-34 33,-4 24,26 C14,38 -14,38 -24,26 Z', cr = 'M-19,-42 L-25,-64 L-10,-55 L0,-73 L10,-55 L25,-64 L19,-42 Z';
      const TAIL = 'M-14,352 C-44,378 -42,430 14,452 C190,516 640,520 910,440 C960,424 996,392 1024,346 C980,366 930,372 880,374 C600,392 260,398 100,372 C56,366 22,360 -14,352 Z';
      const BACK = 'M-10,10 H930 V300 L910,400 H20 L-10,300 Z';
      const sil = (c, w) => p(BACK, c, w, c) + PD.map(([x, y, t, d]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(t)})`, p(d, c, w, c))).join('') + fruits.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p(fr, c, w, c) + p(cr, c, w, c))).join('') + p(TAIL, c, w, c);
      return `<defs><path id="tat" d="M60,454 C260,499 600,501 860,439"/></defs>` + box(-68, -160, 1126, 692)
        + sil(K, 62) + sil(W, 42) + PD.map(([x, y, t, d]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(t)})`, p(d, K, 24, K))).join('') + p(TAIL, K, 24, K)
        + fruits.map(([x, y, a], i) => g(`translate(${x} ${y}) rotate(${a})`, p(cr, Y, 9, K) + p(fr, O, 11, K) + clip('taf' + i, fr, p('M8,-50 H40 V44 H-14 C10,24 16,-12 8,-50 Z', OD) + p('M-19,-36 C-24,-10 -24,10 -16,26 L-8,24 C-13,6 -13,-16 -9,-38 Z', OH)) + dot(0, -16, 3.6, Y) + dot(3, 8, 3.6, Y) + p(fr, 'none', 9, K))).join('')
        + PD.map(([x, y, t, d, l, w], i) => { const u = -t * Math.PI / 180, lx = Math.cos(u) * -.5 + Math.sin(u) * .86, ly = Math.sin(u) * -.5 - Math.cos(u) * .86; const m = Math.max(2, Math.round(l / 50));
          return g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(t)})`, p(d, B, 12, K) + clip('tap' + i, d, p(d, BD) + g(`translate(${n1(lx * 11)} ${n1(ly * 11)})`, p(d, BL)) + g(`translate(${n1(lx * -2)} ${n1(ly * -2)}) scale(${n1((l - 22) / l * 100) / 100} ${n1((w - 24) / w * 100) / 100})`, p(d, B)))
            + range(m, j => { const px = -l / 2 + (j + .5) * l / m, py = (j % 2 ? 1 : -1) * w * .14; return g(`translate(${n1(px)} ${n1(py)}) rotate(${n1(-t)})`, ln('M0,5 L-9,-9 M0,5 L0,-13 M0,5 L9,-9', Y, 4.6)); })); }).join('')
        + p(TAIL, O, 12, K) + clip('tatl', TAIL, p('M-60,440 C200,500 640,506 920,424 L1040,330 V560 H-60 Z', OD) + ln('M-12,362 C22,370 56,376 100,382 C260,408 600,402 880,384 C930,382 970,376 1010,358', OL, 11)) + p(TAIL, 'none', 11, K)
        + onPath('tat', 86, K, FN, 'TEL AVIV', 560, halo(K, 13)) + onPath('tat', 86, W, FN, 'TEL AVIV', 560); } };

  // ---------- Abidjan: bow on ----------
  out['abidjan_lagunaires_2002.png'] = { colors: ['#F77F00', '#009E60'],
    about: "A pirogue coming straight at you, with the D of Abidjan on its stem and the rest of the name along both sides. Boats like it have fished the Ébrié Lagoon since long before there was a city, and one was already in the club's first badge, seen from the side under the skyline. The orange, white and green are those of the country's flag, and the pattern is the club's own. It was launched in the spring. On September 19, 2002, rebel soldiers attacked Abidjan, Bouaké and Korhogo at the same time. They were driven back in Abidjan and held the other two, and Ivory Coast was split between north and south for years. Abidjan kept the boat, and the flag's three colors on it.",
    svg: () => { const O = '#F77F00', OL = '#FFA646', OH = '#FFD39A', OD = '#B95A00', G = '#009E60', GL = '#36C48A', GH = '#A5EBCB', GD = '#006B40', GX = '#033F29', K = '#0C231A', W = '#FFFFFF', C = '#FFF7E6', CD = '#E6D6B4', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const HULL = 'M250,44 C326,64 408,82 500,84 C506,190 440,330 330,452 H250 Z';
      const STEM = 'M214,-30 C214,-58 286,-58 286,-30 L282,472 H218 Z';
      const WAVE = 'M250,424 C286,448 322,446 356,414 C384,388 424,382 452,402 C476,420 474,452 446,456 C462,462 486,456 504,436 C510,492 452,536 392,536 C340,536 292,528 250,560 Z';
      const band = (a, b, f, w = 7) => p(`M250,${a} C330,${a + 18} 410,${a + 34} 520,${a + 38} V${b + 38} C410,${b + 34} 330,${b + 18} 250,${b} Z`, f, w, K);
      const sil = (c, w) => both(p(HULL, c, w, c) + p(WAVE, c, w, c)) + p(STEM, c, w, c);
      const half = i => p(HULL, O, 10, K) + clip('abh' + i, HULL, band(20, 112, O) + range(9, k => { const x = 278 + k * 30, y = 78 + k * 4; return p(`M${x},${y + 34} l15,-32 l15,35 Z`, k % 2 ? C : GX, 4, K); }) + band(112, 128, GX, 0) + band(126, 262, C) + band(262, 278, GX, 0) + band(276, 350, G) + range(8, k => { const x = 296 + k * 40, y = 322 + k * 5; return p(`M${x},${y - 24} l17,24 l-17,24 l-17,-24 Z`, k % 2 ? O : C, 5, K) + p(`M${x},${y - 9} l6,9 l-6,9 l-6,-9 Z`, K); }) + band(350, 366, GX, 0) + band(364, 500, O) + ln('M262,398 C320,412 380,420 420,420', OD, 8)
        + p('M250,30 H286 V500 H250 Z', K, 0, 'none', ' opacity=".3"') + p('M500,84 C506,190 440,330 330,452 L300,452 C410,330 470,200 470,80 Z', K, 0, 'none', ' opacity=".16"')) + p(HULL, 'none', 10, K);
      const word = (t, cx, k) => { const m = `matrix(1 ${k * .19} 0 1 ${cx} ${222})`; return g(m, text(3, 41, 124, K, FN, t, fit(150) + halo(K, 9)) + text(0, 36, 124, K, FN, t, fit(150) + halo(K, 9)) + text(0, 36, 124, G, FN, t, fit(150))); };
      return `<defs>${lin('abs', [[0, OH], [.25, OL], [.6, O], [1, OD]], 1, 0)}</defs>` + box(-32, -74, 564, 652)
        + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + mirror(half(1)) + half(2)
        + word('ABI', 134, -1) + word('JAN', 366, 1)
        // the stem post
        + p(STEM, 'url(#abs)', 10, K) + p('M219,128 H281 V262 H219 Z', K) + ln('M221,-18 V466', OH, 0) + text(250, 239, 124, W, FN, 'D', fit(52))
        + dot(250, -14, 22, W, 7, K) + dot(250, -14, 9, G, 5, K) + range(3, k => p(`M250,${30 + k * 30} l20,14 l-20,14 l-20,-14 Z`, k % 2 ? C : G, 5, K)) + range(4, k => p(`M250,${284 + k * 34} l20,15 l-20,15 l-20,-15 Z`, k % 2 ? G : C, 5, K))
        // the bow wave
        + both(p(WAVE, G, 10, K)) + p('M238,440 H262 V548 H238 Z', G) + both(clip('abw', WAVE, p('M250,470 C300,500 360,470 400,430 C420,412 452,414 460,440 C450,400 400,390 366,424 C330,456 290,460 250,436 Z', W) + p('M250,520 C310,498 370,500 420,482 C460,468 490,450 510,430 V570 H250 Z', GD) + ln('M250,486 C310,500 360,484 404,452', GH, 9) + ln('M290,520 C340,504 400,510 456,480', GL, 7))); } };
  return out;
};
