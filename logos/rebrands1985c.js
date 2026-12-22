// The 1985 alternate marks (cap insignia and second badges) of Monterrey, Milan, Cairo, Chicago's Whales and Bordeaux.
// One idea each that reads at 32px, drawn richly: two or three tones per color, light from the upper left, texture in the main shape.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dash = (d, c, w, a, o = 0) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${a}" stroke-dashoffset="${o}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  const pol = (r, a, cx = 250, cy = 250) => `${(cx + r * Math.sin(a)).toFixed(1)},${(cy - r * Math.cos(a)).toFixed(1)}`;

  // ---------- Monterrey: the Sultana ----------
  out['monterrey_sultanes_alt_1985.png'] = { colors: ['#155918', '#FFC001'], about: 'The Sultana herself. Monterrey has long been called la Sultana del Norte, the Sultana of the North, and the ballclub is named for the city, but until now its badges had shown only a sultan\'s turban, palace door and crescent. The 1985 cap badge gives the city a face, with a green veil and a gold crown that carries the club\'s crescent.',
    svg: () => { const G = '#155918', GL = '#2F8A35', GH = '#62B85C', GD = '#0B3A10', Y = '#FFC001', YL = '#FFE583', YD = '#D88C00', YDD = '#8F5600', K = '#061F0A', W = '#FFFFFF', S = '#E9AE74', SL = '#FACB98', SD = '#C27F48', H = '#1C120C', HL = '#5A3A24', L = '#B8322A';
      const VEIL = 'M250,100 C150,100 88,164 86,262 C84,344 66,410 24,462 C84,500 166,520 250,520 C334,520 416,500 476,462 C434,410 416,344 414,262 C412,164 350,100 250,100 Z';
      const HAIR = 'M250,150 C176,150 136,196 134,272 C132,344 146,404 168,446 H332 C354,404 368,344 366,272 C364,196 324,150 250,150 Z';
      const FACE = 'M250,176 C194,176 166,212 166,268 C166,322 186,362 220,394 C238,410 262,410 280,394 C314,362 334,322 334,268 C334,212 306,176 250,176 Z';
      const NECK = 'M208,372 V430 L176,470 H324 L292,430 V372 Z';
      const COL = 'M168,430 C190,456 220,466 250,466 C280,466 310,456 332,430 L352,474 C322,500 286,510 250,510 C214,510 178,500 148,474 Z';
      const CR = 'M112,212 L72,70 L146,132 L166,72 L204,102 H296 L334,72 L354,132 L428,70 L388,212 C340,184 160,184 112,212 Z';
      const BAND = 'M106,178 C170,150 330,150 394,178 L388,216 C330,188 170,188 112,216 Z';
      const MOON = 'M186,2 A72,72 0 1 0 314,2 A74,74 0 0 1 186,2 Z';
      const tips = [[70, 64, 15], [165, 64, 14], [335, 64, 14], [430, 64, 15]];
      const sil = (c, w) => [VEIL, CR, MOON].map(d => p(d, c, w, c)).join('') + tips.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const gem = (x, y, a, k) => at(x, y, a, p('M0,-19 L22,0 L0,19 L-22,0 Z', GL, 7, K) + p('M0,-15 L-17,0 L0,0 Z', '#A6E39A') + p('M0,15 L17,0 L0,0 Z', G), k);
      const EYE = 'M182,274 C196,258 224,257 241,281 C224,291 198,290 182,274 Z';
      return box(-12, -44, 524, 600) + sil(K, 56) + sil(W, 34) + sil(K, 12)
        + p(VEIL, G, 9, K) + clip('mo85v', VEIL, p('M300,96 C380,130 392,220 394,300 C396,380 420,430 480,460 L440,540 H330 C360,440 372,360 366,272 Z', GD)
          + p('M200,100 C130,130 108,190 106,270 C104,350 90,410 44,466 L84,486 C124,420 132,350 128,270 C128,210 150,170 200,140 Z', GL)
          + ln('M112,250 C110,340 100,400 66,456 M400,250 C402,340 412,400 446,452', GH, 5) + ln('M134,330 C134,400 124,440 104,488 M366,330 C366,400 376,440 396,488 M388,300 C392,380 402,430 420,470', K, 5)
          + ln('M24,454 C84,492 166,512 250,512 C334,512 416,492 476,454', Y, 22) + ln('M36,444 C90,478 166,498 250,498 C334,498 410,478 464,444', K, 5))
        + ln(VEIL, K, 8)
        + p(HAIR, H, 8, K) + flip(ln('M152,250 C146,320 152,380 172,430 M166,330 C168,372 178,400 194,424', HL, 6))
        + p(NECK, S, 8, K) + clip('mo85n', NECK, p('M200,366 H300 V404 C270,428 230,428 200,398 Z', SD) + p('M262,400 H330 V480 H270 Z', SD))
        + p(COL, Y, 8, K) + clip('mo85c', COL, p('M168,430 C190,456 220,466 250,466 V484 C210,484 176,470 158,452 Z', YL) + p('M250,520 V494 C290,494 330,478 346,460 L360,480 L300,520 Z', YD)) + ln(COL, K, 7) + gem(250, 488, 0, .8) + gem(200, 480, 14, .55) + gem(300, 480, -14, .55)
        + p(FACE, S, 8, K) + clip('mo85f', FACE, p('M250,176 C306,176 340,210 340,268 C340,330 310,380 262,412 C290,360 304,320 300,280 C298,240 280,214 250,206 Z', SD) + p('M160,200 H340 V218 C290,196 210,196 160,226 Z', '#9A5F33')
          + p('M174,250 C176,232 200,226 228,230 L236,250 L240,316 L214,330 C190,326 176,300 174,250 Z', SL) + p('M224,380 C240,374 252,378 256,384 C250,396 236,398 224,380 Z', SL))
        + ln(FACE, K, 7)
        + flip(p('M172,252 C188,230 222,232 242,250 C222,244 196,244 172,252 Z', H, 5, H) + p(EYE, W, 0) + clip('mo85e', EYE, dot(214, 273, 14, G) + dot(214, 273, 7.5, K)) + ln('M166,264 L182,274 C196,258 224,257 241,281', K, 9) + ln('M190,286 C204,292 224,292 238,282', K, 4) + dot(209, 270, 4, W))
        + ln('M262,288 C263,298 266,310 268,320', SD, 6) + ln('M232,322 C236,330 244,328 250,333 C256,328 264,330 268,322', '#6B3515', 6)
        + p('M216,356 C230,346 242,343 250,348 C258,343 270,346 284,356 C270,376 230,376 216,356 Z', L, 5, '#5C120F') + ln('M220,357 C236,360 264,360 280,357', '#5C120F', 4) + ln('M240,367 H254', '#F08A78', 5)
        + flip(at(150, 340, 0, dot(0, 0, 15, Y, 7, K) + p('M-14,18 H14 L0,56 Z', Y, 7, K) + p('M-6,24 H0 V42 Z', YL)))
        + p(CR, Y, 9, K) + clip('mo85k', CR, p('M72,70 L146,132 L140,200 L112,212 Z M166,72 L212,122 L206,200 H176 Z M288,122 L334,72 L326,200 H288 Z', YL) + p('M146,132 L166,72 L172,200 H144 Z M334,72 L354,132 L350,206 H328 Z M354,132 L428,70 L388,212 H362 Z', YD)) + ln(CR, K, 8)
        + p(BAND, Y, 8, K) + clip('mo85b', BAND, p('M106,176 C170,148 330,148 394,176 V184 C330,160 170,160 106,188 Z', YL) + p('M106,214 C170,184 330,184 394,214 V204 C330,176 170,176 106,204 Z', YD)) + ln(BAND, K, 7)
        + gem(250, 176, 0, 1.15) + gem(184, 181, -6, .75) + gem(316, 181, 6, .75) + gem(136, 192, -14, .6) + gem(364, 192, 14, .6)
        + tips.map(([x, y, r]) => dot(x, y, r, Y, 8, K) + dot(x - 4, y - 5, 4.5, YL)).join('')
        + p(MOON, Y, 9, K) + clip('mo85m', MOON, p('M176,-4 C170,66 210,112 262,116 L246,94 C212,84 194,52 196,10 Z', YL) + p('M320,-4 C330,76 276,122 226,114 C284,106 308,62 306,10 Z', YD)) + ln(MOON, K, 8); } };

  // ---------- Milan: the viper, coiled to strike ----------
  out['milan_vipers_alt_1985.png'] = { colors: ['#111111', '#D8C18D', '#FFFFFF', '#C8102E'], about: 'A real snake this time, not the crowned serpent of the city\'s old rulers: a viper coiled up and ready to strike, for the club\'s second badge. The dark bars and the turned-up snout are those of the asp viper, which lives in the hills of northern Italy.',
    svg: () => { const S = '#D8C18D', SL = '#F4E8C6', SD = '#A98C52', SDD = '#6B552A', K = '#111111', W = '#FFFFFF', R = '#C8102E', RD = '#7A0A1C', RL = '#F0566A';
      const C1 = 'M60,424 C60,474 140,492 250,492 C360,492 440,474 440,424 C440,372 360,350 250,350 C140,350 60,372 60,424 Z';
      const C2F = 'M106,366 C110,410 180,424 256,424 C340,424 400,402 400,356';
      const C2 = C2F + ' C396,320 330,304 256,304 C180,304 108,322 106,366 Z';
      const NK = 'M366,392 C436,330 370,294 290,288 C240,284 210,276 180,262 C110,232 110,140 190,116';
      const TL = 'M430,430 C474,420 494,384 486,336', TT = 'M414,456 C470,452 506,400 490,306 C484,350 474,388 430,404 Z';
      const UH = 'M160,74 C186,28 246,4 306,10 C350,14 398,22 436,4 C452,24 452,60 438,80 C396,98 340,104 296,126 C270,146 244,164 212,160 C166,152 142,112 160,74 Z';
      const LJ = 'M206,156 C240,164 272,148 296,126 C314,152 352,172 414,178 C424,196 410,214 390,216 C326,224 240,214 200,182 C190,170 194,158 206,156 Z';
      const MO = 'M270,136 L430,84 L406,184 C350,178 300,166 270,136 Z';
      const TG = 'M306,146 C350,150 390,122 432,128 C452,130 462,122 484,104 L470,132 L500,140 C476,148 456,148 432,144 C394,140 356,170 306,162 Z';
      const sil = (c, w) => [C1, C2, NK].map(d => ln(d, c, 70 + w)).join('') + p(C1, c, w, c) + p(TT, c, w, c) + [UH, LJ, MO, TG].map(d => p(d, c, w, c)).join('');
      const tube = (d, id, w = 70) => ln(d, K, w + 16) + ln(d, SD, w) + `<g transform="translate(-3 -7)">${ln(d, S, w - 16)}</g>` + `<g transform="translate(0 3)">${dash(d, SDD, w - 22, '3 11', 4)}</g>` + `<g transform="translate(0 -3)">${dash(d, K, w - 16, '17 27', 12)}</g>` + `<g transform="translate(-4 -20)">${dash(d, SL, 7, '20 24', 22)}</g>`;
      return box(-10, -34, 544, 598) + sil(K, 58) + sil(W, 38) + sil(K, 14)
        + p(TT, S, 9, K) + clip('mi85t', TT, dash(TL, K, 60, '12 15', 2)) + ln(TT, K, 8)
        + p(C1, K) + tube(C1) + p(C2, K) + tube(C2) + tube(NK) + `<g stroke-linecap="butt">${tube(C2F).replace(/stroke-linecap="round"/g, '')}</g>`
        + p(MO, RD, 8, K) + p('M290,150 C330,150 380,160 408,170 L404,184 C350,178 310,168 290,150 Z', R)
        + p(TG, R, 6, K) + ln('M330,152 C364,150 392,132 428,135', RL, 4)
        + p('M330,102 C332,126 336,136 330,150 C348,136 356,118 354,96 Z', SL, 6, K) + p('M384,86 C390,126 392,146 382,170 C408,146 418,112 414,76 Z', W, 7, K) + p('M396,182 C392,166 392,160 396,148 C378,160 372,168 372,182 Z', W, 6, K)
        + p(LJ, S, 9, K) + clip('mi85j', LJ, p('M190,160 C240,200 330,206 424,196 V230 H190 Z', SD) + ln('M306,150 C330,166 360,176 410,184', SL, 7) + ln('M250,176 V210 M284,170 V214 M318,178 V216 M352,188 V218', SDD, 4)) + ln(LJ, K, 8)
        + p(UH, S, 9, K) + clip('mi85u', UH, p('M150,120 C220,130 280,110 330,90 C380,76 420,70 450,50 V110 L300,130 L210,180 Z', SD) + p('M156,84 C190,34 250,14 306,18 C350,22 400,30 440,12 V32 C390,44 340,36 300,36 C240,36 196,56 170,100 Z', SL)
          + p('M296,74 C262,82 226,96 204,130 C194,150 206,170 226,166 C236,130 262,108 310,92 Z', K) + p('M176,56 L214,60 L196,82 L228,84 L204,112 L170,110 L150,90 Z M236,22 L262,34 L240,52 L214,40 Z', K)
          + ln('M268,46 l14,-6 M262,64 l14,-6 M236,72 l12,-5 M352,76 l14,-5 M372,54 l14,-4 M396,64 l12,-4 M388,82 l12,-4', SDD, 5)) + ln(UH, K, 8)
        + dot(422, 44, 6, K) + p('M294,52 C314,42 344,50 352,72 C334,86 304,82 294,52 Z', R, 7, K) + p('M325,50 L331,66 L326,80 L319,66 Z', K) + dot(312, 60, 4, W) + p('M280,40 C312,32 346,44 366,66 L358,72 C334,54 308,50 282,54 Z', K, 4, K); } };

  // ---------- Cairo: the jackal ----------
  out['cairo_pharohs_alt_1985.png'] = { colors: ['#F37A03', '#1F3A8A', '#FFFFFF'], about: 'Anubis, the jackal-headed god who watched over the dead and their tombs, in the club\'s blue and orange, with a striped headcloth and a broad beaded collar. A statue of him as a jackal lay at the door of the treasury in Tutankhamun\'s tomb, and went to the Egyptian Museum in Cairo.',
    svg: () => { const B = '#1F3A8A', BL = '#4565C4', BH = '#93ADF0', BD = '#12245E', K = '#0A1230', O = '#F37A03', OL = '#FFB057', OD = '#B95200', W = '#FFFFFF', SH = '#D5DDF2';
      const E1 = 'M172,196 C146,120 158,30 206,-58 C250,10 276,92 262,184 Z', E1I = 'M196,184 C178,120 184,50 208,-12 C236,40 248,104 240,176 Z';
      const E2 = 'M262,176 C258,110 282,40 324,-26 C348,50 346,120 318,186 Z';
      const HD = 'M196,178 C226,150 288,150 326,178 C346,194 364,210 400,222 C440,236 482,244 508,260 C522,276 516,300 496,306 C450,318 398,322 356,338 C330,350 312,370 304,400 H190 Z';
      const WIG = 'M224,164 C142,160 88,226 82,318 C78,392 60,446 26,498 C90,516 160,526 236,528 C272,450 274,380 252,322 C236,276 234,220 252,176 Z';
      const CH = 'M200,360 H304 C306,404 336,436 414,452 C424,470 430,486 432,502 C370,518 300,528 236,528 H200 Z';
      const sil = (c, w) => [E1, E2, HD, WIG, CH].map(d => p(d, c, w, c)).join('');
      const st = range(13, i => { const y = 150 + i * 32; return p(`M20,${y + 58} C110,${y + 34} 200,${y - 6} 300,${y - 30} V${y - 14} C200,${y + 10} 110,${y + 50} 20,${y + 74} Z`, B) + ln(`M20,${y + 57} C110,${y + 33} 200,${y - 7} 300,${y - 31}`, K, 5) + ln(`M20,${y + 75} C110,${y + 51} 200,${y + 11} 300,${y - 13}`, K, 4); });
      const arc = (r, c, w) => `<circle cx="300" cy="300" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
      const beads = (r, n, s) => range(n, i => { const a = i * 2 * Math.PI / n; return s(300 + r * Math.sin(a), 300 - r * Math.cos(a), a * 180 / Math.PI + 180); });
      return box(-4, -88, 552, 646) + sil(K, 56) + sil(W, 36) + sil(K, 12)
        + p(E2, BD, 9, K) + clip('ca85e', E2, p('M262,180 C262,110 286,50 322,-10 L306,60 C288,110 286,150 288,186 Z', B)) + ln(E2, K, 7)
        + p(CH, O, 9, K) + clip('ca85c', CH, arc(120, BD, 40) + arc(152, O, 24) + arc(177, W, 26) + arc(200, B, 20) + arc(222, O, 24) + [139, 164, 190, 210].map(r => arc(r, K, 5)).join('')
          + beads(177, 60, (x, y, a) => at(x.toFixed(1), y.toFixed(1), a.toFixed(1), p('M-9,-11 V13', 'none', 4, K))) + beads(152, 44, (x, y) => dot(x.toFixed(1), y.toFixed(1), 5, OL)) + beads(222, 60, (x, y) => dot(x.toFixed(1), y.toFixed(1), 6, OD))) + ln(CH, K, 8)
        + p(HD, B, 9, K) + clip('ca85h', HD, p('M190,400 C230,330 290,310 350,300 C410,292 470,296 520,280 V420 H190 Z', BD) + p('M226,172 C280,156 320,180 346,206 C380,232 440,248 500,262 L496,274 C440,268 390,262 350,244 C320,226 290,206 226,206 Z', BL)
          + ln('M300,176 C330,196 352,214 396,230 C430,242 462,248 486,256', BH, 7) + p('M476,240 C500,246 526,262 522,284 C506,288 486,280 474,262 Z', K)
          + ln('M262,350 L274,336 M284,358 L296,344 M250,382 L262,368 M280,388 L290,374', BL, 6)) + ln('M500,288 C450,294 404,290 372,302 C362,306 356,312 350,320', K, 7) + ln(HD, K, 8)
        + p('M292,232 C310,212 342,214 364,240 C344,254 312,254 292,232 Z', O, 8, K) + dot(330, 233, 11, K) + dot(326, 229, 4, W) + ln('M292,232 C280,238 270,250 262,268', K, 14) + ln('M284,238 C276,246 270,254 266,264', O, 6) + ln('M326,254 C322,274 310,286 290,290', K, 12) + ln('M325,256 C321,272 310,282 294,286', O, 5) + ln('M288,212 C308,194 338,196 360,212', K, 9)
        + p(WIG, O, 9, K) + clip('ca85w', WIG, p('M224,160 C150,160 100,226 96,318 C92,392 76,446 40,500 H100 C140,420 130,320 160,240 Z', OL) + p('M300,300 C240,360 230,440 190,530 H300 Z', OD) + st + ln('M252,176 C234,220 236,276 252,322 C274,380 272,450 236,520', K, 34) + ln('M252,176 C234,220 236,276 252,322 C274,380 272,450 236,520', O, 22)) + ln(WIG, K, 8)
        + p(E1, B, 9, K) + clip('ca85i', E1, p('M160,200 C144,120 160,40 206,-50 L200,20 C176,80 180,140 190,200 Z', BL)) + p(E1I, BD, 6, K) + clip('ca85j', E1I, p('M208,-12 C240,40 252,104 244,180 H222 C230,110 224,50 208,-12 Z', O) + ln('M206,40 C200,90 204,130 212,180', B, 7)) + ln(E1I, K, 6) + ln(E1, K, 8); } };

  // ---------- Chicago: the whale and the city's star ----------
  out['chicago_whales_alt_1985.png'] = { colors: ['#12457A', '#C8102E', '#FFFFFF'], about: 'The whale breaks out of a star from Chicago\'s flag. It is a sperm whale, the largest animal in the world with teeth, and it shows them here. The stars on the flag, adopted in 1917, have six points because Wallace Rice, who designed it, wanted them unlike the five-pointed ones of the states and the nation.',
    svg: () => { const N = '#12457A', NL = '#3478B8', NH = '#8FC3EA', ND = '#0A2B50', K = '#061A33', R = '#C8102E', RL = '#EC4258', RD = '#8C0A20', W = '#FFFFFF', SH = '#C9DDEC', SHD = '#8FAFC8';
      const P = Array.from({ length: 12 }, (_, i) => pol(i % 2 ? 142 : 290, i * Math.PI / 6)), ST = 'M' + P.join(' L') + ' Z';
      const BODY = 'M512,144 C470,104 372,98 290,122 C206,146 150,196 118,246 C108,262 100,250 94,222 L54,236 C58,306 94,378 166,408 C226,432 296,430 344,406 L316,328 C380,322 450,312 522,296 C534,250 534,186 512,144 Z';
      const JAW = 'M314,334 C360,356 430,376 496,370 C512,380 508,402 490,406 C430,418 384,416 342,408 C310,404 298,364 314,334 Z';
      const GAPE = 'M306,320 L520,290 L504,382 C430,384 350,360 306,320 Z';
      const FL = 'M58,250 C40,214 -4,204 -56,136 C-12,122 40,132 72,170 C76,112 112,62 172,36 C186,100 158,176 104,244 Z';
      const FIN = 'M292,356 C316,404 304,462 256,502 C222,470 216,408 238,360 Z';
      const sil = (c, w) => p(ST, c, w, c) + T(fish(c, w / .9));
      const T = g => `<g transform="translate(248 262) scale(.9) translate(-236 -270)">${g}</g>`, fish = (c, w) => [BODY, JAW, GAPE, FL, FIN].map(d => p(d, c, w, c)).join('');
      const tooth = (x, y, h, w = 9) => p(`M${x - w},${y} L${x},${y - h} L${x + w},${y} Z`, W, 5, K);
      return box(-86, -72, 646, 644) + sil(K, 56) + sil(W, 36) + p(ST, R, 12, K) + range(6, i => { const t = P[i * 2], l = P[(i * 2 + 11) % 12], r = P[i * 2 + 1]; return p(`M250,250 L${l} L${t} Z`, RL) + p(`M250,250 L${t} L${r} Z`, i > 0 && i < 4 ? RD : R); }) + ln(ST, K, 9)
        + T(fish(W, 28) + fish(K, 10)
        + p(FL, N, 8, K) + clip('ch85f', FL, p('M-60,136 C-10,150 50,180 80,240 L60,256 C40,214 -10,200 -60,136 Z', ND) + p('M176,36 C176,110 140,180 90,246 L120,240 L200,60 Z', ND) + ln('M-22,138 C20,142 52,160 72,196 M84,176 C92,120 122,84 158,58', NL, 9)) + ln(FL, K, 8)
        + p(GAPE, '#6E0A1C', 8, K)
        + p(JAW, SH, 8, K) + clip('ch85j', JAW, p('M290,376 C360,400 440,400 520,386 V430 H290 Z', SHD) + ln('M330,352 C380,372 440,384 492,380', W, 7))
        + [[362, 362], [390, 371], [418, 377], [446, 380], [474, 380]].map(([x, y]) => tooth(x, y, 34, 10)).join('') + ln(JAW, K, 7)
        + p(BODY, N, 9, K) + clip('ch85b', BODY, p('M60,236 C90,320 160,356 230,352 C290,350 330,320 370,316 L540,296 V440 H60 Z', SH) + p('M80,330 C150,410 250,410 350,370 V440 H80 Z', SHD)
          + p('M54,236 C80,316 150,340 220,334 C290,328 330,296 392,290 L540,262 L540,286 L400,310 C330,322 300,352 226,356 C150,356 80,320 50,240 Z', ND)
          + p('M530,150 C470,112 372,108 292,132 C212,156 160,204 124,262 L108,266 L90,220 L300,90 L540,100 Z', NL) + ln('M486,136 C430,118 360,118 306,134', NH, 9) + ln('M270,148 C250,156 234,166 218,178', NH, 9)
          + ln('M212,214 C196,226 184,240 174,256 M244,208 C224,222 208,240 198,260 M274,212 C254,226 240,244 230,264 M160,262 C156,272 154,280 154,290 M214,280 C210,288 208,296 208,306', NL, 6)
          + ln('M178,384 C220,396 270,396 310,384 M200,404 C240,412 280,410 306,402', W, 5) + p('M536,160 C520,200 524,250 508,302 L560,300 V150 Z', ND) + ln('M470,168 l18,6 M452,196 l22,4 M478,216 l16,4', NH, 6))
        + ln(BODY, K, 8) + ln('M318,326 C380,318 450,308 518,296', K, 9) + ln('M318,326 C306,322 300,314 298,304', K, 8)
        + p('M330,268 C344,256 364,258 376,276 C362,286 342,284 330,268 Z', W, 7, K) + dot(357, 271, 6.5, K) + ln('M322,250 L382,268', K, 12) + ln('M326,242 L380,257', NL, 6)
        + p(FIN, N, 9, K) + clip('ch85p', FIN, p('M292,350 C300,400 290,460 252,510 L320,480 V350 Z', ND) + ln('M248,376 C238,412 242,450 254,476', NL, 9)) + ln(FIN, K, 8)); } };

  // ---------- Bordeaux: the end of a barrel ----------
  out['bordeaux_vignerons_alt_1985.png'] = { colors: ['#8A1538', '#C5A253', '#FFFFFF'], about: 'The head of a wine barrel, burned with a brand the way a château marks its own. The barrique bordelaise, the 225-liter oak barrel of Bordeaux, is used by winemakers all over the world. The brand is a vine leaf lying in a crescent, the emblem on the city\'s arms, which stands for the bend of the Garonne that makes its harbor, the Port of the Moon.',
    svg: () => { const R = '#8A1538', RL = '#BC3A5E', RD = '#5A0A22', Y = '#C5A253', YL = '#EBD596', YH = '#F8EBC4', YD = '#94742E', YDD = '#5E4718', K = '#24060F', W = '#FFFFFF';
      const seg = (r0, r1, a, b) => `M${pol(r0, a)} L${pol(r1, a)} A${r1},${r1} 0 0 1 ${pol(r1, b)} L${pol(r0, b)} A${r0},${r0} 0 0 0 ${pol(r0, a)} Z`;
      const n = 26, stave = i => { const a = i * 2 * Math.PI / n, b = a + 2 * Math.PI / n; return p(seg(184, 220, a, b), [Y, YL, Y, YD][(i * 3 + (i >> 2)) % 4], 5, K); };
      const HEAD = circ(250, 250, 178), xs = [72, 128, 190, 250, 306, 370, 428];
      const planks = xs.slice(0, 6).map((x, i) => `<rect x="${x}" y="60" width="${xs[i + 1] - x}" height="380" fill="${[YL, Y, YL, '#D9BC74', YL, Y][i]}"/>`).join('')
        + ln('M92,190 C98,240 90,280 96,330 M112,170 C108,220 116,260 110,320 M148,110 C154,150 146,180 150,200 M168,330 C162,370 172,390 168,410 M330,90 C336,120 328,140 334,160 M350,340 C344,370 352,390 346,404 M388,140 C394,200 384,250 392,300 M410,200 C404,250 412,280 406,320 M212,84 C208,100 214,110 210,120 M282,380 C278,396 284,410 280,420 M228,386 C232,400 226,410 230,420', YD, 4) + xs.slice(1, 6).map(x => ln(`M${x},60 V440`, YDD, 5)).join('');
      const MOON = 'M126,176 A136,136 0 1 0 374,176 A128,128 0 0 1 126,176 Z';
      const half = [[0, -38], [14, -72], [36, -94], [46, -72], [74, -78], [68, -52], [96, -38], [76, -20], [88, 6], [58, 8], [64, 38], [38, 34], [36, 60], [16, 56], [0, 80]];
      const LEAF = 'M' + [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => `${250 + x},${206 + y}`).join(' L') + ' Z';
      return box(-18, -18, 536, 536) + dot(250, 250, 262, K) + dot(250, 250, 253, W) + dot(250, 250, 242, K) + dot(250, 250, 236, R)
        + p(seg(222, 236, -1.5, .5), RL) + p(seg(222, 236, 1.6, 3.7), RD) + range(12, i => { const [x, y] = pol(229, i * Math.PI / 6 + .26).split(','); return dot(x, y, 4.5, YL); }) + dot(250, 250, 221, K)
        + range(n, stave) + dot(250, 250, 184, K) + clip('bx85', HEAD, planks + p('M72,250 A178,178 0 0 1 428,250 A180,188 0 0 0 72,250 Z', YDD) + p(`M428,240 A178,178 0 0 1 90,330 A190,190 0 0 0 428,240 Z`, YD))
        + p(MOON, R, 9, K) + clip('bx85m', MOON, p('M110,170 C120,300 170,372 262,384 L250,352 C190,340 146,280 134,190 Z', RL) + p('M390,170 C380,320 300,392 226,376 C310,366 356,290 366,190 Z', RD)) + ln(MOON, K, 8)
        + ln('M250,168 C252,140 246,124 232,112', K, 22) + p(LEAF, R, 9, K) + clip('bx85l', LEAF, p('M250,100 L250,300 L330,300 L360,100 Z', RD) + p('M250,168 L156,130 L170,170 Z M250,168 L170,210 L190,240 Z M250,168 L236,130 L214,112 L204,134 Z M250,168 L216,260 L250,300 Z M250,168 L326,130 L342,168 Z M250,168 L330,212 L308,244 Z', RL)
          + ln('M250,168 V286 M250,168 L176,146 M250,168 L324,146 M250,168 L194,234 M250,168 L306,234 M250,168 L216,122 M250,168 L284,122', YL, 6)) + ln(LEAF, K, 8) + ln('M250,166 C252,140 246,124 232,112', RL, 9); } };

  return out;
};
