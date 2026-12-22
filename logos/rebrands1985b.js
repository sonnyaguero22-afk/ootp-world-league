// 1985: Singapore, Manila and Perth redrawn, and the All-Star Game in Addis Ababa. Each has an outline of its own;
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);

  // A tube along joined cubic curves: `pt(t, u)` is the point t of the way along and u half-widths to the side
  const tube = (segs, width, N = 60) => {
    const P = [];
    segs.forEach(([a, b, c, d], k) => { for (let i = k ? 1 : 0; i <= N; i++) { const t = i / N, m = 1 - t; P.push([0, 1].map(j => m * m * m * a[j] + 3 * m * m * t * b[j] + 3 * m * t * t * c[j] + t * t * t * d[j])); } });
    const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const len = L[L.length - 1];
    const pos = t => { const s = Math.max(0, Math.min(len, t * len)); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1]), q = [0, 1].map(j => P[i - 1][j] + (P[i][j] - P[i - 1][j]) * k);
      const A = P[Math.max(0, i - 3)], B = P[Math.min(P.length - 1, i + 2)], h = Math.hypot(B[0] - A[0], B[1] - A[1]); return { q, d: [(B[0] - A[0]) / h, (B[1] - A[1]) / h] }; };
    const pt = (t, u) => { const { q, d } = pos(t), w = width(t) * u; return [q[0] + d[1] * w, q[1] - d[0] * w]; };
    const ang = t => { const { d } = pos(t); return Math.atan2(d[1], d[0]) * 180 / Math.PI; };
    const edge = (u, a = 0, b = 1, n = 70) => Array.from({ length: n + 1 }, (_, i) => pt(a + (b - a) * i / n, u).map(n1).join(','));
    const band = (u, v, a = 0, b = 1) => 'M' + edge(u, a, b).concat(edge(v, a, b).reverse()).join(' L') + ' Z';
    return { len, pt, ang, edge, band, width };
  };

  // ---------- Singapore: the Merlion as an S ----------
  out['singapore_merlions_1985.png'] = { colors: ['#560F73', '#111111', '#F2B632', '#FFFFFF'],
    about: 'The lion for Singapura, the lion city, and the fish for the fishing village it began as: the Merlion was thought up in 1964 for the city\'s tourist board, and in 1972 a big one, spouting water, was put up at the mouth of the Singapore River. The club\'s own Merlion had lived on a tile, a wedding jar and a shophouse window. In 1985 it came out and became the letter: a gold-maned lion\'s head on a fish\'s body, scales, fins and all, bent into an S for Singapore.',
    svg: () => { const V = '#560F73', VD = '#33064A', VM = '#7A2C9C', VL = '#B77FD0', K = '#111111', G = '#F2B632', GL = '#FFE08A', GD = '#C27A14', W = '#FFFFFF', S = '#E6DCEC', SD = '#B9A6C6', R = '#C4304A', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const B = tube([[[330, 96], [250, 34], [96, 54], [96, 158]], [[96, 158], [96, 262], [404, 214], [404, 326]], [[404, 326], [404, 430], [210, 440], [110, 372]]], t => t < .62 ? 46 : 46 - 26 * ((t - .62) / .38) ** 1.3);
      const BODY = B.band(1, -1), TAIL = 'M132,392 C104,392 84,410 44,408 C34,384 22,372 4,362 C24,352 34,338 34,318 C34,296 30,280 18,262 C62,270 98,300 118,352 Z';
      const head = s => at(346, 116, 0, 1.12, s);
      const FACE = 'M-36,-58 C-8,-84 30,-82 48,-62 L62,-42 C80,-42 98,-38 112,-28 C120,-20 118,-6 108,0 C110,12 104,20 92,22 C78,22 66,20 56,28 L38,42 C52,50 66,50 80,46 C94,46 96,62 86,74 C66,92 30,92 4,80 L-40,60 Z';
      const MOUTH = 'M108,0 C110,12 104,20 92,22 C78,22 66,20 56,28 L30,40 L40,52 C56,56 70,54 82,46 L96,22 Z';
      const lock = (a, r, l, w, c, hi) => at(...polar(-8, 4, r, a), a, 1, p(`M-24,${-w} C${n1(l * .3)},${n1(-w * 1.15)} ${n1(l * .7)},${n1(-w * .5)} ${l},${n1(w * .55)} C${n1(l * .62)},${n1(w * .5)} ${n1(l * .3)},${n1(w * 1.1)} -24,${w} Z`, c, 6, K) + p(`M-20,${n1(-w * .5)} C${n1(l * .3)},${n1(-w * .7)} ${n1(l * .6)},${n1(-w * .2)} ${n1(l * .8)},${n1(w * .3)} C${n1(l * .5)},${n1(-w * .02)} ${n1(l * .2)},${n1(w * .05)} -20,${n1(w * .1)} Z`, hi));
      const MANE = [88, 108, 128, 148, 168, 188, 208, 228, 248, 268, 288].map(a => lock(a, 62, 56, 19, GD, G)).join('') + [98, 120, 142, 164, 186, 208, 230, 252, 274].map(a => lock(a, 40, 50, 17, G, GL)).join('');
      const mSil = (c, w) => head(MANE.replace(/fill="[^"]*" stroke="[^"]*" stroke-width="[^"]*"/g, `fill="${c}" stroke="${c}" stroke-width="${n1(w / 1.12)}"`) + p(FACE, c, w / 1.12, c) + p(MOUTH, c, w / 1.12, c));
      // a spined fin on side `o` (1 or -1) from a to b along the body
      const fin = (o, a, b, h, n) => { const e = i => a + (b - a) * i / n; let d = 'M' + B.pt(a, .8 * o).map(n1); for (let i = 0; i < n; i++) d += ` L${B.pt(e(i + .75), o * (1 + h * Math.sin(Math.PI * (i + 1) / (n + 1)) ** .6)).map(n1)} L${B.pt(e(i + 1), 1.12 * o).map(n1)}`; return d + ' L' + B.edge(.8 * o, a, b).reverse().join(' L') + ' Z'; };
      const FINA = fin(-1, .14, .42, .75, 7), FINB = fin(1, .56, .8, .75, 6);
      const PLATE = 'M24,430 H476 L490,446 V506 L476,522 H24 L10,506 V446 Z', LOW = 'M138,516 H362 L346,556 H154 Z';
      const sil = (c, w) => [BODY, TAIL, FINA, FINB, PLATE, LOW].map(d => p(d, c, w, c)).join('') + mSil(c, w);
      const rows = Math.round(B.len / 21);
      const SC = range(rows, k => { const i = rows - k, t = i / rows, w = B.width(t), r = w * .37; return (i % 2 ? [-1, -.5, 0, .5, 1] : [-.75, -.25, .25, .75]).map(u => at(...B.pt(t, u), B.ang(t), 1, p(`M-20,${n1(-r)} C0,${n1(-r)} 14,${n1(-r * .5)} 16,0 C14,${n1(r * .5)} 0,${n1(r)} -20,${n1(r)} Z`, V, 4, VD) + ln(`M4,${n1(-r * .56)} C10,${n1(-r * .3)} 11,${n1(r * .1)} 8,${n1(r * .4)}`, VL, 4))).join(''); });
      return box(-22, -30, 544, 606) + sil(K, 44) + sil(W, 30) + sil(K, 14)
        + p(FINA, G, 7, K) + p(FINB, G, 7, K)
        + p(TAIL, G, 9, K) + p('M118,352 C98,300 62,270 18,262 C34,284 38,304 34,322 C64,318 96,334 118,366 Z', GL) + ln('M112,366 C88,330 62,304 40,288 M108,372 C82,352 60,344 42,342 M110,380 C86,376 58,372 28,364 M116,386 C92,392 72,396 52,396', GD, 5)
        + p(BODY, V, 10, K) + clip('sin85', BODY, SC + p(B.band(-1.1, -.62, 0, .5), VL, 0, 'none', ' opacity=".28"') + p(B.band(.62, 1.1, 0, .47), VD, 0, 'none', ' opacity=".5"') + p(B.band(-1.1, -.6, .5, 1), VD, 0, 'none', ' opacity=".5"')) + p(BODY, 'none', 7, K)
        + head(MANE
          + p('M-34,-56 C-46,-84 -30,-104 -6,-98 C10,-92 14,-76 6,-60 Z', G, 7, K) + p('M-24,-62 C-30,-78 -20,-88 -8,-84 C0,-80 0,-70 -6,-62 Z', GD)
          + p(MOUTH, R, 7, K) + p('M44,44 C56,36 70,38 80,46 C66,56 52,54 44,44 Z', '#F08A98')
          + p(FACE, W, 8, K) + clip('sin85f', FACE, p('M-60,-80 L-6,-90 C-20,-40 -14,10 30,42 L20,100 H-60 Z', S) + p('M-60,20 C-20,40 10,70 86,72 V110 H-60 Z', SD) + p('M62,-42 C78,-30 92,-26 114,-24 L112,-4 C90,-10 70,-22 56,-22 Z', S))
          + [[-6, -46, 196], [-14, -22, 184], [-18, 4, 176], [-16, 30, 166], [-8, 54, 152], [8, 74, 132]].map(([x, y, a]) => at(x, y, a, 1, p('M-26,-15 C-4,-18 26,-14 50,4 C24,12 -4,16 -26,13 Z', G, 6, K) + p('M-22,-8 C-4,-11 18,-8 36,2 C14,2 -6,3 -22,2 Z', GL))).join('')
          + p('M34,78 C48,86 66,86 82,76 C80,94 66,108 44,112 C48,102 42,90 34,78 Z', G, 6, K) + p('M44,86 C54,90 64,90 72,86 C68,94 62,100 54,103 C56,98 50,92 44,86 Z', GL)
          + p('M90,-36 C106,-36 120,-28 120,-16 C119,-6 110,-2 102,-6 C96,-14 92,-24 90,-36 Z', K) + ln('M100,-28 C106,-26 110,-22 111,-18', '#8B7F92', 4)
          + p('M92,16 L86,38 L76,17 Z', W, 4, K) + p('M66,50 L72,30 L82,49 Z', W, 4, K) + p('M66,19 L62,31 L56,24 Z', W, 3, K)
          + p('M22,-44 C36,-46 52,-36 60,-20 C44,-16 30,-22 22,-44 Z', G, 5, K) + dot(46, -28, 6, K) + ln('M12,-54 C30,-60 50,-50 66,-32', K, 11)
          + ln('M70,4 h.1 M80,8 h.1 M74,12 h.1', K, 5) + ln('M22,8 C28,22 30,30 38,40', SD, 6))
        + p(PLATE, V, 9, K) + clip('sin85p', PLATE, p('M0,420 H500 V452 H0 Z', VM) + p('M0,500 H500 V530 H0 Z', VD)) + ln('M32,441 H468', VL, 4) + p(PLATE, 'none', 7, K)
        + p(LOW, G, 8, K) + text(250, 548, 27, K, FN, 'SINGAPORE', fit(166))
        + text(250, 502, 60, K, FN, 'MERLIONS', fit(426) + halo(K, 13)) + text(250, 506, 60, GD, FN, 'MERLIONS', fit(426)) + text(250, 502, 60, W, FN, 'MERLIONS', fit(426)); } };

  // ---------- Manila: the carabao with the storm in its forehead ----------
  out['manila_typhoons_1985.png'] = { colors: ['#32939C', '#1E1E9E', '#FFFFFF'],
    about: 'The carabao is the water buffalo that works the rice fields of the Philippines, patient until it is not. This one has its head down. The swirl of hair on a forehead is called a puyo in Filipino, and here it is a typhoon seen from above, turning counterclockwise as they do north of the equator, with the great horns curving round it. Maynila, below, is the city\'s Tagalog name. 1985 was the last full year of the dictatorship of Ferdinand Marcos, who had jailed thousands of people under martial law. On December 2 a court acquitted all 26 men accused of the murder of his rival Benigno Aquino, shot at Manila\'s airport in August 1983. The next day Aquino\'s widow, Corazon, said that she would run for president. In February 1986 crowds filled the avenue called EDSA for four days, and Marcos fled the country.',
    svg: () => { const T = '#32939C', TD = '#1B5E68', TL = '#7FD0D3', TW = '#CFF1EF', N = '#1E1E9E', ND = '#101058', NM = '#3A3DC4', NL = '#7E86EE', K = '#0A0A33', W = '#FFFFFF', FN = 'Bernard MT Condensed, Impact, DejaVu Serif, serif';
      const HORN = 'M206,96 C160,118 112,112 82,82 C58,58 54,18 78,-30 C22,-10 -18,38 -14,96 C-8,162 62,204 138,192 C166,188 184,178 200,166 Z';
      const EAR = 'M150,190 C112,184 66,196 30,232 C62,262 122,262 158,232 Z';
      const HEAD = 'M250,84 C216,80 184,90 164,112 C142,136 140,170 146,206 C150,236 166,262 172,292 C174,316 160,332 162,356 C166,392 204,410 250,410 C296,410 334,392 338,356 C340,332 326,316 328,292 C334,262 350,236 354,206 C360,170 358,136 336,112 C316,90 284,80 250,84 Z';
      const PLATE = 'M20,396 C-20,392 -38,424 -20,452 C-34,470 -30,496 -2,506 C40,516 100,508 140,508 H480 C520,512 538,480 520,452 C534,434 530,408 502,398 C460,388 400,396 360,396 Z', LOW = 'M140,500 H360 L342,546 H158 Z';
      const sil = (c, w) => both(p(HORN, c, w, c) + p(EAR, c, w, c)) + p(HEAD, c, w, c) + p(PLATE, c, w, c) + p(LOW, c, w, c);
      const horn = (id, r) => p(HORN, r ? T : TL, 9, K) + clip(id, HORN, p('M206,96 C160,118 112,112 82,82 C58,58 54,18 78,-30 C40,14 40,74 74,112 C108,144 160,146 210,128 Z', r ? TL : TW) + p('M-20,60 C-6,132 70,176 210,150 V210 H-20 Z', r ? TD : T)
          + ln('M170,104 C164,130 166,160 174,190 M140,108 C130,134 130,164 136,196 M110,100 C94,124 88,152 90,190 M84,80 C62,100 50,126 46,164 M64,52 C38,64 20,84 10,120', TD, 5)) + p(HORN, 'none', 8, K);
      // one arm of the storm
      const ARM = 'M0,-17 C26,-20 44,0 40,26 C36,50 10,62 -18,54 C10,52 24,38 22,20 C20,8 12,2 0,2 Z';
      return box(-54, -52, 608, 620) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        + horn('man85a', false) + mirror(horn('man85b', true))
        + p(EAR, NM, 8, K) + p('M144,208 C112,204 78,214 54,232 C84,246 120,244 146,228 Z', NL) + mirror(p(EAR, N, 8, K) + p('M144,208 C112,204 78,214 54,232 C84,246 120,244 146,228 Z', NM))
        + p(HEAD, N, 10, K) + clip('man85h', HEAD, p('M130,90 H190 C170,150 184,220 212,280 L190,330 H130 Z', NM) + p('M370,90 H318 C334,150 318,220 290,280 L312,330 H370 Z', ND)
          + p('M176,214 C182,250 200,272 214,300 L200,330 L160,300 Z', NL) + p('M250,226 C232,250 224,280 220,312 H280 C276,280 268,250 250,226 Z', NM)
          + p('M130,326 C180,306 210,306 250,306 C290,306 320,306 370,326 V420 H130 Z', T) + p('M130,326 C180,302 210,304 250,304 C290,304 320,302 370,326 C320,322 290,324 250,324 C210,324 180,322 130,326 Z', TL) + p('M150,386 C200,396 300,396 350,386 V420 H150 Z', TD)
          + ln('M172,300 C210,288 290,288 328,300', K, 7))
        + p(HEAD, 'none', 8, K)
        // tufted poll
        + p('M190,112 C186,92 192,76 206,66 C204,76 208,82 214,84 C214,64 226,48 246,40 C240,52 242,62 248,68 C256,56 270,50 286,52 C278,58 276,66 278,74 C290,68 304,70 314,78 C304,82 302,90 306,100 C300,108 288,112 276,108 C262,122 238,122 226,108 C214,116 200,118 190,112 Z', N, 8, K) + p('M200,104 C198,94 200,86 204,80 C208,90 216,94 224,92 C222,78 226,66 234,58 C234,70 242,80 254,80 C260,72 266,66 272,62 C268,74 272,84 284,84 C272,90 262,98 250,104 C234,106 214,106 200,104 Z', NM)
        // the storm in its forehead
        + dot(250, 164, 58, K) + dot(250, 164, 51, T) + [0, 120, 240].map(a => at(250, 164, a, .86, p(ARM, W))).join('') + dot(250, 164, 14, K) + dot(250, 164, 7, TL)
        // eyes under heavy brows
        + both(p('M162,222 C176,212 204,218 220,246 C200,256 174,250 162,222 Z', W, 6, K) + dot(196, 236, 9.5, K) + dot(193, 233, 3, W) + p('M148,204 C178,196 212,212 230,246 L224,256 C200,230 178,220 152,222 Z', K, 4, K))
        // nostrils
        + both(p('M178,344 C186,328 212,328 222,346 C216,362 204,366 196,360 C190,354 184,350 178,344 Z', K) + ln('M182,336 C190,326 208,326 218,334', TW, 5)) + ln('M250,340 V372', TD, 6)
        // the name, on a band that turns up at one end and down at the other like the arms of the storm
        + p(PLATE, N, 9, K) + clip('man85p', PLATE, p('M-40,380 H540 V424 H-40 Z', NM) + p('M-40,488 H540 V520 H-40 Z', ND) + ln('M2,424 C-6,412 14,404 60,406 H330 M498,480 C506,492 486,498 440,496 H170', NL, 4)) + p(PLATE, 'none', 7, K)
        + p(LOW, T, 8, K) + text(250, 536, 32, W, FN, 'MAYNILA', fit(146) + halo(K, 7))
        + text(250, 487, 88, K, FN, 'TYPHOONS', fit(410) + halo(K, 14)) + text(250, 492, 88, T, FN, 'TYPHOONS', fit(410)) + text(250, 487, 88, W, FN, 'TYPHOONS', fit(410)); } };

  // ---------- Perth: the swan with its flight feathers alight ----------
  out['perth_heat_1985.png'] = { colors: ['#E41E2D', '#E6E6E6', '#141416', '#F7941D'],
    about: 'The black swan has been Perth\'s own since Willem de Vlamingh\'s Dutch crew found the Swan River full of them in 1697, and Western Australia proclaimed it the state\'s bird in 1973. The club has worn one since 1871, always gliding or posing. In 1985 it turned round and hissed. The neck is up, the red bill is open, and the raised wings have caught fire, so that the bird and the heat are one thing.',
    svg: () => { const R = '#E41E2D', RD = '#9E0F1C', O = '#F7941D', Y = '#FFD24A', K = '#141416', KM = '#34353C', KL = '#6C6F7A', W = '#FFFFFF', S = '#E6E6E6', SD = '#A9ACB4', FN = 'Impact, Haettenschweiler, DejaVu Sans, sans-serif';
      const N = tube([[[236, 372], [344, 352], [330, 262], [268, 216]], [[268, 216], [206, 170], [222, 62], [308, 62]]], t => t < .5 ? 58 - 48 * t : 34 - 8 * (t - .5));
      const NECK = N.band(1, -1), CREST = 'M282,30 C322,16 356,30 374,56 C380,68 376,84 362,94 C340,108 306,104 286,92 Z';
      const UP = 'M352,40 C380,48 418,54 452,46 C462,46 464,58 456,66 C430,82 396,82 362,78 Z', DN = 'M352,78 C378,94 408,112 434,112 C442,118 436,130 424,130 C392,130 360,116 342,98 Z';
      // a flame-shaped feather, r long
      const fl = (r, w) => `M0,${-w * .7} C${n1(r * .3)},${n1(-w * 1.2)} ${n1(r * .62)},${n1(-w * 1.05)} ${n1(r * .8)},${n1(-w * .1)} C${n1(r * .84)},${n1(w * .1)} ${n1(r * .92)},${n1(w * .02)} ${r},${n1(-w * .7)} C${n1(r * .99)},${n1(w * .6)} ${n1(r * .8)},${n1(w * 1.2)} ${n1(r * .56)},${n1(w * 1.1)} C${n1(r * .3)},${n1(w)} ${n1(r * .14)},${n1(w * .9)} 0,${n1(w * .7)} Z`;
      const X = 214, Y0 = 336, A1 = [[180, 214, 25], [197, 236, 27], [214, 258, 28], [231, 272, 28], [248, 268, 26]], A2 = [[188, 160, 23], [206, 172, 24], [224, 184, 24], [242, 186, 23]], A3 = [[182, 112, 21], [203, 120, 22], [224, 124, 22], [246, 122, 21]];
      const flame = ([a, r, w], c1, c2, c3) => at(X, Y0, a, 1, p(fl(r, w), c1, 8, K) + p(fl(r * .84, w * .62), c2) + p(fl(r * .66, w * .3), c3));
      const quill = ([a, r, w]) => at(X, Y0, a, 1, p(`M0,${-w * .8} C${n1(r * .4)},${n1(-w * 1.2)} ${n1(r * .8)},${-w} ${r},0 C${n1(r * .8)},${w} ${n1(r * .4)},${n1(w * 1.2)} 0,${n1(w * .8)} Z`, K, 6, '#000') + p(`M10,${n1(-w * .5)} C${n1(r * .4)},${n1(-w * .85)} ${n1(r * .7)},${n1(-w * .7)} ${n1(r * .88)},${n1(-w * .1)} C${n1(r * .6)},${n1(-w * .3)} ${n1(r * .3)},${n1(-w * .2)} 10,0 Z`, KM) + ln(`M24,${n1(-w * .42)} C${n1(r * .4)},${n1(-w * .66)} ${n1(r * .6)},${n1(-w * .56)} ${n1(r * .74)},${n1(-w * .3)}`, KL, 3.5));
      const wing = A1.map(a => flame(a, R, O, Y)).join('') + A2.map(a => flame(a, RD, R, O)).join('') + A3.map(quill).join('');
      const wSil = (c, w) => A1.map(([a, r, h]) => at(X, Y0, a, 1, p(fl(r, h), c, w, c))).join('');
      const BL = 'M12,340 H488 L506,360 V478 L486,498 H14 L-6,478 V360 Z', LOW = 'M150,488 H350 L334,532 H166 Z';
      const L = { H: 'M0,0 H34 V44 H60 V0 H94 V120 H60 V76 H34 V120 H0 Z', E: 'M0,0 H80 V30 H34 V46 H72 V74 H34 V90 H80 V120 H0 Z', A: 'M30,0 H70 L100,120 H65 L61,100 H39 L35,120 H0 Z M50,34 L43,74 H57 Z', T: 'M0,0 H92 V31 H63 V120 H29 V31 H0 Z' };
      const LAY = [['H', 22], ['E', 142], ['A', 238], ['T', 364]], tf = (x, dy = 0) => ` transform="translate(${x} ${358 + dy}) scale(1.14 1.02)"`;
      const WORD = (fill, w, st, dy = 0) => LAY.map(([c, x]) => p(L[c], fill, w, st, ' fill-rule="evenodd"' + tf(x, dy))).join('');
      const bird = (c, w) => [NECK, CREST, UP, DN].map(d => p(d, c, w, c)).join('');
      const sil = (c, w) => both(wSil(c, w)) + bird(c, w) + p(BL, c, w, c) + p(LOW, c, w, c);
      return box(-28, 4, 556, 550) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        + both(wing) + bird(S, 20) + bird('#000', 8)
        // the neck, feathered in rows
        + p(NECK, K) + clip('per85n', NECK, range(15, i => { const t = .97 - i * .066, w = N.width(t); return [-.66, 0, .66].map((u, j) => { const s = t - (j % 2) * .03; return at(...N.pt(s, u), N.ang(t) + 180, 1, ln(`M-4,${n1(-w * .3)} C10,${n1(-w * .2)} 10,${n1(w * .2)} -4,${n1(w * .3)}`, KM, 5)); }).join(''); }) + ln('M' + N.edge(.72, .1, .98).join(' L'), KL, 7))
        + p(CREST, K) + ln('M294,40 C318,30 342,36 354,48', KL, 7)
        // the bill, open
        + p('M350,64 L430,74 L416,118 L346,96 Z', '#5A0A12') + p('M356,84 C376,82 398,88 416,102 C396,104 372,98 356,84 Z', '#F2808A')
        + p(UP, R, 6, '#000') + p('M356,44 C384,54 420,58 452,50 L450,57 C420,64 388,62 360,54 Z', '#FF7A6B') + p('M408,56 L424,55 L424,79 L408,81 Z', W) + p('M438,52 L455,48 L457,64 L440,74 Z', RD) + p(UP, 'none', 6, '#000')
        + p(DN, RD, 6, '#000') + ln('M366,96 C388,108 408,116 424,118', R, 6)
        + p('M318,52 C330,46 346,52 352,64 C340,70 326,66 318,52 Z', W, 4, '#000') + dot(338, 59, 6.5, R) + dot(339, 59, 3, '#000') + ln('M312,46 C328,40 346,46 358,58', '#000', 7)
        // the name
        + p(BL, R, 9, K) + clip('per85b', BL, p('M-10,330 H510 V366 H-10 Z', '#FF5A50') + p('M-10,474 H510 V500 H-10 Z', RD)) + p(BL, 'none', 7, K)
        + p(LOW, K, 8, K) + text(250, 523, 31, W, FN, 'PERTH', fit(120))
        + WORD(K, 15, K, 5) + WORD(K, 13, K) + WORD(SD, 0, 'none', 5) + WORD(W, 0, 'none') + `<clipPath id="per85w">${LAY.map(([c, x]) => `<path d="${L[c]}" clip-rule="evenodd"${tf(x)}/>`).join('')}</clipPath><g clip-path="url(#per85w)">` + p('M0,430 C50,414 90,440 140,424 C190,408 230,440 290,424 C340,410 380,438 430,422 C460,414 480,420 500,428 V500 H0 Z', S) + p('M0,462 C50,446 90,470 140,456 C190,444 230,470 290,456 C340,444 380,468 430,454 C460,446 480,452 500,460 V500 H0 Z', SD) + '</g>'; } };

  // ---------- Addis Ababa: the flower the city is named for ----------
  out['allstar_1985.png'] = { colors: ['#F6C21C', '#2E6B3A', '#FFFFFF', '#B3202C'],
    about: 'Addis Ababa hosts the 1985 All-Star Game. The name means new flower in Amharic, and the flower here is adey abeba, a yellow daisy with eight petals that comes out in the Ethiopian highlands as the long rains end. In those years the rains had failed. Ethiopia was in the famine of 1983 to 1985, in which hundreds of thousands of people died; a million is the figure most often quoted. It was made worse by war and by the military government, the Derg under Mengistu Haile Mariam, which kept food from rebel areas and moved people out of the north by force. The cloth under the flower is white Ethiopian cotton with a woven border, the tibeb. The border is worn up around the shoulders or the face in mourning, and here it is at the top. The words are የኮከቦች ጨዋታ, the game of the stars.',
    svg: () => { const Y = '#F6C21C', YL = '#FFE474', YD = '#D98E0B', YB = '#A85D06', G = '#2E6B3A', GD = '#173D22', GL = '#6FA557', K = '#13241A', W = '#FFFFFF', S = '#EAE6D8', SD = '#C2BBA4', R = '#B3202C', B = '#5A2E0C', ET = 'Ebrima, Nyala, sans-serif', FN = 'Rockwell, DejaVu Serif, serif', cx = 250, cy = 178;
      const PET = 'M-15,-34 C-48,-78 -66,-128 -50,-172 C-44,-190 -30,-198 -18,-192 C-12,-200 10,-202 16,-193 C30,-199 46,-190 51,-172 C66,-128 48,-78 15,-34 Z';
      const petal = (i, back) => at(cx, cy, i * 45, 1, p(PET, back ? YD : Y, 9, K) + clip('add85' + i, PET, p('M-70,-210 H-22 C-34,-150 -28,-90 -8,-34 H-70 Z', back ? Y : YL) + p('M70,-210 H30 C40,-150 30,-90 10,-34 H70 Z', back ? '#C07A08' : YD)) + ln('M-17,-178 C-24,-140 -20,-100 -8,-60 M17,-178 C24,-140 20,-100 8,-60', YB, 5) + ln('M-42,-164 C-48,-140 -42,-116 -34,-96', back ? YL : W, 5) + p(PET, 'none', 7, K));
      const LEAF = 'M0,0 C-14,-30 -14,-60 -26,-76 C-30,-92 -20,-104 -8,-100 C-14,-126 -10,-152 0,-176 C10,-152 14,-126 8,-100 C20,-104 30,-92 26,-76 C14,-60 14,-30 0,0 Z';
      const LV = [[122, 322, -58, .98], [378, 322, 58, .98]];
      const y = x => 350 + ((x - 250) / 256) ** 2 * 30, hem = x => 528 + 9 * Math.cos((x - 250) / 256 * Math.PI * 3), xs = Array.from({ length: 65 }, (_, i) => -6 + i * 8), CL = 'M' + xs.map(x => n1(x) + ',' + n1(y(x))).join(' L') + ' L' + [...xs].reverse().map(x => n1(x + (x - 250) * .03) + ',' + n1(hem(x))).join(' L') + ' Z';
      const FR = range(39, i => { const x = 2 + i * 13.05, k = (x - 250) * .03; return `M${n1(x + k)},${n1(hem(x))} L${n1(x + k * 1.1)},${n1(hem(x) + 20)} `; });
      const sil = (c, w) => range(8, i => at(cx, cy, i * 45, 1, p(PET, c, w, c))) + LV.map(([x, yy, a, s]) => at(x, yy, a, s, p(LEAF, c, w / s, c))).join('') + p(CL, c, w, c) + ln(FR, c, 6 + w);
      const tib = range(17, i => { const x = 18 + i * 29; return at(x, y(x), Math.atan(2 * (x - 250) / 256 / 256 * 30) * 180 / Math.PI, 1, p('M0,8 L12,21 L0,34 L-12,21 Z', i % 2 ? Y : R, 3, K) + dot(0, 21, 3.4, W)); });
      const band = (a, b, c) => { const e = d => Array.from({ length: 41 }, (_, i) => n1(-10 + i * 13) + ',' + n1(y(-10 + i * 13) + d)); return p('M' + e(a).concat(e(b).reverse()).join(' L') + ' Z', c); };
      const arc = (id, d) => `<path id="${id}" d="M10,${n1(y(10) + d)} Q250,${n1(700 - y(10) + d)} 490,${n1(y(490) + d)}" fill="none"/>`;
      const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" font-weight="bold"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
      return box(-28, -40, 556, 628) + sil(K, 40) + sil(W, 26) + sil(K, 10)
        + LV.map(([x, yy, a, s]) => at(x, yy, a, s, p(LEAF, G, 8, K) + p('M0,0 C14,-30 14,-60 26,-76 C30,-92 20,-104 8,-100 C14,-126 10,-152 0,-170 Z', GD) + ln('M0,-10 V-150', GL, 5))).join('')
        + [1, 3, 5, 7].map(i => petal(i, true)).join('') + [0, 2, 4, 6].map(i => petal(i)).join('')
        // the eye of the flower
        + dot(cx, cy, 53, YB, 9, K) + range(14, i => dot(...polar(cx, cy, 41, i * 360 / 14), 8, YD, 3, B)) + range(9, i => dot(...polar(cx, cy, 24, i * 40 + 12), 8, Y, 3, B)) + dot(cx, cy, 11, YL, 3, B)
        // the cloth
        + ln(FR, K, 13) + ln(FR, S, 5) + p(CL, W, 9, K) + clip('add85c', CL, [[-6, 44], [140, 210], [292, 360], [450, 520]].map(([u, v], i) => p(`M${u + 14},340 H${v - 14} C${v - 10},420 ${v},480 ${v + 4},560 H${u - 4} C${u},480 ${u + 10},420 ${u + 14},340 Z`, S)).join('') + p('M492,340 H530 V560 H484 C492,480 494,420 492,340 Z', SD) + ln('M44,400 C44,450 40,490 34,540 M462,400 C462,450 466,490 470,540 M168,500 C168,515 166,530 164,545 M334,500 C334,515 336,530 338,545', SD, 5)
          + band(-6, 44, GD) + band(0, 7, Y) + band(35, 42, Y) + tib) + p(CL, 'none', 7, K)
        + arc('add85x', 104) + arc('add85y', 143) + on('add85x', 66, R, ET, 'የኮከቦች ጨዋታ', 420, halo(R, 2)) + on('add85y', 29, GD, FN, 'ADDIS ABABA 1985', 330); } };
  return out;
};
