// The 1979 primary marks of Raleigh, Mexico City, Maracaibo, Shanghai, London (the Ravens) and Tel Aviv. Same rules as
// logos/sixties.js: a different idea each, built on the city's own craft and history. `data-edge` marks the outline.
module.exports = ({ SERIF, SANS }) => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = d => `<path data-edge="" d="${d}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inner}</g>`;
  const starD = (cx, cy, r, k = 0.4) => 'M' + Array.from({ length: 10 }, (_, i) => pol(cx, cy, i % 2 ? r * k : r, -Math.PI / 2 + i * Math.PI / 5)).join(' L') + ' Z';
  // A limb through joints [x, y, radius], each stretch tapering to the next
  const limb = (js, fill, grow = 0) => js.map(([x, y, r], i) => {
    const c = dot(x, y, r + grow, fill), n = js[i + 1];
    if (!n) return c;
    const a = Math.atan2(n[1] - y, n[0] - x) + Math.PI / 2, q = n[2] + grow, r0 = r + grow;
    return c + f(`M${pol(x, y, r0, a)} L${pol(n[0], n[1], q, a)} L${pol(n[0], n[1], q, a + Math.PI)} L${pol(x, y, r0, a + Math.PI)} Z`, fill);
  }).join('');

  const CJK = 'WenQuanYi Zen Hei, Microsoft YaHei, SimHei';
  // A limb with its own dark outline
  const arm = (js, fill, k, w = 7) => limb(js, k, w) + limb(js, fill);

  // ---------- Raleigh: the squirrel with an oak leaf for a tail ----------
  out['raleigh_oaks_1979.png'] = { colors: ['#FF6600', '#998675', '#FFFFFF'], about: 'Wherever there are oaks there are gray squirrels, and Raleigh, the City of Oaks since it was laid out in 1792, has plenty of both. North Carolina made the gray squirrel its state mammal in 1969. The club had worn the leaf, the tree, the acorn and the timber; the 1979 mark finally went to the one who lives in it. His tail is an oak leaf in its October orange, the color of the city when the State Fair is on, and he stands in to bat on top of the name, in the fat striped lettering of the 1970s.',
    svg: () => { const O = '#FF6600', Od = '#C94A00', T = '#998675', Td = '#6F5E4F', K = '#2A1608', C = '#FFF3DF', G = '#FFB25A';
      const L = ['M88,356 C56,356 48,376 48,402 C48,430 56,450 88,450 C120,450 128,430 128,402 C128,376 120,356 88,356 Z', 'M156,450 L196,356 L236,450 M174,424 H218', 'M270,356 V450 M338,356 L274,408 M290,398 L342,450', 'M446,372 C434,350 376,348 376,378 C376,408 450,396 450,428 C450,458 386,456 374,432'];
      const ltr = (c, w) => L.map(d => ln(d, c, w)).join('');
      const half = 'C24,-132 40,-112 31,-90 C54,-104 78,-84 64,-58 C60,-50 50,-46 42,-42 C76,-54 104,-26 88,4 C80,18 60,20 46,20 C76,20 90,50 70,70 C54,82 34,74 23,64';
      const leaf = p(`M0,-132 ${half} C22,90 16,112 14,140 L-14,140 C-16,112 -22,90 -23,64 C-34,74 -54,82 -70,70 C-90,50 -76,20 -46,20 C-60,20 -80,18 -88,4 C-104,-26 -76,-54 -42,-42 C-50,-46 -60,-50 -64,-58 C-78,-84 -54,-104 -31,-90 C-40,-112 -24,-132 0,-132 Z`, O, 9, K)
        + f('M0,-128 C20,-128 34,-110 26,-86 L30,-84 C50,-96 70,-82 58,-60 C52,-48 38,-44 24,-38 L30,-32 C72,-48 94,-24 82,0 C72,14 50,14 26,14 L28,24 C70,22 80,50 64,64 C52,74 34,66 16,54 C16,90 12,110 8,136 H0 Z', Od)
        + ln('M0,134 V-104 M0,64 L-46,46 M0,64 L46,46 M0,16 L-62,-18 M0,16 L62,-18 M0,-36 L-40,-72 M0,-36 L40,-72', C, 6);
      const bat = at(226, 214, 27, 1, p('M-7,30 C-7,-20 -8,-50 -15,-90 C-20,-124 -18,-150 0,-150 C18,-150 20,-124 15,-90 C8,-50 7,-20 7,30 Z', '#E9BE82', 8, K) + p('M-13,28 H13 V40 H-13 Z', '#E9BE82', 7, K) + ln('M7,-134 C10,-120 8,-104 5,-90', C, 5));
      const foot = x => p(`M${x},334 C${x - 14},334 ${x - 62},336 ${x - 66},322 C${x - 66},306 ${x - 38},300 ${x - 8},300 Z`, T, 8, K) + ln(`M${x - 52},330 V320 M${x - 38},332 V320`, K, 5);
      const body = 'M164,170 C140,206 136,250 152,290 C162,322 200,336 246,334 C296,332 312,290 292,248 C276,216 256,200 240,170 Z';
      const head = p('M206,40 C200,14 214,2 226,-6 C244,10 250,30 240,54 Z', T, 8, K) + ln('M226,-4 L216,-22 M228,-2 L228,-24 M231,2 L240,-18', K, 7) + f('M216,38 C212,22 220,12 227,8 C236,20 238,32 232,46 Z', '#E7B9A0')
        + p('M144,84 C166,42 232,42 250,92 C262,128 248,164 214,180 C186,192 158,190 142,178 C120,178 102,168 100,152 C98,138 110,130 122,124 C126,108 134,96 144,84 Z', T, 9, K)
        + f('M124,130 C106,136 102,148 108,158 C114,172 140,174 152,170 C172,186 206,176 214,158 C196,164 184,152 176,138 C164,124 142,122 124,130 Z', C)
        + p('M126,162 H143 L141,178 H129 Z', W, 5, K) + ln('M135,166 V177', K, 3) + ln('M112,148 C120,166 146,170 170,158', K, 6)
        + f('M98,136 C94,124 108,118 124,121 C126,133 112,144 98,136 Z', K)
        + p('M148,96 C160,82 178,92 178,114 C178,128 160,132 150,122 C144,114 144,104 148,96 Z', W, 5, K) + dot(157, 111, 8, K) + dot(155, 107, 3, W)
        + ln('M172,150 C190,150 202,144 210,136', Td, 4);
      const cap = p('M136,84 C138,40 172,22 206,28 C236,34 252,58 252,86 C214,74 176,74 136,84 Z', O, 8, K) + p('M140,82 C116,72 88,76 74,92 C98,98 122,96 148,96 C182,84 218,82 252,88 C222,70 176,70 140,82 Z', K, 5, K) + ln('M196,30 C186,42 180,58 180,74', Od, 5);
      return edge('M10,-28 H490 V488 H10 Z')
        + at(372, 172, 16, 1.18, leaf)
        + arm([[276, 206, 16], [250, 226, 15], [226, 216, 13]], T, K)
        + ltr(K, 74) + f('M60,340 H440 V466 H60 Z', K) + ltr(C, 58) + ltr(O, 48) + ltr(K, 25) + ltr(G, 15)
        + foot(300) + arm([[256, 300, 30], [314, 314, 22], [336, 292, 15]], T, K) + p(body, T, 9, K) + f('M158,190 C146,226 146,262 160,294 C176,312 210,306 216,276 C222,240 204,208 190,186 Z', C)
        + ln('M236,326 C214,300 226,262 262,262', K, 7) + foot(236)
        + head + cap + bat + arm([[206, 196, 17], [184, 226, 14], [222, 224, 13]], T, K)
        + p('M210,212 C222,204 240,208 242,218 C244,232 228,240 214,236 C204,232 202,220 210,212 Z', T, 7, K) + ln('M222,212 V228 M232,212 V228', K, 4); } };

  // ---------- Mexico City: the paper Judas ----------
  out['mexico_city_diablos_rojos_1979.png'] = { colors: ['#9B0101', '#000000', '#FFFFFF'], about: 'On Holy Saturday the neighborhoods of Mexico City used to hang up Judas and blow him to pieces. He was a figure of cane, paper and paste, often painted as a red devil with horns and a mustache and strung with firecrackers. The city later banned the burning as unsafe, but the makers went on: Pedro Linares and his family, near the Merced market, were famous for their Judases and for the winged beasts called alebrijes that he invented. The 1979 mark is the club’s devil as one of them, painted all over like a market toy, at the moment somebody lights the fuse. There are no words on him, as there were none on the wrestler’s mask before.',
    svg: () => { const R = '#C4100F', Rd = '#9B0101', K = '#140404', C = '#FFF6E2', Y = '#F6B52A';
      const burst = (r, k, n, a0 = 0) => 'M' + Array.from({ length: n * 2 }, (_, i) => pol(250, 252, i % 2 ? r * k : r * (1 - (i % 4 ? .07 : 0)), a0 - Math.PI / 2 + i * Math.PI / n)).join(' L') + ' Z';
      const cr = (x, y, a) => at(x, y, a, 1, ln('M0,-12 V-24', K, 4) + p('M-7,-12 H7 V16 H-7 Z', C, 4.5, K) + f('M-5,-3 H5 V6 H-5 Z', R));
      const wing = p('M192,214 C150,150 104,118 52,112 C64,136 66,152 58,172 C76,172 86,182 88,200 C108,196 120,204 126,222 C146,214 162,222 172,240 Z', K, 9, K) + f('M186,212 C150,160 112,132 72,124 C80,142 80,154 76,164 C92,166 100,176 102,190 C120,188 130,196 136,210 C152,204 168,212 176,224 Z', Y) + ln('M184,212 C150,172 116,150 78,164 M184,214 C160,192 134,180 104,190 M184,218 C172,206 158,202 138,210', K, 5);
      const armL = arm([[186, 226, 21], [126, 262, 17], [88, 214, 14]], R, K, 8);
      const hand = at(84, 206, -18, 1, p('M-14,8 C-24,-6 -26,-22 -20,-28 C-12,-30 -10,-18 -7,-10 C-10,-26 -8,-40 0,-40 C8,-40 9,-26 7,-10 C10,-18 14,-30 21,-27 C27,-20 24,-6 14,8 Z', R, 7, K));
      const leg = arm([[216, 350, 27], [184, 398, 20], [192, 438, 15]], R, K, 8) + p('M206,430 C212,452 206,466 190,466 H146 C138,456 148,446 164,444 C174,440 178,436 180,428 Z', Y, 7, K) + ln('M170,392 L198,404 M178,414 L206,418', C, 6);
      const pat = ln('M150,262 C140,264 132,258 128,250 M112,236 L98,244 M106,222 L92,228', C, 6) + dot(174, 236, 6, C) + dot(158, 246, 5, Y);
      const flower = (x, y, s) => at(x, y, 0, s, range(8, i => dot(...pol(0, 0, 21, i * Math.PI / 4).split(',').map(Number), 10, C)) + dot(0, 0, 14, Y, 5, K) + dot(0, 0, 5, R));
      const torso = 'M192,206 C224,190 276,190 308,206 C326,240 330,282 318,322 C306,362 280,374 250,374 C220,374 194,362 182,322 C170,282 174,240 192,206 Z';
      const horn = p('M206,92 C178,82 160,56 164,22 C178,48 200,54 226,62 Z', C, 8, K) + ln('M176,56 L190,48 M190,74 L204,58', Rd, 6);
      const ear = p('M188,122 L148,100 C146,130 162,150 190,152 Z', R, 8, K) + ln('M162,116 L184,134', Y, 5);
      const face = 'M250,58 C296,58 320,86 318,122 C316,166 288,204 250,214 C212,204 184,166 182,122 C180,86 204,58 250,58 Z';
      return edge(burst(242, .8, 18)) + p(burst(242, .8, 18), K, 10, K) + f(burst(236, .79, 18), Y) + f(burst(204, .78, 18, Math.PI / 18), C) + f(burst(166, .7, 14), R)
        + flip(wing) + flip(ln('M88,214 C40,220 18,250 44,284 C62,322 84,346 128,350', K, 5) + [[34, 262, 100], [52, 310, 70], [86, 348, 46]].map(a => cr(...a)).join(''))
        + flip(leg) + flip(armL + pat + hand)
        + p(torso, R, 9, K) + clip('mx79', torso, flip(f('M170,300 L200,280 L216,310 L234,288 L250,316 V390 H170 Z', K) + ln('M172,296 L200,274 L216,304 L234,282 L250,308', Y, 7) + ln('M196,222 C206,238 208,256 202,268', C, 6)))
        + flower(250, 258, 1.05) + flip(dot(210, 340, 7, C) + dot(228, 326, 5, Y) + dot(234, 352, 7, C)) + dot(250, 338, 6, Y)
        + flip(horn) + flip(ear) + p(face, R, 9, K)
        + clip('mx79f', face, flip(ln('M214,70 C206,86 200,96 190,104 M232,62 C226,82 216,98 200,110', C, 5) + f('M182,150 C200,160 206,176 204,200 L170,190 Z', Rd)))
        + p('M250,64 L260,84 L250,104 L240,84 Z', Y, 5, K)
        + flip(p('M196,120 C208,102 234,106 244,128 C230,142 204,140 196,120 Z', C, 6, K) + dot(224, 124, 8, K) + ln('M190,106 C206,92 230,98 244,114', K, 9) + dot(202, 156, 7, C) + dot(202, 156, 3, Y))
        + p('M250,120 L264,148 C262,158 238,158 236,148 Z', Rd, 5, K)
        + p('M208,170 C228,178 272,178 292,170 C286,200 268,206 250,206 C232,206 214,200 208,170 Z', K, 6, K) + f('M216,175 L284,175 L278,184 L270,178 L262,186 L254,178 L246,178 L238,186 L230,178 L222,184 Z', C) + f('M240,204 C240,194 260,194 260,204 Z', R)
        + flip(p('M250,158 C232,152 214,158 206,168 C196,176 182,170 180,156 C172,176 186,192 208,186 C228,182 240,174 250,170 Z', K, 3, K))
        + p('M238,210 H262 L250,240 Z', K, 5, K); } };

  // ---------- Maracaibo: the eagle in the stays of the lake bridge ----------
  out['maracaibo_águilas_1979.png'] = { colors: ['#000000', '#20D0C6', '#FFFFFF'], about: 'The General Rafael Urdaneta Bridge, opened on August 24, 1962, runs more than eight kilometers over the mouth of the lake beside Maracaibo, with its main spans hung from concrete towers by a few straight cables, the design of the Italian engineer Riccardo Morandi. In April 1964 a tanker, the Esso Maracaibo, lost its steering and knocked spans of it into the water, and people in cars that could not stop were killed. The 1979 mark lifts the eagle’s wings over the road like the towers and stays, straight lines of black, white and lake turquoise, which also make the M of Maracaibo. Hard lines set side by side to buzz in the eye were the art of the moment in Venezuela, in the work of Jesús Soto and Carlos Cruz-Diez.',
    svg: () => { const K = '#07100F', T = '#20D0C6', Td = '#0C8C86', C = '#F7FFFE', Y = '#FFB81C';
      // feathers fan down from the top of the wing to the road
      const A = [92, 34], ends = [[20, 268], [32, 300], [54, 326], [80, 344], [110, 354], [142, 356], [174, 350], [204, 336], [236, 312]];
      const hull = 'M70,28 C84,10 108,12 120,28 L214,176 L250,150 V366 H120 C60,364 16,320 10,262 Z';
      const fe = range(8, i => { const [x0, y0] = ends[i], [x1, y1] = ends[i + 1], mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 20; return p(`M${A[0]},${A[1]} L${x0},${y0} Q${n1(mx - 8)},${n1(my + 6)} ${x1},${y1} Z`, i % 2 ? C : T, 3.5, K) + ln(`M${n1(A[0] + (mx - A[0]) * .45)},${n1(A[1] + (my - A[1]) * .45)} L${n1(mx)},${n1(my - 6)}`, K, i % 2 ? 3 : 5); });
      const lead = p('M70,40 C78,14 108,14 120,32 L226,196 L206,232 Z', T, 8, K) + ln('M94,38 L204,196', C, 7);
      const wing = p(hull, K, 12, K) + fe + lead;
      const deck = 'M14,372 C160,346 340,346 486,372 V424 C340,398 160,398 14,424 Z';
      const pier = x => ln(`M${x - 22},484 L${x},410 L${x + 22},484`, K, 24) + ln(`M${x - 22},484 L${x},410 L${x + 22},484`, C, 11);
      const base = 'M14,372 C160,346 340,346 486,372 V424 L462,488 H38 L14,424 Z';
      const water = range(4, j => ln(`M0,${432 + j * 16} H500`, j % 2 ? T : Td, 8));
      const head = 'M196,322 C184,268 186,214 206,170 C222,134 262,118 298,132 C322,142 336,158 344,180 L374,196 C382,214 372,236 352,244 C350,226 336,218 314,220 C304,256 308,292 316,326 C300,346 276,360 250,364 C226,360 206,346 196,322 Z';
      const word = `<path id="mb79" d="M20,412 C160,386 340,386 480,412" fill="none"/><text ${SANS} font-size="45" fill="${K}" text-anchor="middle"><textPath href="#mb79" startOffset="50%" textLength="420" lengthAdjust="spacingAndGlyphs">MARACAIBO</textPath></text>`;
      return edge(base) + edge('M70,16 H430 V40 H70 Z') + flip(wing)
        + p(base, K, 16, K) + clip('mb79b', base, f('M0,340 H500 V500 H0 Z', K) + water + [70, 190, 310, 430].map(pier).join(''))
        + p(head, K, 16, K) + p(head, C, 6, K)
        + clip('mb79h', head, ln('M206,190 C196,240 196,290 206,340 M224,176 C214,230 214,300 226,360 M244,196 C234,250 236,310 248,370 M264,214 C258,262 262,316 270,360 M284,226 C280,270 286,310 292,350', K, 8) + ln('M215,190 C205,240 205,290 216,345 M234,190 C224,240 226,310 237,362 M254,206 C246,256 250,310 259,362 M274,220 C269,266 274,310 281,352 M294,226 C292,264 296,300 304,340', T, 7)
          + f('M200,120 H350 V178 L300,186 C270,186 240,196 214,222 L190,240 Z', C))
        + p('M322,168 C348,162 376,176 384,200 C388,222 376,246 354,254 C356,236 344,224 316,222 C304,206 306,180 322,168 Z', Y, 7, K) + ln('M318,204 C336,202 352,206 364,214', K, 5) + dot(338, 188, 4.5, K)
        + ln('M252,162 L306,178', K, 11) + p('M266,176 C276,172 292,176 298,184 C290,196 272,194 266,176 Z', Y, 5, K) + dot(284, 184, 5.5, K)
        + ln('M230,160 C246,146 266,142 284,146', T, 6)
        + p(deck, T, 9, K) + ln('M22,380 C160,355 340,355 478,380', C, 5) + word; } };

  // ---------- Shanghai: the bicycle head badge ----------
  out['shanghai_dragons_1979.png'] = { colors: ['#008CC1', '#BE1E2D', '#FFFFFF'], about: 'In December 1978, two years after Mao Tse-tung died, the Communist Party turned from class struggle to the economy, the start of what it called reform and opening up. On January 28, 1979, Shanghai’s television station showed the first commercial ever broadcast in the People’s Republic, for a tonic wine. A family’s great ambition was still three things that went round and one that made a sound: a watch, a bicycle, a sewing machine and a radio, and among the bicycles to have, if you could get a coupon for one, were those made in Shanghai. The 1979 mark is the enamel and chrome badge from the front of it. The red flag and gold star of the 1965 pin are gone, and the dragon, an old superstition to the Red Guards, is back at full size with a wheel for his flaming pearl. The Party itself had not let go: that March the police arrested Wei Jingsheng, who had asked on a Peking wall for democracy as well, and a court gave him fifteen years. The characters read Shanghai, and so do the letters, in pinyin.',
    svg: () => { const B = '#008CC1', Bd = '#00567A', R = '#BE1E2D', K = '#06202C', C = '#FFF9EA', S = '#D5DEE3', Y = '#F6C445';
      const D = 'M250,8 C276,8 286,30 312,34 C356,42 396,28 432,42 C452,50 456,74 446,96 C428,140 424,180 432,226 C442,282 440,336 410,384 C378,434 322,462 278,486 C262,494 238,494 222,486 C178,462 122,434 90,384 C60,336 58,282 68,226 C76,180 72,140 54,96 C44,74 48,50 68,42 C104,28 144,42 188,34 C214,30 224,8 250,8 Z';
      const field = 'M94,122 H406 C394,160 396,196 402,232 C410,282 406,328 382,366 H118 C94,328 90,282 98,232 C104,196 106,160 94,122 Z';
      const cx = 282, cy = 266, r = 64;
      const wheel = dot(cx, cy, r + 5, K) + dot(cx, cy, r, S) + dot(cx, cy, r - 11, K) + dot(cx, cy, r - 14, Bd) + range(20, i => { const a = i * Math.PI / 10, t = (i % 2 ? 1 : -1) * 1.2; return `<path d="M${pol(cx, cy, 11, a + t)} L${pol(cx, cy, r - 12, a)}" stroke="${C}" stroke-width="2.6"/>`; }) + dot(cx, cy, 14, Y, 5, K) + dot(cx, cy, 5, K);
      // tail from the right, under the wheel, up the left side and over into the neck
      const ring = Array.from({ length: 27 }, (_, i) => { const t = i / 26, a = .1 + (Math.PI * 1.13 - .1) * t; return [cx + 90 * Math.cos(a), cy + (90 - 20 * Math.max(0, Math.sin(a))) * Math.sin(a), 3 + 22 * t]; });
      const body = [...ring, [188, 214, 27], [186, 190, 28], [198, 170, 28], [222, 158, 26]];
      const ang = (i) => { const a = body[Math.max(0, i - 1)], b = body[Math.min(body.length - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
      const fins = body.map(([x, y, w], i) => i < 6 || i % 2 || i > 28 ? '' : at(n1(x), n1(y), n1(ang(i)), 1, p(`M-13,${n1(4 - w)} L2,${n1(-w - 22)} L11,${n1(4 - w)} Z`, Y, 5, K))).join('');
      const scales = body.map(([x, y, w], i) => i < 9 || i % 2 ? '' : at(n1(x), n1(y), n1(ang(i)), 1, ln(`M0,${n1(-w * .7)} q9,${n1(w * .4)} 0,${n1(w * .75)}`, Bd, 4) + ln(`M2,${n1(w - 5)} L0,${n1(w * .4)}`, C, 5))).join('');
      const head = at(258, 164, 4, 1,
        p('M-30,-22 C-58,-34 -72,-20 -84,-30 C-80,-8 -70,-2 -62,0 C-76,4 -84,16 -80,26 C-68,16 -56,20 -48,24 C-58,34 -58,46 -50,54 C-44,40 -30,38 -20,34 Z', R, 6, K)
        + p('M-14,-22 C-22,-34 -40,-36 -58,-30 C-48,-44 -30,-46 -12,-42 C2,-40 6,-32 8,-24 Z', Y, 6, K)
        + p('M-10,24 C14,34 44,42 78,32 C88,42 82,54 66,56 C34,62 4,56 -20,38 Z', B, 6, K)
        + f('M-4,20 C24,28 52,30 82,22 L80,34 C48,44 14,38 -8,30 Z', R)
        + p('M-32,-14 C-24,-32 -4,-36 14,-30 C26,-26 34,-16 48,-16 C58,-26 74,-28 86,-20 C102,-10 102,12 88,22 C62,28 26,28 0,20 C-6,34 -22,40 -34,30 C-44,18 -42,0 -32,-14 Z', B, 7, K)
        + p('M14,23 L20,37 L27,25 Z M36,26 L42,39 L49,27 Z M62,26 L68,40 L76,24 Z', C, 3, K)
        + dot(82, -6, 6, K) + ln('M68,-14 C74,-20 84,-20 92,-14', K, 4) + p('M2,-16 C12,-24 26,-18 30,-6 C20,0 6,-2 2,-16 Z', C, 5, K) + dot(18, -9, 5, K) + ln('M-4,-22 C8,-32 24,-28 36,-14', Y, 6)
        + ln('M88,16 C106,18 112,34 102,46 C98,52 92,48 94,42', K, 9) + ln('M88,16 C106,18 112,34 102,46 C98,52 92,48 94,42', Y, 4) + ln('M-24,14 C-20,22 -10,22 -6,14', Bd, 4));
      const claw = (x, y, a) => at(x, y, a, 1, p('M-10,-12 C6,-14 18,-12 30,-16 C26,-6 20,-4 14,-3 C24,-3 32,0 36,8 C24,8 18,6 12,5 C18,10 20,18 18,24 C8,20 0,14 -10,12 Z', Y, 5, K));
      const T = (x, y, s, c, t, fam, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="bold" font-size="${s}" fill="${c}" text-anchor="middle"${extra}>${t}</text>`;
      return edge(D) + p(D, K, 12, K) + f(D, S) + clip('sh79', D, f('M250,0 L340,0 L160,500 L60,500 Z', '#F6FAFB') + f('M410,0 H500 V500 H270 Z', '#B4C1C8'))
        + `<g transform="translate(25 25) scale(.9)">${p(D, R, 7, K)}</g>`
        + p(field, '#FFF4D6', 7, K) + clip('sh79f', field, range(18, i => { const a = i * Math.PI / 9 + .1; return f(`M${cx},${cy} L${pol(cx, cy, 340, a)} L${pol(cx, cy, 340, a + .17)} Z`, '#F8D98C'); }))
        + ln('M94,122 H406 M118,366 H382', K, 14) + ln('M95,122 H405 M119,366 H381', S, 6)
        + wheel + fins + limb(body, K, 6) + limb(body, B) + scales
        + arm([[196, 234, 13], [222, 244, 10]], B, K, 6) + claw(230, 246, 14) + head
        + T(250, 104, 50, C, 'SHANGHAI', 'DejaVu Sans, Arial, sans-serif', ' textLength="306" lengthAdjust="spacingAndGlyphs"')
        + `<g stroke="${K}" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${T(214, 432, 62, Y, '上', CJK)}${T(286, 432, 62, Y, '海', CJK)}</g>`
        + [[250, 44], [250, 458]].map(([x, y]) => dot(x, y, 9, S, 4, K) + ln(`M${x - 5},${y - 3} L${x + 5},${y + 3}`, K, 3)).join(''); } };

  // ---------- London: the Ravens' White Tower crest ----------
  out['london_ravens_1979.png'] = { colors: ['#111111', '#C8102E', '#FFFFFF'], about: 'By the 1970s English football clubs were tidying their badges: one strong shape, a few flat colors, a creature you could draw on a school book. The Ravens, whose ground is at Mile End, a short ride east of the Tower of London, did the same. The shield of 1979 is the White Tower itself, the keep begun under William the Conqueror in the 1070s, with its battlements and domed turrets along the top and red and white stripes down the wall like a football shirt. The raven spreads his wings across it and holds a key, for the Ceremony of the Keys, the locking of the gates every night. Historians think the saying that the kingdom falls if the ravens go is no older than the Victorians, but at least six are still kept, to be safe.',
    svg: () => { const R = '#C8102E', K = '#111111', G2 = '#3A3F48', G1 = '#6D7684', C = '#FFFFFF', Y = '#F0B23A', S = '#E4E2DA', Sd = '#B9B6AB';
      const D = 'M62,132 H438 V300 C438,394 346,454 250,494 C154,454 62,394 62,300 Z';
      const mer = 'M118,140 V92 H148 V108 H172 V92 H204 V108 H232 V92 H268 V108 H296 V92 H328 V108 H352 V92 H382 V140 Z';
      const tur = p('M42,152 V88 H118 V152 Z', S, 9, K) + ln('M54,122 H66 M94,122 H106 M54,138 H90', Sd, 5) + p('M36,88 V72 H124 V88 Z', S, 8, K) + p('M50,70 C46,52 62,46 72,36 C76,32 78,26 80,18 C82,26 84,32 88,36 C98,46 114,52 110,70 Z', '#5A6470', 8, K) + ln('M64,62 C66,52 74,48 79,42', '#A9B4C0', 5) + ln('M80,18 V4', K, 6) + p('M80,2 L104,8 L80,14 Z', Y, 4, K) + f('M72,102 C72,92 88,92 88,102 V114 H72 Z', K);
      const pales = range(7, i => i % 2 ? '' : f(`M${62 + i * 53.7},120 h53.7 V500 h-53.7 Z`, R));
      const wing = p('M214,246 C196,214 160,188 116,184 C104,184 92,190 84,200 C90,204 94,208 95,214 C86,214 80,220 76,228 C86,230 92,234 94,242 C86,244 82,250 80,260 C92,260 100,264 102,272 C96,276 94,284 94,292 C106,290 114,292 118,298 C114,304 114,312 116,320 C128,314 136,316 142,320 C140,328 142,336 146,342 C156,334 166,332 172,336 C174,344 178,350 184,354 C196,340 216,320 224,300 Z', K, 7, C)
        + ln('M108,214 C140,214 176,232 206,266 M106,242 C136,242 170,256 200,284 M114,272 C140,270 166,280 192,300 M130,298 C150,296 168,302 184,314 M156,318 C164,316 172,318 178,324', G1, 6) + ln('M116,196 C154,198 188,222 208,248', G2, 9);
      const tail = p('M222,336 L204,398 L222,392 L230,408 L250,396 L270,408 L278,392 L296,398 L278,336 Z', K, 7, C) + ln('M250,382 V390 M230,382 L227,390 M270,382 L273,390', G1, 5);
      const body = 'M206,250 C204,214 212,190 218,172 C214,150 226,134 250,132 C276,130 290,148 288,170 C290,196 296,216 294,252 C294,300 278,342 250,356 C222,342 206,300 206,250 Z';
      const key = p('M296,366 H344 V402 H330 V388 H320 V402 H306 V388 H296 Z', Y, 7, K) + ln('M160,366 H340', K, 27) + ln('M168,366 H340', Y, 13) + [[138, 350], [138, 382], [118, 366]].map(([x, y]) => dot(x, y, 17, Y, 7, K) + dot(x, y, 6, R, 5, K)).join('') + p('M158,352 H172 V380 H158 Z', Y, 6, K) + ln('M182,362 H334', '#FFE2A0', 4);
      const talon = x => arm([[x, 338, 8], [x, 352, 7]], G1, K, 5) + [-15, 0, 15].map(d => ln(`M${x},352 L${x + d},362 V376`, K, 15)).join('') + [-15, 0, 15].map(d => ln(`M${x},352 L${x + d},362 V375`, G1, 7)).join('');
      const head = p('M222,150 C206,140 178,144 154,166 C168,170 180,172 190,172 L176,184 C194,190 214,186 226,176 Z', G1, 7, K) + ln('M188,172 C200,172 212,168 222,164', K, 5) + ln('M202,154 C208,150 214,150 220,152', K, 4) + dot(241, 158, 9, Y, 5, K) + dot(239, 158, 3.6, K) + ln('M230,146 C238,140 248,142 254,150', G1, 5);
      return edge(D) + edge('M36,4 H464 V40 H36 Z') + p(mer, S, 9, K) + p(D, K, 14, K) + clip('lr79', D, f('M0,0 H500 V500 H0 Z', C) + pales + f('M0,412 H500 V500 H0 Z', K) + ln('M50,412 H450', Y, 6)) + p(D, 'none', 9, K) + flip(tur)
        + flip(wing) + tail + p(body, K, 7, C) + ln('M226,214 L238,226 L250,214 L262,226 L274,214 M220,244 L235,258 L250,244 L265,258 L280,244 M224,276 L237,288 L250,276 L263,288 L276,276 M232,306 L250,320 L268,306', G1, 6)
        + key + talon(230) + talon(270) + head
        + `<text x="250" y="449" ${SANS} font-size="36" fill="${C}" text-anchor="middle" textLength="184" lengthAdjust="spacingAndGlyphs">RAVENS</text>`; } };

  // ---------- Tel Aviv: the sabra on the balcony ----------
  out['tel_aviv_sabras_1979.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF', '#FFEA01'], about: 'Tak, tak, tak: the noise of a Tel Aviv summer is matkot, two people on the sand hitting a small hard ball back and forth with wooden paddles. Nahum Gutman painted a game of it on the city’s beach in 1932, and there is no score, only keeping the ball up. The sabra, the prickly pear that gives its name to anyone born in the country, has pads of just the shape of the paddle, so in 1979 the cactus got arms and a paddle of his own. He leans over a balcony of the White City, the thousands of plain, rounded buildings put up mostly in the 1930s, many of them by Jewish architects trained in Europe, some of whom had fled Nazi Germany, and the sun goes down behind him into the sea. The name on the balcony is Tel Aviv in Hebrew: תל אביב.',
    svg: () => { const B = '#1F5FA8', Bl = '#3F86D2', Bd = '#123C70', O = '#E8743B', Od = '#B94E1E', K = '#0B2342', C = '#FFFDF4', Y = '#FFEA01', S = '#D9E3EC';
      const pad = 'M236,68 C300,64 330,120 330,186 C330,260 306,316 286,352 H182 C160,316 140,256 142,186 C144,120 176,70 236,68 Z';
      const sun = 'M58,372 C40,230 130,112 250,112 C370,112 460,230 442,372 Z';
      const fruit = (x, y, a, s = 1) => at(x, y, a, s, p('M-15,8 C-24,-12 -20,-34 -13,-42 H13 C20,-34 24,-12 15,8 Z', O, 7, K) + ln('M-7,-24 v5 M6,-26 v5 M0,-10 v5', Y, 4.5));
      const sp = (x, y) => ln(`M${x},${y + 7} V${y - 7} M${x},${y + 6} L${x - 8},${y - 3} M${x},${y + 6} L${x + 8},${y - 3}`, Y, 3.6);
      const paddle = at(400, 112, 22, 1, p('M-13,58 H13 V112 H-13 Z', '#C98B4C', 8, K) + dot(0, 0, 66, '#F0BD7C', 9, K) + dot(0, 0, 46, 'none', 7, O) + ln('M-52,-14 C-48,-34 -34,-48 -18,-53', C, 6));
      const bal = 'M24,336 C24,326 32,320 42,320 H458 C468,320 476,326 476,336 V404 C476,446 440,452 400,452 H100 C60,452 24,446 24,404 Z';
      const low = 'M54,452 H446 V462 C446,482 424,490 396,490 H104 C76,490 54,482 54,462 Z';
      return edge(bal) + edge(low) + edge('M200,14 H280 V40 H200 Z M420,40 H474 V200 H420 Z')
        + p(sun, Y, 12, K) + clip('ta79', sun, f('M0,232 H500 V400 H0 Z', O) + f('M0,90 H500 V232 H0 Z', Y) + f('M0,206 H500 V218 H0 Z M0,232 H500 V250 H0 Z', '#F6A53A') + ln('M0,276 H500 M0,300 H500', Od, 6))
        + ln('M122,176 L146,164 M126,196 L146,190', K, 7) + dot(96, 192, 22, K, 7, C) + ln('M86,186 C88,180 92,178 96,178', C, 5) + p('M292,230 C310,244 336,246 352,232 C364,220 366,204 362,188 L392,180 C404,214 394,252 366,272 C340,290 308,284 288,268 Z', B, 9, K) + sp(330, 260) + sp(372, 236)
        + fruit(170, 96, -38, .95) + fruit(206, 76, -14, 1.05) + fruit(252, 72, 8, 1.1) + fruit(294, 92, 32, .98)
        + p(pad, B, 10, K) + clip('ta79p', pad, f('M300,60 C312,160 300,280 262,360 H340 V60 Z', Bd) + ln('M160,170 C162,130 180,102 206,90', Bl, 10)) + sp(178, 226) + sp(290, 292) + sp(306, 210) + sp(230, 98) + sp(196, 300) + sp(246, 306) + sp(160, 270) + sp(290, 122)
        + paddle + p('M360,196 C354,180 366,170 380,172 L398,168 C412,168 416,182 410,192 C410,206 398,214 384,212 C372,214 362,208 360,196 Z', B, 8, K) + ln('M372,186 L402,180 M374,199 L402,194', K, 5)
        + p('M178,150 C190,134 216,138 220,160 C222,184 188,190 180,170 Z', C, 7, K) + p('M240,158 C244,136 272,134 282,150 C290,172 246,190 240,158 Z', C, 7, K) + dot(206, 160, 8, K) + dot(264, 157, 8, K) + dot(209, 156, 3, C) + dot(267, 153, 3, C)
        + ln('M172,134 C186,120 206,120 218,130 M242,128 C256,116 276,118 288,130', K, 9)
        + p('M224,166 C236,162 246,170 244,182 C240,194 222,192 220,182 Z', Bl, 6, K)
        + p('M178,206 C204,220 252,218 284,200 C284,240 258,262 230,262 C202,262 182,240 178,206 Z', K, 7, K) + f('M186,212 C210,222 250,220 276,208 L274,222 C250,232 212,232 188,224 Z', C) + f('M206,250 C214,236 246,234 256,248 C246,258 218,260 206,250 Z', O)
        + p(low, S, 9, K) + ln('M70,470 H430', '#93A9BE', 7)
        + p(bal, C, 10, K) + clip('ta79b', bal, f('M0,310 H500 V336 H0 Z', B) + f('M440,336 H500 V460 H400 C430,440 440,400 440,336 Z', S)) + ln('M30,338 H470', K, 6)
        + p('M96,322 C88,300 104,288 124,290 C146,290 160,300 158,322 C158,340 142,344 134,338 C126,346 114,344 110,336 C100,336 96,332 96,322 Z', B, 8, K) + ln('M112,336 V320 M134,338 V320', K, 5)
        + `<text x="250" y="426" ${SANS} font-size="92" fill="${B}" text-anchor="middle" textLength="350" lengthAdjust="spacingAndGlyphs">תל אביב</text>`
        ; } };

  return out;
};
