// 1987: Naples, Louisville and Casablanca redrawn, and the All-Star Game in Stockholm. Each has an outline of its own;
// `data-edge` marks what the renderer trims to.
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
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  // A closed outline from its right half: a start point on the axis, then cubic segments down to the axis again
  const sym = H => { const f = m => ([x, y]) => `${m ? 500 - x : x},${y}`; let d = 'M' + f(0)(H[0]); for (const s of H.slice(1)) d += ' C' + s.map(f(0)).join(' '); for (let i = H.length - 1; i >= 1; i--) d += ' C' + [H[i][1], H[i][0], i > 1 ? H[i - 1][2] : H[0]].map(f(1)).join(' '); return d + ' Z'; };

  // ---------- Naples: Parthenope, the siren the city is named for in legend, with the mountain's fire for hair ----------
  out['naples_vesuvians_1987.png'] = { colors: ['#1E1E9E', '#F37A03', '#FFFFFF'],
    about: 'Parthenope, the siren of the Bay of Naples. In the legend she washed ashore dead on this coast and was buried here, and the first Greek town on the spot carried her name. The silver coins of Neapolis, the new city that came after it, had her head in profile with a band in her hair and an earring, and that is the head the club took for its crest in 1987. The coins gave her neatly tied curls. The Vesuvians gave her the volcano. The shield is the one Italians call a testa di cavallo, cut like the armor plate over a horse\'s forehead.',
    svg: () => { const B = '#1E1E9E', BD = '#121268', BM = '#3B3FC4', BL = '#8A95EE', K = '#0B0B2C', W = '#FFFFFF', O = '#F37A03', OD = '#B8430A', OL = '#FFB02E', Y = '#FFE07A', S = '#FBE3CB', SM = '#E9BC98', SD = '#BF8160', FN = 'Elephant, DejaVu Serif, serif';
      const SH = sym([[250, 118], [[300, 118], [336, 104], [372, 88]], [[424, 74], [474, 108], [462, 160]], [[454, 192], [440, 212], [442, 246]], [[446, 290], [478, 322], [474, 376]], [[470, 444], [404, 500], [334, 522]], [[296, 534], [268, 548], [250, 568]]]);
      const HAIR = 'M300,178 C334,160 354,126 346,80 C332,104 318,114 302,116 C328,74 318,20 280,-18 C284,22 270,44 246,56 C256,12 236,-38 188,-66 C200,-22 190,10 164,32 C158,0 138,-26 106,-40 C120,-2 118,34 102,64 C92,44 78,32 56,26 C74,60 72,94 58,122 C48,110 36,104 18,102 C38,130 42,162 36,192 C26,250 42,300 76,328 C74,352 72,376 58,400 C84,396 102,386 114,374 C118,400 112,424 98,450 L204,470 C190,390 204,300 214,276 Z';
      const HAIR2 = 'M296,172 C322,156 336,134 336,112 C320,126 302,132 284,130 C312,96 312,50 294,20 C290,52 270,74 240,82 C250,40 238,-4 212,-32 C214,4 200,38 170,58 C164,28 150,4 128,-12 C136,24 130,60 110,92 C100,76 90,64 78,56 C90,88 84,118 68,146 C60,138 54,132 46,128 C58,154 58,178 54,204 C48,252 62,292 96,316 C96,344 92,364 82,384 C104,376 118,364 128,350 C136,384 134,420 122,450 L204,470 C190,390 200,290 210,270 Z';
      const HAIR3 = 'M280,160 C300,152 314,142 320,130 C304,142 282,146 258,142 C286,118 296,88 292,60 C278,92 254,110 224,114 C238,76 234,38 220,10 C216,46 198,72 168,86 C162,60 154,42 144,28 C148,64 138,94 116,120 C110,108 104,100 98,94 C104,120 98,142 84,164 C78,160 74,158 70,156 C76,176 76,192 74,210 C70,248 84,278 114,300 C116,320 114,336 108,352 C124,342 134,328 140,312 C152,350 158,410 150,455 L200,470 L204,258 Z';
      const FACE = 'M206,190 C230,150 286,150 308,182 C318,198 322,214 330,232 C338,250 350,264 354,276 C356,284 346,288 334,288 C332,292 332,295 335,298 C342,302 344,306 338,311 C342,316 340,322 334,325 C330,330 332,336 334,344 C336,362 320,374 300,374 C284,374 272,372 262,372 C260,400 268,428 306,470 L160,470 C174,420 176,380 172,340 C168,290 180,230 206,190 Z';
      const SEA = 'M16,436 C44,410 74,410 98,430 C122,448 146,448 170,430 C194,412 220,412 250,430 C280,448 306,448 330,430 C354,412 380,412 404,430 C428,448 456,442 486,414 V600 H16 Z';
      const HEAD = x => at(24, 6, 0, 1, x), sil = (c, w) => p(SH, c, w, c) + HEAD(p(HAIR, c, w, c));
      return box(-24, -74, 530, 672) + sil(K, 42) + sil(W, 28) + sil(K, 11)
        + p(SH, B, 9, K) + clip('nap87s', SH, p('M250,60 H520 V600 H250 Z', BD) + [[318, 150], [378, 120], [430, 100]].map(([x, y]) => p(`M${x},${y - 80} h26 V600 h-26 Z`, B)).join(''))
        + HEAD(p(HAIR, OD, 9, K) + p(HAIR2, O) + p(HAIR3, OL) + ln('M240,132 C200,132 160,150 136,190 M206,106 C174,112 146,130 126,162 M196,46 C196,64 188,80 172,96 M276,90 C268,106 254,118 238,124 M128,218 C118,250 126,276 146,296 M106,190 C96,226 102,254 118,276 M160,330 C172,370 176,410 172,440', Y, 7)
        // face and neck
        + p(FACE, S, 9, K) + clip('nap87f', FACE, p('M160,330 C190,356 226,366 262,366 C300,378 330,366 340,340 L350,380 L262,384 C262,410 272,432 310,460 H232 C214,430 208,390 160,350 Z', SM) + p('M262,372 C240,372 222,364 208,350 C216,390 232,430 262,456 L310,460 C270,432 260,400 262,372 Z', SD) + p('M212,268 C224,300 236,336 268,352 C240,352 212,340 198,310 Z', SM)
          + p('M340,288 C330,286 318,284 312,276 C322,276 332,278 342,276 Z', SD) + p('M296,206 C306,220 318,244 326,262 C312,254 300,236 290,214 Z', SM))
        // brow, eye, lips
        + p('M262,216 C278,204 298,204 316,214 C300,212 282,216 266,226 Z', OD, 3, K) + p('M276,243 C286,230 302,226 317,231 C321,238 319,245 313,250 C300,253 286,251 276,243 Z', W, 5, K) + `<ellipse cx="309" cy="239" rx="5.5" ry="8.5" fill="${B}" stroke="${K}" stroke-width="3"/>` + ln('M266,244 C280,226 300,221 320,229', K, 7) + ln('M284,257 C294,261 304,261 312,257', SD, 4)
        + p('M337,299 C328,296 318,298 306,308 C318,310 330,310 339,311 Z', '#C8432B', 3.5, K) + p('M306,308 C318,310 330,310 338,312 C340,320 330,326 322,323 C314,320 310,314 306,308 Z', '#E46A4A', 3.5, K) + ln('M330,274 C324,272 320,278 324,284', K, 4)
        // hair at the temple, pulled back under the band
        + p('M312,186 C290,196 262,212 250,240 C244,262 238,276 222,282 C196,300 186,330 170,372 C146,350 140,300 152,250 C166,190 216,140 270,150 C292,154 308,168 312,186 Z', O, 8, K)
        + ln('M296,186 C262,196 236,218 226,252 C216,272 196,284 180,322 M282,176 C240,186 212,214 204,244 C196,266 176,284 168,316 M168,250 C160,276 156,300 160,330', OD, 6) + ln('M288,181 C250,192 226,214 216,246 M190,252 C182,272 168,286 164,306', Y, 5)
        + p('M286,152 L298,168 C246,172 200,206 178,266 L158,256 C178,192 228,150 286,152 Z', W, 7, K) + p('M290,160 L298,168 C246,172 200,206 178,266 L170,262 C190,204 238,164 290,160 Z', BL) + [[270, 163], [242, 172], [216, 189], [195, 212], [179, 239]].map(([x, y]) => dot(x, y, 5.5, B)).join('')
        // ear and earring
        + p('M226,268 C228,252 248,250 252,266 C254,280 244,292 234,294 C226,290 224,280 226,268 Z', S, 6, K) + ln('M234,268 C240,262 246,268 242,276', SD, 4) + p('M238,300 L252,330 L238,350 L224,330 Z', OL, 6, K) + p('M238,306 L238,344 L229,330 Z', Y))
        // the bay, and the name
        + clip('nap87w', SH, p(SEA, BM, 8, K) + p('M16,462 C44,436 74,436 98,456 C122,474 146,474 170,456 C194,438 220,438 250,456 C280,474 306,474 330,456 C354,438 380,438 404,456 C428,474 456,468 486,440 V620 H16 Z', B) + ln('M16,450 C44,424 74,424 98,444 C122,462 146,462 170,444 C194,426 220,426 250,444 C280,462 306,462 330,444 C354,426 380,426 404,444 C428,462 456,456 486,428', W, 6))
        + path('nap87t', 'M50,496 C170,530 330,530 450,496') + on('nap87t', 74, K, FN, 'NAPOLI', 238, halo(K, 16)) + on('nap87t', 74, W, FN, 'NAPOLI', 238); } };

  // ---------- Louisville: the slugger himself, waiting on the pitch ----------
  out['louisville_sluggers_1987.png'] = { colors: ['#4A2412', '#E3B565', '#1A347E'],
    about: 'He has waited all day for this pitch. The Slugger of 1975 was a man of the 1880s, all cap and moustache. This one is a hitter of his own time, in a batting helmet with an ear flap and a pair of batting gloves, with the club\'s name in script across his shirt. The gold fleur-de-lis on the helmet is the city\'s. Louisville is named for King Louis XVI of France, for his country\'s help in the American Revolution, and its flag had three of them in gold on dark blue.',
    svg: () => { const N = '#1A347E', ND = '#0E1D4C', NM = '#2F54B0', NL = '#86A4E6', T = '#E3B565', TL = '#F8DDA2', TD = '#B07B33', BR = '#4A2412', K = '#1C0D06', W = '#FFFFFF', C1 = '#FFF7E6', CS = '#E2D2B0', S = '#8C5532', SM = '#A86B42', SL = '#C98E60', SD = '#5E341B', FN = 'Brush Script MT, Script MT Bold, cursive';
      const HELM = 'M150,190 C138,96 186,28 256,28 C326,28 368,92 358,186 C362,214 362,244 352,268 C340,282 322,276 318,258 L312,200 L158,206 Z';
      const BRIM = 'M132,204 C136,168 196,146 246,146 C300,146 344,166 346,196 C342,208 330,210 318,204 C276,186 204,186 162,212 C148,220 132,216 132,204 Z';
      const FACE = 'M160,190 H326 C330,240 326,290 310,322 C294,350 268,364 244,364 C218,364 192,350 178,322 C164,290 158,240 160,190 Z';
      const NECK = 'M182,310 H308 C308,350 320,372 346,384 L244,440 L146,384 C172,372 182,350 182,310 Z';
      const BODY = 'M170,362 C130,376 66,384 34,420 C14,446 8,480 10,520 H440 C478,512 482,446 452,414 C420,386 356,376 318,362 L244,430 Z';
      const BAT = 'M-13,130 V-60 C-14,-130 -34,-190 -36,-270 C-38,-316 -24,-332 0,-332 C24,-332 38,-316 36,-270 C34,-190 14,-130 13,-60 V130 Z', KNOB = 'M-26,132 C-26,116 26,116 26,132 C28,150 -28,150 -26,132 Z';
      const bat = s => at(98, 330, -7, 1, s);
      const fing = i => `<rect x="-48" y="${-66 + i * 17.5 + (i > 3 ? 7 : 0)}" width="90" height="20" rx="10"`;
      const GLOVE = 'M-46,-68 C-60,-30 -60,40 -46,84 H36 C54,50 54,-30 38,-68 Z', FORE = 'M44,-50 C80,-30 110,10 150,40 L130,120 H20 L30,80 Z';
      const SW = 'M56,556 C180,520 320,502 462,498 C444,512 432,528 424,546 C310,540 180,552 92,580 C78,576 64,568 56,556 Z';
      const word = (c, extra = '') => `<g transform="translate(246 502) rotate(-6)"><text font-family="${FN}" font-size="190" fill="${c}" text-anchor="middle" textLength="500" lengthAdjust="spacingAndGlyphs"${extra}>Sluggers</text></g>`;
      const sil = (c, w) => [HELM, BRIM, FACE, NECK, BODY, SW].map(d => p(d, c, w, c)).join('') + bat([BAT, KNOB, GLOVE].map(d => p(d, c, w, c)).join('')) + word(c, halo(c, w + 8));
      return box(-52, -26, 606, 644) + sil(K, 42) + sil(W, 28) + p('M120,200 L190,170 L190,370 L130,370 Z', W) + sil(K, 10)
        // shirt
        + p(NECK, S, 8, K) + p('M182,318 C200,356 226,374 246,374 C272,374 296,354 308,318 L312,362 C290,392 262,404 244,404 C222,404 196,390 178,362 Z', SD)
        + p(BODY, C1, 9, K) + clip('lou87b', BODY, range(13, i => ln(`M${40 + i * 34},350 L${28 + i * 36},530`, N, 5)) + p('M452,400 C420,386 400,384 380,380 C420,420 420,480 414,530 H500 V440 Z', CS, 0, 'none', ' opacity=".8"'))
        + p('M170,362 L150,370 L244,456 L338,370 L318,362 L244,430 Z', N, 7, K) + p('M166,370 L244,440 L322,370', 'none', 5, T)
        // the bat, and two gloved hands round the handle
        + bat(p(BAT, T, 9, K) + clip('lou87t', BAT, p('M8,-340 H50 V140 H4 C6,-60 22,-160 20,-280 Z', TD) + p('M-40,-300 C-34,-326 -20,-328 -8,-328 C-18,-260 -12,-150 -8,-50 V140 H-20 V-60 Z', TL) + ln('M4,-322 C10,-300 -2,-280 2,-250 C6,-220 -4,-200 0,-170 M12,-290 C10,-270 18,-250 12,-220 M-6,-200 C-2,-170 -4,-150 -2,-120', TD, 4)) + p('M-34,-236 C-12,-228 12,-228 34,-236 L31,-212 C12,-204 -12,-204 -31,-212 Z', BR, 5, K) + p(KNOB, T, 7, K))
        + at(98, 330, -7, 1, p('M36,20 C70,40 90,60 120,120 H20 Z', C1, 7, K) + p(GLOVE, ND, 8, K) + range(8, i => fing(i) + ` fill="${N}" stroke="${K}" stroke-width="5"/>` + ln(`M-36,${n1(-61 + i * 17.5 + (i > 3 ? 7 : 0))} H-6`, NL, 4.5)) + p('M42,-66 C24,-72 -2,-66 -10,-54 C-12,-44 -2,-40 8,-42 L42,-46 Z M42,12 C24,6 -2,12 -10,24 C-12,34 -2,38 8,36 L42,32 Z', NM, 5, K) + ln('M4,-57 C14,-62 26,-63 34,-61 M4,21 C14,16 26,15 34,17', NL, 4.5))
        // face
        + p(FACE, S, 9, K) + clip('lou87f', FACE, p('M150,180 H200 C180,230 184,300 214,360 H150 Z', SM) + p('M300,180 H340 V370 H240 C286,350 300,300 298,250 Z', SD) + p('M150,180 H340 V222 C300,206 280,210 244,216 C208,210 186,210 150,228 Z', SD) + p('M206,344 C226,334 264,334 284,344 L270,370 H220 Z', SM))
        // brows and eyes
        + p('M178,226 C196,218 216,224 232,240 L228,250 C212,240 194,236 180,240 Z', K) + p('M310,226 C292,218 272,224 256,240 L260,250 C276,240 294,236 308,240 Z', K)
        + p('M186,248 C198,240 216,244 226,256 C214,264 196,262 186,248 Z', W, 4, K) + p('M302,248 C290,240 272,244 262,256 C274,264 292,262 302,248 Z', W, 4, K) + dot(209, 252, 6.5, K) + dot(279, 252, 6.5, K) + dot(207, 250, 2, W) + dot(277, 250, 2, W)
        + ln('M190,266 C200,272 212,272 222,266 M298,266 C288,272 276,272 266,266', SD, 4.5)
        // nose
        + p('M236,248 C234,268 230,280 220,290 C216,302 228,308 244,308 C260,308 272,302 268,290 C258,280 254,268 252,248 Z', SM) + ln('M241,250 C241,268 238,280 236,288', SL, 6) + p('M219,288 C214,300 222,308 230,304 C238,312 250,312 258,304 C266,308 274,300 269,288 C268,296 262,298 256,298 C250,304 238,304 232,298 C226,298 220,296 219,288 Z', K)
        // mouth, set
        + p('M212,328 C224,320 236,320 244,323 C252,320 264,320 276,328 C264,332 224,332 212,328 Z', SD) + ln('M208,329 C226,333 262,333 280,329', K, 5) + p('M218,333 C234,344 254,344 270,333 C256,336 232,336 218,333 Z', '#B06A4C') + ln('M232,354 C240,350 250,350 256,354', SD, 4) + ln('M200,300 C196,312 198,322 202,332 M288,300 C292,312 290,322 286,332', SD, 4.5) + ln('M178,262 C178,284 184,306 194,322', SL, 5)
        // helmet
        + p(HELM, N, 9, K) + clip('lou87h', HELM, p('M300,20 H380 V290 H310 C330,200 340,100 290,34 Z', ND) + p('M168,160 C164,104 196,58 236,48 C206,78 194,112 196,150 Z', NL) + p('M236,40 C190,60 160,110 160,180 H176 C176,120 200,70 246,46 Z', NM)) + p('M326,214 C330,206 344,206 346,216 C348,232 346,246 342,254 C334,258 330,250 330,240 Z', K) + dot(338, 226, 6, NM)
        + p(BRIM, NM, 9, K) + p('M144,200 C152,176 200,158 246,158 C292,158 328,170 336,190 C290,168 200,168 144,200 Z', NL) + p('M140,210 C180,184 280,172 338,200 C330,206 322,204 318,202 C276,184 204,184 160,208 C152,212 144,214 140,210 Z', ND)
        // the lily
        + at(254, 100, 0, .84, p('M0,-52 C22,-28 24,-6 10,16 C16,-6 34,-24 50,-14 C64,-2 56,20 38,20 C40,10 34,6 28,10 C22,14 18,20 18,26 H-18 C-18,20 -22,14 -28,10 C-34,6 -40,10 -38,20 C-56,20 -64,-2 -50,-14 C-34,-24 -16,-6 -10,16 C-24,-6 -22,-28 0,-52 Z M-22,26 H22 V36 H-22 Z M-12,36 H12 C14,48 8,56 0,62 C-8,56 -14,48 -12,36 Z', T, 8, K, ' paint-order="stroke"') + p('M0,-44 C-14,-24 -14,-6 -2,18 Z M-20,28 H16 V31 H-20 Z', TL))
        // the name, in script, with its tail
        + word(K, halo(K, 30)) + p(SW, K, 22, K) + word(C1, halo(C1, 13)) + p(SW, C1, 8, C1) + word(N) + p(SW, N) + path('lou87s', 'M108,563 C210,540 320,526 428,523') + on('lou87s', 27, T, 'Rockwell, DejaVu Serif, serif', 'LOUISVILLE', 250, ' font-weight="bold"'); } };

  // ---------- Casablanca: a lion with a mane of zellige ----------
  out['casablanca_atlas_1987.png'] = { colors: ['#C1272D', '#006233', '#F7EBD0', '#E0A33A'],
    about: 'The lion of the Atlas again, this time as a tile setter would make him. His mane is zellige, the Moroccan mosaic of small glazed pieces cut by hand and fitted into stars, and it starts dark around the face, as the wild lions\' did, before it turns red and green. There was a lot of zellige to think about in Casablanca: work on the Hassan II Mosque, which is covered in it, had begun in July 1986. The club\'s name is in Arabic, الأطلس, over the name of the city.',
    svg: () => { const R = '#C1272D', RD = '#83141C', RL = '#E8605C', G = '#006233', GD = '#003F22', GL = '#2E9A5F', K = '#1C100C', W = '#FFFFFF', C1 = '#F7EBD0', CS = '#D9C193', Y = '#E0A33A', YL = '#F8CF7C', YD = '#A8691B', D = '#4A2A1C', DL = '#7C4E36', DD = '#2C1710', FN = 'Haettenschweiler, Impact, DejaVu Sans, sans-serif';
      const n = 16, st = 360 / n, P = (r, i) => polar(250, 236, r, i * st - 90).map(n1).join(',');
      // one kite of a ring: inner point, two shoulders, outer point; each cut in a light and a dark half
      const kite = (i, r0, r1, r2, h, c, l, d) => p(`M${P(r0, i)} L${P(r1, i + h)} L${P(r2, i)} L${P(r1, i - h)} Z`, c, 6, K) + p(`M${P(r0 + 8, i)} L${P(r1, i + h * .78)} L${P(r2 - 12, i)} Z`, d) + p(`M${P(r0 + 12, i - .02)} L${P(r1 + 2, i - h * .74)} L${P(r1 + (r2 - r1) * .5, i - h * .36)} Z`, l);
      const ring = (o, ...a) => range(n, i => kite(i + o, ...a));
      const STAR = 'M' + Array.from({ length: n * 2 }, (_, i) => P(i % 2 ? 224 : 262, i / 2)).join(' L') + ' Z';
      const FACE = sym([[250, 112], [[286, 110], [312, 122], [326, 146]], [[344, 172], [346, 208], [334, 236]], [[326, 258], [318, 272], [312, 292]], [[304, 330], [280, 350], [250, 350]]]);
      const EAR = 'M306,138 C310,112 338,102 356,118 C370,134 362,162 338,172 Z';
      const CART = 'M96,398 H404 C410,382 436,378 448,396 C470,396 482,416 472,434 C484,456 470,480 446,478 C436,498 412,494 404,482 H376 C360,512 310,520 250,520 C190,520 140,512 124,482 H96 C88,494 64,498 54,478 C30,480 16,456 28,434 C18,416 30,396 52,396 C64,378 90,382 96,398 Z';
      const sil = (c, w) => p(STAR, c, w, c) + p(CART, c, w, c);
      const ar = (c, extra = '') => `<text x="250" y="462" font-family="Dubai, Arial, sans-serif" font-weight="bold" font-size="104" fill="${c}" text-anchor="middle" direction="rtl"${extra}>الأطلس</text>`;
      return box(-34, -52, 568, 600) + sil(K, 40) + sil(W, 27) + sil(K, 10)
        + p(STAR, C1, 8, K)
        + ring(.5, 176, 206, 226, .3, Y, YL, YD) + ring(0, 168, 214, 256, .34, G, GL, GD) + ring(.5, 126, 168, 212, .46, R, RL, RD) + ring(0, 88, 132, 176, .52, D, DL, DD)
        // the face
        + both(p(EAR, Y, 8, K) + p('M320,140 C324,124 340,118 350,126 C356,138 350,152 338,160 Z', D, 4, K))
        + p(FACE, Y, 10, K) + clip('cas87f', FACE, p('M150,100 H214 C190,150 186,220 200,300 L180,340 H140 Z', YL) + p('M350,100 H296 C316,150 316,220 300,300 L320,350 H360 Z', YD) + p('M250,296 C286,296 306,304 316,290 V360 H184 V290 C194,304 214,296 250,296 Z', C1) + p('M250,318 C282,322 300,314 314,294 V360 H250 Z', CS))
        // brow: a small zellige star set in the forehead
        + (() => { const q = Array.from({ length: 16 }, (_, i) => polar(250, 154, i % 2 ? 20 : 31, i * 22.5 - 90).map(n1)); return p('M' + q.join(' L') + ' Z', R, 6, K) + range(8, i => p(`M250,154 L${q[i * 2]} L${q[(i * 2 + 15) % 16]} Z`, i > 4 || i < 1 ? RL : RD)) + dot(250, 154, 8, C1, 4, K); })() + p('M244,190 L250,184 L256,190 L254,212 H246 Z', YD)
        // eyes
        + both(p('M268,206 C284,188 308,182 328,186 C330,204 318,222 296,226 C282,226 272,220 268,206 Z', K) + p('M276,208 C288,196 306,192 320,194 C318,206 308,216 296,217 C286,217 280,214 276,208 Z', C1) + dot(299, 204, 8.5, G) + dot(299, 204, 4, K) + p('M262,206 C276,184 304,170 332,172 L330,186 C308,184 286,192 272,210 Z', K) + ln('M282,176 C294,168 310,164 324,164', YL, 5) + ln('M284,232 C296,236 310,232 320,224', YD, 5))
        // nose and muzzle
        + p('M228,210 C234,226 232,240 224,256 H276 C268,240 266,226 272,210 L250,216 Z', YL) + p('M216,258 C224,248 276,248 284,258 C284,274 264,286 250,292 C236,286 216,274 216,258 Z', DD, 7, K) + p('M226,258 C234,253 262,253 272,257 C258,260 240,262 230,266 Z', DL)
        + ln('M250,290 V306 M250,306 C240,322 216,322 202,310 M250,306 C260,322 284,322 298,310', K, 8) + p('M232,326 C242,334 258,334 268,326 C264,340 236,340 232,326 Z', D) + both([[284, 292], [298, 286], [292, 302]].map(([x, y]) => dot(x, y, 3.4, D)).join(''))
        // the plate
        + p(CART, G, 9, K) + clip('cas87c', CART, p('M0,440 H500 V540 H0 Z', GD, 0, 'none', ' opacity=".55"')) + `<g transform="translate(250 446) scale(.955 .9) translate(-250 -446)">${p(CART, 'none', 4, Y)}</g>`
        + both(p('M442,418 L448,432 L462,438 L448,444 L442,458 L436,444 L422,438 L436,432 Z', Y, 4, K))
        + ar(K, halo(K, 16)) + ar(C1) + text(250, 508, 38, K, FN, 'CASABLANCA', fit(190) + halo(K, 8)) + text(250, 508, 38, YL, FN, 'CASABLANCA', fit(190)); } };

  // ---------- Stockholm: a runestone ----------
  out['allstar_1987.png'] = { colors: ['#B3262B', '#8E9AA6', '#FECC00', '#F4ECD8'],
    about: 'Stockholm hosts the 1987 All-Star Game, and the logo is a runestone. No part of the world has more of them than Uppland, the old province that begins at the city\'s north side, and one is built into a house corner on Prästgatan in the Old Town. On most of them the words run along the body of a serpent, so this one carries the name of the game and the year. In the middle, where many of the stones have a cross, the arms of the cross are drawn out into a star. Under it is the city\'s name in Viking Age runes, ᛋᛏᚢᚴᚼᚢᛚᛘ, which spell stukhulm. Red is the color most of the stones are painted today.',
    svg: () => { const R = '#B3262B', RD = '#761218', RL = '#E2615C', G = '#8E9AA6', GD = '#5D6975', GM = '#76838F', GL = '#BCC6CE', K = '#171B21', W = '#FFFFFF', Y = '#FECC00', YL = '#FFEB94', YD = '#B98A00', C1 = '#F8F0DC', FN = 'Franklin Gothic Heavy, DejaVu Sans, sans-serif';
      const STONE = 'M66,560 L30,470 L16,330 L22,200 L52,104 L112,34 L196,-6 L276,-14 L356,14 L426,70 L466,150 L484,262 L480,400 L462,500 L432,560 L330,572 L170,574 Z';
      const BAND = 'M170,498 C120,500 86,470 82,410 C74,340 74,280 84,214 C100,110 164,52 250,52 C336,52 400,110 416,214 C426,280 426,340 418,410 C414,452 396,480 364,488';
      const TAIL = 'M172,470 C214,470 240,486 268,512 C288,530 316,540 340,524 C330,556 284,558 252,534 C226,514 204,522 172,526 Z';
      const HEAD = 'M372,458 C340,454 316,440 288,436 C256,430 222,440 206,462 C200,474 208,484 220,482 C214,492 218,502 230,502 C254,500 270,506 290,514 C318,524 350,524 376,516 Z';
      // the ringed cross of the Uppland stones, its arms drawn out into a four-pointed star; the ring weaves over and under
      const cx = 250, cy = 240, arm = a => at(cx, cy, a, 1, p('M0,-106 L30,-62 C26,-50 26,-42 34,-34 L0,0 L-34,-34 C-26,-42 -26,-50 -30,-62 Z', Y, 8, K) + p('M0,-98 L25,-61 C21,-49 21,-41 28,-33 L0,-5 Z', YD) + p('M-4,-88 L-22,-60 L-12,-52 L-4,-66 Z', YL));
      const arc = (a0, a1, w, c) => { const [x1, y1] = polar(cx, cy, 62, a0), [x2, y2] = polar(cx, cy, 62, a1); return `<path d="M${n1(x1)},${n1(y1)} A62,62 0 0 1 ${n1(x2)},${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"/>`; };
      const hoop = w => dot(cx, cy, 62, 'none', w[0], K) + dot(cx, cy, 62, 'none', w[1], C1) + dot(cx, cy, 65, 'none', 3, GM), over = a => arc(a - 24, a + 24, 27, K) + arc(a - 28, a + 28, 15, C1);
      const STARK = hoop([27, 15]) + [0, 90, 180, 270].map(arm).join('') + over(0) + over(180) + at(cx, cy, 45, 1, p('M-15,-15 H15 V15 H-15 Z', R, 7, K) + p('M-11,-11 H11 L-11,11 Z', RL));
      const sil = (c, w) => p(STONE, c, w, c);
      const chip = (d, c) => p(d, c);
      return box(-14, -44, 530, 648) + sil(K, 40) + sil(W, 27) + sil(K, 10) + p(STONE, G, 9, K)
        + clip('sto87s', STONE, chip('M112,34 L196,-6 L276,-14 L356,14 L426,70 L390,74 L330,36 L262,16 L190,26 L120,66 L76,130 L52,210 L48,330 L62,470 L92,560 H66 L30,470 L16,330 L22,200 L52,104 Z', GL) + chip('M426,70 L466,150 L484,262 L480,400 L462,500 L432,560 H396 L436,470 L450,330 L444,210 L426,130 L390,74 Z', GD) + chip('M66,574 L100,540 L250,552 L400,538 L440,574 Z', GD)
          + [[150, 150], [348, 160], [138, 300], [362, 318], [180, 380], [318, 384], [212, 130], [300, 128], [150, 420], [346, 236], [152, 226], [262, 420], [210, 352], [330, 420]].map(([x, y], i) => p(`M${x - 12},${y} l8,-7 l12,2 l5,7 l-9,5 l-11,-1 Z`, i % 2 ? GM : GL)).join('') + ln('M356,14 L340,36 L352,52 M16,330 L40,344 L44,362 M480,400 L458,412 L456,436', GD, 5))
        // the serpent, with the words on its body
        + ln(BAND, K, 82) + p(TAIL, R, 9, K) + p('M176,512 C210,508 230,512 252,528 C276,544 306,550 328,538 C310,556 280,554 252,534 C226,514 204,522 176,524 Z', RD) + ln(BAND, R, 66) + ln(BAND, RL, 60, ' opacity="0"')
        + `<g transform="translate(250 270) scale(1.075 1.066) translate(-250 -270)">${ln('M84,410 C76,340 76,280 86,214 C102,110 166,54 250,54 C334,54 398,110 414,214 C424,280 424,340 416,410', RL, 5)}</g>`
        + `<g transform="translate(250 270) scale(.846 .87) translate(-250 -270)">${ln('M82,430 C74,340 74,280 84,214 C100,110 164,52 250,52 C336,52 400,110 416,214 C426,280 426,340 418,430', RD, 6)}</g>`
        + path('sto87l', 'M97,446 C88,350 88,286 97,222 L101,198') + on('sto87l', 47, C1, FN, 'STOCKHOLM', 226)
        + path('sto87t', 'M112,170 C134,102 184,68 250,68 C316,68 366,102 388,170') + `<g>${on('sto87t', 60, C1, FN, 'ALL-STAR GAME', 338)}</g>`
        + path('sto87r', 'M399,198 L403,222 C412,286 412,350 403,446') + on('sto87r', 47, C1, FN, '1987', 118) + both(at(92, 180, 10, 1, p('M0,-15 L4,-4 L15,0 L4,4 L0,15 L-4,4 L-15,0 L-4,-4 Z', C1)))
        + p(HEAD, R, 9, K) + p('M372,508 C340,514 312,508 290,500 C268,492 250,488 232,494 C250,500 270,502 290,512 C318,522 350,522 374,514 Z', RD) + ln('M362,466 C334,462 312,448 286,445 C262,442 238,446 222,460', RL, 5)
        + p('M262,460 C276,448 298,450 312,464 C296,474 276,472 262,460 Z', C1, 6, K) + dot(284, 461, 6, K) + ln('M212,480 C232,478 250,478 268,486', K, 6) + ln('M330,446 C322,466 324,490 334,516', K, 6)
        // the star and the runes
        + STARK
        + text(250, 398, 58, K, 'Segoe UI Historic', 'ᛋᛏᚢᚴᚼᚢᛚᛘ', fit(222) + halo(K, 9)) + text(250, 398, 58, R, 'Segoe UI Historic', 'ᛋᛏᚢᚴᚼᚢᛚᛘ', fit(222) + ` stroke="${R}" stroke-width="3"`); } };
  return out;
};
