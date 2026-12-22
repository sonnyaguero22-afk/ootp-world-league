// 1990: Seattle, São Paulo, Dubai, Marseille and Sevilla redrawn, five different ideas: raised paddles, a cat on a
// building, a dagger that is a bird, an insect on a football shield and a fan cut from an orange. Each has an outline of
// its own; `data-edge` marks what the renderer trims to.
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
  const pt = (cx, cy, r, deg) => polar(cx, cy, r, deg).map(n1).join(',');
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;

  const B9 = ' font-weight="900"';

  // ---------- Seattle: paddles up ----------
  out['seattle_mariners_1990.png'] = { colors: ['#0C2C56', '#005C5C'],
    about: 'A cedar canoe with its paddles raised. In July 1989, for the hundredth birthday of Washington State, Emmett Oliver of the Quinault Nation organized the Paddle to Seattle. Tribes from Puget Sound and the coast restored old canoes or carved new ones from red cedar, and on July 21 they came in together at Golden Gardens, lifting their paddles as they passed. Out of it grew the Canoe Journey, which is still paddled nearly every summer. The club\'s badges had shown a ferry, a racing boat and what swims under them. In 1990 it put the first boats on the Sound at the top, with its name along the hull.',
    svg: () => { const N = '#0C2C56', ND = '#071C3A', NL = '#2C5C98', T = '#005C5C', TL = '#1C9A94', TH = '#7FD6CC', K = '#06152B', W = '#FFFFFF', C = '#B5673A', CD = '#7E4122', CL = '#E0986A', FN = "'Berlin Sans FB', sans-serif";
      const BL = 'M0,-318 C34,-268 44,-214 15,-158 L8,-146 V0 H-8 V-146 L-15,-158 C-44,-214 -34,-268 0,-318 Z';
      const A = [[92, -13], [164, -7], [234, -1], [304, 4], [372, 8]], Y = 346;
      const paddle = ([X, a], i) => { const f = i % 2 ? N : T, l = f === T ? TL : NL, d = f === T ? '#003F40' : ND, id = 'se90' + i;
        return at(X, Y, a, 1, p(BL, C, 9, K) + ln('M-3,-140 V-20', CL, 4) + clip(id, BL, p('M-60,-330 H60 V-170 Q0,-140 -60,-170 Z', f) + p('M0,-330 H60 V-150 H0 Z', d) + p('M-60,-172 Q0,-142 60,-172 V-158 Q0,-128 -60,-158 Z', W)
          // circle, crescents and wedges
          + p('M-21,-262 Q0,-282 21,-262 Q0,-266 -21,-262 Z', TH) + p('M-27,-240 Q0,-262 27,-240 Q0,-245 -27,-240 Z', l) + p('M-28,-216 Q0,-238 28,-216 Q0,-221 -28,-216 Z', l) + p('M0,-306 L8,-286 Q0,-281 -8,-286 Z', W))
          + ln(BL, K, 7)); };
      const HULL = 'M20,252 C50,300 140,318 250,318 C340,318 388,296 390,258 C404,236 406,214 402,190 L386,150 L428,162 C462,158 500,164 532,182 C538,190 536,198 530,202 L486,208 L526,214 C524,226 510,232 484,234 C482,330 420,432 250,432 C90,432 26,352 20,252 Z';
      const SEA = 'M14,404 C40,384 62,386 82,402 C104,420 128,428 150,414 C172,430 200,440 226,428 C244,440 262,440 280,428 C304,440 330,430 350,414 C374,428 398,420 420,402 C440,386 464,384 488,404 C482,470 380,494 250,494 C120,494 20,470 14,404 Z';
      const all = (c, w) => A.map(([X, a]) => at(X, Y, a, 1, p(BL, c, w, c))).join('') + p(HULL, c, w, c) + p(SEA, c, w, c);
      return box(-8, 0, 562, 514) + all(K, 38) + all(W, 24) + A.map(paddle).join('')
        + p(HULL, N, 9, K) + clip('se90h', HULL, p('M20,252 C50,300 140,318 250,318 C340,318 388,296 390,258 L380,140 L550,160 L540,240 L484,236 C446,320 360,338 250,338 C130,338 40,310 14,262 Z', C) + ln('M24,262 C60,306 144,322 250,322 C346,322 392,300 414,254', CL, 6) + p('M20,330 C90,420 170,414 250,414 C380,414 440,370 468,280 L500,450 H0 Z', ND)
          + ln('M20,268 C54,320 140,340 250,340 C362,340 436,322 464,246', K, 5) + ln('M24,284 C60,332 144,349 250,349 C366,349 436,334 460,268', TL, 5))
        // the carved head of the prow
        + ln(HULL, K, 9) + ln('M468,209 H526', K, 7) + p('M494,206 L500,196 L507,205 Z M511,203 L516,195 L521,201 Z', W, 3, K) + p('M424,190 Q444,166 468,186 Q446,202 424,190 Z', W, 5, K) + dot(448,184,6.5,K) + ln('M420,176 C434,164 454,164 470,174', K, 5) + p('M518,176 L532,186 L514,188 Z', K) + p('M398,160 L420,168 L410,182 Z', TL, 4, K) + ln('M424,210 C426,232 420,250 408,264 M444,216 C446,238 440,258 428,276', TL, 7)
        + path('se90t', 'M52,378 Q250,434 450,366') + `<g transform="translate(0 6)">${on('se90t', 74, K, FN, 'MARINERS', 334, B9 + halo(K, 14))}</g>` + on('se90t', 74, W, FN, 'MARINERS', 334, B9 + halo(K, 10))
        + p(SEA, T, 9, K) + clip('se90s', SEA, p('M10,440 Q250,500 490,440 V500 H10 Z', '#004647') + ln('M34,408 C56,398 68,406 84,418 C106,434 130,440 150,430 C174,446 200,452 226,442 C244,452 262,452 280,442 C306,452 330,446 350,430 C376,440 398,434 418,418 C434,406 448,398 468,408', TH, 6))
        + path('se90u', 'M110,466 Q250,486 390,466') + on('se90u', 32, W, FN, 'SEATTLE', 170, B9); } };

  // ---------- São Paulo: the jaguar on the museum ----------
  out['são_paulo_jaguares_1990.png'] = { colors: ['#B50514', '#000000'],
    about: 'The big box hanging from a red frame is MASP, the art museum on Avenida Paulista. The architect Lina Bo Bardi hung it from two great concrete beams so that nothing would stand in the 74 meters below, and the open space became the place where São Paulo meets, sells, sings and protests. It opened in November 1968 in bare gray concrete, and leaked. The cure was to seal the beams, and she had them painted red, the color she said she had always wanted. That was in 1990, and the club had worn red since 1871. The jaguar has found the best branch in the city, and the club\'s name is in the windows. In March 1990 Brazil got its first president elected by the people since 1960.',
    svg: () => { const R = '#B50514', RD = '#7A0310', RL = '#E8323C', K = '#120A0A', W = '#FFFFFF', G = '#EDA436', GD = '#C27420', GL = '#FFD27A', CR = '#FFF1D6', GR = '#8FA3AE', GRL = '#D5E2E8', FN = "'Bahnschrift Condensed', Bahnschrift, 'Franklin Gothic Heavy', sans-serif";
      const FR = 'M26,232 H474 V478 H414 V398 H86 V478 H26 Z', TAIL = 'M104,142 C70,140 40,166 40,214 C40,262 60,280 58,312 C57,330 40,334 36,322';
      const BODY = 'M92,150 C96,108 140,92 190,100 C230,104 262,84 306,74 C330,68 350,74 364,84 C376,60 392,52 412,54 C440,58 456,78 464,98 L484,110 C494,118 492,134 482,140 C474,156 452,166 426,166 C406,170 388,178 376,190 C350,206 300,200 268,190 C230,196 190,196 160,190 C120,200 88,190 92,150 Z';
      const FF = 'M330,170 C352,186 384,190 404,204 C424,206 440,212 442,230 L396,234 C366,232 334,222 316,196 Z', FH = 'M170,170 C190,188 206,198 218,206 C236,206 248,214 248,232 H204 C184,226 158,206 150,186 Z';
      const NF = 'M276,120 C312,110 344,130 340,166 C338,188 330,196 330,204 C348,206 358,214 358,232 H296 C286,214 276,196 270,176 Z', NH = 'M98,132 C130,112 176,124 180,160 C182,186 150,190 142,204 C160,206 170,214 170,232 H108 C100,214 116,196 104,182 C94,168 90,146 98,132 Z';
      const EAR = 'M372,78 C364,52 376,36 392,38 C406,40 414,54 412,70 Z';
      const cat = (c, w) => [BODY, FF, FH, NF, NH, EAR].map(d => p(d, c, w, c)).join('') + ln(TAIL, c, 26 + w);
      const ros = (x, y, s = 1, a = 0) => at(x, y, a, s, ln('M-11,-3 C-10,-11 -2,-13 3,-11 M9,-6 C13,0 11,7 7,10 M-1,12 C-8,12 -12,7 -12,3', K, 6.5) + dot(0, 0, 4.5, GD));
      const all = (c, w) => p(FR, c, w, c) + cat(c, w);
      return box(-2, 14, 510, 488) + all(K, 36) + all(W, 22)
        // the museum
        + p('M86,392 H414 V478 H86 Z', '#2A1214') + p('M100,440 H400 L414,478 H86 Z', '#4A2A2C') 
        + p('M60,268 H440 V392 H60 Z', K, 8, K) + range(9, i => p(`M${72 + i * 40},276 h36 v112 h-36 Z`, i % 2 ? '#3A2426' : '#2C191B'))
        + p('M26,232 H474 V478 H414 V268 H86 V478 H26 Z', R, 9, K) + p('M414,268 H434 V474 H418 Z M30,268 H50 V474 H30 Z', RD) + p('M90,256 H410 V268 H90 Z', RD) + ln('M36,241 H464', RL, 6) + ln('M76,280 V470 M464,262 V470', RL, 5)
        + p('M70,376 H430 V402 H70 Z', R, 8, K) + ln('M80,384 H420', RL, 4)
        + text(250, 362, 104, K, FN, 'JAGUARES', fit(306) + ' font-weight="bold"' + halo(K, 14)) + text(250, 362, 104, W, FN, 'JAGUARES', fit(306) + ' font-weight="bold"')
        + text(250, 452, 42, W, FN, 'S&#195;O PAULO', fit(220) + ' font-weight="bold"')
        // the cat: far legs, body, near legs
        + p('M150,190 H350 V226 H150 Z', K) + ln(TAIL, K, 34) + ln(TAIL, G, 20) + ln('M50,190 C44,208 44,224 46,236 M58,268 C64,282 66,296 65,308', GL, 4)
        + range(5, i => { const q = [[82, 150, 60], [52, 178, 20], [42, 216, 0], [52, 256, -20], [59, 292, 0]][i]; return at(q[0], q[1], q[2], 1, ln('M-9,0 H9', K, 7)); }) + ln('M57,312 C56,328 42,332 37,322', K, 19)
        + p(FF, GD, 8, K) + p(FH, GD, 8, K) + p(BODY, G, 9, K) + p(EAR, G, 8, K) + p('M380,68 C376,54 384,46 391,48 C400,50 403,58 402,66 Z', K)
        + clip('sp90', BODY, p('M80,176 C160,170 210,172 262,176 C320,186 366,176 380,160 C400,150 440,150 490,128 V210 H80 Z', CR) + ln('M130,110 C150,104 176,106 200,110 C240,110 270,92 308,83', GL, 7) + p('M420,122 C440,112 462,112 494,108 V170 H420 C412,150 412,132 420,122 Z', CR))
        + [[208, 126], [244, 122, 1.05, 30], [212, 158, .9, 60], [244, 160, .85], [356, 116, .9, 20], [366, 146, .75, 70], [262, 98, .7, 10], [160, 112, .75]].map(q => ros(...q)).join('')
        + ln(BODY, K, 9)
        + p(NH, G, 0) + ln('M102,134 C130,112 176,124 180,160 C182,186 150,190 142,204 C160,206 170,214 170,232 H108 C100,214 116,196 104,182', K, 8) + p(NF, G, 0) + ln('M280,122 C312,110 344,130 340,166 C338,188 330,196 330,204 C348,206 358,214 358,232 H296 C286,214 276,196 270,176', K, 8)
        + [[124, 150, .95], [152, 154, .85, 50], [128, 182, .65], [300, 142, .95, 20], [312, 174, .75, 60]].map(q => ros(...q)).join('') + ln('M126,222 V230 M142,222 V230 M314,222 V230 M331,222 V230', K, 4)
        // the face
        + p('M432,92 L456,100 C450,110 438,110 430,104 Z', '#F6E94A', 5, K) + dot(446, 102, 4, K) + ln('M424,88 L456,96', K, 7) + p('M470,103 L488,113 C490,120 484,124 478,122 Z', K) + ln('M478,124 C476,134 460,142 440,140', K, 6) + p('M462,140 L466,152 L454,142 Z', W, 3, K)
        + dot(440, 126, 2.8, K) + dot(450, 129, 2.8, K) + dot(446, 120, 2.8, K) + ln('M396,92 L406,86 M394,108 L406,106 M400,126 L410,122 M404,146 L414,142', K, 7) + ln('M412,64 C426,66 436,74 442,82', GL, 5); } };

  // ---------- Dubai: the khanjar with a falcon's head ----------
  out['dubai_falcons_1990.png'] = { colors: ['#233F94', '#D8C18D'],
    about: 'The khanjar is the curved dagger that men of the Gulf wore in the front of the belt, in a sheath covered with worked silver. Emiratis put it on for weddings and ceremonies, and one of the earliest films of it shows the ruler of Dubai, Sheikh Saeed bin Maktoum, wearing his in 1937. A real one has a plain hilt of horn, ivory or wood. This one has a falcon\'s head, so that the sheath below becomes the bird\'s body and its tail, on a round badge as clubs in the Gulf wear. The name is in Arabic (دبي) and English. That August Iraq invaded Kuwait, and the Emirates joined the coalition that drove it out.',
    svg: () => { const N = '#233F94', ND = '#14265E', NL = '#5B7BD8', K = '#0B1533', W = '#FFFFFF', S = '#D8C18D', SD = '#A5873F', SL = '#F4E7C2', CR = '#FFFBEF', O = '#F2A51E', FN = "'Copperplate Gothic', serif", cx = 256, cy = 280;
      const HEAD = 'M154,214 C150,186 150,170 142,154 C130,150 116,150 104,144 C92,148 84,160 82,172 C70,156 68,132 82,114 C88,104 96,98 104,94 C112,54 150,24 196,28 C246,32 274,72 270,122 C268,158 254,184 252,214 Z';
      const SH = 'M150,224 H256 C258,276 272,306 316,322 C358,336 398,322 432,286 C446,272 462,282 458,300 C444,372 384,424 304,420 C206,414 150,340 150,224 Z';
      const COL = 'M138,204 H268 V250 H138 Z';
      const T = s => at(215 - .86 * 215, 134 - .86 * 150, 0, .86, s), all = (c, w) => T(p(HEAD, c, w, c) + p(SH, c, w, c) + p(COL, c, w, c));
      const disc = (r, f, w = 0, s = 'none') => dot(cx, cy, r, f, w, s);
      // points down the middle of the sheath, for the bands
      const band = (a, b, c, w) => ln(`M${a} L${b}`, c, w);
      return box(20, 0, 472, 516) + disc(233, K) + all(K, 36) + disc(226, W) + all(W, 22) + disc(218, K) + disc(210, S) + disc(200, K) + disc(195, N) + disc(163, K) + disc(158, SL)
        + range(36, i => at(...polar(cx, cy, 205, i * 10), 0, 1, dot(0, 0, 2.6, SD)))
        + clip('du90d', `M${cx - 158},${cy} a158,158 0 1 0 316,0 a158,158 0 1 0 -316,0 Z`, range(9, i => range(9, j => at(cx - 160 + i * 40, cy - 160 + j * 40, 0, 1, p('M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5 Z', '#E6D3A2')))))
        + text(331, 210, 90, N, 'Dubai, Tahoma, sans-serif', '&#1583;&#1576;&#1610;', ' font-weight="bold" direction="rtl"' + halo(N, 2))
        + path('du90a', `M${pt(cx, cy, 188, 146)} A188,188 0 0 0 ${pt(cx, cy, 188, 34)}`)
        + all(K, 34) + all(W, 21)
        // the sheath
        + T(p(SH, S, 8, K) + clip('du90s', SH, p('M150,250 C160,350 220,400 310,400 C380,400 430,360 460,290 V440 H140 Z', SD) + ln('M242,250 C246,300 270,334 318,346 C360,354 400,344 436,308', SL, 9)
          + range(11, i => range(3, j => { const t = i / 10, a = 180 - t * 118, r = 62 + j * 25, [x, y] = polar(318, 262, r + 12, a); return at(x, y, a, 1, p('M0,-10 L10,0 L0,10 L-10,0 Z', N, 4, K) + dot(0, 0, 3, SL)); }))
          + p('M140,250 H262 V268 H140 Z', K) + p('M140,252 H262 V262 H140 Z', SL)
          + band('300,330', '270,430', K, 30) + band('300,330', '270,430', SL, 20) + band('300,330', '270,430', N, 6) + band('390,326', '424,410', K, 26) + band('390,326', '424,410', SL, 17) + band('390,326', '424,410', N, 5) + p('M424,280 L470,320 L480,260 Z', SL)) + ln(SH, K, 8) + ln('M418,310 L452,328', K, 6)
        // collar with its rings
        + dot(134, 240, 14, 'none', 14, K) + dot(134, 240, 14, 'none', 6, SL) + dot(272, 240, 14, 'none', 14, K) + dot(272, 240, 14, 'none', 6, SL)
        + p(COL, SL, 8, K) + p('M142,232 H264 V246 H142 Z', S) + range(7, i => dot(151 + i * 17.3, 218, 5.5, N, 3, K)) + ln('M142,230 H264', K, 4)
        // the falcon
        + p(HEAD, CR, 9, K) + clip('du90h', HEAD, p('M96,100 C120,20 200,10 250,50 C290,90 280,180 262,220 H214 C226,180 216,150 196,140 C180,132 176,110 160,104 C140,98 120,104 104,96 Z', N) + p('M230,40 C290,80 280,180 262,220 H240 C254,160 254,90 230,40 Z', ND) + ln('M126,76 C146,46 180,38 212,46', NL, 8)
          + p('M156,112 C158,134 162,154 174,176 C186,160 186,136 176,118 Z', N) + p('M176,186 l9,-9 l9,9 l-9,14 Z M196,166 l8,-8 l8,8 l-8,13 Z M158,196 l8,-8 l8,8 l-8,13 Z M194,204 l8,-8 l8,8 l-8,13 Z', S)
          + p('M60,190 V100 L104,90 C116,104 118,126 112,152 L84,180 Z', '#6E7FA8') + p('M70,190 V130 C84,142 100,146 112,142 L104,160 Z', '#3C4C7C') + p('M100,92 C116,96 122,110 118,124 C110,124 102,118 96,108 Z', O))
        + ln(HEAD, K, 9) + ln('M112,144 C118,140 124,138 131,138', K, 5) + dot(148, 103, 15.5, O, 6, K) + dot(146, 103, 7.5, K) + dot(143, 100, 2.6, W) + ln('M122,86 C136,78 156,80 170,92', K, 7) + dot(106, 108, 2.6, K))
        + on('du90a', 29, W, FN, 'DUBAI FALCONS', 326, B9); } };

  // ---------- Marseille: the cicada with the skull on its back ----------
  out['marseille_corsairs_1990.png'] = { colors: ['#005087', '#ED2024'],
    about: 'The cicada, la cigale, is the sound of summer in Provence and its lucky charm. In 1895 a tile company in Marseille wanted something of the country to give its customers, and Louis Sicard, a potter in nearby Aubagne, made it a cicada in glazed earthenware. Houses all over the south have had one on the wall ever since. The 1990 crest sets one on a football shield, its wings wider than the shield, over the cross of the city\'s arms. The marks on its back are the club\'s own: the skull of the corsairs, off the badge since 1949.',
    svg: () => { const B = '#005087', BD = '#003459', BL = '#2C86C4', BP = '#BFE0F4', R = '#ED2024', RD = '#A80F16', RL = '#FF6A63', K = '#071A2B', W = '#FFFFFF', CR = '#F4F9FC', FN = "'Bernard MT Condensed', serif";
      const SHD = 'M62,40 C120,56 190,50 250,26 C310,50 380,56 438,40 C450,130 448,240 428,320 C404,400 330,452 250,492 C170,452 96,400 72,320 C52,240 50,130 62,40 Z';
      const WING = 'M206,212 C160,214 116,240 84,294 C52,348 34,416 44,452 C52,476 88,468 124,438 C172,398 212,330 226,262 Z', HW = 'M222,284 C200,320 176,366 172,404 C172,430 188,434 204,420 C226,398 240,350 242,300 Z';
      const ABD = 'M202,284 H298 C308,340 296,400 268,434 Q250,452 232,434 C204,400 192,340 202,284 Z', TH = 'M182,196 C196,186 304,186 318,196 C326,230 318,276 296,300 C276,314 224,314 204,300 C182,276 174,230 182,196 Z';
      const HD = 'M170,176 C168,150 200,136 250,134 C300,136 332,150 330,176 C330,196 310,206 250,206 C190,206 170,196 170,176 Z';
      const bug = (c, w) => both(p(WING, c, w, c) + p(HW, c, w, c) + dot(170, 166, 16 + w / 2, c)) + [ABD, TH, HD].map(d => p(d, c, w, c)).join('');
      const veins = ln('M210,226 C150,250 92,330 66,446 M218,244 C178,300 124,376 84,444 M160,232 L166,262 L118,290 L124,326 M166,262 L186,290 L152,340 M118,290 L88,312 M124,326 L84,372 M124,326 L152,340 L104,400 M152,340 L166,372 M84,372 L60,392 M84,372 L104,400 L122,424', K, 5);
      return box(24, 10, 452, 498) + p(SHD, K, 34, K) + bug(K, 34) + p(SHD, W, 21, W) + bug(W, 21)
        + p(SHD, B, 9, K) + clip('ma90', SHD, p('M250,0 H460 V500 H250 Z', '#00467A') + p('M222,100 H278 V500 H222 Z M40,150 H460 V206 H40 Z', BL) + p('M40,20 H460 V118 H40 Z', R) + p('M40,96 H460 V118 H40 Z', RD) + ln('M40,122 H460', K, 7) + ln('M40,130 H460', W, 6)) + ln(SHD, K, 9)
        + path('ma90t', 'M76,104 Q250,96 424,104') + `<g transform="translate(0 4)">${on('ma90t', 60, K, FN, 'MARSEILLE', 312, halo(K, 9))}</g>` + on('ma90t', 60, W, FN, 'MARSEILLE', 312, halo(K, 6))
        + bug(K, 32) + bug(W, 20)
        + both(p(HW, BP, 7, K) + ln('M230,296 L190,416 M206,322 L216,356', K, 4))
        // the abdomen in rings
        + p(ABD, R, 8, K) + clip('ma90a', ABD, p('M250,270 H320 V470 H250 Z', RD) + range(6, i => ln(`M190,${312 + i * 24} Q250,${336 + i * 24} 310,${312 + i * 24}`, K, 5)) + range(6, i => ln(`M${212 + i * 4},${322 + i * 24} q14,9 26,10`, RL, 4))) + ln(ABD, K, 8)
        + both(clip('ma90w' , WING, p(WING, CR) + p('M40,470 C70,400 150,330 232,240 L240,490 H40 Z', BP) + p('M206,212 C160,214 116,240 84,294 C52,348 34,416 44,452 L58,448 C52,410 70,350 98,302 C126,256 164,232 208,226 Z', BL)) + veins + ln(WING, K, 8))
        + p(TH, B, 8, K) + clip('ma90h', TH, p('M250,180 H330 V320 H250 Z', BD) + ln('M192,204 C186,236 192,264 206,286', BL, 7))
        // the skull
        + p('M250,206 C216,206 204,226 206,246 C207,258 214,264 222,268 V284 C222,292 278,292 278,284 V268 C286,264 293,258 294,246 C296,226 284,206 250,206 Z', W, 6, K) + both(p('M218,240 C220,230 238,230 242,240 C242,252 226,258 219,252 C216,249 217,244 218,240 Z', K)) + p('M250,254 L256,265 H244 Z', K) + ln('M238,275 V286 M250,275 V287 M262,275 V286', K, 4)
        + p(HD, B, 8, K) + p('M182,164 C200,150 226,146 250,146 C274,146 300,150 318,164 C296,158 204,158 182,164 Z', BL) + ln('M236,162 V196 M264,162 V196 M208,170 L202,190 M292,170 L298,190', BD, 5)
        + range(3, i => dot(250 + (i - 1) * 14, i % 2 ? 166 : 178, 5, R, 3, K))
        + both(dot(170, 166, 16, R, 7, K) + dot(165, 161, 5, RL)); } };

  // ---------- Sevilla: the orange opened like a fan ----------
  out['sevilla_naranjas_1990.png'] = { colors: ['#F28C00', '#1E6B3A'],
    about: 'A fan, an abanico, opened as wide as it goes, and every fold is a segment of a Seville orange. In spring the streets smell of orange blossom, the azahar, and at the Feria the fans come out. Here the blossom holds the ribs together. Under it the crest is the flag of Andalusia, green, white and green, which the regionalists around Blas Infante took up in 1918 and which has been official since the early 1980s, when Andalusia got its self-government. The club was dressing for company: the world was due in Seville in April 1992 for the Expo on the island of La Cartuja.',
    svg: () => { const O = '#F28C00', OD = '#C25E00', OL = '#FFB53A', Y = '#FFDC86', G = '#1E6B3A', GD = '#114626', GL = '#48A25F', K = '#10241A', W = '#FFFFFF', CR = '#FFF6E0', FN = "'Bodoni MT Black', 'Bodoni MT', serif", X = 250, C = 252, n = 9, st = 180 / n;
      const lobe = i => { const a = -180 + i * st, b = a + st; return `L${pt(X, C, 210, a + 1.2)} Q${pt(X, C, 236, a + 3)} ${pt(X, C, 234, a + st / 2)} Q${pt(X, C, 236, b - 3)} ${pt(X, C, 210, b - 1.2)} `; };
      const FAN = `M${X},${C} ` + range(n, lobe) + 'Z';
      const SHD = 'M20,250 H480 V330 C474,410 370,452 250,500 C130,452 26,410 20,330 Z';
      const seg = i => { const a = -180 + i * st + 2.6, b = a + st - 5.2, m = (a + b) / 2; return `M${pt(X, C, 58, m)} L${pt(X, C, 182, a)} Q${pt(X, C, 200, m)} ${pt(X, C, 182, b)} Z`; };
      const all = (c, w) => p(FAN, c, w, c) + p(SHD, c, w, c);
      const petal = a => at(X, C, a, .84, p('M0,-6 C-24,-22 -20,-54 0,-62 C20,-54 24,-22 0,-6 Z', W, 6, K) + ln('M0,-18 V-40', '#CFE3D2', 5));
      return box(2, 4, 496, 510) + all(K, 36) + all(W, 22)
        + p(FAN, O, 9, K) + range(n, i => { const m = -180 + (i + .5) * st; return p(`M${pt(X, C, 0, 0)} L${pt(X, C, 205, m)} L${pt(X, C, 206, m + st / 2)} Z`, OD) + ln(`M${pt(X, C, 218, m - 5)} L${pt(X, C, 220, m + 1)}`, Y, 6); })
        + p(`M${pt(X, C, 200, -180)} A200,200 0 0 1 ${pt(X, C, 200, 0)} Z`, CR, 6, K)
        + range(n, i => { const m = -180 + (i + .5) * st, d = seg(i), id = 'sv90' + i; return p(d, O, 9, O) + clip(id, d, p(`M${pt(X, C, 40, m)} L${pt(X, C, 210, m)} L${pt(X, C, 210, m + st / 2)} Z`, '#DD7400')) + [[-4.6, 118, 168], [0, 92, 140], [4.4, 126, 172], [-1, 156, 180], [2.6, 100, 116]].map(([o, r, s]) => ln(`M${pt(X, C, r, m + o)} L${pt(X, C, s, m + o * .95)}`, r < 110 ? OL : Y, 5)).join(''); })
        + range(n - 1, i => ln(`M${X},${C} L${pt(X, C, 208, -180 + (i + 1) * st)}`, K, 3.5)) + ln(FAN, K, 9)
        // the flag shield
        + p(SHD, G, 9, K) + clip('sv90s', SHD, p('M250,240 H490 V510 H250 Z', '#185A30') + p('M0,290 H500 V390 H0 Z', W, 8, K) + p('M0,374 H500 V386 H0 Z', '#DDE8DC') + ln('M20,262 H480', GL, 6)) + ln(SHD, K, 9)
        + text(250, 367, 84, G, FN, 'SEVILLA', fit(404) + halo(G, 1)) 
        + path('sv90t', 'M96,424 H404') + text(250, 428, 34, OL, FN, 'NARANJAS', fit(196)) + text(250, 460, 24, W, FN, '1871', ' letter-spacing="2"')
        // the blossom at the pivot
        + range(5, i => at(X, C, i * 72 + 36, .84, p('M0,-10 C-9,-30 -6,-52 0,-60 C6,-52 9,-30 0,-10 Z', GL, 6, K))) + range(5, i => petal(i * 72)) + range(8, i => dot(...polar(X, C, 12, i * 45), 4.5, OL, 2.5, K)) + dot(X, C, 7, Y, 4, K); } };

  return out;
};
