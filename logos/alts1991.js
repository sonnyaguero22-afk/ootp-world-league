// Five alternate marks for 1991: cap insignia and sleeve patches for Miami, Manchester, Tokyo, Abidjan and Port of Spain.
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const mir = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const disc = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  // A smooth line through the points [x, y, half width], drawn as one closed shape: feathers, strands, wire.
  const ribbon = pts => {
    const c = (a, b, d, e, t) => .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t), s = [];
    for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k <= 10; k++) if (k < 10 || i === pts.length - 2) s.push([0, 1, 2].map(j => c((pts[i - 1] || pts[i])[j], pts[i][j], pts[i + 1][j], (pts[i + 2] || pts[i + 1])[j], k / 10)));
    const L = [], R = [];
    s.forEach(([x, y, w], i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = -(b[1] - a[1]) / h * Math.max(0, w), v = (b[0] - a[0]) / h * Math.max(0, w); L.push(n1(x + u) + ',' + n1(y + v)); R.unshift(n1(x - u) + ',' + n1(y - v)); });
    return 'M' + L.concat(R).join(' L') + ' Z';
  };
  const spiral = (x, y, r, turns) => { const n = Math.round(turns * 14); return 'M' + Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = t * turns * 2 * Math.PI; return n1(x + r * t * Math.cos(a)) + ',' + n1(y + r * t * Math.sin(a)); }).join(' L'); };

  // ---------- Miami: the lure ----------
  out['miami_marlins_alt_1991.png'] = { colors: ['#00A3E0', '#EF3340'],
    about: 'A trolling lure, for the cap: a head with a big eye, a skirt that flutters as the boat pulls it along, and a hook. Miami has long been a fishing town. The Metropolitan Miami Fishing Tournament, the Met, began in 1936 and went on for months each season, and the club that ran it gave out red pennants for fish that were let go. The lure is painted in the club\'s blue and red. This is the first of the club\'s marks without a marlin on it, though the open end of that hook suggests that they are expecting one.',
    svg: () => { const B = '#00A3E0', BL = '#7FD8F7', BM = '#0077AE', BD = '#004A75', R = '#EF3340', RL = '#FF8087', RD = '#A8142A', K = '#071F33', W = '#FFFFFF', C = '#C6DCE6', S = '#A9BCC8', SD = '#5E7686', Y = '#FFD24A';
      const HEAD = 'M192,176 C184,120 200,54 250,22 C300,54 316,120 308,176 Z', COL = 'M186,172 H314 C322,172 324,206 314,206 H186 C176,206 178,172 186,172 Z';
      const HOOK = ribbon([[250, 300, 13], [250, 400, 13], [256, 474, 14], [304, 532, 17], [380, 526, 17], [428, 468, 15], [438, 412, 10], [440, 356, 1]]), BARB = 'M428,430 L386,444 C396,420 412,396 432,374 Z';
      const strand = ([dir, x, y, X, Y2]) => ribbon([[x, y - 20, 13], [x + (X - x) * .34, y + (Y2 - y) * .3, 21], [x + (X - x) * .74, y + (Y2 - y) * .62, 21], [x + (X - x) * .92, y + (Y2 - y) * .86, 14], [X + dir * 16, Y2 + 6, 1]]);
      const mid = ([dir, x, y, X, Y2], o) => ribbon([[x + o * .5, y, 2], [x + (X - x) * .34 + o, y + (Y2 - y) * .3, 5], [x + (X - x) * .74 + o, y + (Y2 - y) * .62, 5], [x + (X - x) * .92 + o * .6, y + (Y2 - y) * .86, 1]]);
      const back = [[-1, 200, 214, 44, 286], [1, 300, 214, 456, 286], [-1, 206, 214, 84, 370], [1, 294, 214, 408, 366], [-1, 230, 214, 136, 420], [1, 270, 214, 352, 410]];
      const front = [[-1, 200, 214, 58, 326], [1, 300, 214, 440, 322], [-1, 218, 214, 108, 402], [1, 282, 214, 384, 394], [-1, 238, 214, 182, 440], [1, 262, 214, 312, 428]];
      const all = [HEAD, COL, HOOK, BARB, ...back.map(strand), ...front.map(strand), disc(250, 12, 18)];
      const lay = (c, w) => all.map(d => p(d, c, w, c)).join('');
      return box(2, -36, 496, 618) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        + back.map((s, i) => p(strand(s), i % 4 < 2 ? BD : RD, 6, K)).join('')
        + p(HOOK, S, 7, K) + p(BARB, S, 6, K) + p(ribbon([[244, 400, 3], [249, 476, 5], [303, 542, 6], [384, 535, 5], [435, 470, 3]]), SD) + p(ribbon([[255, 410, 3], [264, 470, 4], [307, 519, 5], [373, 513, 4], [416, 464, 4], [430, 410, 2]]), W)
        + front.map((s, i) => { const c = [[B, BL, BM], [B, BL, BM], [R, RL, RD], [R, RL, RD], [W, W, C], [W, W, C]][i]; return p(strand(s), c[0], 6, K) + p(mid(s, -7), c[1]) + p(mid(s, 8), c[2]); }).join('')
        + p(ribbon([[250, 206, 12], [249, 300, 18], [246, 370, 16], [250, 414, 1]]), B, 6, K) + p(ribbon([[245, 214, 2], [243, 300, 5], [241, 366, 3]]), BL)
        // the head
        + dot(250, 12, 17, 'none', 16, K) + dot(250, 12, 17, 'none', 6, S)
        + p(HEAD, B, 8, K) + clip('mia91h', HEAD, p('M170,10 H226 C200,60 196,120 206,190 H170 Z', BL) + p('M330,10 H270 C300,60 304,120 290,190 H330 Z', BM) + p('M170,150 C210,164 290,164 330,150 V190 H170 Z', R) + ln('M170,150 C210,164 290,164 330,150', K, 6)
          + p('M250,14 L236,42 C244,48 256,48 264,42 Z', W) + ln('M232,44 C244,52 256,52 268,44', K, 5))
        + dot(246, 104, 37, K) + dot(246, 104, 30, W) + dot(246, 104, 24, Y) + dot(249, 104, 15, K) + dot(242, 95, 6, W) + ln('M212,74 L276,84', K, 11) + p('M206,66 C230,58 262,64 284,78 L278,88 C258,78 232,74 212,80 Z', BM, 5, K)
        // the binding
        + p(COL, R, 7, K) + ln('M190,184 H310', RL, 7) + ln('M206,176 V202 M226,176 V202 M246,176 V202 M266,176 V202 M286,176 V202', RD, 4) + ln('M186,205 H314', K, 7); } };

  // ---------- Manchester: the bobbin bee ----------
  out['manchester_bees_alt_1991.png'] = { colors: ['#FCB713', '#000000'],
    about: 'A worker bee made out of its work. The stripes are black and gold yarn wound on a wooden mill bobbin, the sting is the steel spindle, and the loose end trails behind it as it flies. Manchester was called Cottonopolis: the city had 108 cotton mills in 1853, its busiest year, before spinning moved out to towns such as Oldham, Bolton and Rochdale, and the bee stood for all that industry. Cotton was traded at the Royal Exchange until 1968, and a theatre company took over the hall in the 1970s.',
    svg: () => { const G = '#FCB713', GL = '#FFE08A', GD = '#C57F05', K = '#000000', D = '#2B2723', DL = '#5D554B', W = '#FFFFFF', V = '#E3E8EA', VD = '#A9B4BA', T = '#C98C4E', TL = '#EBBE85', TD = '#7E4E22', S = '#AEB7BC';
      // drawn level, head to the right, then tipped up
      const PACK = 'M96,232 C120,196 170,186 210,190 C246,194 268,204 282,222 V318 C268,336 246,346 210,350 C170,354 120,344 96,308 Z';
      const FLA = 'M80,202 C98,202 100,214 100,230 V310 C100,326 98,338 80,338 C64,338 62,326 62,310 V230 C62,214 64,202 80,202 Z', TIP = 'M64,250 H40 L-22,270 L40,290 H64 Z';
      const FLB = 'M288,196 C304,196 306,208 306,222 V318 C306,332 304,344 288,344 C274,344 272,332 272,318 V222 C272,208 274,196 288,196 Z';
      const fur = 'M' + Array.from({ length: 44 }, (_, i) => { const a = i * Math.PI / 22, r = i % 2 ? 58 : 74; return n1(350 + r * Math.cos(a) * .92) + ',' + n1(268 + r * Math.sin(a)); }).join(' L') + ' Z';
      const HD = 'M392,268 C392,232 416,212 444,214 C472,216 488,240 486,268 C484,298 466,322 442,322 C414,322 392,302 392,268 Z';
      const W1 = 'M344,206 C330,150 280,60 206,34 C168,22 150,48 160,82 C178,142 262,196 334,214 Z', W2 = 'M350,204 C360,150 356,70 316,18 C296,-4 268,8 262,40 C254,98 298,170 338,210 Z';
      const THR = 'M118,342 C90,392 20,400 -6,360 C-26,326 14,306 34,338 C58,380 20,438 -44,436';
      const legs = ['M318,326 L300,364 L318,392', 'M348,336 L346,376 L370,400', 'M378,322 L396,356 L424,366'], ANT = ['M440,220 C446,190 466,170 492,172', 'M462,226 C476,204 498,196 518,206'];
      const lines = [...legs.map(d => [d, 13]), ...ANT.map(d => [d, 9]), [THR, 10]];
      const lay = (c, w) => [PACK, FLA, FLB, TIP, fur, HD, W1, W2].map(d => p(d, c, w, c)).join('') + lines.map(([d, t]) => ln(d, c, t + w)).join('') + dot(494, 172, 9, c, w, c) + dot(520, 208, 9, c, w, c);
      const wing = (id, d, veins, sh) => p(d, W, 8, K) + clip(id, d, p(sh, V)) + ln(veins, VD, 5);
      const art = lay(K, 42) + lay(W, 28) + lay(K, 14)
        + ln(THR, K, 20) + ln(THR, G, 11) + ln(THR, GD, 11, ' stroke-dasharray="2 12"')
        + wing('man91a', W1, 'M326,204 C280,160 230,90 186,56 M286,166 C262,170 230,158 206,140 M240,106 C222,112 200,108 180,96 M262,130 C262,110 250,84 234,64', 'M150,60 C190,140 270,180 350,204 V230 H150 Z')
        + legs.map(d => ln(d, K, 17) + ln(d, DL, 5)).join('')
        // the bobbin
        + p(TIP, S, 7, K) + p('M58,252 H42 L-10,268 L58,264 Z', W) + p(PACK, G, 8, K)
        + clip('man91p', PACK, p('M90,180 H290 V222 C230,206 150,208 90,240 Z', GL) + p('M90,304 C150,336 230,336 290,312 V360 H90 Z', GD)
          + [118, 176, 234].map(x => p(`M${x},170 C${x - 12},230 ${x - 12},310 ${x},370 H${x + 31} C${x + 19},310 ${x + 19},230 ${x + 31},170 Z`, D) + p(`M${x - 1},196 C${x - 6},214 ${x - 8},224 ${x - 8},232 H${x + 22} C${x + 22},222 ${x + 24},212 ${x + 27},196 Z`, DL)).join('')
          + range(28, i => { const x = 96 + i * 7.1; return ln(`M${n1(x + 8)},176 C${n1(x - 4)},230 ${n1(x - 4)},310 ${n1(x + 5)},366`, K, 1.7); }))
        + p(FLA, T, 8, K) + clip('man91f', FLA, p('M60,200 H76 V340 H60 Z', TL) + p('M90,200 H104 V340 H90 Z', TD) + ln('M68,226 V262 M80,276 V316 M70,290 V304', TD, 4))
        + p(FLB, T, 8, K) + clip('man91g', FLB, p('M270,196 H283 V346 H270 Z', TL) + p('M297,196 H310 V346 H297 Z', TD) + ln('M284,222 V262 M289,284 V316', TD, 4))
        // fur, head
        + p(fur, G, 8, K) + clip('man91u', fur, p('M270,180 H430 V244 C380,222 330,224 280,262 Z', GL) + p('M280,300 C330,330 390,322 430,284 V350 H280 Z', GD)) + ln('M316,250 l10,12 M344,236 l6,14 M372,244 l2,14 M328,284 l12,10 M358,276 l8,14 M384,282 l2,12 M350,308 l8,8 M322,310 l8,6', K, 5)
        + ANT.map(d => ln(d, K, 13)).join('') + dot(494, 172, 11, K) + dot(520, 208, 11, K) + ln('M443,214 C450,192 466,178 484,175', DL, 4)
        + p(HD, D, 8, K) + clip('man91h', HD, p('M390,250 C396,216 430,204 460,214 C430,220 412,240 410,276 Z', DL) + p('M440,330 C452,300 474,292 494,296 V330 Z', G) + ln('M436,330 C450,296 472,288 494,292', K, 6))
        + p('M426,262 C426,238 442,226 456,232 C472,240 474,264 464,280 C454,292 430,288 426,262 Z', G, 6, K) + p('M434,262 C436,246 446,238 454,242 C446,250 442,262 444,276 C438,274 434,268 434,262 Z', GL) + dot(456, 262, 9, K) + dot(453, 257, 3.4, W) + ln('M422,240 L466,228', K, 8)
        + wing('man91b', W2, 'M336,196 C330,140 314,80 290,36 M326,150 C314,150 296,136 284,118 M316,104 C304,102 286,92 276,78 M328,140 C340,120 342,90 334,64', 'M250,60 C262,120 300,170 344,200 L330,220 H250 Z');
      return box(-52, -28, 588, 594) + `<g transform="translate(0 24) rotate(-14 250 250)">${art}</g>`; } };

  // ---------- Tokyo: the glass wind chime ----------
  out['tokyo_swallos_alt_1991.png'] = { colors: ['#CC202A', '#203468'],
    about: 'A furin (風鈴), the glass wind chime that hangs under the eaves of a Japanese house in summer, where the swallows nest too. The ones made in Tokyo are called Edo furin, after the old name of the city. They are painted on the inside, so that the picture does not wear off. This one has a swallow and a bursting firework. The strip of paper that catches the wind is cut in a fork like a swallow\'s tail, and the characters on it are the city\'s name, 東京, Tokyo.',
    svg: () => { const R = '#CC202A', RL = '#EE6B66', RD = '#8C0F1D', N = '#203468', NL = '#4F72B4', ND = '#111D3F', K = '#0B1530', W = '#FFFFFF', G = '#D9EEF5', GM = '#A9D3E3', GD = '#6FA9C4';
      const BELL = 'M158,262 C98,226 78,150 112,92 C140,46 190,26 250,26 C310,26 360,46 388,92 C422,150 402,226 342,262 C330,270 320,274 312,276 H188 C180,274 170,270 158,262 Z';
      const LIP = 'M176,262 H324 C338,262 338,286 324,286 H176 C162,286 162,262 176,262 Z', TOP = 'M224,30 C224,12 236,6 250,6 C264,6 276,12 276,30 Z', LOOP = 'M250,10 C228,-4 228,-30 250,-34 C272,-30 272,-4 250,10';
      const SLIP = 'M186,322 C228,310 272,334 316,320 C330,366 306,414 322,470 L352,566 C318,552 290,534 268,508 C254,534 232,558 198,574 C212,530 194,476 186,440 C178,400 194,360 186,322 Z';
      const lay = (c, w) => [BELL, LIP, TOP, SLIP].map(d => p(d, c, w, c)).join('') + ln(LOOP, c, w + 10) + ln('M250,280 V326', c, w + 12);
      const BODY = ribbon([[112, 142, 1], [126, 146, 9], [146, 154, 22], [184, 172, 29], [232, 190, 21], [278, 198, 8]]);
      const NEAR = 'M168,160 C176,112 214,62 314,44 C272,74 252,116 246,184 C222,196 182,190 168,160 Z', FAR = 'M150,152 C138,116 146,74 186,42 C184,78 192,110 206,150 Z';
      const T1 = ribbon([[262, 194, 9], [306, 194, 9], [350, 184, 5], [386, 164, .8]]), T2 = ribbon([[262, 200, 9], [304, 212, 9], [340, 230, 5], [366, 252, .8]]), BIRD = [FAR, T1, T2, BODY, NEAR];
      const kanji = (t, x, y, a) => at(x, y, a, 1, `<text x="0" y="0" font-family="Yu Gothic, WenQuanYi Zen Hei, sans-serif" font-weight="900" font-size="78" fill="${W}" stroke="${W}" stroke-width="2.5" text-anchor="middle">${t}</text>`);
      return box(66, -62, 368, 662) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        + ln(LOOP, K, 20) + ln(LOOP, R, 9)
        // glass and firework
        + p(BELL, G, 8, K) + clip('tyo91b', BELL, p('M420,40 C420,150 380,240 250,262 H180 L190,290 H430 Z', GM) + p('M420,100 C410,190 370,250 300,268 V290 H440 Z', GD)
          + [[104, 20, 6, R], [82, 20, 7, RL], [58, 14, 6, R], [34, 9, 5, RL]].map(([l, n, w, c], k) => range(n, i => at(318, 124, (i + k % 2 / 2) * 360 / n, 1, p(`M${-w * .6},${-l + 9} L${-w},${-l} A${w},${w} 0 0 1 ${w},${-l} L${w * .6},${-l + 9} Z`, c)))).join(''))
        // shine
        + p('M124,160 C116,112 146,66 196,50 C164,72 144,104 142,146 Z', W) + p('M126,178 C130,200 140,216 154,228 C160,226 150,204 144,176 Z', W) + p('M376,112 C388,144 384,178 366,206 C372,176 374,142 368,116 Z', W)
        + BIRD.map(d => p(d, W, 20, W)).join('') + BIRD.map(d => p(d, K, 10, K)).join('')
        + p(FAR, ND) + ln('M178,64 C168,90 176,120 186,146 M162,84 C156,108 160,130 168,146', N, 5) + p(T1, N) + p(T2, N) + ln('M280,194 C314,194 344,184 368,172 M280,204 C308,212 332,226 350,240', NL, 3)
        + p(BODY, N, 6, K) + clip('tyo91s', BODY, p('M110,152 C130,160 150,182 190,190 C230,202 260,204 290,200 L280,240 H120 Z', W) + p('M108,146 C126,146 140,152 152,166 C158,178 156,186 150,192 L108,190 Z', R) + p('M124,136 C160,136 190,150 230,172 L226,164 C190,130 150,126 124,130 Z', NL)) + p('M96,136 L124,137 L122,153 Z', K, 4, K) + dot(144, 148, 6, W) + dot(143, 148, 3, K)
        + p(NEAR, N, 6, K) + clip('tyo91w', NEAR, p('M160,164 C176,108 214,60 314,40 C240,76 204,112 194,170 Z', NL) + ln('M290,58 C246,88 224,126 216,186 M300,60 C262,96 244,130 236,186', ND, 5))
        + p(TOP, N, 7, K) + ln('M236,20 C240,14 250,13 256,14', NL, 5) + p(LIP, N, 7, K) + ln('M182,270 H300', NL, 6)
        // clapper and slip
        + ln('M250,286 V326', K, 13) + p('M236,288 H264 V306 C264,314 236,314 236,306 Z', G, 6, K)
        + p(SLIP, R, 8, K) + clip('tyo91t', SLIP, p('M176,310 H210 C218,360 198,400 210,450 C220,500 224,540 210,580 H176 Z', RL) + p('M336,310 H300 C310,370 290,420 304,480 L346,570 L362,560 Z', RD) + ln('M176,345 C228,333 272,356 330,342', W, 5))
        + dot(251, 331, 6, K) + kanji('東', 254, 416, 2) + kanji('京', 257, 497, 2); } };

  // ---------- Abidjan: the gold sawfish ----------
  out['abidjan_lagunaires_alt_1991.png'] = { colors: ['#F77F00', '#009E60'],
    about: 'A sawfish of the kind the goldsmiths of the lagoons cast. The Ébrié, whose lagoon Abidjan stands on, and their neighbors made pendants in the shape of animals and faces by the lost-wax method: a model of wax, a clay mold around it, and gold poured in where the wax melted out. The Brooklyn Museum has a sawfish from this coast. Among the Akan peoples the fish stood for a ruler\'s power, and in the form of an old brass gold weight it is the sign on the coins and notes of the West African franc, the money used in Abidjan. The drawing is the club\'s own, on a string of green beads.',
    svg: () => { const O = '#F77F00', OL = '#FFB74A', OH = '#FFE3A0', OD = '#A84A00', K = '#2A1200', G = '#009E60', GL = '#4FD19A', GD = '#00663D', GK = '#00402A', W = '#FFFFFF';
      const SAW = 'M228,196 L234,14 C236,-2 264,-2 266,14 L272,196 Z';
      const BODY = 'M250,150 C284,154 304,180 312,208 C340,220 392,254 412,300 C414,308 408,314 398,312 C362,302 330,304 306,312 C302,336 296,352 290,366 C306,370 322,382 328,398 C312,402 294,402 280,398 C274,420 268,440 264,452 C286,458 318,478 330,508 C300,510 270,500 250,480 C230,500 200,510 170,508 C182,478 214,458 236,452 C232,440 226,420 220,398 C206,402 188,402 172,398 C178,382 194,370 210,366 C204,352 198,336 194,312 C170,304 138,302 102,312 C92,314 86,308 88,300 C108,254 160,220 188,208 C196,180 216,154 250,150 Z';
      const TEETH = [32, 60, 88, 116].map((y, i) => `M${236 - i},${y - 9} L${200 - i * 2},${y - 5} L${234 - i},${y + 12} Z M${264 + i},${y - 9} L${300 + i * 2},${y - 5} L${266 + i},${y + 12} Z`).join(' ');
      const CX = 250, CY = 262, RX = 206, beads = 32;
      const lay = (c, w) => dot(CX, CY, RX + 14, c, w, c) + [SAW, BODY, TEETH].map(d => p(d, c, w, c)).join('');
      const half = s => s + mir(s);
      return box(6, -30, 488, 562) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        // the green ground, rippled like the lagoon
        + dot(CX, CY, RX, G) + clip('abj91g', disc(CX, CY, RX), dot(CX, CY, 210, GD) + dot(CX - 8, CY - 10, 176, G) + range(13, j => ln('M20,' + (70 + j * 32) + range(12, i => ` q20,${i % 2 ? 16 : -16} 40,0`), j % 2 ? GL : GD, 5)))
        // beads
        + range(beads, i => { const a = (i + .5) * 2 * Math.PI / beads, x = CX + RX * Math.cos(a), y = CY + RX * Math.sin(a); return i % 4 === 0 ? dot(x, y, 19, O, 6, K) + dot(x, y, 10, OL) + dot(x - 5, y - 6, 4, OH) : dot(x, y, 19, G, 6, K) + `<path d="M${n1(x - 11)},${n1(y + 4)} a12,12 0 0 0 23,-1 a14,14 0 0 1 -23,1 Z" fill="${GD}"/>` + dot(x - 5, y - 6, 5, GL); })
        + p(SAW + ' ' + TEETH + ' ' + BODY, GK, 26, GK)
        // the fish
        + p(TEETH, OL, 6, K) + p(SAW, O, 8, K) + p('M238,18 C239,6 246,5 248,8 L247,180 H233 Z', OH) + p('M256,8 L262,16 L267,186 H255 Z', OD) + range(9, i => ln(`M${n1(234 - i * .4)},${26 + i * 14} H${n1(266 + i * .4)}`, K, 3))
        + p(BODY, O, 8, K) + clip('abj91f', BODY, p('M80,210 H236 C214,260 216,380 238,460 L170,520 H80 Z', OL) + p('M420,210 H270 C292,260 290,380 262,460 L330,520 H420 Z', OD) + p('M250,170 C286,210 286,360 250,470 C214,360 214,210 250,170 Z', O)
          // threads of wax
          + half([0, 1, 2, 3, 4].map(i => ln(`M${196 - i * 5},${222 + i * 13} C${160 - i * 3},${240 + i * 13} ${126 + i * 2},${262 + i * 10} ${104 + i * 7},${296 + i * 4}`, K, 3.5)).join('') + [0, 1, 2].map(i => ln(`M${234 - i * 10},${468 + i * 8} C${214 - i * 6},${474 + i * 9} ${196 - i * 4},${488 + i * 6} ${184 - i * 3},502`, K, 3.5)).join('') + ln('M208,378 C198,380 188,388 184,394 M216,388 C204,388 196,392 194,398', K, 3.5))
          + half(range(17, i => ln(`M242,${218 + i * 14} C232,${214 + i * 14} 222,${220 + i * 14} ${n1(204 + Math.max(0, i - 6) * 2.2)},${230 + i * 14}`, K, 3.5)))
          + ln('M250,206 V462', K, 13) + ln('M250,206 V462', OH, 5, ' stroke-dasharray="1 11"'))
        // the eyes, coiled wire
        + half(dot(222, 196, 21, OL, 6, K) + ln(spiral(222, 196, 16, 2.4), K, 4))
        + dot(250, 183, 9, G, 5, K) + dot(247, 180, 3, GL); } };

  // ---------- Port of Spain: the scarlet ibis ----------
  out['port_of_spain_steelpans_alt_1991.png'] = { colors: ['#CE1126', '#000000'],
    about: 'A scarlet ibis holding a pair of pan sticks. The bird has stood for Trinidad since independence in 1962, and it is on the coat of arms. In the evening flocks of them fly in to roost in the Caroni Swamp, just south of Port of Spain. They hatch gray, brown and white and turn red from the shellfish they eat; only the tips of the wings are black, so the bird comes in the club\'s own colors. The sticks have rubber tips, which make the note softer. Ellie Mannette, one of the great pan makers, said that he first wrapped his in 1943, with a bicycle tube.',
    svg: () => { const R = '#CE1126', RL = '#F2545F', RD = '#86091A', RK = '#56040F', K = '#000000', D = '#2D2A2B', DL = '#5F595B', W = '#FFFFFF', T = '#D79A54', TL = '#F3CB8E', TD = '#8B5423', P = '#F6A39B';
      // wing feathers fan from the shoulder
      const F = (x, y, a, l, w) => { const t = a * Math.PI / 180, u = Math.cos(t), v = Math.sin(t), q = (s, o) => n1(x + u * s - v * o) + ',' + n1(y + v * s + u * o); return `M${q(0, -w * .5)} C${q(l * .4, -w)} ${q(l * .8, -w)} ${q(l, -w * .1)} C${q(l * .94, w * .9)} ${q(l * .5, w)} ${q(0, w * .5)} Z`; };
      const right = [[-88, 226], [-76, 246], [-64, 256], [-52, 256], [-40, 248], [-28, 232], [-16, 208], [-4, 180]].map(([a, l], i) => [F(286, 262, a, l, 23), a, l, i]);
      const left = [[-94, 200], [-106, 218], [-118, 224], [-130, 218], [-142, 200]].map(([a, l], i) => [F(236, 262, a, l, 22), a, l, i]);
      const NECK = ribbon([[172, 138, 30], [206, 156, 26], [218, 192, 27], [214, 232, 36], [240, 276, 48]]);
      const BILL = ribbon([[162, 132, 17], [122, 138, 13], [82, 162, 10], [54, 204, 7], [46, 244, 1.5]]);
      const TAIL = 'M330,262 C372,262 416,276 452,306 C462,314 456,324 444,324 C404,322 366,330 330,336 Z', BEL = 'M196,230 C176,276 196,326 246,340 C300,352 346,336 372,310 C384,270 340,228 280,222 Z';
      const L1 = 'M238,330 L226,372 L240,412', L2 = 'M292,336 L300,376 L282,414';
      const ST = 'M-176,-9 H150 V9 H-176 C-184,9 -184,-9 -176,-9 Z', TIP = 'M128,-20 H168 C186,-20 190,-10 190,0 C190,10 186,20 168,20 H128 C118,20 118,-20 128,-20 Z';
      const sticks = f => [24, 156].map(a => at(262, 422, a, 1, f(a))).join('');
      const lay = (c, w) => [...right, ...left].map(([d]) => p(d, c, w, c)).join('') + [BEL, NECK, BILL, TAIL].map(d => p(d, c, w, c)).join('') + dot(172, 138, 32, c, w, c) + sticks(() => p(ST, c, w, c) + p(TIP, c, w, c)) + ln(L1, c, w + 13) + ln(L2, c, w + 13);
      const BLK = { r: [74, 70, 62, 50, 36, 0, 0, 0], l: [60, 58, 52, 44, 30] };
      const feather = (set, x, y, id, dark) => set.map(([d, a, l, i]) => { const b = BLK[id][i], k = l - b;
        return p(d, dark ? RD : R, 6, K) + clip('pos91' + id + i, d, at(x, y, a, 1, p(`M0,-30 H${l + 10} V-5 H0 Z`, dark ? R : RL) + p(`M0,8 H${l + 10} V34 H0 Z`, dark ? RK : RD) + (b ? p(`M${k},-40 L${k + 14},-4 L${k},40 H${l + 20} V-40 Z`, D) + p(`M${k + 14},-40 L${k + 24},-10 H${l + 20} V-40 Z`, DL) : '') + ln(`M20,0 H${l - 14}`, K, 3.5))) + p(d, 'none', 6, K); }).join('');
      // coverts: rows of small feathers over the roots
      const cov = (x, y, as, l, w, c1, c2) => as.map(a => p(F(x, y, a, l, w), c1, 5, K) + at(x, y, a, 1, p(`M${l * .5},-${w * .55} H${l - 14} V-2 H${l * .5} Z`, c2))).join('');
      return box(8, -24, 540, 560) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        + feather(left, 236, 262, 'l', 1) + cov(236, 262, [-138, -122, -106, -92], 128, 20, RD, R)
        + p(TAIL, R, 7, K) + ln('M356,284 C392,288 420,298 444,314 M356,306 C388,304 416,308 436,316', RK, 5)
        // sticks and feet
        + sticks(a => { const u = a > 90 ? -1 : 1; return p(ST, T, 7, K) + p(`M-172,${u > 0 ? -7 : 1} H124 V${u > 0 ? -1 : 7} H-172 Z`, TL) + p(`M-172,${u > 0 ? 3 : -7} H124 V${u > 0 ? 7 : -3} H-172 Z`, TD) + p(TIP, R, 7, K) + p(`M130,${u > 0 ? -16 : 6} H168 C176,${u > 0 ? -16 : 6} 180,${u > 0 ? -8 : 14} 180,${u > 0 ? -6 : 16} H130 Z`, RL) + ln('M138,-18 V18 M152,-18 V18', RK, 4); })
        + [L1, L2].map(d => ln(d, K, 21) + ln(d, P, 9)).join('') + dot(226, 372, 9, P, 5, K) + dot(300, 376, 9, P, 5, K)
        + p('M236,404 C222,408 208,418 202,432 L212,436 C222,428 228,424 234,424 L232,448 L244,448 L248,424 C256,426 262,432 268,442 L276,434 C270,418 258,406 246,402 Z', P, 6, K) + p('M286,404 C300,408 314,418 320,432 L310,436 C300,428 294,424 288,424 L292,448 L280,448 L274,424 C268,426 264,430 260,438 L252,430 C258,416 266,406 276,402 Z', P, 6, K)
        // body, wing, neck, head
        + p(BEL, R, 8, K) + clip('pos91b', BEL, p('M180,300 C230,336 310,336 380,290 V360 H180 Z', RD) + p('M190,230 C186,270 200,300 224,316 C206,280 206,250 216,226 Z', RL) + ln('M232,300 q8,10 18,8 M262,312 q8,10 18,8 M292,314 q8,8 18,6 M246,322 q8,8 16,6 M276,330 q8,6 16,4 M322,308 q8,6 16,4', RK, 5))
        + feather(right, 286, 262, 'r', 0) + cov(286, 262, [-86, -70, -54, -38, -22, -6], 146, 23, R, RL) + cov(286, 262, [-78, -58, -38, -18, 0], 88, 22, RD, R)
        + p(BILL, P, 7, K) + p(ribbon([[150, 141, 3], [120, 146, 5], [86, 170, 4], [60, 208, 3], [50, 236, 1]]), '#C8574F') + p(ribbon([[82, 162, 9], [58, 200, 6.6], [46, 243, 1]]), D) + ln('M158,134 C122,138 88,158 66,194', K, 4)
        + p(NECK, R, 8, K) + dot(172, 138, 30, R, 8, K) + p(ribbon([[176, 142, 27], [206, 158, 23], [218, 194, 24], [215, 234, 33], [246, 284, 44]]), R)
        + p(ribbon([[166, 116, 3], [200, 128, 7], [230, 162, 5], [238, 198, 2]]), RL) + p(ribbon([[170, 166, 1], [190, 184, 6], [186, 220, 6], [190, 262, 7], [212, 300, 1]]), RD) + ln('M214,214 q-2,10 6,16 M232,236 q0,10 8,14 M210,246 q0,10 8,14 M234,268 q2,10 10,12', RK, 5)
        + p('M146,122 C158,118 172,124 180,134 C176,146 162,152 148,148 Z', P, 5, K) + dot(166, 133, 9, K) + dot(166, 133, 6, '#FFD98A') + dot(165, 133, 3.6, K) + ln('M152,120 L182,126', K, 7); } };

  return out;
};
