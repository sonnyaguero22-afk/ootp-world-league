// 2001: Austin (a free-tailed bat that is an electric guitar), Oklahoma City (a bison for a comet) and Stockholm (Lucia's crown of
// candles) redrawn. `data-edge` marks what the renderer trims to.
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
  const both = s => s + g('translate(500 0) scale(-1 1)', s);

  // ---------- Austin: a free-tailed bat, and the tail is the neck of a guitar ----------
  out['austin_bats_2001.png'] = { colors: ['#4B2E83', '#A1A9AD'],
    about: "The bats under Austin’s Congress Avenue Bridge are Mexican free-tailed bats, and they are called that because the tail does not stop where the skin between the legs does. It carries on past it. On this one it carries on into the neck of an electric guitar, with the strings running down from the chest and the city’s name inlaid between the frets. The Texas Legislature made the free-tailed bat the state’s official flying mammal in 1995, and the city council made “Live Music Capital of the World” Austin’s official slogan in 1991.",
    svg: () => { const V = '#4B2E83', VL = '#7350B5', VH = '#A98BE0', VD = '#2E1A57', S = '#A1A9AD', SL = '#D3D9DC', SH = '#F4F7F8', SD = '#6B7479', K = '#120A22', W = '#FFFFFF', FN = 'Showcard Gothic, Impact, sans-serif';
      const WING = 'M280,150 C322,128 346,66 384,16 C390,2 400,-8 412,-12 C414,2 414,12 420,22 C478,34 540,84 560,160 C566,196 560,226 546,252 C520,216 474,218 452,280 C424,246 384,250 362,312 C342,292 318,294 296,318 Z';
      const TORSO = 'M250,96 C308,96 330,136 324,196 C320,250 304,296 284,330 H216 C196,296 180,250 176,196 C170,136 192,96 250,96 Z';
      const HEAD = 'M250,-6 C292,-8 326,18 330,58 C332,96 300,126 278,138 C268,146 232,146 222,138 C200,126 168,96 170,58 C174,18 208,-8 250,-6 Z';
      const EAR = 'M256,10 C266,-44 314,-84 366,-84 C388,-40 380,26 334,72 C318,44 290,18 256,10 Z';
      const NECK = 'M220,322 H280 V536 H220 Z';
      const PEG = 'M220,528 H280 C286,548 306,552 312,572 L318,626 L286,612 L250,640 L214,612 L182,626 L188,572 C194,552 214,548 220,528 Z';
      const key = y => p(`M308,${y} h16 c4,-9 26,-9 26,5 c0,14 -22,14 -26,5 h-16 Z`, S, 6, K);
      const pair = (x, y, sk, t, c, w, st) => g(`translate(${x} ${y}) skewY(${sk})`, text(0, 0, 176, c, FN, t, fit(200) + (st ? halo(st, w) : '')));
      const word = (c, w, st, dy = 0) => pair(104, 462 + dy, 11, 'BA', c, w, st) + pair(396, 462 + dy, -11, 'TS', c, w, st);
      const sil = (c, w) => both(p(WING, c, w, c) + p(EAR, c, w, c) + key(576).replace(/fill="[^"]*"/g, `fill="${c}"`).replace(/stroke="[^"]*"/g, `stroke="${c}"`).replace(/stroke-width="6"/g, `stroke-width="${w}"`)) + [HEAD, NECK, PEG, TORSO].map(d => p(d, c, w, c)).join('') + word(c, w, c);
      const pick = y => p(`M200,${y - 15} H300 Q306,${y - 15} 306,${y - 9} V${y + 9} Q306,${y + 15} 300,${y + 15} H200 Q194,${y + 15} 194,${y + 9} V${y - 9} Q194,${y - 15} 200,${y - 15} Z`, K, 0) + p(`M202,${y - 9} H298 V${y + 9} H202 Z`, VD) + range(6, i => dot(215 + i * 14, y, 4.6, SH));
      const strings = range(6, i => ln(`M${215 + i * 14},172 L${227 + i * 9.2},330`, i % 2 ? SH : SL, 2.6));
      return box(-86, -108, 672, 774) + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + both(p(WING, V, 9, K) + clip('auw', WING, p('M400,24 C450,90 520,170 546,252 L590,240 L570,60 L440,-20 Z', VL) + p('M400,24 C430,100 450,190 452,280 C474,218 520,216 546,252 C520,170 460,84 400,24 Z', V) + p('M400,24 C420,110 400,220 362,312 C384,250 424,246 452,280 C450,190 430,100 400,24 Z', VL, 0) + p('M400,24 C350,110 330,220 296,318 C318,294 342,292 362,312 C400,220 420,110 400,24 Z', VD)
            + p('M400,24 C480,60 530,110 552,190 C520,120 470,74 400,24 Z', VH))
          + ln('M404,26 C480,100 530,180 546,250 M402,28 C440,110 452,200 452,276 M398,30 C414,120 392,230 362,308', K, 12) + ln('M404,26 C480,100 530,180 546,250 M402,28 C440,110 452,200 452,276 M398,30 C414,120 392,230 362,308', VH, 4.5)
          + p('M290,150 C330,124 352,72 390,22 L404,34 C376,84 350,140 312,170 Z', VL, 6, K) + ln('M322,136 C346,110 364,74 384,46', VH, 5) + p(WING, 'none', 9, K)
          + p('M384,16 C390,2 400,-8 412,-12 C414,2 414,12 420,22 C410,34 392,32 384,16 Z', SL, 6, K))
        + p(TORSO, S, 9, K) + clip('aut', TORSO, p('M250,96 C200,96 176,140 182,200 C188,260 204,300 222,334 H170 V96 Z', SL) + p('M290,96 C322,150 306,260 276,336 H340 V96 Z', SD)) + p(TORSO, 'none', 9, K)
        + p('M206,160 H294 V180 H206 Z', SH, 6, K)
        // the neck is the tail
        + p(PEG, V, 9, K) + p('M250,630 L214,602 L190,612 L196,574 C202,558 220,554 228,538 H250 Z', VL) + both(key(576)) + p(PEG, 'none', 8, K) + dot(250, 584, 13, SH, 5, K) + both(dot(288, 580, 8, SH, 4, K))
        + p(NECK, K, 9, K) + p('M224,322 H276 V532 H224 Z', VD) + range(7, i => p(`M222,${326 + i * 34} h56 v4 h-56 Z`, S)) 
        + 'AUSTIN'.split('').map((c, i) => text(250, 356 + i * 34, 29, SH, 'Franklin Gothic Heavy, Arial Black, sans-serif', c)).join('')
        + pick(212) + pick(262) + strings
        // feet holding on where the tail begins
        + both(p('M276,318 C296,312 312,322 312,340 L304,356 L300,344 L294,362 L287,346 L280,358 L274,340 Z', V, 6, K))
        + both(p(EAR, V, 9, K) + p('M282,4 C296,-32 324,-56 354,-62 C362,-26 354,14 332,44 C318,26 302,12 282,4 Z', VD) + ln('M302,-2 C316,-18 334,-28 350,-32 M316,12 C328,2 340,-6 350,-8 M326,28 C334,20 340,14 346,12', VL, 6))
        + p(HEAD, V, 9, K) + clip('auh', HEAD, p('M250,-10 C200,-10 170,20 170,60 L186,96 C186,50 206,16 262,10 Z', VL) + p('M300,-4 C330,20 332,60 322,90 L280,142 H340 V0 Z', VD))
        // the wrinkled lip, the nose and the teeth
        + p('M250,62 C286,60 312,80 304,104 C296,122 274,120 250,120 C226,120 204,122 196,104 C188,80 214,60 250,62 Z', S, 6, K) + p('M250,68 C220,66 200,82 202,98 C214,84 230,78 250,78 Z', SH) + ln('M214,90 V108 M228,88 V112 M272,88 V112 M286,90 V108', SD, 4.5)
        + p('M206,112 C226,122 274,122 294,112 C288,134 270,142 250,142 C230,142 212,134 206,112 Z', '#A3123A', 6, K) + p('M222,117 L230,136 L238,119 Z M278,117 L270,136 L262,119 Z', W, 3, K)
        + p('M236,66 C240,54 260,54 264,66 C264,78 256,82 250,82 C244,82 236,78 236,66 Z', K)
        + both(p('M268,54 C276,32 300,24 318,30 C318,50 298,64 268,54 Z', '#FFD34D', 6, K) + dot(292, 46, 6.5, K) + p('M260,50 C272,24 300,12 326,18 L322,30 C300,26 280,36 268,56 Z', VD, 5, K)) 
        + word(K, 16, K, 7) + word(SH, 13, K) + clip('aub', 'M-60,440 L250,502 L560,440 V340 L250,402 L-60,340 Z', word(S)) + clip('aub2', 'M-60,300 H560 V340 L250,402 L-60,340 Z', word(W)); } };

  // ---------- Oklahoma City: the comet is a bison ----------
  out['oklahoma_city_comets_2001.png'] = { colors: ['#005DAA', '#89D1F4'],
    about: "By the end of the nineteenth century the bison was all but gone. On October 11, 1907, five weeks before Oklahoma became a state, fifteen of them were put on a train at the Bronx Zoo in New York and sent home to the Wichita Mountains, southwest of Oklahoma City, and the herd there today goes back to them. The bison has been the state animal since 1972. In 2001 it is the comet as well, the shaggy head in front and the tail streaming off the hump behind it.",
    svg: () => { const B = '#005DAA', BL = '#2F8AD6', L = '#89D1F4', LH = '#D9F3FF', BD = '#003C73', N = '#062447', NL = '#12406F', K = '#03101F', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const TAIL = 'M330,46 C250,-10 150,0 40,20 C70,30 96,36 116,50 C40,54 -30,74 -96,106 C-50,106 -16,108 14,118 C-50,140 -92,170 -130,214 C-70,192 -30,186 10,190 C-24,214 -44,240 -56,276 C0,240 60,232 110,250 C96,268 90,284 88,304 C140,276 200,290 270,320 L400,250 Z';
      const CAPE = 'M196,60 C226,6 296,-14 348,14 C384,34 402,70 424,96 L470,180 L440,300 C436,350 420,386 392,420 L290,420 C258,396 236,340 214,290 C222,286 230,284 238,284 C204,262 180,232 172,200 C182,204 194,206 204,206 C180,168 176,130 184,100 C190,110 198,118 208,122 C196,98 192,78 196,60 Z';
      const HEAD = 'M396,86 C440,66 490,88 502,130 C510,160 518,186 530,214 C546,232 552,262 542,284 C530,308 500,314 478,308 C474,344 460,378 428,408 C428,390 424,376 416,366 C406,380 394,388 380,392 C386,372 382,356 374,344 C366,352 358,356 348,358 C354,330 346,300 340,270 C328,206 340,112 396,86 Z';
      const MOP = 'M370,128 C370,92 396,82 412,76 C430,54 456,58 468,70 C494,72 510,96 508,118 C520,130 520,150 514,164 C506,156 500,154 494,156 C494,172 488,184 478,192 C472,180 464,176 456,176 C452,192 444,202 430,208 C426,194 418,188 408,188 C402,202 390,210 376,212 C378,198 372,188 362,180 C354,160 356,140 370,128 Z';
      const HORN = 'M384,128 C346,104 344,44 384,0 C392,-8 402,-2 400,8 C396,42 408,66 436,80 C442,112 416,136 384,128 Z';
      const word = (c, w, st, dy = 0) => g(`translate(196 ${488 + dy}) skewX(-14)`, text(0, 0, 176, c, FN, 'COMETS', fit(640) + (st ? halo(st, w) : '')));
      const sil = (c, w) => [TAIL, CAPE, HEAD, HORN].map(d => p(d, c, w, c)).join('') + word(c, w, c);
      return box(-184, -38, 768, 580) + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + p(TAIL, L, 9, K) + clip('okt', TAIL, p('M340,40 C240,0 140,14 40,20 L116,50 C200,40 280,50 340,80 Z', LH)
            + p('M340,90 C200,66 60,86 -96,106 L14,118 C120,110 230,120 330,150 Z', BL) + p('M340,120 C220,100 120,108 14,118 C-50,140 -92,170 -130,214 C-20,150 200,150 340,190 Z', LH)
            + p('M330,170 C200,160 100,170 10,190 C-24,214 -44,240 -56,276 C10,214 160,210 330,240 Z', BL) + p('M330,220 C240,220 170,230 110,250 L88,304 C140,270 220,276 330,320 Z', B)
            + ln('M200,30 C150,26 110,26 80,28 M210,84 C130,80 60,88 0,100 M200,142 C110,142 30,160 -50,190 M200,190 C130,192 60,206 10,234 M220,250 C180,250 150,258 120,276', W, 6)) + p(TAIL, 'none', 9, K)
        + p(CAPE, B, 9, K) + clip('okc', CAPE, p('M196,60 C232,16 300,6 348,36 C384,56 402,84 424,96 L400,110 C340,60 270,50 208,122 Z', L) + p('M214,48 C250,20 300,20 340,42 C300,36 256,44 214,84 Z', LH)
            + p('M340,130 C320,220 330,300 360,400 H470 V100 Z', BD) + ln('M236,96 C222,130 226,160 246,190 M284,80 C262,120 262,170 284,214 M330,86 C306,130 300,180 318,236 M232,216 C246,246 266,266 290,276 M274,248 C288,284 306,304 330,320', BD, 9) + ln('M250,88 C238,122 242,150 260,178 M298,76 C278,116 278,160 298,200 M250,222 C262,244 278,258 298,266', BL, 7)) + p(CAPE, 'none', 9, K)
        + p(HEAD, N, 9, K) + clip('okh', HEAD, p('M478,120 C490,170 502,204 516,226 L546,236 L530,90 Z', BL) + p('M342,270 C348,296 352,318 346,344 L430,416 L480,306 C450,300 380,296 342,240 Z', NL) + ln('M362,284 C368,304 368,320 364,338 M388,300 C398,322 400,344 396,370 M416,308 C424,330 426,354 434,384 M446,312 C450,332 448,346 444,364', BL, 7)
            + p('M478,238 C498,222 530,226 560,250 L540,320 C510,320 480,316 460,300 C456,270 462,250 478,238 Z', NL)) + p(HEAD, 'none', 9, K)
        + ln('M470,286 C492,296 516,294 538,280', K, 7) + p('M504,250 C514,240 530,246 530,258 C520,266 504,264 504,250 Z', K) + ln('M494,240 C506,228 524,230 534,240', L, 6)
        + p('M430,196 L494,216 C482,236 444,232 430,196 Z', LH, 7, K) + dot(471, 217, 6.5, K) + ln('M422,192 L498,214', K, 11)
        + p(HORN, LH, 9, K) + p('M384,128 C346,104 344,44 384,0 C368,50 384,96 426,108 C414,126 400,132 384,128 Z', L) + ln('M364,82 l18,-8 M372,102 l18,-10', B, 5)  + p(HORN, 'none', 8, K)
        + p(MOP, NL, 9, K) + clip('okm', MOP, p('M370,128 C370,92 396,82 412,76 C430,54 456,58 468,70 C494,72 510,96 506,116 C494,96 474,94 462,102 C444,88 424,94 414,110 C394,110 382,124 380,146 L356,160 Z', BL) + ln('M400,128 C392,146 392,160 400,180 M430,118 C424,140 426,156 434,186 M460,120 C462,138 464,152 474,170 M488,118 C492,130 496,138 502,146', N, 7))
        + word(K, 18, K, 9) + word(W, 15, K) + clip('okw', 'M-200,430 H600 V520 H-200 Z', word(L)); } };

  // ---------- Stockholm: Lucia's crown ----------
  out['stockholm_crowns_2001.png'] = { colors: ['#006AA7', '#FECC00', '#FFFFFF'],
    about: "For 2001 the club found a crown that people wear. On December 13, in the dark of the year, Sweden has Lucia, who comes in singing with lit candles on her head. Skansen, the open-air museum in Stockholm, was putting on Lucia celebrations by the 1890s, and a photograph from there in 1896 shows the crown much as it is here, candles set in lingonberry leaves. In the late 1920s a Stockholm newspaper held a contest to choose one for the city, and the custom spread. The painted flower below is in the manner of kurbits, Swedish folk painting.",
    svg: () => { const B = '#006AA7', BL = '#2C95D0', BD = '#00477A', N = '#062A4D', Y = '#FECC00', YH = '#FFF0A0', YD = '#D99A00', O = '#F07C12', W = '#FFFFFF', C = '#FFF8E2', CD = '#DCCFA8', G = '#2F7D43', GL = '#62B25E', GD = '#14502B', R = '#D22330', RH = '#FF8B86', K = '#04182E', FN = 'Britannic Bold, Gill Sans MT, sans-serif';
      const CREST = 'M250,26 C372,26 464,120 464,248 C464,400 372,502 250,574 C128,502 36,400 36,248 C36,120 128,26 250,26 Z';
      const IN = 'M250,48 C360,48 442,132 442,248 C442,388 358,482 250,548 C142,482 58,388 58,248 C58,132 140,48 250,48 Z';
      const at = (t, r = 1) => [250 + 236 * r * Math.cos(t), 250 + 58 * r * Math.sin(t)];
      const LEAF = 'M0,0 C6,-17 28,-21 46,-8 C32,10 12,12 0,0 Z';
      const leaf = (x, y, a, s, f, hi) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})`, p(LEAF, f, 5, K) + ln('M8,-3 C18,-9 28,-11 38,-8', hi, 3.5));
      const RING = 'M-20,246 C-20,206 130,190 250,190 C370,190 520,206 520,246 C520,306 370,346 250,346 C130,346 -20,306 -20,246 Z';
      const wreath = (t0, t1, n, s) => range(n, i => { const t = t0 + (t1 - t0) * i / (n - 1), [x, y] = at(t), a = Math.atan2(58 * Math.cos(t), -236 * Math.sin(t)) * 180 / Math.PI; return leaf(x, y - 3, a - 32, s, i % 2 ? G : GD, GL) + leaf(x, y + 5, a + 34, s, i % 2 ? GL : G, i % 2 ? '#B7E08F' : GL); });
      const flame = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, p('M0,0 C-26,-4 -30,-32 -14,-54 C-6,-66 0,-78 0,-98 C16,-80 32,-52 28,-28 C26,-10 14,0 0,0 Z', Y, 6 / s, K) + p('M0,-4 C-18,-8 -20,-28 -8,-46 C-2,-54 2,-62 4,-72 C16,-52 22,-34 18,-20 C16,-8 8,-3 0,-4 Z', YH) + p('M0,-3 C-10,-6 -10,-20 0,-34 C10,-20 10,-6 0,-3 Z', O));
      const CAND = [[250, 306, 150, 1.14], [146, 296, 172, 1], [354, 296, 172, 1], [50, 268, 184, .86], [450, 268, 184, .86]];
      const candle = ([x, y, top, s]) => { const w = 25 * s; return p(`M${x - w},${top + 6} Q${x},${top - 6} ${x + w},${top + 6} V${y} H${x - w} Z`, C, 8, K) + p(`M${x + w * .3},${top + 3} L${x + w - 3},${top + 8} V${y} H${x + w * .3} Z`, CD) + p(`M${x - w + 3},${top + 8} Q${x},${top - 2} ${x + w - 3},${top + 8} V${top + 26} q-5,14 -10,0 q-5,-9 -9,2 q-5,28 -12,2 q-5,-10 -10,0 Z`, W) + ln(`M${x},${top + 2} V${top - 8}`, K, 6) + flame(x, top - 6, s); };
      const TX = (c, w, st, dy = 0) => `<defs><path id="stt" d="M66,378 Q250,440 434,378"/></defs>` + g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="76" fill="${c}" text-anchor="middle"${st ? halo(st, w) : ''}><textPath href="#stt" startOffset="50%"${fit(334)}>STOCKHOLM</textPath></text>`);
      const lf = (c, w) => CAND.map(([x, y, top, s]) => p(`M${x - 26 * s},${top} H${x + 26 * s} V${y} H${x - 26 * s} Z`, c, w, c) + g(`translate(${x} ${top - 6}) scale(${s})`, p('M0,0 C-26,-4 -30,-32 -14,-54 C-6,-66 0,-78 0,-98 C16,-80 32,-52 28,-28 C26,-10 14,0 0,0 Z', c, w / s, c))).join('');
      const sil = (c, w) => p(CREST, c, w, c) + p(RING, c, w + 18, c) + lf(c, w);
      return box(-46, 0, 592, 606) + sil(K, 34) + sil(W, 22) + sil(K, 8)
        + p(CREST, Y, 8, K) + p('M250,26 C128,26 36,120 36,248 C36,400 128,502 250,574 L250,560 C140,490 48,396 48,248 C48,128 134,36 250,36 Z', YH) + p(IN, B, 7, K)
        + clip('stc', IN, p('M0,0 H500 V600 H0 Z', N) + CAND.map(([x, , top, s]) => dot(x, top - 40 * s, 92 * s, BD)).join('') + CAND.map(([x, , top, s]) => dot(x, top - 40 * s, 62 * s, B)).join('')
            + p('M14,250 C14,212 130,192 250,192 C370,192 486,212 486,250 V312 H14 Z', N, 0, 'none', ' opacity=".55"') + p('M0,250 C20,330 480,330 500,250 V600 H0 Z', B) + p('M0,250 C20,330 480,330 500,250 V300 Q250,392 0,300 Z', BD))
        // kurbits, the painted flourish of Swedish folk art
        + g('translate(47.5 88) scale(.81)', both(ln('M250,528 C264,488 316,500 340,456 C350,432 328,420 318,436', K, 21) + ln('M250,528 C264,488 316,500 340,456 C350,432 328,420 318,436', Y, 11)
          + p('M344,444 C352,420 376,412 402,416 C398,440 376,458 344,444 Z', BL, 6, K) + p('M322,486 C338,470 356,468 374,472 C364,494 342,504 322,486 Z', BL, 6, K) + ln('M356,438 L384,424 M334,484 L356,478', W, 4))
        + p('M250,510 C214,494 206,456 222,424 C232,434 240,436 250,416 C260,436 268,434 278,424 C294,456 286,494 250,510 Z', Y, 7, K) + p('M250,496 C230,484 226,464 234,448 C242,458 258,458 266,448 C274,464 270,484 250,496 Z', R, 5, K) + dot(250, 472, 6, YH))
        + p(IN, 'none', 7, K)
        + wreath(Math.PI + .12, 2 * Math.PI - .12, 21, .8)
        + CAND.slice(3).map(candle).join('') + CAND.slice(1, 3).map(candle).join('') + candle(CAND[0])
        + ln('M14,252 C16,330 484,330 486,252', K, 34) + ln('M14,252 C16,330 484,330 486,252', GD, 24) + wreath(Math.PI + .1, -.1, 25, 1.15)
        + range(9, i => { const t = Math.PI * (1 - (i + .5) / 9), [x, y] = at(t, 1.0); return [[-9, 4], [9, 7], [0, -9]].map(([a, b]) => dot(x + a * 1.2, y + b * 1.2, 12, R, 4.5, K) + dot(x + a * 1.2 - 4, y + b * 1.2 - 4, 3.2, RH)).join(''); })
        + TX(K, 14, K, 5) + TX(Y, 14, K) + TX(Y, 3.5, Y); } };
  return out;
};
