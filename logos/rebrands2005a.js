// 2005: Panama City (a howler monkey swinging from the club's name on a lock gate beam), Monterrey (a monarch butterfly whose
// wing cells spell the name) and Tokyo (a swallow that is a T). `data-edge` marks what the renderer trims to.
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
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const both = (s, cx) => s + g(`translate(${2 * cx} 0) scale(-1 1)`, s);
  const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  // ---------- Panama City: the loudest thing on the lake ----------
  out['panama_city_canaleros_2005.png'] = { colors: ['#008253', '#F2B632'],
    about: "A howler monkey hangs from a riveted steel beam, like the ones in the gates of the canal's locks, and roars. The canal gave him his home. When the Chagres River was dammed to float the ships across Panama, the valley behind the dam became Gatun Lake and the hilltops became islands. The largest, Barro Colorado, has been a nature reserve since 1923, and scientists have studied its howlers for generations. These are mantled howlers, named for the fringe of long gold hair down their sides, which happens to be the club's gold. At noon on December 31, 1999 the United States handed the canal over, and everything along it, the noise included, was Panama's. After a ship, a train, a mule, a propeller, a bus and a digger, this is the first Canaleros badge with an animal on it.",
    svg: () => { const G = '#008253', GL = '#2FB383', GD = '#00573A', K = '#0B1F18', F = '#2B211B', F2 = '#4A382C', F3 = '#6E543F', Y = '#F2B632', YL = '#FFDC82', YD = '#B87B12', SK = '#54453B', SL = '#7C6857', W = '#FFFFFF', S = '#D8E6DF', FN = 'Rockwell Extra Bold, Rockwell';
      const BEAM = 'M-52,42 H652 V156 H-52 Z';
      const TAB = 'M190,-14 H410 L426,44 H174 Z';
      const ARM = 'M214,470 C150,452 118,390 112,310 C108,250 112,210 104,150 L14,150 C10,220 6,290 18,366 C34,470 88,560 190,590 Z';
      const MAN = 'M214,440 C166,470 128,520 104,584 C100,600 108,604 120,598 C108,624 110,640 120,640 C130,640 138,632 144,624 C138,650 142,668 154,668 C166,668 172,656 178,644 C178,668 186,684 198,682 C210,680 214,664 218,652 C222,676 232,690 244,686 C254,682 256,668 258,656 C266,680 280,692 300,692 V440 Z';
      const HEAD = 'M300,176 C330,170 356,176 372,190 L380,178 L392,200 L410,196 L414,222 L432,228 L430,252 L448,268 L440,290 L458,312 L446,334 L462,360 L446,378 L458,408 L438,422 L446,452 L422,462 L424,492 L398,498 L394,530 L366,530 L354,560 L330,550 L300,580 Z';
      const FACE = 'M300,232 C336,216 384,232 394,276 C400,310 388,332 392,366 C400,430 370,506 300,512 Z';
      const MO = 'M300,372 C340,372 366,394 366,430 C366,470 338,494 300,494 C262,494 234,470 234,430 C234,394 260,372 300,372 Z';
      const HAND = range(4, i => { const x = 14 + i * 25; return p(`M${x},104 C${x},88 ${x + 23},88 ${x + 23},104 V158 C${x + 23},172 ${x},172 ${x},158 Z`, SK, 7, K) + ln(`M${x + 8},108 V130`, SL, 6); });
      const HANDS = 'M10,100 C10,84 118,84 118,100 V166 H10 Z';
      const sil = (c, w) => p(BEAM, c, w, c) + p(TAB, c, w, c) + both(p(ARM, c, w, c) + p(MAN, c, w, c) + p(HEAD, c, w, c) + p(HANDS, c, w, c), 300);
      const riv = (x, y) => dot(x, y, 6.5, GL, 4, K);
      const tuft = (x, y, a, k, c) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p('M-13,0 C-14,16 -8,32 8,46 C16,30 18,14 12,0 C6,8 -6,8 -13,0 Z', c));
      return `<defs>${lin('pcb', [[0, GL], [.22, G], [.8, G], [1, GD]])}${lin('pcm', [[0, YL], [.45, Y], [1, YD]])}${lin('pct', [[0, W], [.55, W], [1, S]])}</defs>` + box(-74, -36, 748, 750)
        + sil(K, 46) + sil(W, 32) + sil(K, 14)
        // body with its gold mantle
        + p('M220,430 H380 V650 H220 Z', 'url(#pcm)') + both(p(MAN, 'url(#pcm)', 9, K) + clip('pcn', MAN, range(9, i => ln(`M${262 - i * 9},${480 + i * 3} C${240 - i * 11},${540} ${240 - i * 14},${590 - i * 2} ${246 - i * 16},${668 - i * 11}`, i % 2 ? YL : YD, 6))) + p('M300,470 H244 C222,520 222,580 240,640 C250,630 252,622 254,612 C258,640 266,664 278,676 C284,664 284,654 286,642 L300,692 Z', F) + ln('M262,560 C262,590 268,616 276,634 M288,570 C286,600 288,620 292,640', F3, 6), 300)
        // arms
        + both(p(ARM, F, 9, K) + clip('pca', ARM, p('M10,140 H44 C34,240 34,340 62,420 C82,480 120,530 170,560 L140,590 C60,560 0,440 0,300 Z', F2) + [[52, 200, 0], [40, 260, 0], [60, 320, -8], [54, 380, -14], [86, 430, -26], [110, 490, -36], [84, 250, 0], [90, 350, -10]].map(([x, y, a]) => tuft(x, y, a, .9, F3)).join('')), 300)
        // the beam
        + p(TAB, GD, 9, K) + text(300, 32, 41, YL, FN, 'PANAMÁ', fit(176))
        + p(BEAM, 'url(#pcb)', 9, K) + p('M-48,60 H648 V70 H-48 Z', GL) + p('M-48,130 H648 V138 H-48 Z', GD) + [-30, 134, 466, 630].map((x, i) => i % 3 ? '' : riv(x, 82) + riv(x, 117)).join('')
        + text(300, 134, 84, K, FN, 'CANALEROS', fit(350) + halo(K, 14)) + text(300, 134, 84, 'url(#pct)', FN, 'CANALEROS', fit(350))
        + both(HAND, 300)
        // head
        + p(HEAD + ' ', F, 0) + both(p(HEAD, F, 9, K), 300) + p('M290,190 H310 V560 H290 Z', F)
        + both([[330, 190, -160], [362, 208, -145], [392, 238, -125], [412, 276, -105], [420, 318, -92], [424, 362, -84], [418, 408, -72], [404, 452, -56], [380, 492, -40], [350, 518, -20], [318, 530, -6]].map(([x, y, a], i) => tuft(x, y, a, i % 2 ? .75 : .95, i % 2 ? '#5A4433' : F2)).join(''), 300)
        + both(p(FACE, SK, 0), 300) + both(ln('M300,232 C336,216 384,232 394,276 C400,310 388,332 392,366 C400,430 370,506 300,512', K, 8), 300)
        + both(p('M308,240 C336,228 372,238 382,272 C362,254 336,252 312,262 Z', SL) + p('M376,380 C384,430 362,484 320,498 C350,474 368,440 366,400 Z', SL)
          // brow and eye
          + p('M318,292 C336,276 368,278 382,300 C372,318 338,320 318,292 Z', Y, 7, K) + dot(348, 298, 10, K) + dot(344, 294, 3.6, W)
          + p('M308,284 C330,254 372,252 394,280 L388,296 C368,278 340,278 316,296 Z', F, 6, K), 300)
        // muzzle
        + p('M300,300 C320,300 326,322 344,340 C360,356 372,372 372,392 H228 C228,372 240,356 256,340 C274,322 280,300 300,300 Z', SL) + p('M300,300 C310,300 314,312 318,324 H282 C286,312 290,300 300,300 Z', SK)
        + both(p('M304,342 C314,326 338,332 336,350 C330,360 310,360 304,342 Z', K), 300)
        + p(MO, '#7E1B22', 10, K) + clip('pco', MO, p('M240,500 C250,440 350,440 360,500 Z', '#D9515A') + ln('M300,456 V490', '#A8323B', 6) + p('M230,370 H370 V398 C340,390 260,390 230,398 Z', W, 5, K) + both(p('M324,384 H352 L342,434 Z', W, 6, K) + p('M330,500 L340,464 L356,486 Z', W, 6, K) + ln('M312,380 V394', K, 4), 300)) + p(MO, 'none', 9, K); } };

  // ---------- Monterrey: a name in the wings ----------
  // block letters on a unit square, bent to fit the wing
  const L = {
    S: [[[0, .2], [.2, 0], [.8, 0], [1, .2], [1, .36], [.68, .36], [.68, .25], [.32, .25], [.32, .385], [.8, .385], [1, .55], [1, .8], [.8, 1], [.2, 1], [0, .8], [0, .64], [.32, .64], [.32, .75], [.68, .75], [.68, .615], [.2, .615], [0, .45]]],
    U: [[[0, 0], [.33, 0], [.33, .75], [.67, .75], [.67, 0], [1, 0], [1, .8], [.8, 1], [.2, 1], [0, .8]]],
    L: [[[0, 0], [.36, 0], [.36, .75], [1, .75], [1, 1], [0, 1]]],
    T: [[[0, 0], [1, 0], [1, .25], [.68, .25], [.68, 1], [.32, 1], [.32, .25], [0, .25]]],
    A: [[[.2, 0], [.8, 0], [1, .2], [1, 1], [.67, 1], [.67, .72], [.33, .72], [.33, 1], [0, 1], [0, .2]], [[.33, .27], [.33, .49], [.67, .49], [.67, .27]]],
    N: [[[0, 0], [.34, 0], [.68, .5], [.68, 0], [1, 0], [1, 1], [.67, 1], [.32, .5], [.32, 1], [0, 1]]],
    E: [[[0, 0], [1, 0], [1, .24], [.35, .24], [.35, .38], [.85, .38], [.85, .61], [.35, .61], [.35, .76], [1, .76], [1, 1], [0, 1]]] };
  out['monterrey_sultanes_2005.png'] = { colors: ['#155918', '#FFC001'],
    about: "Every October the monarch butterflies come down from the United States and Canada and pass through Monterrey, many of them along the Santa Catarina River, on their way to spend the winter in the mountain forests of Michoacán. A sultan is a monarch, and so is this. The club drew the butterfly in its own green and gold, and the gold cells between the dark veins of the wings are the letters of its name. The feelers curl into the crescent the Sultanes first wore in 1890.",
    svg: () => { const G = '#155918', GL = '#3E8F3C', GM = '#1E7021', GD = '#0C3A10', K = '#06210A', Y = '#FFC001', YL = '#FFE38A', YD = '#CF8A00', W = '#FFFFFF', S = '#DDE8D6', FN = 'Rockwell Extra Bold, Rockwell';
      const FW = 'M366,262 C404,180 540,56 690,34 C728,30 744,54 736,92 C726,150 716,220 672,300 C650,330 610,334 570,332 C500,332 430,330 366,322 Z';
      const HW = 'M364,318 C440,322 560,326 634,320 C664,350 668,410 640,456 C610,506 556,532 506,520 C444,504 392,430 364,340 Z';
      const top = u => 226 - 158 * Math.pow(u, .86), bot = u => 304 + 3 * Math.sin(u * 3);
      const X0 = 403, X1 = 682;
      const xr = (u, v) => X0 + (X1 - X0) * u - 34 * u * v * v;   // the outer edge leans in as it comes down
      const wd = [.2, .225, .235, .25], gap = .03;
      const word = (t, side) => { let u = 0; return [...t].map((_, i) => { const w = wd[i], a = u; u += w + gap; return [a, a + w]; }).map(([a, b], i) => { const ch = side > 0 ? t[i] : t[3 - i];
        return L[ch].map(poly => { const pts = []; poly.forEach((q, k) => { const r = poly[(k + 1) % poly.length]; for (let m = 0; m < 6; m++) { const x = q[0] + (r[0] - q[0]) * m / 6, y = q[1] + (r[1] - q[1]) * m / 6, U = a + (b - a) * (side > 0 ? x : 1 - x), X = xr(U, y), Y0 = top(U) + (bot(U) - top(U)) * y; pts.push(`${n1(side > 0 ? X : 700 - X)},${n1(Y0)}`); } }); return 'M' + pts.join(' L') + ' Z'; }).join(' '); }); };
      const letters = [...word('SULT', -1), ...word('ANES', 1)];
      // hindwing cells fan out from the thorax
      const cell = (a, r0, r1, h, c = 'url(#mtg)') => { const o = [376, 322], P = (r, d) => { const q = (a + d) * Math.PI / 180; return `${n1(o[0] + Math.cos(q) * r)},${n1(o[1] + Math.sin(q) * r)}`; }; return p(`M${P(r0, 0)} L${P(r1 * .84, -h)} Q${P(r1 * 1.06, 0)} ${P(r1 * .84, h)} Z`, c, 0); };
      const cells = [[10, 40, 246, 5], [22, 40, 250, 5], [34, 40, 240, 5], [46, 40, 216, 5], [58, 50, 176, 4.6]];
      const edgeDots = [[720, 66, 6], [722, 96, 6], [716, 128, 6], [709, 160, 6], [700, 192, 6], [689, 224, 6], [676, 256, 6], [660, 286, 6], [648, 346, 6], [652, 374, 6], [648, 402, 6], [638, 430, 6], [622, 456, 6], [600, 478, 6], [574, 494, 6], [545, 503, 6], [516, 502, 6], [488, 490, 6]];
      const BODY = 'M350,196 C372,196 384,212 382,232 C392,252 392,290 382,312 C384,370 374,440 350,486 C326,440 316,370 318,312 C308,290 308,252 318,232 C316,212 328,196 350,196 Z';
      const ANT = 'M362,206 C372,178 400,160 418,126 C428,104 422,84 404,78 C408,106 384,134 366,154 C354,170 350,186 352,204 Z';
      const sil = (c, w) => both(p(FW, c, w, c) + p(HW, c, w, c) + p(ANT, c, w, c), 350) + p(BODY, c, w, c) + text(350, 600, 70, c, FN, 'MONTERREY', fit(430) + halo(c, w + 16));
      return `<defs>${lin('mtg', [[0, YL], [.4, Y], [1, YD]])}<linearGradient id="mtl" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="310"><stop offset="0" stop-color="${YL}"/><stop offset=".45" stop-color="${Y}"/><stop offset="1" stop-color="#F0A400"/></linearGradient></defs>` + box(-62, 14, 824, 622)
        + sil(K, 44) + sil(W, 30) + sil(K, 12)
        + both(p(HW, GD, 9, K) + cells.map(c => cell(...c)).join('')
          + p(FW, G, 9, K) + clip('mtf', FW, p('M366,262 C404,180 540,56 690,34 L740,30 L744,62 C600,70 460,170 366,284 Z', GM) + ln('M380,240 C430,170 560,72 700,48', GL, 8)), 350)
        + letters.map(d => p(d, K, 13, K, ' fill-rule="evenodd"')).join('') + letters.map(d => p(d, 'url(#mtl)', 0, 'none', ' fill-rule="evenodd"')).join('')
        + both(edgeDots.map(([x, y, r]) => dot(x, y, r, W)).join(''), 350)
        + both(p(ANT, 'url(#mtg)', 8, K), 350)
        + p(BODY, G, 9, K) + clip('mtb', BODY, p('M330,200 C340,196 346,210 340,240 C334,300 336,400 350,480 L320,440 L306,240 Z', GL) + range(6, i => ln(`M310,${330 + i * 24} Q350,${344 + i * 24} 390,${330 + i * 24}`, K, 6)) + p('M306,236 Q350,254 394,236 V246 Q350,266 306,246 Z', K)) + p(BODY, 'none', 8, K)
        + both(dot(364, 216, 8, YL, 5, K), 350)
        + text(350, 600, 70, G, FN, 'MONTERREY', fit(430) + halo(G, 24)) + text(350, 600, 70, YL, FN, 'MONTERREY', fit(430)); } };

  // ---------- Tokyo: the bird is the letter ----------
  out['tokyo_swallos_2005.png'] = { colors: ['#CC202A', '#203468'],
    about: "The bird is the letter. A swallow going straight up, wings level and tail spread, makes a T for Tokyo, and the characters of the city's name, 東京, hang under its wings. It sits up there like the swallows under Tokyo's eaves in spring. The barn swallow's outer tail feathers are drawn out into two long streamers, with a row of white spots across the tail that shows only when it is fanned. Here they make the foot of the letter. The red on the bird's face and throat is its own as well.",
    svg: () => { const N = '#203468', NL = '#4E72C4', NM = '#33509A', ND = '#121F44', K = '#0A1230', R = '#CC202A', RL = '#EE5A55', RD = '#8F121B', W = '#FFFFFF', S = '#D9E0F0', Y = '#F4B93B', JP = 'Yu Gothic, YuGothic, Meiryo', FN = 'Franklin Gothic Heavy, Arial Black';
      const WG = 'M284,134 C340,104 440,104 520,104 C566,104 594,128 600,172 C604,206 600,240 590,276 C574,250 556,232 534,222 C520,216 506,212 492,212 C420,210 350,214 284,222 Z';
      const BODY = 'M250,112 C284,112 306,136 306,176 C306,250 300,330 286,420 H214 C200,330 194,250 194,176 C194,136 216,112 250,112 Z';
      const TL = 'M214,392 H286 C290,432 306,470 338,506 C370,542 408,582 424,634 C384,602 344,574 314,548 L306,560 L290,536 L278,552 L264,524 L250,540 L236,524 L222,552 L210,536 L194,560 L186,548 C156,574 116,602 76,634 C92,582 130,542 162,506 C194,470 210,432 214,392 Z';
      const HD = 'M196,150 C194,100 208,60 246,50 C280,42 306,56 316,76 C334,78 352,84 366,94 C350,100 334,104 318,104 C312,124 306,140 304,156 C280,172 220,172 196,150 Z';
      const sil = (c, w) => both(p(WG, c, w, c), 250) + p(BODY, c, w, c) + p(TL, c, w, c) + p(HD, c, w, c);
      const kj = (x, t, id) => text(x, 418, 186, W, JP, t, ' font-weight="700"' + halo(W, 34)) + text(x, 418, 186, 'url(#tkr)', JP, t, ` font-weight="700" stroke="${R}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`);
      // flight feathers hang from the wing's leading half
      const fe = range(8, i => { const x = 318 + i * 33, y1 = 222 + (i > 5 ? (i - 5) * 6 : 0); return ln(`M${x},${168 - i * .5} C${x + 6},${190} ${x + 8},${206} ${x + 6},${y1 + 8}`, K, 5) + ln(`M${x + 13},174 C${x + 18},188 ${x + 20},196 ${x + 20},204`, NL, 5); });
      const cov = range(7, i => ln(`M${300 + i * 33},154 a17,17 0 0 0 33,0`, K, 5) + ln(`M${309 + i * 33},150 a8,8 0 0 0 15,0`, NL, 5));
      const SWX = (c, extra) => text(250, 728, 82, c, FN, 'SWALLOWS', fit(520) + extra);
      return `<defs><linearGradient id="tkr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${RL}"/><stop offset=".35" stop-color="${R}"/><stop offset="1" stop-color="${R}"/></linearGradient></defs>` + box(-122, 26, 744, 726)
        + SWX(K, halo(K, 44)) + sil(K, 44) + text(80, 418, 186, K, JP, '東', ' font-weight="700"' + halo(K, 48)) + text(420, 418, 186, K, JP, '京', ' font-weight="700"' + halo(K, 48))
        + SWX(W, halo(W, 30)) + sil(W, 30) + kj(80, '東') + kj(420, '京')
        + sil(K, 13)
        + p(TL, N, 8, K) + clip('tkt', TL, p('M250,392 H290 C300,450 330,500 430,640 L380,610 C320,560 280,500 262,440 Z', NM) + both(ln('M262,420 C264,460 266,490 264,524 M270,420 C278,460 288,500 290,536 M276,420 C286,466 304,510 314,548', K, 5) + p('M252,486 q7,-7 12,0 v18 h-12 Z M270,494 l13,-4 l4,18 l-12,5 Z M290,502 l13,-6 l9,17 l-12,8 Z', W) + ln('M290,440 C304,484 346,528 392,584', NL, 6), 250))
        + both(p(WG, N, 9, K) + clip('tkw', WG, p('M284,96 H620 V280 H560 C590,200 560,146 500,142 H284 Z', NM) + fe + cov + p('M284,134 C340,100 440,100 520,100 C570,100 600,130 604,176 L590,176 C582,142 556,122 516,122 C440,120 350,122 284,146 Z', NL)) + p(WG, 'none', 8, K), 250)
        + p(BODY, N, 9, K) + clip('tkb', BODY, p('M210,150 C230,130 262,132 270,150 C250,200 232,300 236,420 H200 V170 Z', NM) + range(7, r => range(4, c => ln(`M${206 + c * 26 + (r % 2) * 13},${212 + r * 28} q9,15 18,0`, NL, 5)))) + p(BODY, 'none', 8, K)
        + p(HD, N, 9, K) + clip('tkh', HD, p('M196,120 C196,80 214,54 250,50 L254,64 C226,70 214,96 214,130 Z', NL) + p('M280,44 C300,46 312,60 318,76 L330,84 L300,84 C292,70 284,58 268,52 Z', R, 6, K) + p('M330,96 L300,96 C286,112 262,128 246,140 L250,162 H310 L312,126 Z', R, 6, K) + ln('M298,108 C288,124 276,134 264,142', RL, 6))
        + p('M314,74 C334,76 352,84 366,94 C350,99 334,102 316,102 C310,92 310,82 314,74 Z', Y, 7, K) + ln('M318,90 H346', K, 4) + p(HD, 'none', 8, K) + dot(276, 84, 11, W, 6, K) + dot(279, 84, 5.5, K)
        + SWX(N, ''); } };

  return out;
};
