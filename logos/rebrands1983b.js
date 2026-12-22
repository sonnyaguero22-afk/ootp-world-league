// The 1983 alternate marks (cap insignia and sleeve patches) of St. Louis, Philadelphia, Nairobi, Edmonton, Tel Aviv and Delhi.
// One idea each that reads at 32px, drawn richly: two or three tones per color, light from the upper left, texture in the main shape.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const flip = s => s + mirror(s);
  const at = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const poly = a => 'M' + a.map(q => q.join(',')).join(' L') + ' Z';
  // The double outline every one of these patches wears: dark, white, dark
  const rim = (sil, K, W) => sil(K, 50) + sil(W, 32) + sil(K, 14);

  // ---------- St. Louis: the cardinal, wings up ----------
  out['st_louis_cardinals_alt_1983.png'] = { colors: ['#BE0A14', '#001541', '#FFFFFF'], about: 'A sleeve patch: a cardinal seen from the front with its wings up and every feather drawn, on nothing but its own outline. The red bird stays in Missouri all year, winter included.',
    svg: () => { const R = '#BE0A14', RD = '#7F0612', RL = '#E5403C', K = '#001541', W = '#FFFFFF', Y = '#F2B632', YD = '#CF8415';
      const Q = (l, w) => `M${-w * .45},0 C${-w},${-l * .4} ${-w},${-l * .76} 0,${-l} C${w},${-l * .76} ${w},${-l * .4} ${w * .45},0 Z`;
      const quill = (x, y, a, l, w, c, lo, hi, e = K, ew = 7) => at(x, y, a, p(Q(l, w), c, ew, e) + p(`M0,0 V${-l + 5} C${w * .92},${-l * .74} ${w * .9},${-l * .4} ${w * .4},0 Z`, lo) + ln(`M0,-10 V${-l * .8}`, hi, 3.5));
      const FL = [[212, 262, -138, 118, 29], [200, 240, -116, 154, 31], [186, 216, -95, 178, 32], [174, 194, -74, 190, 32], [166, 176, -53, 192, 31], [166, 162, -33, 176, 29]];
      const TAIL = [[-24, 146], [24, 146], [0, 172]].map(([a, l]) => [250, 326, 180 + a, l, 31]);
      const BODY = 'M250,150 C318,176 330,262 296,338 L250,392 L204,338 C170,262 182,176 250,150 Z';
      const HEAD = 'M308,216 C322,176 318,140 326,104 L350,72 L332,70 L348,10 L306,34 L304,16 C262,38 218,66 200,108 C188,134 190,172 206,198 C230,230 282,234 308,216 Z', BEAK = 'M204,106 C176,112 150,128 130,154 C156,160 182,172 206,192 Z';
      const wing = flip(FL.map(f => quill(...f, R, RD, RL)).join('') + FL.map(([x, y, a, l, w]) => quill(x, y, a, l * .56, w * .86, RL, '#D9242A', '#FF9A86', RD, 6)).join('') + FL.map(([x, y, a, l, w]) => quill(x + 6, y + 4, a, l * .28, w * .8, R, '#A30812', RL, RD, 5)).join(''));
      const sil = (c, w) => flip(FL.map(([x, y, a, l, g]) => at(x, y, a, p(Q(l, g), c, w, c))).join('')) + TAIL.map(([x, y, a, l, g]) => at(x, y, a, p(Q(l, g), c, w, c))).join('') + [BODY, HEAD, BEAK].map(d => p(d, c, w, c)).join('');
      let br = ''; for (let r = 0; r < 7; r++) for (let i = -3; i <= 3; i++) { const x = 250 + (i + (r % 2) / 2) * 32, y = 226 + r * 23; br += p(`M${x - 16},${y - 16} C${x - 16},${y + 8} ${x - 6},${y + 14} ${x},${y + 18} C${x + 6},${y + 14} ${x + 16},${y + 8} ${x + 16},${y - 16} Z`, x < 246 ? RL : x < 276 ? '#D41C24' : R, 5, RD); }
      return box(-34, -20, 568, 548) + rim(sil, K, W) + TAIL.map(f => quill(...f, R, RD, RL)).join('') + wing
        + p(BODY, R, 9, K) + clip('sl83', BODY, `<g>${[...br.matchAll(/<path[^>]*>/g)].map(m => m[0]).reverse().join('')}</g>`) + ln(BODY, K, 9)
        + p(HEAD, R, 9, K) + clip('sl83h', HEAD, p('M190,120 C214,66 262,42 310,10 L312,40 C280,60 250,84 240,112 Z', RL) + p('M352,66 L326,104 C320,150 330,190 310,222 C290,236 250,234 226,218 C276,214 300,170 296,120 C298,90 316,60 334,40 Z', RD) + ln('M306,34 C286,56 272,78 266,100 M332,70 C312,86 302,106 298,128', K, 5)) + ln(HEAD, K, 9)
        + p('M204,102 C228,94 250,108 254,134 C256,166 236,194 208,200 C194,172 192,130 204,102 Z', K) + p(BEAK, Y, 9, K) + p('M136,154 C158,150 182,150 204,152 L205,186 C182,170 158,160 136,154 Z', YD) + ln('M134,154 C158,148 182,148 206,152', K, 6)
        + dot(258, 122, 14, W, 7, K) + dot(256, 123, 7, K) + dot(253, 119, 2.6, W); } };

  // ---------- Philadelphia: keystone and bolt ----------
  out['philadelphia_phillies_alt_1983.png'] = { colors: ['#E81828', '#003278', '#FFFFFF'], about: 'A cap badge: a bolt of lightning across a keystone of red cut stone. The keystone stands for Pennsylvania, the Keystone State, and the bolt for Benjamin Franklin\'s kite experiment in Philadelphia in 1752.',
    svg: () => { const R = '#E81828', RL = '#FF5A55', RLL = '#FF938A', RD = '#B50D22', RDD = '#7E0620', B = '#003278', K = '#001C4A', W = '#FFFFFF', S = '#A9C6EA';
      const o = [[84, 40], [416, 40], [454, 176], [420, 188], [384, 460], [116, 460], [80, 188], [46, 176]], i = [[112, 78], [388, 78], [408, 151], [382, 160], [348, 422], [152, 422], [118, 160], [92, 151]];
      const tone = [RLL, RD, RDD, RD, RDD, RL, RD, RL], KEY = poly(o), IN = poly(i);
      const BOLT = 'M318,78 L144,282 H232 L186,424 L358,216 H268 Z', INB = 'M318,78 L268,216 H358 L186,424 L252,262 H214 Z';
      const sil = (c, w) => p(KEY, c, w, c);
      const chip = (x, y, a, c) => at(x, y, a, p('M-15,-2 L-4,-6 L14,-1 L3,4 Z', c));
      return box(18, 12, 464, 476) + rim(sil, B, W) + o.map((q, n) => p(poly([q, o[(n + 1) % 8], i[(n + 1) % 8], i[n]]), tone[n], 4, K)).join('')
        + p(IN, R, 6, K) + clip('ph83', IN, p('M92,78 H270 L214,140 L150,150 L128,226 L92,230 Z', RL) + p('M400,150 L350,176 L330,290 L286,330 L270,430 H400 Z', RD) + p('M348,422 L356,330 L320,356 L300,430 Z', RDD)
          + [[146, 112, -30], [196, 100, 10], [132, 184, -60], [150, 330, 70], [170, 384, 30]].map(q => chip(...q, RLL)).join('') + [[238, 126, -30], [204, 178, -40], [146, 262, 80], [178, 350, 60]].map(q => chip(...q, RD)).join('') + [[366, 118, 20], [340, 262, -50], [318, 312, -40], [306, 394, 10], [366, 196, 80]].map(q => chip(...q, RDD)).join('')
          + ln('M382,160 L352,150 L344,128 M118,160 L140,176 L138,196', K, 5))
        + ln(IN, K, 6) + p(BOLT, K, 34, K) + p(BOLT, B, 20, B) + p(BOLT, W) + p(INB, S) + ''; } };

  // ---------- Nairobi: the cheetah ----------
  out['nairobi_runners_alt_1983.png'] = { colors: ['#F37A03', '#111111', '#FFFFFF'], about: 'A cheetah, the fastest runner on land, for a club called the Runners. Nairobi National Park, on the edge of the city, has had cheetahs of its own. The black lines from the eyes to the mouth are the way to tell one from a leopard.',
    svg: () => { const O = '#F37A03', OL = '#FFA840', OD = '#C25300', K = '#111111', W = '#FFFFFF', C = '#FFEBCB', CD = '#EDBE86', A = '#FFD23F';
      const half = [[250, 58], [276, 50], [284, 62], [316, 60], [322, 74], [352, 82], [382, 116], [402, 150], [414, 206], [403, 208], [424, 262], [406, 260], [414, 310], [394, 302], [392, 354], [372, 344], [362, 398], [344, 388], [326, 432], [290, 456], [250, 464]];
      const HEAD = poly([...half, ...half.slice(1, -1).reverse().map(([x, y]) => [500 - x, y])]);
      const EAR = 'M330,92 C334,42 376,22 412,42 C446,62 448,114 412,152 Z';
      const MZ = 'M250,300 C300,290 342,320 340,364 C334,414 296,446 250,446 C204,446 166,414 160,364 C158,320 200,290 250,300 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + flip(p(EAR, c, w, c));
      const spot = (x, y, a, r) => at(x, y, a, `<ellipse rx="${r}" ry="${(r * .72).toFixed(1)}" fill="${K}"/>`);
      const SP = [[272, 82, 0, 8], [306, 88, 20, 9], [340, 104, 35, 9], [268, 110, 0, 9], [300, 118, 20, 10], [334, 136, 35, 10], [366, 148, 50, 9], [282, 146, 10, 9], [312, 158, 20, 9], [388, 190, 70, 9], [390, 226, 80, 9], [366, 250, 60, 9], [388, 262, 70, 8], [354, 282, 60, 9], [380, 294, 70, 8], [364, 322, 60, 8]];
      return box(28, 4, 444, 494) + rim(sil, K, W)
        + flip(p(EAR, O, 9, K) + p('M350,92 C352,62 380,48 402,60 C424,74 424,106 406,130 Z', K) + p('M352,96 L370,62 L372,86 L390,66 L388,94 L406,84 L394,124 Z', CD))
        + p(HEAD, O, 9, K) + clip('nb83', HEAD, p('M60,40 H262 L240,120 L228,220 L196,200 L120,196 L128,300 L104,330 L60,300 Z', OL) + p('M440,120 L396,160 L384,240 L352,300 L346,470 H440 Z M250,64 L262,170 L250,236 L240,170 Z', OD)
          + flip(p('M430,262 L396,276 L400,300 L376,304 L378,332 L352,340 L340,366 L330,440 H430 Z', C) + p('M276,204 C300,172 346,162 392,178 L384,192 C340,184 304,200 280,232 Z', C)))
        + ln(HEAD, K, 9) + flip(SP.map(s => spot(...s)).join(''))
        + p('M214,220 C222,262 214,286 202,306 H298 C286,286 278,262 286,220 C270,236 230,236 214,220 Z', OL)
        + p(MZ, W) + clip('nb83m', MZ, p('M344,330 C326,370 296,396 250,398 V450 H350 Z', C) + p('M206,418 C234,432 266,432 294,418 L300,450 H200 Z', CD))
        + flip(ln('M284,238 C276,284 324,304 330,372', K, 21) + p('M272,244 C288,204 334,184 390,190 C380,234 330,264 272,244 Z', K, 10, K) + p('M286,238 C302,212 338,198 374,200 C364,228 328,248 286,238 Z', A) + p('M300,220 C322,204 350,198 374,200 L370,208 C346,206 322,212 300,226 Z', '#D98A12') + `<ellipse cx="332" cy="219" rx="12" ry="17" fill="${K}"/>` + dot(327, 212, 4.5, W)
          + dot(284, 372, 4, K) + dot(302, 364, 4, K) + dot(300, 384, 4, K))
        + p('M200,298 C224,290 276,290 300,298 C298,324 274,342 250,352 C226,342 202,324 200,298 Z', K) + p('M216,302 C236,297 262,297 280,302 C274,310 226,312 216,302 Z', '#6B5B55')
        + ln('M250,348 V376 M250,376 C240,398 214,402 196,388 M250,376 C260,398 286,402 304,388', K, 9); } };

  // ---------- Edmonton: E on a nugget ----------
  out['edmonton_klondikers_alt_1983.png'] = { colors: ['#E0A526', '#3B4A54', '#FFFFFF'], about: 'A cap letter: a steel-gray E on a rough gold nugget, the thing every Klondiker who set out from Edmonton in 1898 was hoping to find.',
    svg: () => { const Y = '#E0A526', L = '#F6CF66', LL = '#FFEBA8', D = '#B87A14', DD = '#83520C', S = '#3B4A54', SL = '#6F838F', SD = '#25313A', K = '#12191D', W = '#FFFFFF';
      const O = [[138, 38], [214, 52], [306, 18], [398, 66], [420, 136], [482, 208], [462, 300], [474, 372], [392, 456], [306, 450], [214, 488], [118, 440], [82, 366], [20, 296], [44, 204], [34, 124]];
      const M = [[164, 98], [236, 92], [316, 82], [362, 112], [388, 176], [414, 232], [402, 306], [398, 366], [350, 398], [286, 408], [214, 424], [152, 396], [126, 336], [90, 282], [98, 206], [96, 146]];
      const c1 = [LL, L, LL, L, Y, Y, D, DD, D, DD, D, D, Y, Y, L, LL], c2 = [L, LL, L, Y, D, L, DD, D, DD, D, DD, Y, D, L, LL, L];
      const facets = O.map((q, n) => { const m = (n + 1) % 16; return p(poly([q, O[m], M[n]]), c1[n], 3, D) + p(poly([O[m], M[m], M[n]]), c2[n], 3, D); }).join('');
      const NUG = poly(O), E = 'M136,122 H364 V218 H310 V188 H240 V224 H294 V278 H240 V314 H310 V284 H364 V380 H136 V316 H164 V186 H136 Z';
      const sil = (c, w) => p(NUG, c, w, c);
      // The letter stands on a side of its own, dropped to the lower right
      return box(-8, -10, 518, 526) + rim(sil, K, W) + p(NUG, Y) + facets + p(poly(M), Y, 3, D) + ln(NUG, K, 9)
        + `<g transform="translate(9 11)">${p(E, K, 40, K)}</g>` + p(E, K, 40, K) + p(E, W, 24, W) + p(E, S, 7, K)
        + clip('ed83', E, p('M130,110 H370 V142 H130 Z M130,316 H176 V336 H130 Z M234,224 H300 V240 H234 Z M302,284 H370 V302 H302 Z', SL) + p('M130,358 H370 V390 H130 Z M302,202 H370 V222 H302 Z M234,264 H300 V282 H234 Z M130,170 H164 V188 H130 Z', SD) + p('M164,142 H182 V358 H164 Z', SL) + p('M222,142 H240 V358 H222 Z', SD) + ln('M146,130 H354', '#A9BAC4', 5)) + ln(E, K, 7); } };

  // ---------- Tel Aviv: tav and the sabra ----------
  out['tel_aviv_sabras_alt_1983.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF'], about: 'A cap letter: ת (tav), the first letter of Tel Aviv in Hebrew (תל אביב), with a sabra under its arch, spines and all, still wearing its yellow flower. The sabra is the fruit of the prickly pear, and the word for anyone born in the country.',
    svg: () => { const B = '#1F5FA8', BL = '#4F93DA', BD = '#123F78', O = '#E8743B', OL = '#FF9F63', OD = '#B84A1C', K = '#0B2444', W = '#FFFFFF', C = '#FFF1D2', Y = '#FFD84A', YD = '#F0A81E';
      const T = 'M76,46 H308 C420,46 474,104 474,212 V452 H382 V218 C382,158 356,134 304,134 H192 V336 C192,416 160,452 92,452 H34 V360 H70 C94,360 100,350 100,318 V134 H76 Z';
      const F = 'M226,238 C250,222 326,222 350,238 C372,272 374,318 364,352 C350,404 322,436 288,436 C254,436 226,404 212,352 C202,318 204,272 226,238 Z';
      const BAY = 'M100,134 H382 V452 H192 Z', PET = 'M0,0 C-26,-20 -26,-50 0,-70 C26,-50 26,-20 0,0 Z';
      const sil = (c, w) => p(T, c, w, c) + p(BAY, c, w, c);
      const spine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${dot(0, 0, 9, '#8A3212') + ln('M0,0 L-15,-9 M0,0 L-6,-17 M0,0 L6,-17 M0,0 L15,-9', W, 4)}</g>`;
      const petal = (a, c, d) => at(288, 238, a, p(PET, c, 7, K) + p('M0,-4 V-64 C20,-48 20,-20 0,-4 Z', d));
      return box(8, 20, 492, 458) + rim(sil, K, W) + p(BAY, C) + p('M192,134 H304 C356,134 382,158 382,218 V252 C376,190 350,166 304,166 H192 Z', '#E5CFA0')
        + p(T, B, 9, K) + clip('ta83', T, p('M60,36 H308 C430,36 484,100 484,212 L452,212 C452,116 404,72 308,72 H60 Z', BL) + p('M382,452 V218 C382,158 356,134 304,134 H60 V112 H308 C376,112 408,146 408,218 V460 H382 Z', BD) + p('M192,134 V336 C192,416 160,452 92,452 H20 V430 H92 C146,430 168,402 168,336 V134 Z', BD) + p('M100,134 H118 V318 C118,362 104,380 70,380 H34 V360 H70 C94,360 100,350 100,318 Z', BL) + ln('M92,60 H304 C396,60 440,100 454,170', '#A9D0F5', 5)) + ln(T, K, 9)
        + petal(-58, YD, '#D98A12') + petal(58, YD, '#D98A12') + petal(-30, Y, YD) + petal(30, Y, YD) + petal(0, '#FFE98A', Y)
        + p(F, O, 9, K) + clip('ta83f', F, p('M200,230 H262 C236,280 236,360 270,440 H200 Z', OL) + p('M380,230 H336 C356,300 340,380 280,440 H380 Z', OD)) + ln(F, K, 9)
        + ln('M230,248 C258,258 318,258 346,248', K, 6) + [[252, 296], [320, 296], [286, 332], [238, 348], [336, 348], [262, 388], [312, 388]].map(q => spine(...q)).join(''); } };

  // ---------- Delhi: the raja's turban ----------
  out['delhi_rajas_alt_1983.png'] = { colors: ['#5B2A86', '#E8A33D', '#FFFFFF'], about: 'A raja\'s turban, wound in the club\'s purple with a marigold brocade band, and a sarpech on the front: the jewel and plume that Indian princes pinned to their turbans.',
    svg: () => { const P = '#5B2A86', PL = '#8A55BC', PD = '#3D1663', Y = '#E8A33D', YL = '#FFD07A', YD = '#B8701A', K = '#22093A', W = '#FFFFFF', L = '#D9C8EC';
      const T = 'M52,300 C24,182 120,108 250,108 C380,108 476,182 448,300 C446,356 434,412 410,458 C372,408 312,384 250,384 C188,384 128,408 90,458 C66,412 54,356 52,300 Z';
      const PLU = 'M250,214 C222,184 198,150 204,120 L216,124 C202,92 212,66 226,46 L234,58 C240,34 254,12 276,-4 C292,22 302,50 298,76 L310,70 C314,98 306,122 292,142 L304,142 C294,172 274,196 250,214 Z';
      const BAND = 'M52,300 C120,320 190,326 250,326 C310,326 380,320 448,300 C446,356 434,412 410,458 C372,408 312,384 250,384 C188,384 128,408 90,458 C66,412 54,356 52,300 Z';
      const sil = (c, w) => p(T, c, w, c) + p(PLU, c, w, c);
      const ys = [104, 146, 184, 220, 254, 286, 318], cs = [150, 196, 226, 254, 280, 304, 328];
      const cur = (n, d = 0) => `C110,${ys[n] - 14 + d} 190,${(ys[n] + cs[n]) / 2 - 26 + d} 250,${cs[n] + d}`;
      const back = (n, d = 0) => `C190,${(ys[n] + cs[n]) / 2 - 26 + d} 110,${ys[n] - 14 + d} 20,${ys[n] + d}`;
      let f = ''; for (let n = 0; n < 6; n++) f += p(`M20,${ys[n]} ${cur(n)} L250,${cs[n + 1]} ${back(n + 1)} Z`, P) + p(`M20,${ys[n]} ${cur(n)} L250,${cs[n] + 6} ${back(n, 14)} Z`, PL) + p(`M20,${ys[n + 1] - 13} ${cur(n + 1, -13)} L250,${cs[n + 1]} ${back(n + 1)} Z`, PD);
      for (let n = 0; n < 6; n++) f += ln(`M20,${ys[n]} ${cur(n)}`, K, 7);
      const side = [[282, 345, -2], [322, 343, -6], [362, 341, -11], [400, 340, -18]].map(([x, y, a], n) => at(x, y + n * n * 1.6 + 8, -a, p('M0,-19 L13,0 L0,19 L-13,0 Z', n % 2 ? W : P, 5, K))).join('');
      const pearls = Array.from({ length: 14 }, (_, n) => { const a = n * Math.PI / 7; return dot((250 + 52 * Math.sin(a)).toFixed(1), (278 - 60 * Math.cos(a)).toFixed(1), 9.5, W, 4.5, K); }).join('');
      return box(14, -20, 472, 502) + rim(sil, K, W) + p(T, P) + clip('de83', T, p('M20,90 H480 V170 L250,196 L20,170 Z', P) + p('M110,170 C140,130 190,112 250,110 V126 C200,130 160,146 136,176 Z', PL) + flip(f))
        + p(BAND, Y, 8, K) + clip('de83b', BAND, p('M40,290 C120,320 190,326 250,326 C310,326 380,320 460,290 V308 C380,336 310,340 250,340 C190,340 120,336 40,308 Z', YL) + p('M90,458 C128,408 188,384 250,384 C312,384 372,408 410,458 L416,440 C376,390 312,370 250,370 C188,370 124,390 84,440 Z', YD) + flip(side)) + ln(BAND, K, 8) + ln(T, K, 9)
        + p(PLU, W, 8, K) + p('M256,206 C274,150 284,70 276,0 C292,22 300,50 296,82 L306,78 C310,100 302,124 286,146 L298,146 C290,170 274,192 256,206 Z', L) + ln('M250,206 C262,150 272,90 272,40 M256,168 L228,142 M262,136 L228,100 M268,100 L244,70', K, 5)
        + `<ellipse cx="250" cy="278" rx="50" ry="58" fill="${K}"/>` + pearls + p('M250,222 C274,238 290,258 290,282 C290,306 272,324 250,328 C228,324 210,306 210,282 C210,258 226,238 250,222 Z', Y, 7, K)
        + p('M250,246 L272,268 L272,292 L250,312 L228,292 L228,268 Z', PL, 6, K) + p('M250,246 L250,312 L272,292 V268 Z', P) + p('M250,246 L262,270 H238 Z', '#C9A5EA') + ln('M228,268 L238,270 H262 L272,268 M238,270 L250,312 L262,270', K, 3); } };

  return out;
};
