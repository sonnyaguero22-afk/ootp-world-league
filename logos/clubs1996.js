// 1996: the first logos of the two clubs that join, Albuquerque and Ulaanbaatar, that year's All-Star Game in Calgary, and the
// cap insignias of Montréal, Lisbon, Vienna, Perth and Addis Ababa. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const star = (cx, cy, r, q) => 'M' + Array.from({ length: 10 }, (_, i) => P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))).join(' L') + ' Z';
  const facets = (cx, cy, r, q, a, b) => range(10, i => p(`M${cx},${cy} L${P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))} L${P(at(cx, cy, i % 2 ? r : r * q, -54 + i * 36))} Z`, i % 2 ? a : b));
  // a point on a cubic, with its normal: [x, y, nx, ny]
  const bez = (a, b, c, d, t) => { const u = 1 - t, f = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k], g = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]); const dx = g(0), dy = g(1), l = Math.hypot(dx, dy); return [f(0), f(1), dy / l, -dx / l]; };

  // ---------- Albuquerque: the roadrunner with a tail of red chiles ----------
  out['albuquerque_roadrunners.png'] = { colors: ['#0F8C8C', '#C4341D', '#F4E3C3'],
    about: 'A roadrunner at full stretch, with red chiles for a tail. The greater roadrunner has been New Mexico\'s state bird since March 16, 1949. It would rather run than fly, at up to about 20 miles an hour, and it eats almost anything it can catch, scorpions and rattlesnakes included. The patch of blue and red behind the eye is bare skin, and real. In 1996, the year the club joined, the state legislature passed a memorial to make "Red or green?" the official state question. It is what the waiter asks about the chile. The tail has answered.',
    svg: () => { const T = '#0F8C8C', TL = '#35B5B0', TH = '#9BE0D8', TD = '#0A6263', K = '#062A2C', R = '#C4341D', RL = '#E8613F', RH = '#FFB08F', RD = '#8A1F10', C = '#F4E3C3', CL = '#FFF7E6', CD = '#CDAE7E', G = '#5F8A2E', GL = '#93B954', FN = 'Magneto, Rockwell, DejaVu Serif, serif';
      const BODY = 'M150,236 C184,196 232,192 268,176 C292,160 296,132 302,106 C312,62 358,44 400,58 C434,70 446,100 436,130 C426,154 404,164 398,184 C396,226 390,270 352,296 C306,326 236,318 200,290 C178,274 160,256 150,236 Z';
      const CREST = 'M414,62 C388,26 336,6 276,12 L306,30 L252,34 L288,52 L238,66 L282,76 L246,102 L292,100 L274,132 L312,122 Z';
      const UP = 'M428,86 C466,80 512,88 544,108 C554,116 553,130 546,138 C534,127 500,119 432,118 Z', LOW = 'M432,116 C476,118 506,124 524,134 C494,143 456,143 424,134 Z';
      const CH = 'M2,-15 C34,-38 104,-36 156,-6 C168,2 178,4 190,0 C176,22 100,40 38,24 C20,20 6,16 2,14 Z', CAP = 'M-14,-15 C4,-24 24,-24 36,-18 C28,-10 30,0 36,8 C28,18 20,22 16,22 C6,22 -6,18 -14,14 Z';
      const CA = [[-84, .84], [-105, .96], [-127, 1.04], [-149, 1.02], [-171, .92]];
      const chile = (a, s, c, w) => `<g transform="translate(196 246) rotate(${a}) translate(30 0) scale(${s})">` + (c ? p(CH, c, w, c) + p(CAP, c, w, c) : p(CH, R, 9, K) + clip('abc' + Math.abs(a), CH, p('M0,8 C60,18 130,16 190,-6 V40 H0 Z', RD) + p('M24,-22 C60,-34 110,-28 150,-8 C110,-14 60,-18 30,-10 Z', RL) + ln('M46,-20 C74,-25 98,-22 116,-16', RH, 6)) + p(CAP, G, 8, K) + ln('M-2,-10 C8,-15 16,-15 22,-13', GL, 6)) + '</g>';
      const legs = (c, w) => ln('M232,296 L188,340 L112,322', c, w) + ln('M318,300 L372,326 L402,374', c, w) + ln('M112,322 L78,296 M112,322 L70,322 M112,322 L92,350 M402,374 L446,366 M402,374 L442,388 M402,374 L364,384', c, w);
      const N = (c, e = '') => text(250, 462, 104, c, FN, 'Roadrunners', fit(560) + e), PL = 'M118,482 H400 L386,528 H104 Z';
      const sil = (c, w) => CA.map(q => chile(...q, c, w)).join('') + p(BODY, c, w, c) + p(CREST, c, w, c) + p(UP, c, w, c) + p(LOW, c, w, c) + legs(c, w + 14) + N(c, halo(c, w + 14)) + p(PL, c, w, c);
      const WG = 'M318,214 C284,190 220,196 176,220 L96,238 L150,246 L110,262 L166,262 L136,282 L190,276 C230,294 300,280 318,214 Z';
      return box(-56, -10, 622, 552)
        + sil(K, 40) + sil(CL, 27) + sil(K, 12)
        + CA.map(q => chile(...q)).join('')
        + legs(K, 27) + legs(CD, 13) + ln('M232,290 L190,334 L122,318 M320,296 L374,322 L400,364', CL, 5)
        // thighs, body
        + p('M206,276 C204,306 206,322 214,334 C240,330 258,318 270,304 Z M290,306 C312,322 336,332 354,330 C360,312 356,294 350,280 Z', T, 9, K)
        + p(BODY, T, 9, K) + clip('abb', BODY, p('M300,96 C290,150 300,190 262,200 C300,214 330,240 330,330 H420 V150 L440,120 Z', C) + p('M150,240 C200,300 280,318 360,290 V340 H150 Z', C) + p('M396,160 C400,220 396,270 350,300 L330,320 H420 V160 Z', CD)
            + [[330, 150, 80], [352, 160, 84], [376, 158, 95], [322, 176, 70], [344, 188, 82], [368, 188, 92], [388, 184, 100], [312, 198, 60], [336, 214, 78], [360, 218, 92], [382, 216, 102], [350, 246, 96], [374, 248, 106], [338, 270, 104], [362, 276, 112], [314, 290, 160], [280, 300, 176], [246, 298, 190]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${p('M-13,0 C-4,-8 8,-7 14,0 C8,7 -4,8 -13,0 Z', TD)}</g>`).join('')
            + p('M300,120 C304,60 370,40 420,66 C440,84 440,100 436,112 C400,90 350,92 318,134 Z', T) + p('M320,82 C346,56 390,54 416,72 C390,70 350,76 326,100 Z', TL))
        // wing
        + p(WG, T, 9, K) + clip('abw', WG, p('M318,214 C284,190 220,196 176,220 L96,238 L180,236 C230,214 280,212 318,226 Z', TL) + range(3, r => range(6 - r, i => ln(`M${290 - i * 22 - r * 14},${212 + r * 17} q-15,5 -13,17`, C, 5))) + ln('M112,239 L196,238 M124,262 L200,256 M152,279 L212,268', K, 5) + ln('M200,206 C236,196 276,198 300,208', TH, 5)) + p(WG, 'none', 6, K)
        + p(BODY, 'none', 4, K)
        // crest and head
        + p(CREST, T, 9, K) + clip('abr', CREST, p('M414,62 C388,26 336,6 276,12 L310,24 C350,28 380,44 396,70 Z', TL) + ln('M380,56 L312,34 M362,62 L296,54 M344,72 L292,76 M330,88 L268,98 M322,104 L290,122', K, 5) + ln('M388,42 C366,26 340,18 316,17', TH, 5))
        + p('M326,132 C318,92 350,66 392,64 C420,66 436,82 438,104 C420,120 380,116 326,132 Z', T)
        + p(LOW, CD, 8, K) + p(UP, C, 9, K) + clip('abk', UP, p('M428,106 C480,104 520,112 546,140 V150 H428 Z', CD) + ln('M446,92 C476,87 504,93 524,104', CL, 6)) + p('M448,102 L468,100 L450,108 Z', K)
        // the patch and the eye
        + p('M384,82 C350,78 322,94 300,122 C330,130 366,130 392,116 Z', K) + p('M352,90 C336,96 322,106 312,118 C326,122 340,122 350,120 Z', RL) + p('M356,89 C362,96 362,112 354,120 C366,120 378,116 388,110 L382,88 Z', '#3F8FE0') + dot(394, 98, 25, K) + dot(394, 98, 18, '#F6B733') + dot(399, 98, 9.5, K) + dot(395, 92, 4.5, CL) + p('M364,78 C386,62 412,66 428,84 C412,80 392,80 372,92 Z', TD, 6, K)
        // the name in chrome script
        + N(K, halo(K, 24)) + N(CL, halo(CL, 10)) + N(R) + `<clipPath id="abn">${N('#000')}</clipPath><g clip-path="url(#abn)">` + p('M-60,380 H560 V424 H-60 Z', RL) + p('M-60,452 H560 V500 H-60 Z', RD) + '</g>'
        + p(PL, T, 9, K) + p('M124,488 H392 L389,498 H121 Z', TL) + text(252, 518, 32, CL, 'Britannic Bold, Rockwell, serif', 'ALBUQUERQUE', fit(240) + halo(K, 8)); } };

  // ---------- Ulaanbaatar: the blue wolf in the khan's helmet ----------
  out['ulaanbaatar_khans.png'] = { colors: ['#0F5FA8', '#D9A514', '#B3202A'],
    about: 'A blue wolf in a khan\'s helmet. The Secret History of the Mongols, written for the royal family after Genghis Khan died in 1227, begins his family tree with a blue-grey wolf, born with his destiny ordained by Heaven, who took a fallow doe for his wife. They settled by the mountain Burkhan Khaldun, and the khans came down from them. The helmet has the rounded bowl and high point that Mongol ones are known for, with a brim of fur, since Ulaanbaatar is the coldest capital city there is. Its name is underneath in Mongolian Cyrillic. The Khans joined in 1996.',
    svg: () => { const B = '#0F5FA8', BL = '#3E8FD6', BH = '#A9D4F5', BD = '#0A3F73', BX = '#072A4E', K = '#04162A', W = '#FFFFFF', G = '#D9A514', GL = '#F5CF55', GH = '#FFF0B3', GD = '#976E08', R = '#B3202A', RL = '#DC4A4C', RD = '#75121B', F = '#F3EDE0', FD = '#C2B59C', FN = 'Wide Latin, Rockwell Extra Bold, DejaVu Serif, serif';
      const FACE = 'M250,190 H336 C356,204 374,224 382,254 L432,270 L398,290 L424,322 L384,326 L396,360 L354,354 L340,384 H160 L146,354 L104,360 L116,326 L76,322 L102,290 L68,270 L118,254 C126,224 144,204 164,190 Z';
      const EAR = 'M322,206 L398,88 C420,128 420,190 384,250 Z', EIN = 'M346,206 L394,124 C402,156 398,190 380,222 Z';
      const DOME = 'M150,192 C146,132 186,96 222,72 C236,60 244,40 250,8 C256,40 264,60 278,72 C314,96 354,132 350,192 Z';
      const PLUME = 'M250,-14 C286,-52 352,-44 376,-6 C392,20 386,46 398,66 C376,66 360,54 352,36 C350,56 356,70 364,80 C338,76 326,54 322,30 C312,18 296,18 280,24 C268,28 258,24 250,14 Z';
      const FUR = 'M138,176 L150,164 L164,172 L180,160 L196,170 L214,158 L232,168 L250,156 L268,168 L286,158 L304,170 L320,160 L336,172 L350,164 L362,176 L372,196 L362,206 L364,222 L344,220 L334,234 L316,226 L302,240 L284,230 L268,242 L250,232 L232,242 L216,230 L198,240 L184,226 L166,234 L156,220 L136,222 L138,206 L128,196 Z';
      const PL = 'M10,378 H490 L474,428 L490,480 H10 L26,428 Z', TAB = 'M88,470 H412 L396,524 H104 Z';
      const N = (c, e = '') => text(250, 461, 72, c, FN, 'KHANS', fit(396) + e);
      const MZ = 'M250,288 C276,288 294,300 304,326 C316,346 312,372 292,384 H208 C188,372 184,346 196,326 C206,300 224,288 250,288 Z';
      const sil = (c, w) => both(p(EAR, c, w, c)) + p(FACE, c, w, c) + p(DOME, c, w, c) + p(PLUME, c, w, c) + p(PL, c, w, c) + p(TAB, c, w, c);
      // the hammer pattern, a run of square hooks
      const key = (x0, y, n, s, c, w) => range(n, i => ln(`M${x0 + i * 6 * s},${y + 2 * s} V${y - s} H${x0 + (i * 6 + 4) * s} V${y + s} H${x0 + (i * 6 + 2) * s} M${x0 + i * 6 * s},${y + 2 * s} H${x0 + (i * 6 + 6) * s}`, c, w));
      return box(-14, -56, 528, 592)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // plume
        + p(PLUME, R, 9, K) + clip('ulp', PLUME, ln('M256,-4 C290,-30 340,-26 360,6 C370,26 372,46 384,60', RL, 11) + ln('M258,8 C290,-8 324,-4 336,20 C340,40 346,58 356,74 M300,-34 C340,-36 372,-10 380,30', RD, 6))
        // ears
        + both(p(EAR, B, 9, K) + p(EIN, BX) + ln('M396,108 C408,140 406,180 388,220', BL, 8) + p('M350,214 L372,164 L370,196 L386,168 L380,226 Z', BL))
        // face
        + p(FACE, B, 9, K) + clip('ulf', FACE, both(p('M340,196 C372,220 378,250 382,256 L440,270 L398,290 L430,326 L384,326 L400,366 L350,354 L340,390 H290 C330,340 344,300 330,240 Z', BL) + p('M340,300 L398,290 L430,326 L384,326 L400,366 L350,354 L340,390 H280 C320,370 336,340 340,300 Z', F) + ln('M352,250 L372,262 M350,272 L372,284 M346,318 L372,316 M340,340 L360,344', BD, 6)
            + p('M250,200 H316 L330,236 L282,262 L262,300 L250,300 Z', BD)) + p('M232,236 H268 L276,300 H224 Z', BL) + p('M242,236 H258 L262,296 H238 Z', BH))
        + both(p('M268,284 L332,244 C340,264 330,286 306,292 C290,296 278,294 268,284 Z', GL, 8, K) + dot(305, 271, 9.5, K) + dot(301, 266, 3.5, W) + p('M262,280 L340,226 L344,248 L292,274 Z', BX, 6, K))
        // muzzle
        + p(MZ, F, 8, K) + clip('ulm', MZ, p('M250,284 C268,284 280,290 286,304 L270,330 H230 L214,304 C220,290 232,284 250,284 Z', BL) + both(p('M312,330 C316,360 306,380 290,388 H270 C290,372 298,350 296,316 Z', FD)))
        + p('M218,352 C232,360 240,358 250,350 C260,358 268,360 282,352 L298,344 C300,366 294,378 286,386 H214 C206,378 200,366 202,344 Z', RD, 8, K) + both(p('M264,356 L284,350 L279,377 Z', W, 4, K)) + p('M222,304 C234,296 266,296 278,304 C280,322 264,332 250,336 C236,332 220,322 222,304 Z', K, 5, K) + ln('M232,307 C240,303 252,303 260,305', BH, 5) + ln('M250,334 V350', K, 7) + both([[292, 326], [300, 340], [286, 340]].map(([x, y]) => dot(x, y, 3, BD)).join(''))
        // helmet
        + p(DOME, G, 9, K) + clip('uld', DOME, p('M250,0 C262,60 286,120 288,200 H360 V60 Z', GD, 0, 'none', ' opacity=".6"') + both(p('M262,66 C300,92 336,128 338,190 H306 C304,140 288,100 262,66 Z', B, 6, K) + p('M280,88 C308,112 326,140 328,180 H320 C316,144 302,112 280,88 Z', BL)) + p('M250,60 C268,100 276,146 276,190 H224 C224,146 232,100 250,60 Z', G, 6, K) + p('M250,62 C240,100 232,146 232,190 H246 V70 Z', GL)) + p(DOME, 'none', 7, K)
        + dot(250, 126, 19, R, 7, K) + dot(244, 119, 6, RL) + ln('M242,60 C246,46 249,34 250,22', GH, 5) + p('M236,-4 C236,-18 264,-18 264,-4 C264,8 258,14 250,14 C242,14 236,8 236,-4 Z', G, 7, K) + dot(246, -6, 4, GH)
        // fur brim
        + p(FUR, F, 9, K) + clip('ulu', FUR, p('M120,206 C180,222 320,222 380,206 V250 H120 Z', FD) + range(16, i => ln(`M${142 + i * 15},${184 + (i % 3) * 5} l${i < 8 ? -4 : 4},${17 + i % 2 * 5}`, i % 2 ? FD : '#A89A80', 4))) + p(FUR, 'none', 5, K)
        // the name on a felt band
        + p(TAB, R, 9, K) + p('M94,488 H406 L403,496 H97 Z', RD) + p(PL, B, 9, K) + clip('uln', PL, p('M0,374 H500 V400 H0 Z', BX) + p('M0,466 H500 V484 H0 Z', BD)) + key(29, 390, 19, 4, GL, 4)
        + p(PL, 'none', 6, K) + N(K, halo(K, 14)) + N(GL) + `<clipPath id="ulx">${N('#000')}</clipPath><g clip-path="url(#ulx)">` + p('M0,438 H500 V480 H0 Z', G) + p('M0,400 H500 V418 H0 Z', GH) + '</g>'
        + text(250, 514, 31, W, 'DejaVu Sans, sans-serif', 'УЛААНБААТАР', fit(262) + ' font-weight="bold"' + halo(K, 7)); } };

  // ---------- 1996 All-Star Game: the stack of flapjacks ----------
  out['allstar_1996.png'] = { colors: ['#C8242F', '#E0A04A', '#2F5F9E'],
    about: 'Calgary hosts the 1996 All-Star Game, and it serves breakfast: a stack of flapjacks with butter and syrup, on a blue enamel camp plate and a red gingham cloth. The city has eaten this way every July since the Stampede of 1923, when Wildhorse Jack Morton\'s chuckwagon rolled into the middle of town and handed out hot cakes to whoever was standing there. Other wagons took it up, and now breakfasts are given away all over the city during the ten days. It is a friendly idea, and it needs a lot of batter.',
    svg: () => { const R = '#C8242F', C = '#FFF4DC', P1 = '#E0A04A', PL = '#F3C67C', PH = '#FFE6B4', PD = '#A9611F', S = '#9A3F0C', SL = '#D9721F', SH = '#FFC27A', K = '#2A1006', W = '#FFFFFF', Y = '#FFE27A', YL = '#FFF6C4', YD = '#E0AE33', B = '#2F5F9E', BL = '#5D8FCB', BD = '#1B3B69', FN = 'Cooper Black, Rockwell, DejaVu Serif, serif';
      const cake = (cx, cy, rx, ry, h) => `M${cx - rx},${cy} C${cx - rx - 10},${cy + h * .3} ${cx - rx - 8},${cy + h * .8} ${cx - rx + 8},${cy + h} C${cx - rx * .55},${cy + h + ry * 1.12} ${cx + rx * .55},${cy + h + ry * 1.12} ${cx + rx - 8},${cy + h} C${cx + rx + 8},${cy + h * .8} ${cx + rx + 10},${cy + h * .3} ${cx + rx},${cy} C${cx + rx},${cy - ry * 1.3} ${cx - rx},${cy - ry * 1.3} ${cx - rx},${cy} Z`;
      const CK = [[254, 244, 184, 56, 34], [244, 200, 178, 55, 34], [256, 156, 180, 55, 34], [248, 112, 172, 56, 34]];
      const PLATE = 'M-6,284 C-6,246 506,246 506,284 C506,304 470,322 420,336 C340,356 160,356 80,336 C30,322 -6,304 -6,284 Z';
      const CLOTH = 'M20,320 H480 L494,350 L478,452 L436,470 L414,502 L372,488 L330,520 L290,500 L250,530 L210,500 L170,520 L128,488 L86,502 L64,470 L22,452 L6,350 Z';
      const SY = 'M96,108 C96,76 150,54 214,56 C290,48 384,66 398,104 C404,124 394,132 394,150 C394,176 390,196 376,196 C362,196 360,178 360,160 C356,146 346,146 342,160 C342,196 344,250 326,252 C308,252 310,214 308,178 C304,164 292,164 288,176 C286,196 284,214 270,214 C256,214 256,196 254,180 C250,168 238,168 234,180 C232,222 234,292 214,294 C194,294 198,228 196,178 C192,164 180,162 176,172 C174,186 172,200 160,200 C146,200 148,176 144,160 C136,142 98,134 96,108 Z';
      const T = (y, z, t, w, c, e = '') => text(250, y, z, c, FN, t, fit(w) + e);
      const sil = (c, w) => CK.map(q => p(cake(...q), c, w, c)).join('') + p(PLATE, c, w, c) + p(CLOTH, c, w, c) + p('M208,58 L262,14 L330,40 L300,90 Z', c, w, c);
      // the front of a cake at depth d, as a curve
      const front = ([x, y, rx, ry], d) => `${x - rx - 20},${y + d} C${x - rx * .55},${y + d + ry * 1.12} ${x + rx * .55},${y + d + ry * 1.12} ${x + rx + 20},${y + d}`;
      return box(-22, 2, 544, 540)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the cloth
        + p(CLOTH, W, 9, K) + clip('cgc', CLOTH, range(13, i => p(`M${-10 + i * 40},310 h20 V540 h-20 Z`, R, 0, 'none', ' opacity=".6"')) + range(6, i => p(`M0,${324 + i * 40} H500 v20 H0 Z`, R, 0, 'none', ' opacity=".6"')) + p('M0,310 H500 V356 C340,372 160,372 0,350 Z', K, 0, 'none', ' opacity=".3"')) + p(CLOTH, 'none', 7, K)
        // plate
        + p(PLATE, B, 9, K) + clip('cgp', PLATE, p('M-6,300 C60,340 440,340 506,300 V360 H-6 Z', BD) + range(70, i => dot((i * 137) % 520 - 10, 262 + (i * 53) % 82, 1.6 + i % 3 * .9, i % 4 ? BL : W)) + ln('M4,284 C10,316 130,330 250,331 C370,330 490,316 496,284', W, 7)) + p(PLATE, 'none', 6, K)
        // the stack
        + CK.map((q, i) => { const [x, y, rx, ry, h] = q; return p(cake(...q), PL, 9, K) + clip('cgk' + i, cake(...q), p(`M${front(q, h * .1)} V${y + h + 80} H${x - rx - 20} Z`, PH) + p(`M${front(q, h * .62)} V${y + h + 80} H${x - rx - 20} Z`, P1) + p(`M${front(q, h * .84)} V${y + h + 80} H${x - rx - 20} Z`, PD) + p(`M${x - rx},${y - 6} a${rx},${ry * .98} 0 0 0 ${2 * rx},0 a${rx},${ry * .98} 0 0 0 ${-2 * rx},0 Z`, P1, 5, PD)
            + range(11, j => { const a = (-75 + j * 15 + i * 4) * Math.PI / 180; return `<ellipse cx="${n1(x + rx * Math.sin(a))}" cy="${n1(y + ry * .86 * Math.cos(a) + h * .42)}" rx="${3 + j % 3}" ry="2.6" fill="${P1}"/>`; })); }).join('')
        // syrup
        + p(SY, S, 8, K) + clip('cgs', SY, p('M110,104 C116,76 180,66 240,66 C320,64 376,80 384,104 C376,138 320,148 250,150 C180,148 116,134 110,104 Z', SL) + p('M150,100 C160,84 200,78 240,78 C200,88 176,98 168,116 C158,116 148,110 150,100 Z', SH) + ln('M208,196 V270 M318,190 V230 M156,170 V184 M264,186 V200 M372,150 V180', SL, 8) + ln('M206,240 V272 M316,214 V234', SH, 5) + ln('M330,128 C350,122 362,116 368,106', SH, 6))
        // butter
        + p('M186,90 C178,74 206,62 226,66 L330,66 C348,72 346,96 322,100 C310,112 286,106 270,112 C246,118 240,102 222,104 C202,106 190,100 186,90 Z', Y, 7, K)
        + p('M208,58 L262,16 L330,42 L280,86 Z', YL, 8, K) + p('M208,58 L280,86 L282,104 L212,76 Z', YD, 7, K) + p('M280,86 L330,42 L330,62 L282,104 Z', Y, 7, K) + ln('M226,58 L264,30 L288,39', W, 6)
        // lettering
        + T(410, 66, 'ALL-STAR', 390, K, halo(K, 26)) + T(464, 54, 'GAME', 196, K, halo(K, 26)) + T(410, 66, 'ALL-STAR', 390, C) + T(464, 54, 'GAME', 196, C)
        + `<clipPath id="cgt">${T(410, 66, 'ALL-STAR', 390, '#000')}${T(464, 54, 'GAME', 196, '#000')}</clipPath><g clip-path="url(#cgt)">` + p('M0,390 H500 V414 H0 Z M0,448 H500 V470 H0 Z', PL) + '</g>'
        + T(499, 25, 'CALGARY 1996', 176, K, halo(K, 15)) + T(499, 25, 'CALGARY 1996', 176, Y); } };

  // ---------- Montréal's cap insignia: the Métro ----------
  out['montreal_expos_alt_1996.png'] = { colors: ['#003087', '#E4002B', '#FFFFFF'],
    about: 'A cap insignia: the Métro, coming out of the tunnel. It opened on October 14, 1966, half a year before Expo 67. The trains run on rubber tires, and since tires and snow do not mix it is just as well that the whole system is underground. The cars are blue with a white band. On the newer ones, in service since 1976, the motors sing three notes as the train pulls out. They happen to be the first three of Aaron Copland\'s "Fanfare for the Common Man," which was one of the musical themes of Expo 67.',
    svg: () => { const B = '#003087', BL = '#2E63C4', BH = '#8DB5F2', BD = '#001F5B', K = '#020D29', R = '#E4002B', RL = '#FF4D63', RD = '#A0001E', W = '#FFFFFF', S = '#D5E2F5', SD = '#93ABD0', Y = '#FFE9A0', FN = 'Franklin Gothic Demi Cond, Arial Narrow, DejaVu Sans, sans-serif';
      const TR = 'M148,96 C190,72 310,72 352,96 C372,108 380,124 382,148 L388,388 C388,404 380,412 364,412 H136 C120,412 112,404 112,388 L118,148 C120,124 128,108 148,96 Z';
      const WL = 'M140,154 C160,148 180,146 200,145 V268 H134 Z', DR = 'M212,132 H288 V398 H212 Z';
      const sil = (c, w) => dot(250, 250, 242, c, w, c);
      return box(-12, -12, 524, 524)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the tunnel, in glazed tile
        + dot(250, 250, 242, R) + p('M250,8 A242,242 0 0 1 250,492 Z', RD, 0, 'none', ' opacity=".45"') + range(40, i => ln(`M${P(at(250, 250, 190, i * 9))} L${P(at(250, 250, 242, i * 9))}`, RD, 5)) + dot(250, 250, 216, 'none', 5, RD) + ln('M22,200 A233,233 0 0 1 200,22', RL, 8)
        + dot(250, 250, 190, K, 6, W) + range(3, i => dot(250, 250 - i * 6, 168 - i * 26, 'none', 5, i ? BD : BL)) + range(12, i => dot(...at(250, 250, 172, 195 + i * 13.6), 5.5, i % 2 ? Y : BH))
        // the two tracks the tires run on, and the guide bar
        + clip('mmk', 'M60,250 a190,190 0 1 0 380,0 a190,190 0 1 0 -380,0 Z', p('M0,400 H500 V460 H0 Z', BD) + p('M150,392 H196 L176,460 H92 Z M350,392 H304 L324,460 H408 Z', SD, 7, K) + p('M236,392 H264 L272,460 H228 Z', S, 7, K) + range(3, i => ln(`M196,${414 + i * 13} H222 M278,${414 + i * 13} H304`, BL, 5)))
        + both(p('M130,396 H186 V424 C186,430 182,432 176,432 H140 C134,432 130,430 130,424 Z', '#25304A', 7, K) + ln('M138,418 H178', '#5F7093', 5))
        // the car
        + p(TR, B, 16, K) + clip('mmt', TR, p('M100,60 H400 V124 C320,104 180,104 100,124 Z', BL) + p('M352,100 L400,100 V420 H364 Z', BD) + p('M100,378 H400 V420 H100 Z', BD) + ln('M130,140 L124,392', BL, 8) + p('M90,288 H410 V352 H90 Z', W, 8, K) + p('M90,334 H410 V348 H90 Z', S))
        // the door in the front, and the windows
        + p(DR, B, 8, K) + clip('mmd', DR, p('M212,288 H288 V352 H212 Z', W, 8, K) + p('M212,334 H288 V348 H212 Z', S) + p('M212,132 H222 V284 H212 Z M212,356 H222 V398 H212 Z', BL)) + p(DR, 'none', 7, K) + p('M226,150 H274 V262 H226 Z', '#0E2347', 7, K) + p('M230,154 H252 L230,210 Z', '#4A74BE') + dot(276, 278, 5, Y)
        + both(p(WL, '#0E2347', 8, K)) + clip('mmg', WL, p('M130,140 H186 L150,268 H120 Z', '#2A4B87')) + clip('mmh', 'M360,154 C340,148 320,146 300,145 V268 H366 Z', p('M296,140 H330 L304,240 V268 H296 Z', '#2A4B87')) + ln('M146,162 C160,158 172,156 184,155', BH, 5) + ln('M150,262 L186,214 M314,262 L350,214', SD, 5)
        // the sign
        + p('M176,88 H324 C332,88 336,92 336,100 V124 H164 V100 C164,92 168,88 176,88 Z', K, 6, K) + text(250, 119, 31, Y, FN, 'MONTRÉAL', fit(150))
        // lamps
        + both(dot(158, 311, 25, SD, 7, K) + dot(158, 311, 16, Y, 4, K) + dot(153, 306, 6, W) + dot(158, 376, 11, R, 6, K)) + p(TR, 'none', 5, K); } };

  // ---------- Lisbon's cap insignia: the pot of basil ----------
  out['lisbon_caravels_alt_1996.png'] = { colors: ['#00613A', '#D21034', '#F2C230'],
    about: 'A cap insignia: a manjerico, the little round bush of basil that Lisbon gives its sweethearts for the feast of Saint Anthony in June. It comes in a pot, with a paper carnation stuck in the top and a flag with a verse on it, which may be romantic, or funny, or both. The young men of the city once gave them to their girlfriends, and by some accounts it was as good as a proposal. People say you must never put your nose to one, or it will die. It comes in green and red without anyone having to ask. The pot wears the cross from the caravels\' sails.',
    svg: () => { const G = '#00613A', GL = '#1E8F52', GH = '#7CC96B', GX = '#BDE68E', GD = '#00432A', K = '#06180F', R = '#D21034', RL = '#F04A63', RH = '#FF9FA9', RD = '#8F0A24', Y = '#F2C230', W = '#FFFFFF', C = '#FFF6E0', CD = '#DCC9A0', FN = 'Monotype Corsiva, Lucida Calligraphy, cursive';
      const cx = 232, cy = 220, RR = 168;
      const BUSH = `M${P(at(cx, cy, RR, 0))}` + range(26, i => ` Q${P(at(cx, cy, RR + 24, (i + .5) * 360 / 26))} ${P(at(cx, cy, RR, (i + 1) * 360 / 26))}`) + ' Z';
      const RIM = 'M96,346 H368 C376,346 380,351 379,358 L372,390 C371,397 366,400 360,400 H104 C98,400 93,397 92,390 L85,358 C84,351 88,346 96,346 Z', POT = 'M108,396 H356 L322,506 C320,514 314,518 306,518 H158 C150,518 144,514 142,506 Z';
      const FLAG = 'M300,-34 L456,-52 L436,-14 L464,22 L308,40 Z', X = 'M-10,-10 V-26 L-19,-37 H19 L10,-26 V-10 H26 L37,-19 V19 L26,10 H10 V26 L19,37 H-19 L-10,26 V10 H-26 L-37,19 V-19 L-26,-10 Z';
      const carn = r => 'M' + Array.from({ length: 36 }, (_, i) => P(at(360, 174, r * (i % 2 ? .86 : 1.1), i * 10))).join(' L') + ' Z';
      const sil = (c, w) => p(BUSH, c, w, c) + p(RIM, c, w, c) + p(POT, c, w, c) + p(FLAG, c, w, c) + ln('M300,-46 L292,110', c, w + 8) + p(carn(62), c, w, c);
      // leaves in rings over the dome, lit from the upper left
      const leaves = [];
      for (let i = 330; i > 0; i--) { const r = 9.35 * Math.sqrt(i), a = i * 137.508, [x, y] = at(cx, cy, r, a), l = Math.hypot(x - 170, y - 148) + (i * 37 % 40) - 20; leaves.push([x, y, a + (i * 71 % 110) - 55, l < 62 ? 0 : l < 128 ? 1 : l < 205 ? 2 : 3]); }
      const LF = 'M-10,0 C-7,-10 6,-11 14,0 C6,11 -7,10 -10,0 Z', COL = [[GX, GH], [GH, GL], [GL, G], [G, GD]];
      return box(38, -72, 446, 604)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + ln('M300,-46 L290,120', K, 17) + ln('M300,-46 L290,120', CD, 7)
        + p(BUSH, GD, 9, K) + clip('lib', BUSH, leaves.map(([x, y, a, t]) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})">${p(LF, COL[t][0], 3.6, GD) + p('M-8,2 C-2,3 6,3 11,1 C6,8 -5,8 -8,2 Z', COL[t][1])}</g>`).join('')) + p(BUSH, 'none', 6, K)
        // pot
        + p(POT, R, 9, K) + clip('lip', POT, p('M286,390 H360 V520 H270 C286,480 290,440 286,390 Z', RD) + p('M112,396 H138 L166,520 H146 Z', RL) + p('M90,396 H370 V414 H90 Z', K, 0, 'none', ' opacity=".35"')) + p(POT, 'none', 6, K)
        + p(RIM, R, 9, K) + clip('lir', RIM, p('M84,346 H380 V360 H84 Z', RL) + p('M330,346 H384 V404 H322 Z', RD, 0, 'none', ' opacity=".7"') + ln('M104,355 H200', RH, 6)) + ln('M96,378 H368', Y, 7)
        // the cross of the Order of Christ
        + clip('lic', POT, p('M90,412 H380 V504 H90 Z', K) + p('M90,418 H380 V498 H90 Z', Y) + p('M90,418 H380 V428 H90 Z', '#FFE58A') + p('M296,418 H380 V498 H290 Z', '#C99A1C')) + p(POT, 'none', 6, K) + '<g transform="translate(232 458)">' + p(X, R) + ln('M0,-25 V25 M-25,0 H25', W, 5) + '</g>'
        // flag with its verse
        + p(FLAG, C, 9, K) + clip('lif', FLAG, p('M300,24 L470,4 V50 H300 Z', CD)) + '<g transform="rotate(-6.5 372 -4)">' + text(368, 9, 48, R, FN, 'Lisboa', fit(112) + ' font-weight="bold"') + ln('M318,27 q8,-6 16,0 t16,0 t16,0 t16,0 t16,0 t16,0', G, 4) + '</g>' + dot(300, -46, 9, Y, 6, K)
        // paper carnation
        + p(carn(62), R, 8, K) + range(18, i => ln(`M${P(at(360, 174, 34, i * 20 + 10))} L${P(at(360, 174, 50, i * 20 + 10))}`, RD, 4)) + p(carn(44), RL, 6, RD) + range(12, i => ln(`M${P(at(360, 174, 24, i * 30))} L${P(at(360, 174, 38, i * 30))}`, R, 4)) + p(carn(28), R, 5, RD) + p(carn(13), RH, 4, RD); } };

  // ---------- Vienna's cap insignia: the metronome ----------
  out['vienna_emperors_alt_1996.png'] = { colors: ['#203468', '#FFE300'],
    about: 'A cap insignia: a metronome, caught at the end of its swing, with a golden fan of three beats behind it: one, two, three. Johann Nepomuk Maelzel, who built musical machines in Vienna and knew Beethoven, took out the patents on it in 1815. The idea was not all his. Dietrich Nikolaus Winkel had shown him the pendulum in Amsterdam, and would not sell. Beethoven went on to put exact speeds on his symphonies, and musicians have argued about some of them ever since, because they are hardly possible to play. The club has worn a lyre, a piano, a violin and a horn. This is the first instrument that tells it when.',
    svg: () => { const N = '#203468', NL = '#3E5CA6', NH = '#93ACE2', ND = '#13224A', K = '#080F26', Y = '#FFE300', YL = '#FFF6A0', YD = '#D0A800', YX = '#8F7000', W = '#FFFFFF', C = '#FFFBE6', FN = 'Algerian, Castellar, DejaVu Serif, serif';
      const px = 250, py = 420, R1 = 412, arc = (a, b, r) => `M${px},${py} L${P(at(px, py, r, a))} A${r},${r} 0 0 1 ${P(at(px, py, r, b))} Z`;
      const FAN = arc(-126, -54, R1), CASE = 'M196,66 H304 L388,430 H112 Z', TOP = 'M184,70 L214,34 H286 L316,70 Z', BASE = 'M88,424 H412 L426,484 H74 Z', FT = 'M84,478 H142 L134,512 H92 Z';
      const OPEN = 'M214,100 H286 L336,342 H164 Z', RA = 24;
      const rod = (c, w) => `<g transform="rotate(${RA} ${px} 372)">` + ln(`M${px},372 V30`, c, w) + '</g>';
      const sil = (c, w) => p(FAN, c, w, c) + p(CASE, c, w, c) + p(TOP, c, w, c) + p(BASE, c, w, c) + both(p(FT, c, w, c)) + rod(c, w + 12);
      return box(-4, -4, 508, 528)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the three beats
        + p(FAN, Y, 9, K) + clip('vif', FAN, range(3, i => p(arc(-126 + i * 24, -102 + i * 24, R1), ['#F2C500', Y, '#FFF184'][i])) + range(3, i => range(5, j => ln(`M${P(at(px, py, 330 + (j % 2) * 26, -122 + i * 24 + j * 4))} L${P(at(px, py, 388, -122 + i * 24 + j * 4))}`, i === 2 ? N : YX, 5))) + ln(`M${P(at(px, py, 398, -127))} A398,398 0 0 1 ${P(at(px, py, 398, -53))}`, N, 7) + [-102, -78].map(a => ln(`M${px},${py} L${P(at(px, py, R1, a))}`, K, 8)).join('')) + p(FAN, 'none', 7, K)
        // case
        + both(p(FT, Y, 8, K) + p('M116,484 H140 L134,508 H120 Z', YD)) + p(CASE, N, 9, K) + clip('vic', CASE, p('M304,66 L388,430 H330 L270,66 Z', ND) + p('M196,66 H210 L132,430 H112 Z', NL) + range(9, i => ln(`M${150 + i * 25},440 C${156 + i * 23},330 ${190 + i * 14},200 ${200 + i * 12},60`, i % 2 ? ND : NL, 3))) + p(CASE, 'none', 6, K)
        + p('M206,86 H294 L352,354 H148 Z', Y, 7, K) + p('M206,86 H216 L164,346 L148,354 Z', YL) + p(OPEN, C, 7, K) + clip('vio', OPEN, p('M262,90 L350,350 H290 Z', '#EDE3B4') + range(15, i => { const y = 116 + i * 15, w = 30 + i * 3.1, l = i % 3 ? 14 : 24; return ln(`M${n1(250 - w)},${y} h${l} M${n1(250 + w)},${y} h${-l}`, N, 4.5); }) + p('M236,96 H264 V350 H236 Z', NH, 0, 'none', ' opacity=".55"')) + p(OPEN, 'none', 6, K)
        + p(TOP, NL, 9, K) + p('M214,40 H286 L292,50 H206 Z', NH)
        // pendulum
        + rod(K, 19) + rod('#E8EEF9', 9) + `<g transform="rotate(${RA} ${px} 372)">` + p('M226,140 H274 L266,190 H234 Z', Y, 9, K) + p('M228,143 H242 L244,187 H236 Z', YL) + p('M262,143 H272 L264,187 H256 Z', YD) + ln('M236,165 H264', YX, 5) + '</g>'
        + dot(250, 372, 27, Y, 9, K) + dot(250, 372, 13, N, 6, K) + ln('M232,364 C236,356 243,351 250,350', YL, 5)
        // base with its inlay
        + p(BASE, N, 9, K) + clip('vib', BASE, p('M70,424 H430 V438 H70 Z', NL) + p('M70,470 H430 V486 H70 Z', ND)) + both([110, 142].map(x => p(`M${x},440 l12,15 l-12,15 l-12,-15 Z`, Y, 5, K)).join('')) + p('M168,434 H332 L338,476 H162 Z', Y, 7, K) + text(250, 470, 40, N, FN, 'WIEN', fit(136) + halo(N, 2)); } };

  // ---------- Perth's cap insignia: karrak ----------
  out['perth_heat_alt_1996.png'] = { colors: ['#E41E2D', '#E6E6E6', '#141416', '#F7941D'],
    about: 'A cap insignia: the forest red-tailed black cockatoo, wings up and tail spread, coming in to land. The bird lives in the marri and jarrah forests of the southwest corner of Australia, Perth\'s corner, and nowhere else. The Noongar people, whose country this is, call it karrak, which is also what it says. The male is black except for the panels in his tail, which are as red as the club\'s. He lives mostly on the seeds of marri and jarrah nuts, and the bill is what opens them. The club has worn the city\'s other black bird, the swan, since 1871.',
    svg: () => { const R = '#E41E2D', RL = '#FF5A4E', RD = '#A50F1E', O = '#F7941D', OL = '#FFC24A', S = '#E6E6E6', SD = '#9A9CA3', K = '#141416', KL = '#34363D', KH = '#5C606B', KX = '#08080A', W = '#FFFFFF', G = '#6E727C', GD = '#43464E';
      const FT = 'M-13,-90 L-40,-318 C-42,-352 -22,-370 0,-370 C22,-370 42,-352 40,-318 L13,-90 Z';
      const HEAD = 'M128,470 C112,400 122,340 140,292 C116,264 96,206 116,150 C122,170 128,180 136,186 C128,140 148,96 190,72 C190,88 192,98 198,104 C214,74 250,60 284,72 C276,80 272,88 272,96 C312,96 340,120 350,156 C362,176 364,204 356,226 C352,266 344,292 330,310 C346,360 372,410 380,470 L340,452 L316,492 L284,462 L252,506 L220,464 L188,494 L166,454 Z';
      const UP = 'M330,146 C382,130 436,158 446,214 C450,250 436,290 412,316 C408,290 398,272 378,264 C356,262 336,254 322,240 C312,206 314,170 330,146 Z', LOW = 'M322,238 C340,256 360,262 378,266 C390,284 380,304 354,308 C330,308 312,290 310,262 Z';
      const f = (a, c, w) => `<g transform="translate(250 268) rotate(${180 + a}) scale(.74)">` + (c ? p(FT, c, w / .74, c) : p(FT, K, 11, KX) + clip('pef' + (a + 90), FT, p('M-50,-324 C-20,-334 20,-334 50,-324 V-176 H-50 Z', R) + p('M-50,-332 H-4 V-176 H-50 Z', RD) + p('M-50,-196 C-20,-206 20,-206 50,-196 V-150 H-50 Z', O) + p('M-50,-176 C-20,-186 20,-186 50,-176 V-150 H-50 Z', OL) + ln('M22,-316 L15,-214', RL, 9) + ln('M20,-352 C12,-358 4,-360 -6,-360', KH, 7)) + ln('M0,-352 V-100', KX, 7) + p(FT, 'none', 7, KX)) + '</g>';
      // right wing: primaries from the wrist, secondaries along the arm, then the coverts
      const q = (x, y, a, L, c, w) => { const d = `M-12,10 L-21,${-L + 40} C-22,${-L + 14} -8,${-L} 6,${-L} C20,${-L + 8} 23,${-L + 26} 21,${-L + 44} L12,10 Z`; return `<g transform="translate(${x} ${y}) rotate(${a})">` + (c ? p(d, c, w, c) : p(d, K, 6, KX) + p(`M-10,0 L-17,${-L + 40} C-17,${-L + 20} -8,${-L + 8} 2,${-L + 7} L-2,0 Z`, KL) + ln(`M-13,${-L + 46} C-13,${-L + 24} -7,${-L + 14} 0,${-L + 11}`, KH, 5)) + '</g>'; };
      const Q = [[300, 262, 158, 104], [320, 246, 148, 122], [342, 226, 138, 136], [364, 204, 126, 150], [386, 182, 112, 164], [398, 166, 97, 180], [402, 152, 81, 194], [402, 142, 65, 202], [398, 134, 49, 200], [392, 130, 33, 186], [384, 130, 17, 164]];
      const COV = 'M252,268 C270,200 318,136 384,108 C412,98 432,122 424,152 C412,204 350,270 284,302 Z';
      const T5 = [-52, 52, -26, 26, 0], HT = 'translate(104 -12) scale(.62)', hd = (c, w) => `<g transform="${HT}">${p(HEAD, c, w / .62, c) + p(UP, c, w / .62, c) + p(LOW, c, w / .62, c)}</g>`;
      const sil = (c, w) => both(Q.map(a => q(...a, c, w)).join('') + p(COV, c, w, c)) + T5.map(a => f(a, c, w)).join('') + hd(c, w);
      const fe = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">` + ln('M-14,-4 C-10,10 10,10 14,-4', KH, 5) + '</g>';
      return box(-98, -70, 696, 616)
        + sil(KX, 40) + sil(S, 27) + sil(KX, 12)
        + p('M176,240 H324 L300,352 H200 Z', KX) + T5.map(a => f(a)).join('')
        + both(Q.map(a => q(...a)).join('') + p(COV, K, 8, KX) + clip('pew', COV, p('M252,268 C270,200 318,136 384,108 L410,104 L400,124 C340,150 296,204 276,280 Z', KL) + range(4, r => range(7, i => fe(292 + i * 21 + r * 13, 262 - i * 23 + r * 15, -48)))) + p(COV, 'none', 5, KX))
        + clip('peg', 'M100,-20 H420 V262 H100 Z', hd(S, 13))
        + `<g transform="${HT}">`
        + p(HEAD, K, 11, KX) + clip('peh', HEAD, p('M116,140 C120,230 140,290 176,320 C150,380 150,430 166,480 H100 V140 Z', KL) + ln('M150,176 C146,140 160,112 184,92 M204,128 C216,100 240,84 266,80 M176,166 C182,146 192,132 206,122 M276,112 C304,112 324,126 334,148', KH, 8) + ln('M140,216 C146,240 156,262 170,282', KH, 8)
            + range(5, r => range(7, i => fe(156 + i * 32 + r % 2 * 16, 336 + r * 30, (i - 3) * 4)))) + p(HEAD, 'none', 8, KX)
        // bill
        + p(LOW, GD, 9, KX) + p(UP, G, 9, KX) + clip('peb', UP, p('M330,130 C382,120 440,150 452,214 C430,180 390,164 350,174 Z', SD) + p('M330,236 C370,250 408,244 424,220 C430,260 424,300 412,330 L380,262 Z', GD) + ln('M352,158 C384,154 410,170 422,196', S, 7) + ln('M384,206 C390,222 390,238 386,250', GD, 5))
        // eye
        + dot(284, 184, 33, KL, 6, KX) + dot(284, 184, 20, O, 6, KX) + dot(287, 184, 10, KX) + dot(281, 177, 5, W) + p('M248,164 C266,142 300,140 322,160 C304,160 286,162 262,178 Z', KX, 5, KX) + ln('M262,154 C278,146 296,146 310,152', KH, 5) + '</g>'; } };

  // ---------- Addis Ababa's cap insignia: the mesob ----------
  out['addis_ababa_walias_alt_1996.png'] = { colors: ['#078930', '#FCDD09', '#DA121A'],
    about: 'A cap insignia: a mesob, the tall basket that is both cupboard and table in an Ethiopian house. The injera is kept in it, and at dinner everyone sits round it and eats from the same piece. A polite host may put a good bite into your mouth by hand, which is called gursha. The basket is made of grass and palm leaf, partly dyed. The best known come from Harar, in the east, where the patterns are intricate and prized. This one is done in the club\'s green, yellow and red. A mesob has been on the ten-birr note too.',
    svg: () => { const G = '#078930', GD = '#04561E', GL = '#3FB25C', Y = '#FCDD09', YD = '#C79C00', YL = '#FFF08A', R = '#DA121A', RD = '#8E0A10', RL = '#F4544F', C = '#FFF3D0', CD = '#D8BF8A', K = '#160C04', W = '#FFFFFF';
      // half width of the basket at each height
      const KEY = [[64, 26], [90, 34], [130, 62], [170, 104], [208, 150], [244, 190], [262, 206], [264, 218], [292, 218], [294, 200], [320, 186], [350, 150], [378, 104], [400, 80], [414, 76], [430, 86], [452, 112], [470, 132], [478, 138]];
      const w = y => { for (let i = 1; i < KEY.length; i++) if (y <= KEY[i][0]) { const a = KEY[i - 1], b = KEY[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return 138; };
      const H = Math.PI / 2, pt = (y, th) => [250 + w(y) * Math.sin(th), y + w(y) * .15 * Math.cos(th)];
      const ys = Array.from({ length: 70 }, (_, i) => 64 + i * 6);
      const hoopPts = y => Array.from({ length: 17 }, (_, i) => P(pt(y, -H + i * Math.PI / 16))).join(' L');
      const SIL = 'M' + ys.map(y => P([250 - w(y), y])).join(' L') + ' L' + hoopPts(478) + ' L' + ys.slice().reverse().map(y => P([250 + w(y), y])).join(' L') + ' Z';
      const KNOB = 'M228,72 C222,50 232,40 238,34 C226,22 234,2 250,2 C266,2 274,22 262,34 C268,40 278,50 272,72 Z';
      const M = 36; // stitches seen across the front
      const hue = (r, j) => { const m = ((j % 12) + 12) % 12, d = Math.abs(m - 6);
        if (r < 3) return 'r'; if (r < 5) return 'y';
        if (r < 17) { const v = d + Math.abs(r - 11); return v < 2 ? 'y' : v < 4 ? 'r' : v < 6 ? 'c' : v < 7.5 ? 'g' : 'y'; }
        if (r < 21) return (j + r * 2 + 60) % 6 < 3 ? 'c' : 'r';
        if (r < 29) { const v = d + Math.abs(r - 25); return v < 2 ? 'r' : v < 4 ? 'y' : 'g'; }
        if (r < 33) return r % 2 ? 'r' : 'y'; return (d + r) % 4 < 2 ? 'g' : 'y'; };
      const PAL = { r: [RL, R, RD], g: [GL, G, GD], y: [YL, Y, YD], c: [W, C, CD] };
      const RH = 11, zone = j => { const t = -H + (j + .5) * Math.PI / M; return t < -.55 ? 0 : t < .55 ? 1 : 2; };
      const weave = range(38, r => { const a = 64 + r * RH, b = Math.min(478, a + RH), cols = Array.from({ length: M }, (_, i) => hue(r, i - M / 2 + 6)); let s = '', j = 0;
        while (j < M) { let e = j + 1; while (e < M && cols[e] === cols[j] && zone(e) === zone(j)) e++;
          const top = [], bot = []; for (let k = j; k <= e; k++) { const th = -H + k * Math.PI / M; top.push(P(pt(a, th))); bot.unshift(P(pt(b, th))); }
          const c = PAL[cols[j]][zone(j)]; s += p(`M${top.join(' L')} L${bot.join(' L')} Z`, c, .8, c); j = e; }
        for (let k = 1; k < M; k++) { const th = -H + k * Math.PI / M; s += ln(`M${P(pt(a + 2, th - .03))} L${P(pt(b - 2, th + .03))}`, K, 1.6, ' opacity=".45"'); }
        return s + ln('M' + hoopPts(b), K, 2.6); });
      const sil = (c, wd) => p(SIL, c, wd, c) + p(KNOB, c, wd, c);
      return box(18, -10, 464, 522)
        + sil(K, 42) + sil(W, 29) + sil(K, 14)
        + p(SIL, Y) + clip('adm', SIL, weave + ln('M' + hoopPts(263), K, 9) + ln('M' + hoopPts(293), K, 13)) + p(SIL, 'none', 7, K)
        + p(KNOB, R, 9, K) + p('M238,40 C230,50 230,60 234,68 H246 V40 Z', RL) + ln('M232,54 C244,60 258,60 270,54 M240,34 H262', K, 5) + dot(244, 15, 5, RL); } };

  // Accents and Cyrillic as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
