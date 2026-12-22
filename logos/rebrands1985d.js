// The 1985 alternate marks (cap insignia and sleeve patches) of Santiago (Chile), Calcutta, Tehran, Boise and Knoxville.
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
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const poly = a => 'M' + a.map(q => q.map(v => +v.toFixed(1)).join(',')).join(' L') + ' Z';
  const rim = (sil, K, W) => sil(K, 50) + sil(W, 32) + sil(K, 14);

  // ---------- Santiago: the huaso's horse, head on ----------
  out['santiago_huasos_alt_1985.png'] = { colors: ['#A51E2D', '#1F3A5F', '#FFFFFF'], about: 'The huaso\'s horse, looking straight at you. The Chilean horse, the corralero, is the only breed allowed in Chilean rodeo, where a pair of riders works a steer around a ring called the medialuna, the half moon. This is the first mark of the club without the huaso himself. By 1985 the dictatorship of Augusto Pinochet had made him a face of official Chile: its decree of 1979 naming the cueca the national dance held up the huaso\'s version of it, while women whose relatives it had made disappear danced the cueca alone in protest. The horse is in the club\'s navy and the bridle in its red.',
    svg: () => { const R = '#A51E2D', B = '#1F3A5F', BL = '#3F6595', BLL = '#7FA3CC', BD = '#142844', K = '#0A1526', W = '#FFFFFF', S = '#C9D8EA', G = '#E3AC4C', GD = '#AE7420';
      const HEAD = 'M250,88 C300,88 330,116 348,160 C364,204 350,250 334,296 C322,334 312,360 318,380 C340,396 348,424 338,450 C326,480 288,494 250,494 C212,494 174,480 162,450 C152,424 160,396 182,380 C188,360 178,334 166,296 C150,250 136,204 152,160 C170,116 200,88 250,88 Z';
      const EAR = 'M286,104 C284,66 306,28 348,2 C368,44 368,98 338,142 Z';
      const MANE = 'M300,96 C364,92 414,136 426,196 C434,232 440,262 454,292 C446,296 440,297 433,296 C438,330 444,356 456,384 C446,389 436,389 426,386 C426,416 418,444 402,470 C392,464 386,458 382,450 C366,466 336,472 300,468 Z';
      const NOSE = 'M182,380 C200,362 300,362 318,380 C340,396 348,424 338,450 C326,480 288,494 250,494 C212,494 174,480 162,450 C152,424 160,396 182,380 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + flip(p(EAR, c, w, c) + p(MANE, c, w, c));
      const strap = (d, w) => ln(d, K, w + 14) + ln(d, R, w) + `<path d="${d}" fill="none" stroke="${G}" stroke-width="${w * .32}" stroke-dasharray="9 11"/>`;
      const ros = (x, y) => dot(x, y, 21, G, 7, K) + dot(x, y, 12, R, 4, GD) + dot(x - 3, y - 4, 4, '#FFE3A0');
      return box(16, -24, 468, 544) + rim(sil, K, W)
        // the mane, parted to both sides
        + p(MANE, B, 9, K) + clip('sa85a', MANE, p('M300,90 C372,120 392,220 372,470 L300,470 Z', BD) + ln('M352,110 C400,160 412,240 396,330 M384,150 C424,220 424,300 404,400', BL, 10) + ln('M340,120 C384,190 388,300 372,430', K, 6)) + ln(MANE, K, 9)
        + mirror(p(MANE, BL, 9, K) + clip('sa85b', MANE, p('M300,90 C372,120 392,220 372,470 L300,470 Z', B) + ln('M352,110 C400,160 412,240 396,330 M384,150 C424,220 424,300 404,400', BLL, 10) + ln('M340,120 C384,190 388,300 372,430', K, 6)) + ln(MANE, K, 9))
        + p(EAR, B, 9, K) + p('M306,106 C306,72 320,48 342,28 C352,62 350,96 332,126 Z', BD) + mirror(p(EAR, BL, 9, K) + p('M306,106 C306,72 320,48 342,28 C352,62 350,96 332,126 Z', BD))
        // the face: lit on the left, dark on the right
        + p(HEAD, B, 9, K) + clip('sa85h', HEAD, p('M130,80 H250 L214,200 L206,300 L198,380 L150,380 Z', BL) + p('M370,80 H282 L300,200 L292,300 L304,384 H370 Z', BD) + p('M140,170 L176,150 L190,190 L186,260 L190,330 L176,330 L150,250 Z', BLL)
          + p('M250,150 L280,206 L270,290 L280,372 H220 L230,290 L220,206 Z', W) + p('M250,150 L280,206 L270,290 L280,372 H250 Z', S))
        + p(NOSE, BL, 8, K) + clip('sa85n', NOSE, p('M250,360 H350 V500 H250 C290,470 300,420 280,372 Z', B) + p('M150,440 C200,470 300,470 350,440 V500 H150 Z', BD) + p('M170,392 C190,376 216,372 236,374 L214,398 C196,396 182,402 172,412 Z', BLL)
          + p('M222,366 H278 C286,390 280,420 250,430 C220,420 214,390 222,366 Z', W) + p('M250,366 H278 C286,390 280,420 250,430 Z', S)) + ln(HEAD, K, 9)
        + flip(p('M278,424 C278,398 304,388 322,402 C332,414 328,436 312,440 C300,428 290,426 278,424 Z', K)) + ln('M206,464 C232,456 268,456 294,464', K, 8)
        // eyes
        + flip(p('M296,232 C300,198 322,184 350,186 C352,212 334,238 296,232 Z', K, 8, K) + p('M306,226 C310,206 326,196 342,196 C342,214 328,230 306,226 Z', G) + dot(326, 211, 9, K) + ln('M288,206 C300,184 322,172 346,172', K, 9)) + dot(322, 206, 3.6, W) + dot(170, 206, 3.6, W)
        // the bridle
        + strap('M150,158 C190,140 310,140 350,158', 20) + strap('M186,334 C214,322 286,322 314,334', 22) + flip(strap('M346,160 C356,214 336,276 316,330', 16) + ros(348, 160) + ros(316, 334))
        // the forelock
        + p('M206,86 C222,70 278,70 294,86 C304,122 296,160 276,190 L272,164 C266,196 256,216 240,240 L240,196 C230,210 220,214 208,216 C216,180 200,140 206,86 Z', B, 9, K) + p('M214,90 C222,82 240,80 250,82 C254,130 246,180 222,206 C226,170 212,130 214,90 Z', BL) + ln('M262,86 C272,120 270,140 262,166', BLL, 7); } };

  // ---------- Calcutta: the tiger's roar ----------
  out['calcutta_royal_bengals_alt_1985.png'] = { colors: ['#E8792A', '#0F4D3A', '#FFFFFF'], about: 'A royal Bengal tiger in full roar, with the club\'s green in its eye and round its edge. The tigers of the Sundarbans, the mangrove delta south of Calcutta, live among tidal creeks and are strong swimmers, crossing whole rivers between the islands. In May 1984, the year before this mark, the heart of their reserve there became a national park.',
    svg: () => { const O = '#E8792A', OL = '#FFA24E', OD = '#B84F14', K = '#0B1F19', V = '#0F4D3A', VL = '#2E9B74', W = '#FFFFFF', C = '#FFF1DA', CD = '#E8C9A0', P = '#D9484A', PD = '#8E1F2C', PK = '#F29A8E';
      const TOP = 'M64,452 L74,392 L34,372 L66,326 L30,284 L72,250 L52,196 L98,178 C108,140 132,112 160,98 C196,78 250,74 296,92 C332,106 366,128 398,138 C430,144 462,152 474,172 C482,190 474,214 462,228 C464,250 452,268 432,274 C396,276 356,270 322,284 C296,296 284,318 288,344 C296,366 330,376 366,372 C388,366 404,376 408,394 C410,420 396,442 370,452 C336,462 304,464 280,456 L262,486 L236,452 L204,492 L184,452 L142,488 L130,448 Z';
      const EAR = 'M120,150 C92,112 96,58 126,30 C166,34 202,60 212,100 C190,130 158,148 120,150 Z';
      const MOUTH = 'M440,262 C396,262 352,258 318,274 C284,292 272,320 278,348 C290,374 330,384 372,378 L392,372 C398,340 400,300 440,262 Z';
      const sil = (c, w) => [TOP, EAR, MOUTH].map(d => p(d, c, w, c)).join('');
      const st = (d, c = K) => p(d, c);
      return box(4, 4, 504, 514) + sil(V, 54) + sil(W, 34) + sil(K, 14)
        + p(EAR, O, 9, K) + p('M134,134 C114,104 116,72 132,52 C158,60 182,78 190,100 C174,118 156,130 134,134 Z', K) + p('M146,126 C134,104 134,84 142,72 C158,80 172,92 178,104 C168,116 158,122 146,126 Z', CD)
        + p(TOP, O, 9, K) + clip('ca85', TOP, p('M80,190 C140,90 260,60 330,104 L400,138 C440,142 470,150 476,170 L380,172 C300,140 200,150 150,230 L110,330 L30,300 Z', OL)
          + p('M130,460 L150,400 C200,380 240,330 262,300 L300,300 L300,400 L280,470 L130,500 Z', OD)
          // cream round the muzzle, the eye and the cheek
          + p('M344,196 C392,176 440,200 470,226 L464,290 H300 C296,240 316,210 344,196 Z', C) + p('M330,262 C370,240 420,250 466,240 V290 H310 Z', CD)
          + p('M276,340 C300,380 350,384 420,364 V470 H250 L206,500 L186,440 C230,420 262,390 276,340 Z', C) + p('M280,430 C320,446 370,440 412,406 V480 H250 Z', CD)
          + p('M250,170 C270,146 310,150 330,170 L322,186 C300,172 272,174 254,190 Z', C)
          + p('M212,376 C216,410 206,440 190,470 L150,500 L120,450 C160,436 192,412 212,376 Z', C)
          // the stripes
          + [ 'M218,70 C226,100 246,120 276,128 C250,136 214,118 200,72 Z', 'M262,72 C272,96 292,108 318,114 C294,124 256,108 244,74 Z', 'M172,92 C176,128 196,152 228,160 C196,172 158,146 152,100 Z', 'M314,96 C324,112 342,120 362,124 C342,132 312,122 300,96 Z',
            'M84,176 C120,176 154,196 168,232 C136,214 104,212 66,226 Z', 'M50,262 C96,240 144,254 166,296 C130,276 96,280 56,306 Z', 'M56,336 C100,306 146,316 164,350 C130,340 98,352 62,388 Z', 'M80,420 C104,376 140,364 168,382 C138,392 120,416 118,456 L76,456 Z',
            'M182,250 C216,256 238,280 236,316 C220,294 200,282 176,280 Z', 'M178,320 C208,332 218,362 204,396 C196,368 184,352 164,342 Z', 'M206,410 C230,400 250,376 256,350 C264,392 246,430 212,446 Z'].map(d => st(d)).join('')
          + p('M366,132 C400,146 436,150 474,166 L468,184 C430,178 392,176 356,166 Z', OL)) + ln(TOP, K, 9)
        // the nose
        + p('M432,148 C456,150 476,158 478,176 C480,198 470,216 456,224 C440,214 430,198 430,180 C424,168 424,156 432,148 Z', PD, 8, K) + p('M438,156 C456,158 468,164 470,174 C458,172 446,172 438,168 Z', PK) + ln('M456,226 C450,240 444,250 434,256', K, 8)
        // the open mouth
        + p(MOUTH, PD, 9, K) + clip('ca85m', MOUTH, p('M270,360 C300,320 350,316 400,350 L396,392 H270 Z', P) + p('M296,356 C320,334 352,334 380,354 C352,350 324,352 296,368 Z', PK) + p('M270,250 H450 V276 C400,272 350,272 316,296 L280,340 Z', '#5E0F1C')) + ln(MOUTH, K, 9)
        + p('M432,262 C432,292 424,318 408,338 C396,318 390,292 392,262 Z', W, 8, K) + p('M414,264 L432,264 C430,292 422,312 409,328 Z', CD) + p('M386,264 L378,286 L364,266 L354,288 L340,270 L332,292 L318,276', W, 7, K)
        + p('M394,378 C396,352 390,328 374,308 C358,328 350,352 352,378 Z', W, 8, K) + p('M376,322 C386,340 389,358 388,374 H374 Z', CD) + p('M348,378 L338,356 L326,376 L314,356 L304,370', W, 7, K)
        // the eye
        + p('M262,206 C278,176 316,172 344,196 L350,214 C322,220 284,224 262,206 Z', K, 8, K) + p('M276,204 C290,186 316,184 336,200 C318,212 292,214 276,204 Z', VL) + dot(312, 199, 9, K) + dot(308, 195, 3.4, W) + p('M248,186 C276,152 326,158 356,196 C326,178 286,176 248,204 Z', K)
        + dot(392, 216, 5, K) + dot(378, 232, 5, K) + dot(404, 236, 5, K) + dot(358, 220, 5, K); } };

  // ---------- Tehran: the simurgh's feather ----------
  out['tehran_simurghs_alt_1985.png'] = { colors: ['#6A2C70', '#F2A541', '#FFFFFF', '#C8283C'], about: 'When Zal leaves the nest in the Shahnameh, the simurgh gives him a feather and tells him to burn it if he is ever in trouble, and she will come. He burns it when his wife Rudaba is close to death in childbirth, and the bird saves her and their son, Rostam. The patch is that feather with its tip alight. In the spring of 1985, the fifth year of the war with Iraq, Iraqi aircraft were bombing Tehran.',
    svg: () => { const V = '#6A2C70', VL = '#9A55A0', VLL = '#C590C8', VD = '#451A4B', K = '#210B26', G = '#F2A541', GL = '#FFD27A', GD = '#C8741C', R = '#C8283C', RL = '#EE5A50', RD = '#8C1528', T = '#24A09A', W = '#FFFFFF';
      // the shaft, curled like a boteh
      const P0 = [150, 488], P1 = [176, 330], P2 = [210, 170], P3 = [322, 118], B = t => { const u = 1 - t, q = i => u * u * u * P0[i] + 3 * u * u * t * P1[i] + 3 * u * t * t * P2[i] + t * t * t * P3[i], g = i => 3 * u * u * (P1[i] - P0[i]) + 6 * u * t * (P2[i] - P1[i]) + 3 * t * t * (P3[i] - P2[i]); return [q(0), q(1), Math.atan2(g(1), g(0)) * 180 / Math.PI + 90]; };
      const leaf = (l, w) => `M${-w * .4},6 C${-w},${-l * .35} ${-w * .9},${-l * .72} ${w * .1},${-l} C${w},${-l * .7} ${w},${-l * .32} ${w * .4},6 Z`;
      const N = 10, barbs = [];
      for (let i = 0; i < N; i++) { const t = .2 + i * .076, [x, y, a] = B(t), s = Math.sin(Math.PI * Math.min(1, (i + 2.4) / 12)), hot = i - 5;
        const c = hot < 0 ? [V, VD, VLL] : hot < 1 ? [R, RD, RL] : hot < 3 ? [RL, R, G] : [G, GD, GL];
        const c2 = hot < 0 ? [VL, V, VLL] : c;
        barbs.push([x, y, a - 50 + i * 1.4, 78 + 88 * s, 22, c2]); if (i % 4 !== 3) barbs.push([x, y, a + 58 - i * 2.6, 76 + 96 * s, 25, c]); }
      // the flame at the tip: red outside, orange, then a bright heart
      const F1 = 'M300,172 C258,150 250,112 272,84 C276,98 284,104 292,104 C284,66 306,34 344,14 C340,36 348,48 360,58 C374,40 396,26 424,24 C410,46 416,62 424,76 C436,70 448,68 460,70 C444,88 444,104 436,124 C420,166 352,196 300,172 Z';
      const F2 = 'M308,162 C280,146 276,126 284,112 C298,122 306,116 308,104 C306,82 316,62 332,48 C336,68 348,78 362,82 C372,68 382,58 398,50 C394,70 400,84 410,92 C416,92 422,92 428,92 C420,102 420,112 412,124 C392,158 344,176 308,162 Z';
      const F3 = 'M316,152 C302,140 306,124 320,112 C326,104 328,94 328,86 C338,96 350,102 364,104 C370,98 374,90 380,84 C382,98 386,106 392,112 C380,142 346,162 316,152 Z';
      const TIP = p(F1, R, 8, K) + clip('te85', F1, p('M340,190 L372,80 L424,10 L480,60 L440,190 Z', RD)) + p(F2, G) + p('M352,170 C384,150 396,120 398,50 C394,70 400,84 410,92 L428,92 C420,102 420,112 412,124 C398,148 376,162 352,170 Z', GD) + p(F3, '#FFF0B8') + ln(F1, K, 8);
      const all = barbs;
      const SH = 'M150,488 C176,330 210,170 322,118';
      const sil = (c, w) => all.map(([x, y, a, l, g]) => at(x, y, a, p(leaf(l, g), c, w, c))).join('') + ln(SH, c, w + 14) + p(F1, c, w, c);
      const [mx, my, ma] = B(.52);
      const EYE = 'M0,-70 C40,-40 46,20 0,56 C-46,20 -40,-40 0,-70 Z';
      return box(64, -16, 424, 540) + rim(sil, K, W)
        + all.map(([x, y, a, l, w, c]) => at(x, y, a, p(leaf(l, w), c[0], 7, K) + p(`M0,0 L${w * .1},${-l + 6} C${w * .86},${-l * .7} ${w * .86},${-l * .32} ${w * .36},2 Z`, c[1]) + ln(`M${-w * .3},${-l * .42} C${-w * .4},${-l * .6} ${-w * .3},${-l * .72} ${-w * .1},${-l * .82}`, c[2], 5))).join('')
        + ln(SH, K, 24) + ln(SH, GL, 11) + ln('M154,488 C180,332 214,174 324,122', GD, 4) + TIP
        + at(mx, my, ma, p(EYE, G, 9, K) + p('M0,-70 C40,-40 46,20 0,56 Z', GD) + at(0, 4, 0, p(EYE, T, 7, K), .68) + at(0, 10, 0, p(EYE, VD, 8, K), .38) + dot(-5, 2, 4.5, W)); } };

  // ---------- Boise: the russet B ----------
  out['boise_spuds_alt_1985.png'] = { colors: ['#6B4226', '#F2C14E', '#FFFFFF'], about: 'A cap letter: a B cut out of an Idaho russet, with the rough brown skin left on the front, the pale flesh showing where the knife went, and a sprig of potato leaves and blossom growing from the top. Most Idaho potatoes are Russet Burbanks, long, brown and netted, whose other name is the Netted Gem.',
    svg: () => { const N = '#6B4226', NL = '#96643B', NLL = '#BE8B58', ND = '#4A2A16', K = '#22120A', Y = '#F2C14E', YL = '#FFE7A3', YD = '#C98F25', W = '#FFFFFF', V = '#3F7A3A', VL = '#6DAF4E', VD = '#24502A';
      const OUTER = 'M70,122 C66,92 84,76 112,78 C160,84 214,66 274,74 C344,82 384,118 382,172 C380,206 364,228 342,242 C386,258 410,294 406,344 C402,404 352,440 282,438 C222,434 160,448 104,440 C78,436 66,418 72,394 C78,376 104,380 108,360 C114,300 104,216 110,162 C110,142 76,146 70,122 Z';
      const H1 = 'M196,146 C222,138 252,140 270,146 C292,154 296,188 276,202 C256,212 222,208 198,208 C190,190 190,166 196,146 Z', H2 = 'M196,284 C226,276 260,278 284,286 C312,298 312,346 286,358 C258,368 222,364 196,362 C188,338 188,306 196,284 Z';
      const L = OUTER + ' ' + H1 + ' ' + H2, face = (c, w = 0, s = 'none') => `<path d="${L}" fill="${c}" fill-rule="evenodd" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
      const D = 38, off = (k, s) => `<g transform="translate(${k} ${k * .9})">${s}</g>`;
      const run = (a, b, c, w, s) => { let r = ''; for (let k = b; k >= a; k -= 2) r += off(k, face(c, w, s)); return r; };
      const LEAF = 'M0,6 C-34,-8 -44,-56 0,-100 C44,-56 34,-8 0,6 Z';
      const leaf = (x, y, a, k, c, d) => at(x, y, a, p(LEAF, c, 9, K) + p('M0,2 C32,-10 40,-54 0,-94 Z', d) + ln('M0,0 V-78 M0,-28 L-17,-44 M0,-50 L-15,-64 M0,-28 L17,-44 M0,-50 L15,-64', K, 4.5), k);
      const PET = 'M0,4 C-24,-8 -28,-34 -12,-48 L0,-40 L12,-48 C28,-34 24,-8 0,4 Z';
      const bloom = (x, y, k) => at(x, y, 8, [0, 72, 144, 216, 288].map(a => at(0, 0, a, p(PET, W, 7, K) + p('M0,0 C20,-8 24,-32 12,-44 L4,-38 Z', '#E4DCC8'))).join('') + p('M0,-15 L6,-5 L15,-3 L8,5 L9,15 L0,10 L-9,15 L-8,5 L-15,-3 L-6,-5 Z', Y, 5, K), k);
      const SPR = [[176, 78, -62, 1.02, VL, V], [186, 70, -8, .98, VL, V], [214, 76, 74, 1.02, V, VD]];
      const sil = (c, w) => { let r = ''; for (let k = 0; k <= D; k += 6) r += off(k, p(OUTER, c, w, c)); return r + SPR.map(([x, y, a, k]) => at(x, y, a, p(LEAF, c, w / k, c), k)).join('') + dot(218, 40, 46, c, w, c); };
      // the net on the skin and its eyes
      let net = ''; const rnd = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(1985);
      for (let i = 0; i < 62; i++) { const x = 70 + rnd() * 340, y = 76 + rnd() * 366, a = rnd() * 80 - 40, l = 6 + rnd() * 9; net += at(x, y, a, ln(`M${-l},0 Q0,${rnd() * 8 - 4} ${l},0`, x > 330 || (y < 420 && i % 4) ? ND : '#A87343', 4)); }
      const eye = (x, y, a, k = 1) => at(x, y, a, p('M-22,0 C-12,-13 12,-13 22,0 C12,8 -12,8 -22,0 Z', ND) + ln('M-24,-4 C-12,-18 12,-18 24,-4', K, 6) + ln('M-14,11 C-4,15 6,15 14,11', NLL, 4.5), k);
      return box(6, -52, 476, 566) + rim(sil, K, W)
        + run(2, D, K, 12, K) + run(18, D, Y, 0) + run(2, 18, YL, 0) + `<g opacity="1">${off(D, face('none', 3, YD))}</g>`
        + face(N, 9, K) + `<clipPath id="bo85"><path d="${L}" clip-rule="evenodd"/></clipPath><g clip-path="url(#bo85)">` + p('M60,60 H300 C230,92 170,96 150,130 C136,210 146,330 128,400 L110,450 H60 Z', NL) + p('M276,66 C360,80 392,120 388,180 C380,220 360,232 340,240 C330,226 352,200 350,168 C346,124 316,96 276,66 Z M410,300 C420,400 350,450 270,446 L170,450 C250,420 330,430 360,380 C378,346 372,300 350,262 Z', ND) + net + p('M88,96 C120,96 160,96 200,90 L196,102 C160,110 122,112 92,110 Z', NLL) + '</g>'
        + eye(150, 176, -70, .9) + eye(318, 122, 30) + eye(152, 320, -80, .95) + eye(338, 392, -40) + eye(228, 246, 0, .85) + eye(214, 402, 6, .9) + face('none', 9, K)
        + SPR.map(q => leaf(...q)).join('') + bloom(218, 40, 1); } };

  // ---------- Knoxville: the Sunsphere over the haze ----------
  out['knoxville_smokies_alt_1985.png'] = { colors: ['#2F5D7C', '#E58A2B', '#FFFFFF'], about: 'The Sunsphere, the tower that was the symbol of the 1982 World\'s Fair in Knoxville and stayed on the skyline after it closed: a ball of gold glass, 75 feet across, on a steel truss, 266 feet high in all. The glass has real gold in it. It stands here on the blue ridges of the Smoky Mountains, as the sun did on the club\'s first mark. The real tower stands downtown, near where the fair was.',
    svg: () => { const B = '#2F5D7C', BL = '#6FA3C4', BLL = '#B9D8E8', BD = '#1B3B54', K = '#0C1D2B', W = '#FFFFFF', tones = ['#8F4310', '#B9601A', '#E58A2B', '#F4A93F', '#FFC865', '#FFE6A6'];
      // a ball of flat glass triangles: an icosahedron, each face cut in nine, turned a little
      const cx = 250, cy = 156, r = 138, f = (1 + Math.sqrt(5)) / 2, nm = v => { const l = Math.hypot(...v); return v.map(q => q / l); };
      const IV = [[-1, f, 0], [1, f, 0], [-1, -f, 0], [1, -f, 0], [0, -1, f], [0, 1, f], [0, -1, -f], [0, 1, -f], [f, 0, -1], [f, 0, 1], [-f, 0, -1], [-f, 0, 1]].map(nm);
      const IF = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
      const turn = ([x, y, z]) => { const a = .32, b = .42; [x, z] = [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)]; [y, z] = [y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; return [x, y, z]; };
      const LT = nm([-.55, .62, .62]), S = 3; let ball = '';
      for (const [a, b, c] of IF) { const pt = (i, j) => turn(nm([0, 1, 2].map(k => (IV[a][k] * (S - i - j) + IV[b][k] * i + IV[c][k] * j) / S)));
        const tri = []; for (let i = 0; i < S; i++) for (let j = 0; j < S - i; j++) { tri.push([pt(i, j), pt(i + 1, j), pt(i, j + 1)]); if (i + j < S - 1) tri.push([pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]); }
        for (const t of tri) { const n = nm([0, 1, 2].map(k => t[0][k] + t[1][k] + t[2][k])); if (n[2] < -.12) continue; const d = n[0] * LT[0] + n[1] * LT[1] + n[2] * LT[2], jit = ((Math.abs(Math.round(n[0] * 97 + n[1] * 61)) % 3) - 1) * .09;
          ball += p(poly(t.map(([x, y]) => [cx + x * r, cy - y * r])), tones[Math.max(0, Math.min(5, Math.floor((d + jit + .35) * 4.6)))], 5, '#6E300A'); } }
      const CIR = `M${cx - r},${cy} A${r},${r} 0 1 1 ${cx + r},${cy} A${r},${r} 0 1 1 ${cx - r},${cy} Z`;
      const TOW = 'M182,272 H318 L298,312 L308,470 H192 L202,312 Z';
      const HILL = 'M22,474 C40,446 62,436 78,412 C94,386 112,374 130,376 C152,378 164,400 182,416 C202,434 224,446 246,448 C274,446 304,428 322,402 C340,372 358,350 380,350 C404,350 418,378 432,402 C446,424 466,446 480,474 C420,502 80,502 22,474 Z';
      const sil = (c, w) => dot(cx, cy, r, c, w, c) + p(TOW, c, w, c) + p(HILL, c, w, c);
      const beam = (d, w = 9) => ln(d, K, w + 9) + ln(d, BLL, w);
      return box(-4, -8, 510, 528) + rim(sil, K, W)
        + p(TOW, BD, 9, K) + beam('M206,316 L298,372 M294,316 L202,372 M202,372 L302,434 M298,372 L198,434') + beam('M202,372 H298 M200,434 H300') + beam('M205,312 L196,460 M295,312 L304,460', 12) + p('M176,268 H324 L302,314 H198 Z', B, 9, K) + p('M184,272 H250 V310 H202 Z', BL)
        + p(CIR, tones[2], 9, K) + clip('kn85', CIR, ball) + ln(CIR, K, 10)
        + p(HILL, BL, 9, K) + clip('kn85h', HILL, p('M130,372 C146,392 128,410 146,446 L200,470 L246,450 C200,440 176,376 130,372 Z M380,346 C402,372 378,396 402,432 L484,484 C450,430 430,346 380,346 Z', B)
          + p('M10,470 L70,446 L110,440 L150,456 L200,446 L250,464 L300,446 L350,424 L390,438 L430,450 L490,480 V510 H10 Z', B) + p('M10,488 C60,466 110,478 160,472 C220,464 270,484 330,468 C390,456 440,470 490,488 V515 H10 Z', BD)
          + ln('M58,452 C84,440 96,452 120,446 M300,436 C326,428 340,434 360,424', BLL, 8) + ln('M88,430 C96,412 104,400 118,394 M340,400 C348,384 356,374 370,368', BLL, 8)) + ln(HILL, K, 9); } };

  return out;
};
