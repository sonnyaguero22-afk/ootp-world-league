// The 1984 alternate marks (cap insignia and sleeve patches) of Torreón, Little Rock, Veracruz, Algiers, Stockholm and Culiacán.
// One idea each that reads at 32px, drawn richly: two or three tones per color, light from the upper left, texture in the main shape.
// `data-edge` marks the outline.
module.exports = ({ SANS }) => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const poly = a => 'M' + a.map(q => q.join(',')).join(' L') + ' Z';
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;

  // ---------- Torreón: a T of cotton ----------
  out['torreón_algodoneros_alt_1984.png'] = { colors: ['#155918', '#FFC001', '#FFFFFF'], about: 'A cap letter: a T of raw cotton, bursting out of its dry husk between two leaves of the plant. Cotton made Torreón, and people in the Laguna country called it white gold.',
    svg: () => { const G = '#155918', GL = '#3E9440', GD = '#0B3A10', Y = '#FFC001', K = '#06220A', W = '#FFFFFF', C = '#EFE6CC', CD = '#CDBF98', B = '#9A5B22', BL = '#D08F42', BD = '#5E3210';
      const L = [[222, 372, 44], [278, 372, 44], [220, 314, 46], [280, 314, 46], [220, 252, 46], [280, 252, 46], [220, 190, 46], [280, 190, 46], [54, 156, 42], [446, 156, 42], [60, 98, 48], [440, 98, 48], [126, 122, 48], [374, 122, 48], [190, 126, 48], [310, 126, 48], [250, 132, 46], [62, 44, 48], [438, 44, 48], [126, 48, 48], [374, 48, 48], [188, 46, 48], [312, 46, 48], [250, 44, 50]];
      const LEAF = 'M0,0 C-22,-28 -60,-34 -92,-22 C-84,-44 -72,-58 -54,-68 C-76,-92 -84,-122 -78,-152 C-54,-148 -34,-136 -20,-118 C-12,-146 6,-168 32,-180 C46,-150 46,-118 34,-90 C52,-88 66,-80 76,-66 C56,-40 28,-20 0,0 Z';
      const LV = [196, 470, -58, 1.02], CAR = 'M250,490 C196,490 158,440 150,356 C176,362 200,376 218,398 C228,380 238,366 250,352 C262,366 272,380 282,398 C300,376 324,362 350,356 C342,440 304,490 250,490 Z', STK = 'M236,470 H264 L270,512 H230 Z';
      const sil = (c, w) => L.map(q => dot(...q, c, w, c)).join('') + flip(at(LV[0], LV[1], LV[2], p(LEAF, c, w / LV[3], c), LV[3])) + p(CAR, c, w, c) + p(STK, c, w, c);
      const tuft = ([x, y, r], i) => dot(x, y, r, W, 5, CD) + clip('to84' + i, circ(x, y, r), p(`${circ(x, y, r + 40)} ${circ(x - r * .22, y - r * .26, r)}`, C).replace('<path', '<path fill-rule="evenodd"') + p(`${circ(x, y, r + 40)} ${circ(x - r * .1, y - r * .13, r)}`, CD).replace('<path', '<path fill-rule="evenodd"')) + ln(`M${x - r * .45},${y + r * .1} C${x - r * .4},${y - r * .4} ${x + r * .1},${y - r * .5} ${x + r * .25},${y - r * .15} C${x + r * .3},${y + r * .1} ${x + r * .02},${y + r * .16} ${x - r * .04},${y - r * .04}`, CD, 5);
      return box(-34, -46, 568, 640) + sil(K, 66) + sil(Y, 42) + sil(K, 18)
        + flip(at(LV[0], LV[1], LV[2], p(LEAF, G, 7, K) + clip('to84l', LEAF, p('M0,0 L-54,-68 L-78,-152 L-20,-118 L32,-180 L10,-90 Z', GL) + ln('M0,0 L-80,-26 M-4,-6 C-20,-50 -40,-100 -70,-140 M0,0 C10,-60 22,-120 30,-166 M2,-4 L66,-64', GD, 7)) + ln(LEAF, K, 7), LV[3]))
        + p(STK, B, 7, K) + L.map(q => dot(...q, W, 17, K)).join('') + L.map(tuft).join('')
        + p(CAR, B, 9, K) + clip('to84c', CAR, p('M150,350 C190,366 214,400 226,492 H150 Z', BL) + p('M350,350 C318,372 292,400 276,492 H350 Z', BD) + p('M250,352 C236,390 232,430 238,470 H250 Z', BL) + ln('M172,378 C188,404 200,430 208,462 M328,378 C312,404 300,430 292,462', K, 4)) + ln('M218,398 C224,420 228,446 232,484 M282,398 C276,420 272,446 268,484', K, 7) + ln(CAR, K, 9); } };

  // ---------- Little Rock: a pinnacle of quartz ----------
  out['little_rock_pinnacles_alt_1984.png'] = { colors: ['#14532D', '#A9D6E5', '#FFFFFF'], about: 'A cap badge: a cluster of quartz crystals standing up from green rock, the tallest in the middle like a pinnacle. Quartz is the state mineral of Arkansas, dug from the Ouachita Mountains west of Little Rock.',
    svg: () => { const G = '#14532D', GL = '#3B8A57', GM = '#226B3E', GD = '#0B3219', K = '#05200F', W = '#FFFFFF', A = '#A9D6E5', AL = '#DDF2F8', AM = '#74B4CC', AD = '#3F83A0', ADD = '#28627C';
      // a six-sided crystal seen on its edge: three faces and a cut point
      const X = [[104, 410, -44, 76, 226], [396, 410, 44, 76, 206], [158, 416, -22, 92, 318], [344, 416, 22, 94, 294], [250, 420, 0, 126, 424]];
      const shape = (w, l) => [[-w / 2, 0], [-w / 2, -l + w * .8], [-w * .06, -l], [w / 2, -l + w * .95], [w / 2, 0]];
      const cry = ([x, y, a, w, l]) => { const T = -l + w * .8, R = -l + w * .95, a1 = -w * .2, a2 = w * .24, ap = [-w * .06, -l], m1 = [a1, T + w * .2], m2 = [a2, R + w * .16];
        return at(x, y, a, p(poly(shape(w, l)), A, 9, K) + p(poly([[-w / 2, 0], [-w / 2, T], m1, [a1, 0]]), AL) + p(poly([[a1, 0], m1, m2, [a2, 0]]), A) + p(poly([[a2, 0], m2, [w / 2, R], [w / 2, 0]]), AD)
          + p(poly([[-w / 2, T], ap, m1]), W) + p(poly([m1, ap, m2]), AM) + p(poly([m2, ap, [w / 2, R]]), ADD)
          + p(poly([[a1 + w * .06, -l * .2], [a1 + w * .06, -l * .58], [a1 + w * .2, -l * .64], [a1 + w * .2, -l * .26]]), AL) + p(poly([[-w * .42, 0], [-w * .42, -l * .5], [-w * .3, -l * .44], [-w * .3, 0]]), W) + ln(`M${a1},0 L${m1} L${m2} L${a2},0 M${m1} L${ap} M${m2} L${ap}`, K, 5) + ln(`M${a2 + w * .06},${-l * .42} L${w * .46},${-l * .46} M${a2 + w * .06},${-l * .54} L${w * .46},${-l * .58}`, ADD, 4) + ln(poly(shape(w, l)), K, 9)); };
      const RO = [[40, 408], [76, 366], [128, 378], [166, 346], [214, 372], [262, 350], [308, 376], [348, 348], [384, 380], [428, 366], [462, 410], [436, 462], [350, 486], [250, 494], [150, 486], [64, 462]];
      const MI = [[84, 424], [146, 418], [208, 428], [262, 410], [318, 430], [376, 416], [420, 428]];
      const sil = (c, w) => X.map(([x, y, a, wd, l]) => at(x, y, a, p(poly(shape(wd, l)), c, w, c))).join('') + p(poly(RO), c, w, c);
      const f = (i, c) => p(poly(i), c, 4, K), q = RO, m = MI;
      return box(-70, -36, 640, 564) + sil(K, 60) + sil(W, 38) + sil(K, 14) + X.map(cry).join('') + p(poly(RO), GM, 9, K)
        + f([q[0], q[1], m[0]], GL) + f([q[1], q[2], m[1], m[0]], GM) + f([q[2], q[3], m[1]], GL) + f([q[3], q[4], m[2], m[1]], GM) + f([q[4], q[5], m[3], m[2]], GL) + f([q[5], q[6], m[4], m[3]], G) + f([q[6], q[7], m[5], m[4]], GM) + f([q[7], q[8], m[5]], GD) + f([q[8], q[9], m[6], m[5]], G) + f([q[9], q[10], m[6]], GD)
        + f([q[0], m[0], q[15]], GM) + f([m[0], m[1], q[14], q[15]], G) + f([m[1], m[2], q[14]], GM) + f([m[2], m[3], q[13], q[14]], G) + f([m[3], m[4], q[13]], GD) + f([m[4], m[5], q[12], q[13]], G) + f([m[5], m[6], q[11], q[12]], GD) + f([m[6], q[10], q[11]], GD) + ln(poly(RO), K, 9); } };

  // ---------- Veracruz: the stone head ----------
  out['veracruz_jarochos_alt_1984.png'] = { colors: ['#C8202F', '#12564D', '#FFFFFF'], about: 'One of the colossal stone heads the Olmecs carved some three thousand years ago, found at San Lorenzo and Tres Zapotes in the state of Veracruz. They wear close helmets, and one theory is that these were for the ballgame, so this one is in the club\'s red with a V on the front. The color and the letter are the club\'s own.',
    svg: () => { const R = '#C8202F', RL = '#EE5A5C', RD = '#8A0F1E', T = '#4C9383', TL = '#86C2B2', TLL = '#B9E0D4', TD = '#2A685C', TDD = '#12453C', K = '#05211D', W = '#FFFFFF', C = '#FFF3DC';
      const HEAD = 'M88,214 C80,300 86,372 124,424 C156,466 204,480 250,480 C296,480 344,466 376,424 C414,372 420,300 412,214 Z';
      const HELM = 'M62,238 C52,110 130,30 250,30 C370,30 448,110 438,238 C400,216 330,206 250,206 C170,206 100,216 62,238 Z';
      const BAND = 'M58,240 C54,214 56,190 60,172 C110,148 180,138 250,138 C320,138 390,148 440,172 C444,190 446,214 442,240 C400,216 330,206 250,206 C170,206 100,216 58,240 Z';
      const FLAP = 'M60,226 C84,214 104,212 116,214 L110,352 C96,366 74,366 62,350 C52,310 52,262 60,226 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + p(HELM, c, w, c) + flip(p(FLAP, c, w, c));
      const pit = (x, y, c, k = 1) => at(x, y, x * 7 % 60 - 30, p('M-9,-2 C-4,-7 6,-6 9,0 C4,5 -5,5 -9,-2 Z', c), k);
      const EYE = 'M136,268 C150,246 196,242 222,268 C200,290 158,292 136,268 Z';
      const NOSE = 'M226,232 H274 C278,272 290,300 312,320 C324,344 304,362 280,356 C262,366 238,366 220,356 C196,362 176,344 188,320 C210,300 222,272 226,232 Z';
      const LIPS = 'M150,400 C168,378 214,368 250,382 C286,368 332,378 350,400 C340,434 296,450 250,450 C204,450 160,434 150,400 Z';
      return box(24, -4, 452, 518) + sil(K, 58) + sil(W, 36) + sil(K, 14)
        + p(HEAD, T, 10, K) + clip('ve84', HEAD, p('M80,200 H250 V240 C190,250 140,300 128,430 L80,420 Z', TL) + p('M420,200 H372 C384,300 366,400 296,484 H420 Z', TD) + p('M420,300 C410,390 370,440 300,484 H420 Z', TDD)
          + p('M112,210 H388 V236 C340,226 300,226 250,236 C200,226 160,226 112,236 Z', TDD)
          + p('M126,330 C150,316 176,330 178,352 C172,376 146,384 130,372 Z', TLL) + p('M374,330 C350,316 324,330 322,352 C328,376 354,384 370,372 Z', T)
          + [[134, 306], [150, 392], [168, 340], [350, 320], [344, 366], [366, 386], [312, 462], [196, 462], [142, 350]].map(([x, y]) => pit(x, y, x > 250 ? TDD : TD)).join('')
          + p('M196,456 C230,468 270,468 304,456 L290,484 H210 Z', TD))
        // brow, eyes, nose and mouth
        + flip(p('M118,252 C146,226 196,226 230,246 L226,262 C196,242 152,244 124,268 Z', TD, 7, K) + p(EYE, TLL, 8, K) + dot(184, 267, 15, TDD, 6, K) + ln('M130,276 C156,306 204,304 226,276', K, 5))
        + p(NOSE, T, 9, K) + clip('ve84n', NOSE, p('M220,226 H250 C246,290 236,320 214,340 L190,356 L176,330 L204,304 Z', TLL) + p('M272,226 H290 L330,330 L300,370 L262,362 C286,346 276,290 272,226 Z', TD)) + p('M202,338 C210,328 226,332 230,344 C222,352 208,350 202,338 Z M298,338 C290,328 274,332 270,344 C278,352 292,350 298,338 Z', K)
        + p(LIPS, TL, 9, K) + clip('ve84m', LIPS, p('M140,408 C200,424 300,424 360,408 V460 H140 Z', T) + p('M190,436 C230,446 280,444 330,420 V460 H190 Z', TD) + ln('M176,394 C200,384 226,384 246,392', TLL, 7)) + ln('M150,401 C186,412 222,404 250,412 C278,404 314,412 350,401', K, 9) + ln(LIPS, K, 9)
        // the helmet
        + p(HELM, R, 10, K) + clip('ve84h', HELM, p('M40,240 C40,100 120,20 270,20 L250,60 C160,66 104,110 90,240 Z', RL) + p('M450,240 C450,110 390,40 300,24 C370,70 400,130 398,240 Z', RD) + ln('M156,28 C140,70 132,104 130,150 M344,28 C360,70 368,104 370,150', K, 7) + [[196, 60], [110, 130], [226, 92], [300, 64], [392, 120], [330, 104], [172, 112]].map(([x, y]) => pit(x, y, RD, 1.1)).join(''))
        + flip(p(FLAP, R, 9, K)) + clip('ve84f', FLAP, p('M50,210 H78 V370 H50 Z', RL)) + `<g transform="translate(500 0) scale(-1 1)">${p('M60,226 L78,218 V362 C62,356 52,300 60,226 Z', RD)}${ln(FLAP, K, 9)}</g>` + ln(FLAP, K, 9) + flip(dot(86, 296, 21, C, 7, K) + dot(86, 296, 8, R, 5, K))
        + p(BAND, C, 9, K) + clip('ve84b', BAND, p('M50,226 C120,190 200,184 250,184 C300,184 380,190 450,226 V250 H50 Z', '#DCC79C') + ln('M96,152 V230 M128,144 V222 M404,152 V230 M372,144 V222', K, 6)) + ln(BAND, K, 9)
        + p('M136,62 H178 L250,166 L322,62 H364 L265,204 H235 Z', K, 22, K) + p('M250,166 L229,133 H271 Z', K) + p('M136,62 H178 L250,166 L322,62 H364 L265,204 H235 Z', W) + p('M250,166 L322,62 H364 L265,204 H250 Z', '#D5E8E2'); } };

  // ---------- Algiers: the fennec ----------
  out['algiers_fennecs_alt_1984.png'] = { colors: ['#006233', '#FFFFFF', '#D21034'], about: 'The fennec, looking straight out from under its ears. It is the smallest fox there is, it lives in the Sahara, and no other member of the dog family has ears so big for its size: they let out the heat and catch the sound of prey under the sand. It is drawn in white, green and red, the colors of the Algerian flag.',
    svg: () => { const G = '#006233', K = '#02301B', W = '#FFFFFF', S = '#F2E2C2', SD = '#D9BC8C', SDD = '#B08F5C', R = '#D21034', RL = '#F0546A', RD = '#8E0A24';
      const EAR = 'M196,232 C150,226 104,196 76,150 C44,98 30,40 34,-14 C98,10 158,52 196,104 C216,132 230,166 236,204 Z';
      const IN = 'M182,212 C146,200 118,176 98,142 C76,104 64,66 62,30 C108,54 150,86 178,124 C194,148 204,174 206,200 Z';
      const half = [[250, 178], [286, 166], [280, 182], [318, 182], [346, 200], [372, 228], [396, 262], [434, 296], [408, 298], [430, 330], [396, 326], [404, 354], [368, 350], [340, 376], [318, 412], [292, 446], [272, 462], [250, 466]];
      const HEAD = poly([...half, ...half.slice(1, -1).reverse().map(([x, y]) => [500 - x, y])]);
      const sil = (c, w) => FACE(p(HEAD, c, w, c)) + flip(p(EAR, c, w, c));
      const EYE = 'M136,290 C148,246 206,244 230,306 C202,334 152,330 136,290 Z', FACE = g => `<g transform="translate(250 178) scale(1.1 .87) translate(-250 -178)">${g}</g>`;
      return box(0, -48, 500, 512) + sil(K, 62) + sil(W, 40) + sil(G, 24) + sil(K, 10)
        + flip(p(EAR, S, 10, K) + clip('al84e', EAR, p('M34,-24 C46,50 78,122 134,182 L150,232 L60,190 L10,60 Z', W) + p('M60,0 C140,40 210,110 236,204 L206,214 C190,130 130,70 50,24 Z', SD))
          + p(IN, R, 8, K) + clip('al84i', IN, p('M62,30 C120,70 176,130 190,214 H210 V180 C190,110 120,50 62,30 Z', RD) + p('M62,30 C66,80 90,140 140,190 L120,190 L60,100 Z', RL)
            + p('M190,226 C160,206 140,176 128,136 C146,152 152,160 158,168 C156,146 154,130 146,108 C166,130 176,150 180,164 C184,156 184,146 184,134 L214,190 V230 Z', W, 5, K)) + ln(IN, K, 8))
        + FACE(p(HEAD, W, 10, K) + clip('al84h', HEAD, p('M250,160 L300,176 L350,196 L404,262 C370,250 330,250 296,280 C276,300 268,330 262,360 H238 C232,330 224,300 204,280 C170,250 130,250 96,262 L150,196 L200,176 Z', S)
          + p('M250,170 L300,176 L356,204 L404,262 C366,244 326,246 292,272 C276,240 262,210 250,170 Z', SD) + p('M250,176 L236,214 L250,262 L264,214 Z', SDD)
          + p('M434,296 L396,300 L408,322 L382,322 L388,342 L356,340 C338,372 310,410 286,424 L262,470 H330 L440,360 Z', S) + p('M66,296 L104,300 L92,322 L118,322 L112,342 L144,340 L120,360 L60,340 Z', S)
          + p('M238,350 H262 C274,366 300,380 312,398 C290,430 270,446 250,448 C230,446 210,430 188,398 C200,380 226,366 238,350 Z', W)
          + p('M210,432 C236,450 264,450 290,432 L276,470 H224 Z', SD))
        + ln(HEAD, K, 10)
        + flip(p('M222,312 C226,344 222,362 206,384', 'none', 7, SD) + p(EYE, K, 12, K) + dot(186, 292, 29, '#2E8B57') + dot(187, 292, 21, K) + dot(177, 281, 9, W) + dot(195, 304, 4.5, W) + dot(204, 396, 4, K) + dot(190, 386, 4, K) + dot(188, 402, 4, K))
        + p('M212,372 C224,360 276,360 288,372 C288,396 268,412 250,420 C232,412 212,396 212,372 Z', K, 4, K) + p('M224,374 C238,368 258,368 268,374 C260,382 234,384 224,374 Z', '#5C8A72') + ln('M250,418 V430 M250,430 C240,444 226,444 216,436 M250,430 C260,444 274,444 284,436', K, 7)); } };

  // ---------- Stockholm: the crown ----------
  out['stockholm_crowns_alt_1984.png'] = { colors: ['#006AA7', '#FECC00', '#FFFFFF'], about: 'One of the three crowns, drawn large on a blue enamel badge. Tre Kronor, "three crowns", was also the name of the castle that stood where the Royal Palace is now, after the crowns at the top of its spire. It burned down in 1697.',
    svg: () => { const B = '#006AA7', BL = '#3D9BD3', BD = '#004A78', BDD = '#00335A', Y = '#FECC00', YL = '#FFE98C', YD = '#D99400', YDD = '#94600A', K = '#04203A', W = '#FFFFFF';
      const D = [250, 254, 214], CR = g => `<g transform="translate(250 271) scale(.92) translate(-250 -262)">${g}</g>`;
      // the front of the crown: leaves at the middle and the sides, pearls on the points between
      const LEAF = 'M-20,0 C-12,-22 -12,-34 -20,-46 C-30,-38 -50,-42 -54,-62 C-56,-84 -34,-94 -20,-84 C-30,-104 -20,-128 0,-144 C20,-128 30,-104 20,-84 C34,-94 56,-84 54,-62 C50,-42 30,-38 20,-46 C12,-34 12,-22 20,0 Z';
      const LV = [[250, 214, 0, 1.12, 1], [92, 208, -17, 1, .86], [408, 208, 17, 1, .86]], PT = [[172, 164, -8], [328, 164, 8]];
      const CUP = 'M66,336 C58,290 62,240 76,200 H108 C108,250 118,282 138,286 C158,284 166,240 164,176 H180 C182,250 190,300 208,302 C224,298 230,262 228,206 H272 C270,262 276,298 292,302 C310,300 318,250 320,176 H336 C334,240 342,284 362,286 C382,282 392,250 392,200 H424 C438,240 442,290 434,336 C380,364 310,370 250,370 C190,370 120,364 66,336 Z';
      const BAND = 'M66,318 C120,346 186,356 250,356 C314,356 380,346 434,318 L424,392 C372,418 312,428 250,428 C188,428 128,418 76,392 Z';
      const leafAt = ([x, y, a, k, sx], s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k * sx} ${k})">${s}</g>`;
      const sil = (c, w) => dot(...D, c, w, c) + CR(p(CUP, c, w, c) + p(BAND, c, w, c) + LV.map(q => leafAt(q, p(LEAF, c, w, c))).join('') + PT.map(([x, y]) => dot(x, y - 14, 19, c, w, c)).join(''));
      const cr = (c, w) => p(CUP, c, w, c) + p(BAND, c, w, c) + LV.map(q => leafAt(q, p(LEAF, c, w, c))).join('') + PT.map(([x, y]) => dot(x, y - 14, 19, c, w, c)).join('');
      const ray = i => { const a = i * Math.PI / 16, b = a + Math.PI / 32, c = a - Math.PI / 32, q = t => `${(250 + 200 * Math.sin(t)).toFixed(1)},${(254 - 200 * Math.cos(t)).toFixed(1)}`; return p(`M250,254 L${q(c)} L${q(b)} Z`, i % 2 ? B : BD); };
      const bead = range(44, i => { const a = i * Math.PI / 22; return dot((250 + 196 * Math.sin(a)).toFixed(1), (254 - 196 * Math.cos(a)).toFixed(1), 7, i > 4 && i < 26 ? YD : YL); });
      const gem = (x, y, a, k, c, l, d) => at(x, y, a, p('M0,-26 L30,0 L0,26 L-30,0 Z', c, 7, K) + p('M0,-22 L-25,0 L0,0 Z', l) + p('M0,22 L25,0 L0,0 Z', d), k);
      return box(4, 10, 492, 488) + sil(K, 54) + sil(W, 34) + sil(K, 12) + dot(...D, Y, 9, K) + bead + dot(250, 254, 178, B, 8, K) + clip('st84d', circ(250, 254, 174), range(32, ray))
        + CR(cr(K, 24)
        + p(CUP, Y, 9, K) + clip('st84c', CUP, p('M60,196 H86 C84,250 90,310 104,364 L56,340 Z M160,170 H171 C172,250 180,310 196,370 H160 C140,330 160,240 160,170 Z M226,200 H246 V372 H214 C226,320 230,260 226,200 Z M316,170 H327 C326,240 316,310 306,370 H290 C312,310 318,240 316,170 Z M390,196 H404 C404,250 396,310 384,364 H360 C386,300 392,240 390,196 Z', YL) + p('M100,196 H110 C110,250 122,286 142,292 L136,364 C112,310 100,250 100,196 Z M174,170 H182 C184,250 192,300 212,306 L214,370 C186,310 176,240 174,170 Z M256,200 H274 C272,260 280,300 296,308 L286,370 H264 Z M331,170 H338 C336,240 344,286 366,290 L352,370 C330,310 330,240 331,170 Z M414,196 H428 C442,240 446,290 438,340 L416,350 C426,300 424,240 414,196 Z', YD)
          + p('M56,292 C120,326 186,337 250,337 C314,337 380,326 444,292 V350 L250,370 L56,350 Z', YDD)) + ln(CUP, K, 9)
        + LV.map(q => leafAt(q, p(LEAF, Y, 9, K) + p('M-14,-46 C-30,-34 -48,-44 -49,-62 C-50,-78 -32,-88 -14,-74 C-26,-100 -16,-122 0,-136 V-70 L-6,-52 L-2,-6 H-12 C-6,-24 -6,-34 -14,-46 Z', YL) + p('M20,-46 C36,-36 50,-46 49,-62 C48,-78 32,-86 16,-74 C26,-98 18,-120 4,-134 C14,-110 14,-92 6,-72 C24,-72 36,-66 34,-50 Z', YD) + dot(0, -64, 12, B, 6, K) + dot(-3, -67, 3.5, W))).join('')
        + PT.map(([x, y]) => dot(x, y - 14, 19, W, 8, K) + p(`M${x + 14},${y - 18} a14,14 0 0 1 -22,16 a18,18 0 0 0 22,-16 Z`, '#B9D3E6') + dot(x - 6, y - 20, 4, W)).join('')
        + p(BAND, Y, 9, K) + clip('st84b', BAND, p('M60,310 L190,350 L186,430 L70,400 Z', YL) + p('M330,350 L440,310 V400 L320,430 Z', YD) + ln('M66,330 C120,358 186,368 250,368 C314,368 380,358 434,330', YDD, 5) + ln('M66,384 C128,410 188,418 250,418 C312,418 372,410 434,384', YDD, 5)) + ln(BAND, K, 9)
        + gem(250, 393, 0, 1, B, BL, BDD) + gem(142, 378, 11, .82, B, BL, BDD) + gem(358, 378, -11, .82, B, BL, BDD) + [[196, 389], [304, 389], [98, 364], [402, 364]].map(([x, y]) => dot(x, y, 10.5, W, 6, K)).join('')); } };

  // ---------- Culiacán: a crate of tomatoes ----------
  out['culiacan_tomateros_alt_1984.png'] = { colors: ['#C8231C', '#2E7D32', '#FFFFFF'], about: 'A sleeve patch: a wooden crate, heaped with ripe tomatoes and stenciled with the city\'s name. A tomatero is a tomato grower, and the fields around Culiacán send much of what they pick north to the United States.',
    svg: () => { const R = '#C8231C', RL = '#EE5540', RLL = '#FFA08A', RD = '#8F120F', RDD = '#5E0808', G = '#2E7D32', GL = '#6DB757', GD = '#174A1C', K = '#240705', KG = '#0E2E12', W = '#FFFFFF', B = '#EBC58A', BL = '#FBE3B4', BD = '#C08F4E', BDD = '#7C5326';
      const TS = [[166, 132, 66, -14, -8, -20], [334, 132, 66, 14, 10, -18], [250, 108, 70, 0, 0, -22], [98, 218, 66, -16, -14, -14], [402, 218, 66, 16, 14, -14], [198, 218, 68, -5, -8, -10], [302, 218, 68, 8, 10, -12]];
      const TOM = 'M0,-54 C24,-70 68,-58 74,-12 C80,36 42,66 0,66 C-42,66 -80,36 -74,-12 C-68,-58 -24,-70 0,-54 Z';
      const CAL = 'M0,-10 C14,-22 34,-30 54,-26 C46,-10 32,0 16,4 C28,14 34,26 32,40 C16,36 6,26 0,14 C-6,26 -16,36 -32,40 C-34,26 -28,14 -16,4 C-32,0 -46,-10 -54,-26 C-34,-30 -14,-22 0,-10 Z';
      const CRATE = 'M36,262 H464 V456 H36 Z';
      const sil = (c, w) => TS.map(([x, y, r, a]) => at(x, y, a, p(TOM, c, w / (r / 70), c), r / 70)).join('') + p(CRATE, c, w, c);
      const tom = ([x, y, r, a, cx, cy], i) => at(x, y, a, p(TOM, R, 10, K) + clip('cu84' + i, TOM, p('M-80,-10 C-74,-64 -30,-74 0,-54 C-44,-40 -58,10 -34,62 L-80,50 Z', RL) + p('M80,-20 C76,44 40,72 -20,66 C30,54 56,16 50,-44 Z', RD) + p('M80,10 C70,54 40,72 4,68 C44,56 64,30 66,0 Z', RDD) + ln('M-10,-46 C-28,-10 -26,30 -12,62 M14,-46 C34,-12 32,26 18,58', RD, 5)
        + p('M-58,-10 C-56,-32 -44,-44 -32,-44 C-44,-30 -48,-14 -46,4 C-52,6 -58,0 -58,-10 Z', RLL)) + ln(TOM, K, 10) + at(cx, cy - 14, 0, p(CAL, G, 7, KG) + p('M0,-10 C-14,-22 -34,-28 -48,-24 C-36,-10 -20,-2 0,2 Z M0,-8 C14,-20 34,-28 48,-24 C36,-16 20,-8 0,2 Z', GL) + ln('M0,0 C2,-14 8,-22 16,-28', KG, 15) + ln('M0,0 C2,-14 8,-22 16,-28', GL, 6)), r / 70);
      const slat = (y, h, s) => p(`M50,${y} H450 V${y + h} H50 Z`, B, 8, K) + p(`M54,${y + 4} H446 V${y + 11} H54 Z`, BL) + p(`M54,${y + h - 11} H446 V${y + h - 4} H54 Z`, BD) + range(h > 60 ? 0 : 5, i => ln(`M${92 + i * 68 + s},${y + 18 + (i * 13 + s) % (h - 34)} h${26 + (i * 17) % 22}`, BD, 3.5));
      const post = flip(p('M36,256 H88 V462 H36 Z', B, 9, K) + p('M41,261 H54 V457 H41 Z', BL) + p('M74,261 H83.5 V457 H74 Z', BD) + ln('M62,300 V352 M66,384 V430', BD, 4) + [282, 358, 436].map(y => dot(63, y, 6.5, BDD, 3, K)).join(''));
      return box(6, 10, 488, 482) + sil(K, 60) + sil(W, 38) + sil(K, 14) + TS.map(tom).join('')
        + p('M44,264 H456 V452 H44 Z', RDD, 8, K) + slat(262, 38, 4) + slat(316, 82, 0) + slat(414, 38, 9) + post
        + `<text x="250" y="374" ${SANS} font-size="47" fill="${GD}" text-anchor="middle" textLength="306" lengthAdjust="spacingAndGlyphs">CULIACÁN</text>`; } };

  return out;
};
