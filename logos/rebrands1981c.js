// The 1981 alternate marks of Puebla, Portland, Sydney (Waratahs) and Davao.
// Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball, no banner.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const rad = a => a * Math.PI / 180;
  // a point at angle a (clockwise from the top) and distance r from (x, y)
  const pol = (x, y, a, r) => [x + r * Math.sin(rad(a)), y - r * Math.cos(rad(a))];
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;

  // ---------- Puebla: the parrot on the plate ----------
  out['puebla_pericos_alt_1981.png'] = { colors: ['#0B7A3B', '#F4C20D'], about: 'The club\'s crest is a Talavera tile, so the sleeve patch is the plate to go with it. Puebla\'s potters founded a guild in 1653, with rules for how each grade of ware was to be made, and kept their blue for the best of it, since cobalt cost so much. The perico has been painted the way a plate asks for, bent round to fit the circle, tail and all, with a flower in his beak and a wreath of blue brushstrokes on the rim.',
    svg: () => { const G = '#0B7A3B', Gd = '#07552A', Gl = '#3FA765', Y = '#F4C20D', B = '#1E4FA3', Bd = '#133673', Bl = '#7FA6DC', C = '#FBF3E0', R = '#D7263D', O = '#E8862B';
      const EDGE = (r, d) => { const n = 20; let s = ''; for (let i = 0; i <= n; i++) { const [x, y] = pol(250, 250, i * 360 / n, r), [cx, cy] = pol(250, 250, (i - 0.5) * 360 / n, r + d); s += i ? ` Q${n1(cx)},${n1(cy)} ${n1(x)},${n1(y)}` : `M${n1(x)},${n1(y)}`; } return s + ' Z'; };
      const rim = range(20, i => at(...pol(250, 250, i * 18 + 9, 205), i * 18 + 9, 1, p('M0,20 C-15,10 -16,-8 0,-23 C16,-8 15,10 0,20 Z', B, 0, B) + ln('M0,10 V-10', Bl, 5)) + at(...pol(250, 250, i * 18, 212), i * 18, 1, ln('M0,20 V2', B, 5) + dot(0, -6, 7, i % 2 ? Y : O, 3.5, Bd)));
      const BODY = 'M262,92 C166,88 100,158 100,248 C100,322 144,376 214,398 L262,366 C314,336 338,274 330,214 C328,190 324,170 318,152 C312,116 292,94 262,92 Z';
      const feather = (d, c) => p(d, c, 7, Bd);
      const TAIL = [['M150,350 C190,420 300,436 366,384 C392,362 404,330 402,298 C378,330 330,356 262,350 Z', Gl], ['M140,346 C176,428 286,446 350,408 C376,390 392,370 398,344 C360,374 300,384 236,362 Z', Y], ['M132,336 C158,424 262,452 330,424 C350,414 366,402 376,386 C320,404 262,398 206,362 Z', R], ['M126,322 C140,406 220,452 304,432 C262,420 226,396 196,352 Z', G]];
      const WING = 'M178,176 C126,196 108,262 136,322 C152,356 190,384 236,388 C222,370 220,352 226,338 C256,286 254,204 178,176 Z';
      const wf = range(5, i => ln(`M${n1(130 + i * 17)},330 C${n1(146 + i * 15)},${n1(352 - i * 4)} ${n1(172 + i * 10)},${n1(372 - i * 3)} ${n1(204 + i * 5)},${n1(384 - i * 5)}`, i % 2 ? Bl : C, 6));
      const scales = [[176, 206], [160, 228], [190, 230], [146, 252], [174, 254], [204, 256], [146, 280], [172, 280], [202, 284]].map(([x, y]) => ln(`M${x - 11},${y - 4} q11,17 22,0`, Gl, 6)).join('');
      const chest = [[284, 212], [306, 216], [272, 236], [294, 240], [316, 246], [280, 264], [304, 268], [270, 290], [292, 294]].map(([x, y]) => ln(`M${x - 7},${y - 3} q7,11 14,0`, Gd, 5)).join('');
      const flower = at(374, 226, 14, 1, range(8, i => at(0, 0, i * 45, 1, p('M0,-6 C-15,-18 -13,-38 0,-42 C13,-38 15,-18 0,-6 Z', i % 2 ? O : Y, 5, Bd))) + dot(0, 0, 12, B, 5, Bd) + dot(0, 0, 4, C));
      const leaf = (x, y, a, k) => at(x, y, a, k, p('M0,0 C-14,-10 -14,-30 0,-42 C14,-30 14,-10 0,0 Z', B, 0, B) + ln('M0,-8 V-28', Bl, 4));
      return box(4, 4, 492, 492) + p(EDGE(238, 14), Bd, 8, Bd) + p(EDGE(228, 14), Y, 0, Y) + p(EDGE(219, 13), C, 5, Bd) + rim + dot(250, 250, 176, C, 7, B) + dot(250, 250, 167, 'none', 4, Y)
        + ln('M344,168 C372,172 380,190 376,226 M376,240 C380,270 372,290 352,306', B, 6) + leaf(371, 186, 62, 0.75) + leaf(378, 282, 74, 0.8) + leaf(370, 290, -62, 0.7)
        + TAIL.map(t => feather(...t)).join('') + p(BODY, G, 8, Bd) + clip('pu81b', BODY, f('M262,92 C300,94 340,150 340,240 C336,310 300,350 250,372 C290,310 286,220 240,172 Z', Gl) + chest + f('M206,84 C250,120 304,122 330,120 V70 H200 Z', R)) + ln(BODY, Bd, 8) + ln('M212,106 C246,126 284,130 308,122', Bd, 5)
        + p(WING, G, 8, Bd) + clip('pu81w', WING, f('M104,300 C150,320 200,330 250,316 V400 H100 Z', B) + wf + ln('M104,304 C150,324 200,332 240,318', Y, 9) + scales) + ln(WING, Bd, 8)
        + p('M304,120 C340,112 362,134 358,162 C356,178 348,190 338,196 C338,180 330,170 312,168 C304,154 300,136 304,120 Z', Y, 7, Bd) + p('M312,168 C326,168 336,176 336,190 C324,196 310,190 306,178 Z', O, 6, Bd) + ln('M318,130 q14,-2 22,8', C, 6)
        + el(272, 148, 25, 23, C, 5, Bd) + dot(278, 148, 11, Bd) + dot(282, 144, 4, C) + flower;
    } };

  // ---------- Portland: Stumptown ----------
  out['portland_beavers_alt_1981.png'] = { colors: ['#1F4D3A', '#C9495B'], about: 'Portland was Stumptown before it was the Rose City. It grew so fast after 1847 that the trees came down quicker than anyone could pull the stumps, and they stood about in the streets, where people are said to have whitewashed them so as not to trip, and hopped from one to the next to stay out of the mud. The cap insignia is a P on its way to becoming another. The beaver has gnawed the tree to a waist above a whitewashed stump, and has a rose behind his ear for the occasion.',
    svg: () => { const G = '#1F4D3A', Gd = '#12301F', Gl = '#3F8062', K = '#0D2118', W = '#FFF6E4', S = '#D9CFB6', T = '#8A5228', Td = '#5A3216', Tl = '#C98F54', P = '#F0C98C', Pd = '#C48F4C', R = '#C9495B', Rd = '#8F2A3B', Rl = '#EE8E9B';
      const LET = 'M78,36 L102,44 L128,34 L156,44 L184,34 H292 C392,34 432,94 432,162 C432,232 390,288 292,288 H210 V326 L170,378 H130 L78,326 Z', HOLE = 'M210,112 H282 C324,112 340,134 340,161 C340,190 322,210 282,210 H210 Z';
      const WAIST = 'M78,322 L98,332 L118,322 L140,333 L162,322 L186,332 L210,322 L172,374 C168,382 170,388 176,394 L214,432 L190,424 L166,436 L142,424 L118,436 L96,424 L72,434 L124,394 C130,388 132,382 128,374 Z';
      const STUMP = 'M72,430 L96,420 L118,432 L142,420 L166,432 L190,420 L216,430 C218,452 226,466 246,484 C222,490 206,484 196,478 C186,492 164,494 152,482 C140,496 112,494 102,480 C86,490 64,492 44,484 C64,468 70,452 72,430 Z';
      const BODY = 'M262,372 C300,330 372,336 402,388 C422,424 420,462 404,486 H262 C250,484 248,470 262,464 C246,440 246,400 262,372 Z';
      const TAIL = 'M392,470 C410,428 446,396 478,392 C500,392 504,420 494,444 C480,474 440,490 400,486 Z';
      const HEAD = 'M190,372 C190,356 206,346 222,342 C230,318 256,304 284,308 C318,312 336,338 332,368 C328,398 300,414 268,412 C246,412 232,404 222,398 C204,398 190,388 190,372 Z';
      const EAR = 'M286,320 C280,300 296,288 312,294 C328,300 328,322 314,332 Z';
      const sil = (c, w) => [LET, WAIST, STUMP, BODY, TAIL, HEAD, EAR].map(d => p(d, c, w, c)).join('') + dot(334, 316, 26, c, w, c);
      const bark = 'M100,60 V120 M100,146 V230 M100,254 V306 M126,54 V92 M126,116 V196 M126,222 V312 M152,62 V140 M152,164 V262 M152,286 V312 M180,56 V108 M182,134 V214 M182,240 V310 M210,62 H270 M234,86 H300 M206,86 H212 M222,240 H296 M214,264 H262 M286,264 C330,264 360,252 380,228 M322,236 C346,228 362,206 364,178 M294,62 C340,64 368,78 386,104 M322,92 C348,102 362,122 364,148 M398,122 C408,146 408,178 398,202 M386,136 V176';
      const chew = 'M98,340 L124,368 M118,334 L136,366 M140,344 V370 M162,334 L156,366 M186,342 L166,370 M94,420 L128,398 M118,424 L138,400 M142,414 V400 M166,424 L156,400 M190,416 L168,398';
      const hatch = range(12, i => ln(`M${370 + i * 13},500 L${440 + i * 13},380 M${360 + i * 13},380 L${430 + i * 13},500`, '#6B4424', 4));
      const chip = (x, y, a) => at(x, y, a, 1, p('M-14,4 L-4,-8 L14,-4 L6,8 Z', P, 5, K));
      return box(24, 8, 490, 502) + sil(K, 46) + sil(R, 32) + sil(W, 18) + f('M196,280 H330 V330 H196 Z', W)
        + p(LET + ' ' + HOLE, G, 8, K).replace('<path', '<path fill-rule="evenodd"') + ln(bark, Gl, 6)
        + p(STUMP, W, 8, K) + ln('M98,436 C98,452 94,464 84,474 M142,440 V466 M190,440 C192,452 198,462 206,470 M118,446 V470 M166,446 V468', S, 6)
        + p(WAIST, P, 8, K) + ln(chew, Pd, 5)
        + p(TAIL, Td, 8, K) + clip('po81t', TAIL, hatch) + ln(TAIL, K, 8)
        + p(BODY, T, 8, K) + f('M268,400 C262,430 266,456 282,476 H330 C300,460 290,430 300,404 Z', Tl) + ln('M372,404 q12,14 14,32 M352,392 q8,6 12,14 M388,446 q4,14 0,26', Td, 6)
        + p('M306,482 C300,450 326,430 354,438 C378,446 384,470 376,486 H262 C254,474 266,466 282,468 Z', T, 7, K) + ln('M268,480 h10 M284,480 h8', K, 4)
        + p(EAR, Td, 7, K) + p(HEAD, T, 8, K) + clip('po81h', HEAD, f('M186,372 C196,352 236,352 254,376 C262,396 250,414 236,416 H186 Z', Tl) + f('M236,326 C262,300 310,304 326,340 C300,322 266,320 236,340 Z', '#A9693A')) + ln(HEAD, K, 8)
        + p('M186,368 C184,352 200,344 214,350 C222,358 214,372 202,376 C194,378 188,376 186,368 Z', K, 4, K) + ln('M194,356 q6,-4 10,-2', '#7B6A58', 4)
        + p('M190,384 L176,398 L188,408 L206,398 L212,390 Z', W, 6, K) + ln('M212,390 C226,396 238,392 246,382', K, 6)
        + dot(258, 348, 11, W, 5, K) + dot(255, 349, 5.5, K) + ln('M246,332 q12,-8 24,0', K, 6) + [[232, 372], [240, 384], [226, 384]].map(q => dot(...q, 3, Td)).join('') + ln('M306,360 q-8,12 -20,16 M312,376 q-8,12 -22,14', Td, 5)
        + p('M262,424 C246,424 226,414 212,416 C200,420 204,434 214,436 C232,442 250,452 270,448 Z', T, 7, K) + ln('M212,426 h8', K, 4)
        + p('M350,330 C366,324 380,332 384,344 C370,350 354,346 346,338 Z', G, 6, K)
        + range(6, i => { const [x, y] = pol(334, 314, i * 60, 15); return dot(x, y, 14, i % 2 ? R : Rl, 6, K); }) + dot(334, 314, 16, R, 5, Rd) + ln('M326,314 C326,304 342,304 342,314 C342,322 332,322 333,315', W, 4)
        + chip(236, 474, 14);
    } };

  // ---------- Sydney: the guest in the bloom ----------
  out['sydney_waratahs_alt_1981.png'] = { colors: ['#B3122F', '#0F4F46'], about: 'A waratah gets visitors. Honeyeaters come to the red flowerheads for the nectar, and so does the eastern pygmy possum, which sleeps through the day, could sit in the palm of a hand, and licks its supper out of the blossoms with a tongue like a brush. The sleeve patch has caught one at it by moonlight, holding on with both hands and hanging on behind by its curling tail, with the pollen all over its nose.',
    svg: () => { const R = '#B3122F', Rd = '#74091C', Rl = '#E2405A', G = '#0F4F46', Gd = '#07302B', Gl = '#3D9180', K = '#061F1C', W = '#FFF6E4', Y = '#F7C948', F = '#B98F6A', Fd = '#7C573A', Fl = '#EBD3B4', Pk = '#EFA59B';
      const CX = 250, CY = 340, BR = 'M0,-60 C-30,-100 -30,-140 0,-196 C30,-140 30,-100 0,-60 Z', BI = 'M0,-60 C-22,-90 -22,-122 0,-160 C22,-122 22,-90 0,-60 Z';
      const outer = [76, 103, 129, 155, 180, 205, 231, 257, 284], inner = [90, 116, 142, 167, 193, 218, 244, 270];
      const DOME = 'M118,330 C112,262 168,224 250,224 C332,224 388,262 382,330 C378,392 322,428 250,428 C178,428 122,392 118,330 Z';
      const TAIL = 'M352,300 C420,300 456,250 444,196 C434,154 384,150 376,186 C372,210 398,222 408,204';
      const HEAD = 'M250,92 C314,92 352,124 350,166 C348,202 306,238 250,240 C194,238 152,202 150,166 C148,124 186,92 250,92 Z';
      const EAR = 'M176,132 C138,118 122,70 146,50 C176,32 216,60 220,104 Z', EIN = 'M180,116 C156,104 146,78 156,68 C174,62 198,82 204,106 Z';
      const sil = (c, w) => dot(250, 212, 196, c, w, c) + outer.map(a => at(CX, CY, a, 1, p(BR, c, w, c))).join('') + flip(p(EAR, c, w, c)) + ln(TAIL, c, 24 + w);
      const fl = []; [[0, 1], [24, 7], [47, 13], [70, 18], [93, 24], [116, 30]].forEach(([r, n], j) => { for (let i = 0; i < n; i++) { const a = i * 360 / n + j * 11, [x, y] = pol(250, 326, a, r); fl.push([r, at(250 + (x - 250) * 1.1, y - 2 + (y - 326) * -0.14, a, 1, ln('M-6,11 C-13,-2 -6,-13 4,-11 C12,-9 11,1 4,1', j % 2 ? Rl : '#D22443', 8) + dot(4, 0, 4, Y))]); } });
      const leaf = p('M0,0 C-34,-26 -44,-70 -24,-104 L-14,-94 L-8,-112 L2,-100 L12,-114 L20,-94 C34,-62 26,-24 0,0 Z', Gl, 7, K) + ln('M0,-8 C-4,-40 -2,-64 0,-84 M-2,-34 l-14,-14 M-2,-34 l14,-16 M-2,-58 l-12,-12 M-2,-58 l12,-14', Gd, 5);
      const stars = [[92, 158, 8], [120, 252, 6], [84, 218, 5], [396, 96, 6], [398, 126, 4]].map(([x, y, r]) => f(`M${x},${y - r * 1.7} L${x + r * 0.45},${y - r * 0.45} L${x + r * 1.7},${y} L${x + r * 0.45},${y + r * 0.45} L${x},${y + r * 1.7} L${x - r * 0.45},${y + r * 0.45} L${x - r * 1.7},${y} L${x - r * 0.45},${y - r * 0.45} Z`, W)).join('');
      return box(28, -8, 444, 556) + sil(K, 34) + sil(W, 20) + dot(250, 212, 196, G, 8, K)
        + dot(250, 168, 142, Gl) + dot(250, 168, 128, '#F6E7BE') + stars
        + ln(TAIL, K, 26) + ln(TAIL, F, 13) + ln('M378,297 C418,288 446,248 441,200', Fl, 4)
        + outer.map(a => at(CX, CY, a, 1, p(BR, R, 8, K) + ln('M0,-100 V-168', Rd, 5))).join('') + inner.map(a => at(CX, CY, a, 1, p(BI, Rl, 7, K) + ln('M0,-90 V-138', R, 5))).join('')
        + p(DOME, Rd, 8, K) + clip('sy81d', DOME, fl.sort((a, b) => b[0] - a[0]).map(x => x[1]).join('')) + ln(DOME, K, 8)
        + flip(p(EAR, F, 8, K) + f(EIN, Pk)) + p(HEAD, F, 8, K) + clip('sy81h', HEAD, f('M250,84 C236,120 236,150 250,176 C264,150 264,120 250,84 Z', Fd) + flip(f('M146,196 C176,176 220,186 250,206 V250 H146 Z', Fl)) + flip(el(202, 158, 40, 35, Fd))) + ln(HEAD, K, 8)
        + flip(dot(204, 158, 27, K) + ln('M168,204 L104,196 M170,214 L112,224', K, 4)) + [204, 296].map(x => dot(x - 8, 148, 9, W) + dot(x + 9, 168, 4, W)).join('')
        + p('M232,192 C240,184 260,184 268,192 C268,204 258,210 250,212 C242,210 232,204 232,192 Z', Pk, 6, K) + ln('M250,212 V220 M234,222 Q250,230 266,222', K, 5)
        + p('M241,226 H259 V242 C259,254 241,254 241,242 Z', '#E8707A', 5, K)
        + [[218, 206], [228, 216], [210, 218], [282, 206], [272, 217], [290, 219], [243, 190], [258, 192], [222, 228], [280, 229]].map(([x, y]) => dot(x, y, 4.5, Y)).join('')
        + flip(p('M160,262 C158,240 172,230 186,232 C202,232 212,242 210,262 C208,276 200,276 197,266 C196,280 184,282 182,268 C178,280 166,276 160,262 Z', Fl, 7, K));
    } };

  // ---------- Davao: king of fruits ----------
  out['davao_durians_alt_1981.png'] = { colors: ['#4E7D2A', '#E8B70E'], about: 'The fruit on the crest, with the lid off its temper. A durian is armored in thorns and smells so strongly that hotels all over Southeast Asia keep it out, and those who love it call it the king of fruits. The cap insignia gives it a face. The husk has split into a grin, the teeth are the soft yellow pods inside, and the smell comes off the top in okir, the curling fern scrolls carved by the Maranao and other peoples of Mindanao.',
    svg: () => { const G = '#4E7D2A', Gd = '#2C4B16', Gl = '#86B34C', Y = '#E8B70E', Yl = '#FBE08A', K = '#1A1D0C', W = '#FFF7E3', B = '#5A2C1A', Bl = '#94552F';
      const CX = 250, CY = 316, RX = 172, RY = 150;
      const OUT = (() => { const n = 26; let s = ''; for (let i = 0; i < n; i++) { const a = i * 360 / n, t = a + 180 / n, e = (b, k) => `${n1(CX + (RX + k) * Math.sin(rad(b)))},${n1(CY - (RY + k) * Math.cos(rad(b)))}`; s += `${i ? ' L' : 'M'}${e(a, 0)} L${e(t, 34)}`; } return s + ' Z'; })();
      const STEM = 'M232,176 C236,150 230,132 220,116 L262,104 C260,130 264,152 270,176 Z';
      const MOUTH = 'M118,334 C160,356 208,362 250,362 C292,362 340,356 382,334 C384,396 330,438 250,440 C170,438 116,396 118,334 Z';
      // okir: a fern frond curling over, leaflets on its back
      const FR = 'M196,160 C150,142 118,104 124,62 C130,24 176,12 196,40 C210,64 190,86 172,76', LF = ['M140,132 C118,136 98,126 88,106 C112,102 132,110 140,132 Z', 'M124,96 C100,92 84,76 82,54 C106,58 122,72 124,96 Z', 'M130,50 C112,36 108,16 116,-4 C134,8 142,28 130,50 Z'];
      const sil = (c, w) => p(OUT, c, w, c) + p(STEM, c, w, c) + flip(ln(FR, c, 18 + w) + LF.map(d => p(d, c, w, c)).join(''));
      const thorn = (x, y, k = 1) => at(x, y, (x - 250) * 0.16, k, p('M-15,12 L0,-17 L15,12 Q0,18 -15,12 Z', Gl, 5, Gd) + f('M0,-13 L13,11 Q6,14 1,14 Z', Gd, ' opacity=".45"'));
      const th = [[250, 192], [208, 200], [292, 200], [168, 220], [332, 220], [228, 226], [272, 226], [136, 254], [364, 254], [110, 300], [390, 300], [250, 252], [104, 344], [396, 344], [122, 388], [378, 388], [152, 420], [348, 420], [250, 456, 0.8], [206, 452, 0.8], [294, 452, 0.8]].map(a => thorn(...a)).join('');
      const pod = (x, y, rx, ry, a) => at(x, y, a, 1, el(0, 0, rx, ry, Yl, 6, K) + ln(`M${n1(-rx * 0.45)},${n1(-ry * 0.1)} q${n1(rx * 0.1)},${n1(-ry * 0.4)} ${n1(rx * 0.45)},${n1(-ry * 0.45)}`, W, 6));
      const teeth = [[146, 350, 24, 28, -14], [188, 364, 24, 30, -8], [230, 370, 23, 30, -2], [272, 370, 23, 30, 2], [313, 364, 24, 30, 8], [354, 350, 24, 28, 14]].map(a => pod(...a)).join('') + [[186, 424, 24, 24, 20], [228, 436, 23, 24, 6], [272, 436, 23, 24, -6], [314, 424, 24, 24, -20]].map(a => pod(...a)).join('');
      const eye = p('M142,272 C160,250 204,262 228,304 C200,322 154,314 142,272 Z', W, 7, K) + dot(193, 293, 15, B, 0) + dot(194, 293, 8, K) + dot(189, 287, 4.5, W) + p('M126,268 C130,236 190,240 238,294 L232,312 C196,276 164,262 126,268 Z', Gd, 7, K);
      return box(26, -30, 448, 556) + sil(K, 42) + sil(Y, 28) + sil(K, 12)
        + flip(ln(FR, K, 30) + LF.map(d => p(d, Y, 7, K)).join('') + ln(FR, Y, 16) + ln('M176,148 C146,130 128,100 132,66 C138,36 172,26 188,46', Yl, 5))
        + p(STEM, B, 8, K) + ln('M240,122 C246,140 246,156 244,170', Bl, 7) + el(241, 110, 22, 9, Bl, 6, K)
        + p(OUT, G, 8, K) + clip('da81', OUT, f('M250,160 C360,170 440,240 440,330 C430,430 340,490 250,490 C350,440 390,300 250,160 Z', Gd, ' opacity=".35"')) + ln(OUT, K, 8) + th
        + p(MOUTH, '#3E160D', 9, K) + clip('da81m', MOUTH, teeth) + ln(MOUTH, K, 9) + ln('M106,324 q8,12 18,12 M394,324 q-8,12 -18,12', K, 8) + flip(eye);
    } };

  return out;
};
