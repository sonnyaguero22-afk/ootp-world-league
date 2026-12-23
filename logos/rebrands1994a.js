// 1994: Tokyo, Sapporo, Seoul and Phoenix redrawn, four different ideas: a swallow in kabuki make-up with its wings
// crossed, an Ezo sika stag over a snowed-on name, the haechi of Gwanghwamun swallowing a fire, and a firebird in stone
// inlay on a bola tie. `data-edge` marks what the renderer trims to.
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
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const text = (x, y, size, fill, fam, t, len, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  // A smooth curve through points, sampled; and a tapered limb (antler, tail) along it.
  const curve = (pts, k = 10) => { const q = [pts[0], ...pts, pts[pts.length - 1]], r = [];
    for (let i = 1; i < q.length - 2; i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
      r.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3))); }
    return r.concat([pts[pts.length - 1]]); };
  const limb = (pts, w0, w1) => { const c = curve(pts), L = [], R = [];
    c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (c.length - 1)) / 2;
      L.push([x - dy / l * w, y + dx / l * w]); R.push([x + dy / l * w, y - dx / l * w]); });
    return 'M' + L.concat(R.reverse()).map(q => q.map(n1).join(',')).join(' L') + ' Z'; };

  // ---------- Tokyo: a swallow in kabuki make-up ----------
  out['tokyo_swallos_1994.png'] = { colors: ['#CC202A', '#203468'],
    about: 'The swallow has made itself up for the kabuki stage. Kumadori, bold stripes painted on a white face, belongs to aragoto, the rough and loud style of acting made in this city when it was still called Edo, and credited to the first Ichikawa Danjuro, late in the 1600s. Red stripes are for a hero. At the peak of a scene the actor stops dead, eyes wide, and glares: that is a mie, and the bird is holding one, with its wings crossed like folded arms. A real swallow already has the red on its forehead and throat.',
    svg: () => { const N = '#203468', ND = '#121F45', NL = '#4A6BB8', NLL = '#9DB6EA', R = '#CC202A', RD = '#8F0F1C', RL = '#F0585C', K = '#0A1128', W = '#FFFFFF', S = '#D5DDEC', Y = '#F2B632', FN = "'Showcard Gothic', sans-serif";
      const HEAD = 'M250,34 C322,24 384,58 398,122 C404,164 386,206 346,238 H154 C114,206 96,164 102,122 C116,58 178,24 250,34 Z';
      const FORK = 'M196,470 H304 C330,500 366,540 420,566 C362,566 306,552 272,528 H228 C194,552 138,566 80,566 C134,540 170,500 196,470 Z';
      const BODY = 'M150,214 C104,232 76,262 70,300 L110,392 H390 L430,300 C424,262 396,232 350,214 Z';
      const WING = 'M74,300 C74,250 112,218 158,214 C196,236 236,266 286,292 C360,328 430,346 504,346 C460,378 400,396 330,396 C230,394 130,362 74,300 Z';
      const NAME = (c, w) => text(250, 486, 100, c, FN, 'SWALLOWS', 510, w ? halo(c, w) : '');
      const all = (c, w) => p(FORK, c, w, c) + p(HEAD, c, w, c) + p(BODY, c, w, c) + both(p(WING, c, w, c)) + NAME(c, w + 12);
      const wing = id => p(WING, N, 9, K) + clip(id, WING,
        p('M70,300 C78,246 118,220 158,214 C196,236 236,266 290,294 C230,300 150,300 70,300 Z', NL)
        + p('M100,330 C200,372 330,392 500,350 V420 H60 Z', ND)
        + ln('M112,276 C190,300 320,356 420,372 M100,296 C180,330 300,382 390,392 M96,318 C150,350 200,372 250,384', K, 6)
        + ln('M176,262 C250,304 350,346 470,350', NLL, 6) + ln('M136,274 C200,300 280,334 350,350 M120,298 C180,330 240,352 300,368', NL, 6)
        + ln('M150,232 q6,14 24,14 M186,248 q6,14 24,14 M222,266 q6,14 24,14 M128,250 q6,14 24,14 M164,268 q6,14 24,14', N, 6)
        + ln('M92,276 C104,246 130,230 156,226', NLL, 7)) + ln(WING, K, 9);
      const FACE = 'M250,120 C274,84 332,76 364,104 C390,130 384,184 352,214 C318,240 284,244 250,244 C216,244 182,240 148,214 C116,184 110,130 136,104 C168,76 226,84 250,120 Z';
      const BIB = 'M250,200 C268,200 284,196 296,190 C304,214 322,234 344,244 C326,272 292,288 250,290 C208,288 174,272 156,244 C178,234 196,214 204,190 C216,196 232,200 250,200 Z';
      return box(-28, 8, 556, 582) + all(K, 38) + all(W, 24) + all(K, 9)
        + p(FORK, N, 9, K) + clip('tk94k', FORK, p('M80,566 C150,546 196,520 214,470 H196 L60,560 Z M420,566 C350,546 304,520 286,470 H304 L440,560 Z', NL) + p('M176,528 l24,-20 l6,14 Z M324,528 l-24,-20 l-6,14 Z', W)) + ln(FORK, K, 9)
        + p(BODY, W, 9, K)
        + mirror(wing('tk94a')) + wing('tk94b')
        // the head: glossy cap, white face
        + p('M150,226 C176,258 324,258 350,226 L366,262 C330,300 290,316 250,322 C210,316 170,300 134,262 Z', ND, 9, K) + p(HEAD, N, 9, K) + clip('tk94h', HEAD, p('M116,150 C116,80 170,30 250,30 C200,50 150,90 146,190 Z', NL) + p('M384,130 C384,200 350,250 250,262 C330,230 366,190 360,110 Z', ND)
          + ln('M150,92 C166,64 190,48 216,42', NLL, 9)) + ln(HEAD, K, 9)
        + p(FACE, W, 8, K) + clip('tk94f', FACE, p('M160,206 C200,232 300,232 340,206 L340,250 H160 Z', S)
          + both(p('M236,120 C214,92 184,82 158,92 C182,96 206,112 226,142 Z', R) + p('M204,180 C176,184 146,166 122,128 C118,160 134,190 162,202 C182,206 200,196 210,188 Z', R)
            + p('M208,206 C194,218 170,220 144,206 C152,226 176,240 212,242 Z', R))) + ln(FACE, K, 8)
        + p(BIB, R, 8, K) + clip('tk94c', BIB, p('M150,250 C200,276 300,276 350,240 V300 H150 Z', RD) + ln('M204,222 C198,234 190,242 182,248', RL, 6))
        // red forehead, a widow's peak down to the bill
        + p('M206,86 C220,62 280,62 294,86 C286,104 268,122 262,152 H238 C232,122 214,104 206,86 Z', R, 7, K) + ln('M224,82 C236,72 262,72 272,80', RL, 6)
        // eyes, wide open and crossed, under painted brows
        + both(p('M166,146 C176,122 206,122 228,150 C216,170 182,172 166,146 Z', W, 7, K) + dot(211, 150, 10.5, K) + dot(207, 146, 3.5, W) + p('M150,124 C168,100 204,106 236,142 L228,150 C204,126 178,122 150,124 Z', K, 3, K))
        // bill, short and wide
        + p('M196,186 C214,176 232,152 250,152 C268,152 286,176 304,186 C290,202 268,216 250,222 C232,216 210,202 196,186 Z', Y, 8, K) + p('M206,187 C230,192 270,192 294,187 C282,200 266,210 250,214 C234,210 218,200 206,187 Z', '#C07F12') + ln('M200,186 C230,194 270,194 300,186', K, 6) + ln('M236,168 C242,162 250,160 258,161', W, 5)
        + NAME(K, 24) + NAME(W, 10) + NAME(R, 0); } };

  // ---------- Sapporo: an Ezo sika stag ----------
  out['spporo_fighters_1994.png'] = { colors: ['#0071BC', '#EE9C21'],
    about: 'An Ezo sika stag, the big deer of Hokkaido, with snow lying on the club\'s name the way it lies on everything in Sapporo. The deer have a comeback of their own. Overhunting in the first years of settlement and the huge snowfall of 1879 brought them close to dying out. The hunting was stopped, the deer recovered, and today they turn up at the edge of the city itself, mostly in autumn, the season when the stags are in full antler and in the mood for a fight.',
    svg: () => { const B = '#0071BC', BD = '#004A82', BDD = '#00305A', BL = '#3FA4E6', BLL = '#A9DAF7', O = '#EE9C21', OD = '#B4660A', OL = '#FFC869', K = '#071A2E', W = '#FFFFFF', S = '#D6E8F5', FN = "'Franklin Gothic Heavy', sans-serif";
      const HEAD = 'M196,176 C222,160 252,164 276,184 C304,206 336,226 366,252 C384,262 398,276 396,294 C394,312 376,322 356,320 C334,324 306,322 286,330 C270,342 250,346 236,342 L300,392 H20 C26,320 60,262 112,226 C138,206 168,192 196,176 Z';
      const EAR = 'M184,196 C150,150 100,140 52,154 C72,196 124,226 176,222 Z';
      const near = [[[206, 186], [186, 130], [136, 84], [112, 26], [128, -34]], [[197, 150], [236, 134], [262, 100], [268, 62]], [[150, 98], [150, 60], [172, 28], [204, 10]], [[113, 34], [86, 12], [66, -14], [60, -46]]];
      const far = [[[246, 178], [282, 128], [336, 92], [368, 40], [362, -20]], [[266, 146], [312, 146], [350, 128], [372, 104]], [[334, 92], [326, 52], [302, 22], [274, 8]], [[367, 44], [394, 24], [416, -4], [424, -36]]];
      const wid = [[32, 9], [22, 7], [22, 7], [20, 7]];
      const ant = (a, f) => a.map((q, i) => f(limb(q, ...wid[i]))).join('');
      const NAME = (c, w) => `<g transform="translate(250 484) skewX(-9)">${text(0, 0, 112, c, FN, 'FIGHTERS', 494, w ? halo(c, w) : '')}</g>`;
      const SNOW = 'M10,396 C14,378 34,374 50,382 C64,368 92,370 102,382 C124,374 138,376 150,384 C172,370 200,372 214,384 C236,374 256,374 270,382 C292,370 318,372 332,383 C352,372 374,374 386,382 C408,370 432,372 444,381 C464,372 492,378 498,396 C494,408 478,410 470,402 C462,420 446,418 440,404 C424,412 404,410 396,402 C386,426 366,422 362,404 C340,412 320,408 306,402 C300,416 284,416 278,403 C256,412 236,410 224,402 C216,424 196,424 190,404 C172,412 150,408 138,402 C130,420 112,418 106,403 C88,412 68,410 58,402 C46,414 14,414 10,396 Z';
      const BAR = 'M34,504 H322 L313,526 H31 Z', TAB = 'M344,498 H512 L494,552 H322 Z', kj = (c, w) => p(BAR, c, w, c) + p(TAB, c, w, c), KANJI = kj(K, 18) + p(BAR, B) + p('M34,504 H322 L319,511 H33 Z', BL) + p(TAB, B) + p('M344,498 H512 L510,505 H341 Z', BL) + `<text x="418" y="545" font-family="'Yu Gothic', sans-serif" font-weight="700" font-size="52" fill="${W}" text-anchor="middle">札幌</text>`;
      const all = (c, w) => kj(c, w + 8) + p(HEAD, c, w, c) + p(EAR, c, w, c) + ant(near, d => p(d, c, w, c)) + ant(far, d => p(d, c, w, c)) + p(SNOW, c, w, c) + NAME(c, w + 12);
      const antler = (a, id, m, l, dk) => ant(a, d => p(d, m, 18, K)) + ant(a, d => p(d, m, 0)) + a.map((q, i) => { const c = curve(q); return ln('M' + c.slice(2, -4).map(([x, y]) => `${n1(x - wid[i][0] * .16)},${n1(y - 1)}`).join(' L'), l, i ? 5 : 7) + (i ? '' : ln('M' + c.slice(3, -12).map(([x, y]) => `${n1(x + 7)},${n1(y + 4)}`).join(' L'), dk, 6)); }).join('');
      const tuft = (x, y, a, k, c) => at(x, y, a, k, p('M-10,-20 C-12,2 -6,18 6,30 C8,12 8,-4 10,-20 C4,-12 -4,-12 -10,-20 Z', c));
      return box(-28, -74, 566, 654) + all(K, 38) + all(W, 24) + all(K, 9)
        + antler(far, 'f', OD, O, '#7F4503')
        + p('M236,186 C262,158 306,146 344,158 C330,188 290,208 254,204 Z', BD, 9, K)
        + p(HEAD, B, 9, K) + clip('sp94h', HEAD, p('M196,176 C240,176 300,214 380,276 L390,250 L280,170 Z', BL)
          + p('M236,342 C216,322 206,292 214,262 C160,280 120,320 100,400 H320 Z', BD)
          + p('M330,322 C310,300 300,284 320,270 C350,262 380,270 400,290 V330 Z', W) + p('M286,330 C300,316 330,312 352,316 L350,330 Z', S)
          + p('M206,336 C186,350 170,372 166,400 H300 L250,346 Z', BLL)
          + [[70, 330, 18, 1.3], [104, 280, 28, 1.2], [140, 250, 32, 1.1], [104, 350, 12, 1.4], [142, 304, 20, 1.3], [176, 268, 24, 1.1]].map(q => tuft(...q, BL)).join('') + [[150, 360, 6, 1.2], [182, 318, 10, 1.2]].map(q => tuft(...q, BDD)).join('')
          + p('M226,300 C236,320 256,326 280,322 C266,338 246,346 230,340 Z', BDD)) + ln(HEAD, K, 9)
        // muzzle
        + p('M364,252 C386,260 402,278 396,296 C388,304 374,298 366,286 C358,274 354,258 364,252 Z', K, 4, K) + ln('M374,264 C384,268 389,274 391,281', '#6D8CA6', 5) + ln('M388,306 C366,312 346,306 330,300', K, 7)
        // eye and brow
        + p('M246,216 C262,212 280,222 290,238 C276,246 256,240 246,216 Z', O, 6, K) + dot(271, 229, 6, K) + p('M232,202 C254,196 284,212 300,238 L290,240 C272,222 252,212 232,210 Z', K, 4, K) + ln('M286,262 C298,262 306,266 312,272', BD, 6)
        // ear
        + p(EAR, B, 9, K) + p('M168,206 C140,176 108,164 76,166 C94,190 132,208 168,210 Z', S) + p('M166,208 C138,196 110,184 76,166 C94,190 132,208 166,210 Z', BLL) + ln('M100,174 L128,196 M124,176 L148,200', BD, 5)
        + antler(near, 'n', O, OL, OD) + p('M186,192 C194,176 222,174 232,186 C230,200 198,206 186,192 Z', OD, 8, K)
        // the name under snow
        + KANJI + NAME(K, 24) + NAME(W, 9) + NAME(O, 0) + p(SNOW, W, 7, K) + clip('sp94s', SNOW, p('M0,398 C60,392 100,398 150,394 C220,402 300,392 360,396 C420,392 460,398 510,392 V430 H0 Z', S)) + ln(SNOW, K, 7)
        ; } };

  // ---------- Seoul: the haechi eats a fire ----------
  out['seoul_heroes_1994.png'] = { colors: ['#EF4923', '#5C0E67'],
    about: 'A haechi, or haetae, eats fire. A pair of them in stone sits in front of Gwanghwamun, the main gate of Gyeongbokgung palace, where they were put when the palace was rebuilt in the 1860s. Gwanaksan, the mountain to the south, has a summit like a flame, and people said the beasts were there to keep its fire off the palace. A haechi can also tell right from wrong. This one is in the club\'s purple, with a scaled hide like the shell of the old turtle ship. In 1994 Seoul kept its 600th year as a capital, counted from King Taejo\'s move here in 1394.',
    svg: () => { const P = '#5C0E67', PD = '#38063F', PL = '#8C35A0', PLL = '#C689D4', O = '#EF4923', OD = '#A92A0C', OL = '#FF8A5C', Y = '#FFC53D', YL = '#FFF0B0', K = '#1C0322', W = '#FFFFFF', S = '#D9CBDD', FN = "'Rockwell', serif", KR = "'Malgun Gothic', sans-serif";
      // drawn facing left, seated on its stone
      const BODY = 'M196,214 C176,244 166,272 170,304 L160,362 H128 C108,364 100,380 104,398 H430 C452,392 462,366 452,336 C444,300 418,270 380,240 C350,216 310,196 270,190 Z';
      const TAIL = 'M416,300 C452,296 476,268 468,238 C490,214 484,176 456,162 C450,140 424,134 408,148 C388,150 378,170 388,186 C376,204 384,224 402,228 C408,248 400,262 384,268 Z';
      const HEAD = 'M330,56 C300,26 250,22 214,42 C190,40 168,52 160,70 C136,66 112,72 98,90 C82,104 84,124 98,132 L150,150 C160,166 158,184 146,196 L58,194 C50,216 74,240 120,246 C176,258 230,256 268,240 C316,232 350,196 352,146 C356,110 348,78 330,56 Z';
      const FLAME = 'M150,204 C110,212 52,212 24,184 C4,160 6,124 26,104 C26,120 32,128 40,130 C30,92 42,54 76,28 C70,58 80,76 92,94 C96,104 98,116 104,126 C124,132 146,140 154,152 C164,170 160,196 150,204 Z';
      const BASE = 'M22,390 H478 L496,410 V484 L480,502 H20 L4,484 V410 Z';
      const all = (c, w) => [BODY, TAIL, HEAD, FLAME, BASE, EAR].map(d => p(d, c, w, c)).join('') + curls.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const EAR = 'M300,70 C316,40 344,26 372,30 C376,58 360,86 330,98 Z';
      const curls = [[354, 196, 27], [372, 150, 27], [368, 104, 25], [330, 236, 27], [288, 256, 25], [244, 262, 22], [306, 200, 25], [324, 154, 25], [318, 108, 23], [264, 222, 23]];
      const curl = ([x, y, r]) => dot(x, y, r, O, 8, K) + ln(`M${x + r * .52},${y + r * .36} A${n1(r * .62)},${n1(r * .62)} 0 1 1 ${x + r * .1},${n1(y - r * .6)} A${n1(r * .4)},${n1(r * .4)} 0 0 1 ${x + r * .05},${n1(y + r * .18)}`, OD, 6) + ln(`M${n1(x - r * .62)},${n1(y - r * .14)} A${n1(r * .64)},${n1(r * .64)} 0 0 1 ${n1(x - r * .1)},${n1(y - r * .62)}`, OL, 5);
      const scales = (x0, y0, nx, ny, s) => range(ny, r0 => range(nx, i => { const r = ny - 1 - r0, x = x0 + i * s * 2 + (r % 2) * s, y = y0 + r * s * 1.15; return p(`M${x - s},${y - 6} V${y} C${x - s},${y + s * 1.2} ${x - s * .3},${y + s * 1.5} ${x},${y + s * 1.8} C${x + s * .3},${y + s * 1.5} ${x + s},${y + s * 1.2} ${x + s},${y} Z`, (i + r) % 3 ? P : PL, 4.5, K) + ln(`M${n1(x - s * .5)},${n1(y + s * .55)} q${n1(s * .1)},${n1(s * .4)} ${n1(s * .4)},${n1(s * .65)}`, PLL, 3.5); }));
      return box(-24, 0, 546, 526) + all(K, 38) + all(W, 24) + all(K, 9)
        // tail of curling hair
        + p(TAIL, O, 9, K) + clip('se94t', TAIL, p('M416,300 C452,296 476,268 468,238 C490,214 484,176 456,162 L500,150 V310 H400 Z', OD) + ln('M410,250 C436,244 446,216 430,196 C416,184 404,196 412,206 M440,186 C456,196 460,216 450,232 M414,166 C426,158 440,164 444,176', K, 6) + ln('M396,176 C396,168 402,162 410,162 M396,206 C398,214 404,218 412,220', OL, 6)) + ln(TAIL, K, 9)
        // body
        + p(BODY, P, 9, K) + clip('se94b', BODY, scales(216, 214, 7, 7, 20) + p('M196,214 C176,244 166,272 170,304 L160,362 H128 L100,400 H232 L226,330 C236,300 236,260 226,226 Z', PL, 7, K) + range(5, i => ln(`M${176 - i * 2},${258 + i * 22} C194,${268 + i * 22} 212,${266 + i * 22} 230,${256 + i * 22}`, PD, 6))
          + p('M300,400 C286,340 320,300 366,304 C410,308 430,350 420,400 Z', P, 8, K) + ln('M310,352 C318,328 338,316 362,317', PLL, 7) + ln('M330,372 a16,16 0 1 1 26,10', PL, 7))
        + ln(BODY, K, 9)
        // paws
        + [[96, 78], [286, 88]].map(([x, w]) => p(`M${x},398 C${x - 8},372 ${x + 14},358 ${x + 34},360 C${x + 62},358 ${x + w + 4},372 ${x + w},398 Z`, PL, 8, K) + ln(`M${x + 24},396 V382 M${x + 48},396 V382`, K, 6) + ln(`M${x + 14},374 C${x + 22},368 ${x + 32},367 ${x + 40},368`, PLL, 5)).join('')
        // the fire
        + p(FLAME, O, 9, K) + clip('se94f', FLAME, p('M156,204 C100,212 50,206 36,176 C30,160 34,150 36,142 C46,152 56,152 64,144 C54,114 58,84 68,66 C74,96 84,112 96,132 C120,142 140,140 160,154 Z', Y) + p('M156,200 C110,206 70,200 62,178 C74,180 82,172 82,158 C100,152 130,150 160,160 Z', YL)) + ln(FLAME, K, 9)
        // mane behind, then the head
        + curls.slice(0, 6).map(curl).join('')
        + p('M98,128 L152,146 C166,164 162,190 146,200 L70,198 L150,214 H240 V130 Z', '#6E0B14')
        + p(HEAD, P, 9, K) + clip('se94h', HEAD, p('M330,56 C300,26 250,22 214,42 C190,40 168,52 160,70 C136,66 112,72 98,90 L110,104 C150,84 180,84 200,96 C240,70 300,80 346,110 Z', PL) + p('M50,206 C130,240 260,236 340,190 L330,264 H50 Z', PD)
          + ln('M238,34 C262,30 288,34 306,46', PLL, 8)) + ln(HEAD, K, 9) + curls.slice(6).map(curl).join('') + p(EAR, P, 8, K) + p('M314,78 C326,56 342,46 360,44 C358,62 348,78 330,86 Z', OL)
        // jaw line, teeth and lips
        + ln('M98,132 L150,150 C176,150 204,156 226,172 C216,186 190,196 146,196 L58,194', K, 9) + p('M150,150 C176,150 204,156 226,172 C216,186 190,196 146,196 C160,182 162,166 150,150 Z', '#8E1020', 6, K)
        + p('M104,130 L112,158 L128,140 Z M158,151 L166,170 L178,154 Z M184,157 L190,172 L202,163 Z', W, 5, K) + p('M66,196 L74,166 L92,196 Z M112,197 L122,176 L134,197 Z M154,195 L162,180 L172,193 Z', W, 5, K)
        // nose, eye and brow of curls
        + p('M96,92 C104,76 128,74 138,86 C150,90 150,108 138,112 C122,118 92,114 96,92 Z', O, 7, K) + dot(112, 101, 5, K) + ln('M108,86 C114,82 120,82 126,84', OL, 5)
        + dot(196, 100, 27, W, 8, K) + dot(188, 102, 14, Y, 5, K) + dot(185, 103, 7, K) + dot(196, 92, 4.5, W)
        + p('M150,78 C160,54 184,50 196,62 C210,48 232,54 236,70 C250,70 258,84 250,96 C240,84 222,80 208,82 C190,68 170,68 150,78 Z', O, 7, K) + ln('M170,66 C178,60 186,62 190,68 M210,66 C218,62 226,66 228,74', OL, 5)
        + dot(160, 122, 3.5, K) + dot(178, 134, 3.5, K)
        // the stone with the name
        + p(BASE, O, 10, K) + clip('se94s', BASE, p('M0,386 H500 V408 H0 Z', OL) + p('M0,486 H500 V510 H0 Z', OD)) + ln(BASE, K, 10)
        + text(182, 478, 70, K, FN, 'HEROES', 318, ' font-weight="800"' + halo(K, 14)) + text(182, 478, 70, W, FN, 'HEROES', 318, ' font-weight="800"')
        + p('M356,416 H484 V480 H356 Z', P, 7, K) + `<text x="420" y="468" font-family="${KR}" font-weight="700" font-size="56" fill="${W}" text-anchor="middle">서울</text>`; } };

  // ---------- Phoenix: a firebird on a bola tie ----------
  out['phoenix_firebirds_1994.png'] = { colors: ['#B33A1E', '#F0B323'],
    about: 'Arizona has an official necktie, and it is a braided cord. The legislature gave the honor to the bola tie in 1971. The usual story is that Victor Cedarstaff, a silversmith in Wickenburg, northwest of Phoenix, came up with it in the 1940s, when his hat blew off on a ride and he hung its silver-trimmed band round his neck to save it. The slide on this one is the firebird, set in red and gold stone between lines of silver.',
    svg: () => { const R = '#B33A1E', RD = '#7C2110', RL = '#DE6A42', O = '#E07A1F', Y = '#F0B323', YD = '#C07F10', YL = '#FFDD80', T = '#1FA39A', TL = '#7FDCD2', K = '#1E0D08', KL = '#6B4A3C', W = '#FFFFFF', S = '#E6EAEE', SD = '#8E99A5', FN = "'Rockwell Condensed', serif";
      const blade = (L, w, b) => `M0,${n1(-w * .3)} C${n1(L * .3)},${n1(-w * .7)} ${n1(L * .72)},${n1(-w * .62 + b * .4)} ${L},${b} C${n1(L * .8)},${n1(w * .3 + b * .5)} ${n1(L * .4)},${n1(w * .75)} 0,${n1(w * .4)} Z`;
      const LOOP = 'M250,392 C120,372 44,290 44,196 C44,84 138,14 250,14 C362,14 456,84 456,196 C456,290 380,372 250,392';
      const TAILS = 'M250,392 C210,420 176,462 158,522 M250,392 C290,420 324,462 342,522';
      const TIP = 'M140,506 L174,516 L148,584 L130,578 Z';
      const ARM = [[282, 236], [300, 176], [340, 122], [394, 78], [446, 36]], AC = curve(ARM, 12), L_ = (a, b, k) => a + (b - a) * k;
      const row = (n, t0, t1, a0, a1, L0, L1, w) => Array.from({ length: n }, (_, i) => { const k = i / (n - 1), [x, y] = AC[Math.round(L_(t0, t1, k) * (AC.length - 1))]; return [x, y, L_(a0, a1, k ** .85), L_(L0, L1, k) + 26 * Math.sin(k * Math.PI), w, L_(-14, 10, k)]; });
      const F = row(8, .98, .16, -48, 58, 96, 122, 37), M = row(6, .8, .14, -30, 52, 62, 84, 34);
      const set = (A, g) => A.map(([x, y, a, L, w, b], i) => at(x, y, a, 1, g(blade(L, w, b), i, L, w, b))).join('');
      const ARMD = limb(ARM, 50, 16);
      const TAIL = [[90, 176, 40, 0], [72, 164, 36, -14], [108, 164, 36, 14], [55, 142, 32, -20], [125, 142, 32, 20]];
      const tail = g => TAIL.map(([a, L, w, b], i) => at(250, 246, a, 1, g(blade(L, w, b), i, L))).reverse().join('');
      const BODY = 'M250,98 C286,128 306,176 302,218 C296,262 276,300 250,326 C224,300 204,262 198,218 C194,176 214,128 250,98 Z';
      const HEAD = 'M206,176 C196,130 206,88 236,72 C226,58 208,50 190,52 C202,34 228,30 246,42 C240,24 228,12 214,6 C240,0 268,12 278,36 C286,26 288,14 284,2 C304,14 312,34 306,56 C326,66 342,84 350,108 C354,122 350,136 342,146 C334,132 320,126 300,130 C294,150 298,172 306,196 L250,236 L194,196 C202,186 206,180 206,176 Z';
      const PLATE = 'M10,388 H490 L506,404 V462 L490,478 H10 L-6,462 V404 Z';
      const sil = (c, w) => both(set(F, d => p(d, c, w, c)) + p(ARMD, c, w, c)) + tail(d => p(d, c, w, c)) + p(BODY, c, w, c) + p(HEAD, c, w, c);
      const all = (c, w) => sil(c, w) + p(LOOP + ' Z', c, 22 + w, c) + ln(TAILS, c, 22 + w) + both(p(TIP, c, w, c)) + p(PLATE, c, w, c);
      const cord = d => ln(d, K, 24) + ln(d, KL, 14) + ln(d, K, 14, ' stroke-dasharray="5 9" style="stroke-linecap:butt"') + ln(d, YD, 4, ' stroke-dasharray="7 14" style="stroke-linecap:butt"');
      const stone = (d, c, l, L, b) => p(d, c, 5.5, S) + ln(`M${n1(L * .42)},-7 C${n1(L * .6)},${n1(-8 + b * .3)} ${n1(L * .74)},${n1(-6 + b * .55)} ${n1(L * .86)},${n1(b * .8)}`, l, 5);
      return box(-40, -72, 580, 680) + all(K, 38) + all(W, 24) + all(K, 9)
        + p(LOOP + ' Z', '#35130B') + clip('ph94d', LOOP + ' Z', range(24, i => i % 2 ? '' : p(`M250,214 L${n1(250 + 260 * Math.cos(i * Math.PI / 12))},${n1(214 + 260 * Math.sin(i * Math.PI / 12))} L${n1(250 + 260 * Math.cos((i + 1) * Math.PI / 12))},${n1(214 + 260 * Math.sin((i + 1) * Math.PI / 12))} Z`, '#4E1E11'))) + cord(LOOP) + cord(TAILS)
        + both(p(TIP, S, 8, K) + p('M160,512 L172,516 L148,582 L140,580 Z', SD) + ln('M140,524 L166,532 M137,538 L160,545', K, 5))
        // the slide: silver under every stone
        + sil(K, 20) + sil(S, 9)
        + tail((d, i, L) => stone(d, [R, O, O, Y, Y][i], [RL, Y, Y, YL, YL][i], L, 0) + (i ? '' : at(L * .72, 0, 0, 1, p('M-14,0 L0,-8 L16,0 L0,8 Z', T, 4, S))))
        + both(set(F, (d, i, L, w, b) => stone(d, i % 2 ? RD : R, i % 2 ? R : RL, L, b)) + set(M, (d, i, L, w, b) => stone(d, i % 2 ? O : '#CC5A1C', Y, L, b)) + p(ARMD, Y, 6, S) + clip('ph94a', ARMD, ln('M' + AC.map(([x, y]) => `${n1(x - 8)},${n1(y - 5)}`).join(' L'), YL, 7) + [8, 16, 24, 32, 40].map((k, i) => { const [x, y] = AC[k], [u, v] = AC[k + 1], [q, z] = AC[k + 4], l = Math.hypot(u - x, v - y), dx = -(v - y) / l * 40, dy = (u - x) / l * 40; return p(`M${n1(x + dx)},${n1(y + dy)} L${n1(x - dx)},${n1(y - dy)} L${n1(q - dx)},${n1(z - dy)} L${n1(q + dx)},${n1(z + dy)} Z`, i % 2 ? R : T, 4.5, S); }).join('')) + ln(ARMD, S, 6))
        + p(BODY, R, 6, S) + clip('ph94b', BODY, [0, 1, 2, 3].map(i => p(`M180,${186 + i * 32} L250,${234 + i * 32} L320,${186 + i * 32} V${218 + i * 32} L250,${266 + i * 32} L180,${218 + i * 32} Z`, [R, Y, T, RD][i], 5, S)).join('')) + ln(BODY, S, 6)
        // head in profile, crest up
        + p(HEAD, K, 16, K) + p(HEAD, S, 7, S) + p(HEAD, R) + clip('ph94h', HEAD, p('M190,52 C202,34 228,30 246,42 L258,60 L236,74 Z', Y, 5, S) + p('M214,6 C240,0 268,12 278,36 L276,58 L250,56 Z', O, 5, S) + p('M284,2 C304,14 312,34 306,56 L278,58 Z', Y, 5, S)
          + p('M200,180 C196,130 206,92 236,74 C220,110 222,150 236,196 Z', RD) + p('M190,158 L250,196 L316,154 V200 L250,250 L186,204 Z', Y, 5, S) + p('M186,186 L250,226 L316,184 V210 L250,260 L186,214 Z', O, 5, S)
          + p('M306,56 C326,66 342,84 350,108 C354,122 350,136 342,146 C334,132 320,126 298,130 C292,108 294,78 306,56 Z', Y, 5, S) + p('M298,122 C318,116 338,122 344,146 L320,140 Z', YD))
        + p('M254,92 L294,100 C290,114 270,118 256,108 Z', W, 5, K) + dot(279, 105, 5.5, K) + ln('M246,84 L298,98', K, 9)
        // the name on a silver bar
        + p(PLATE, S, 10, K) + clip('ph94p', PLATE, p('M-10,386 H510 V404 H-10 Z', W) + p('M-10,462 H510 V480 H-10 Z', SD)) + ln(PLATE, K, 10)
        + both(p('M8,433 L22,418 L36,433 L22,448 Z', T, 5, K) + ln('M17,430 L23,424', TL, 4))
        + text(250, 462, 84, R, FN, 'FIREBIRDS', 412, ' font-weight="700"' + halo(R, 3)); } };

  return out;
};
