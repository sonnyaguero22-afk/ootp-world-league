// 1991: Winnipeg, Algiers and Dhaka redrawn, and the 1991 All-Star Game in Singapore. Each has an outline of its own;
// `data-edge` marks what the renderer trims to.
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
  const g = (t, s) => `<g transform="${t}">${s}</g>`;
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const starD = (cx, cy, r, q) => 'M' + Array.from({ length: 10 }, (_, i) => P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))).join(' L') + ' Z';
  const facets = (cx, cy, r, q, a, b) => range(10, i => p(`M${cx},${cy} L${P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))} L${P(at(cx, cy, i % 2 ? r : r * q, -54 + i * 36))} Z`, i % 2 ? a : b));

  // ---------- Winnipeg: the crowned sheaf ----------
  out['winnipeg_grain_kings_1991.png'] = { colors: ['#1B3F8B', '#E0A526', '#FFFFFF', '#B3282D'],
    about: 'A sheaf of wheat with a crown for a belt. The club\'s first badge had a small crown floating over a small sheaf; here the crown has slipped down and become the band that ties the bundle, and there is no telling the grain from the king. The sheaf is Winnipeg\'s own sign. There were sheaves on the coat of arms the city used from 1874 to 1973, beside a bison and a locomotive, and the Golden Boy, the gilded runner on the dome of the Manitoba legislature, carries one in his left arm and a torch in his right hand. The Grain Exchange, founded in 1887, had been called the Winnipeg Commodity Exchange since 1972, but it still traded the harvest of the prairies.',
    svg: () => { const B = '#1B3F8B', BL = '#3563C0', BH = '#7FA2E8', BD = '#112A62', K = '#0A1733', Y = '#E0A526', YL = '#F6CB5C', YH = '#FFEBAE', YD = '#A9710F', YX = '#6E4707', W = '#FFFFFF', R = '#B3282D', RL = '#E2565A', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const KN = 'M0,4 C-15,-4 -19,-22 -8,-40 C5,-30 10,-12 0,4 Z';
      const EARS = Array.from({ length: 9 }, (_, i) => [-64 + i * 16, 150 - Math.abs(i - 4) * 5, 1.08 - Math.abs(i - 4) * .025]), FR = Array.from({ length: 6 }, (_, i) => [-50 + i * 20, 92, .92]);
      const EARD = 'M0,6 C-34,-10 -36,-90 -20,-124 C-14,-142 -6,-152 0,-158 C6,-152 14,-142 20,-124 C36,-90 34,-10 0,6 Z';
      const put = ([a, r, s], x) => g(`translate(250 344) rotate(${a}) translate(0 ${-r}) scale(${s})`, x);
      const kern = (x, y, f, c) => g(`translate(${x} ${y}) scale(${f} 1) rotate(-14)`, p(KN, c, 5, YX) + ln('M-7,-31 C-12,-20 -11,-11 -5,-4', YH, 4));
      const ear = (c, c2) => p('M-15,-116 L-24,-168 L-9,-150 L0,-186 L9,-150 L24,-168 L15,-116 Z', Y, 5, YX) + p('M-11,-124 L-20,-160 L-5,-138 L0,-172 L1,-120 Z', YL) + ln('M0,60 V-110', YX, 13) + ln('M0,60 V-110', Y, 6)
        + range(5, i => { const y = -108 + i * 23; return kern(-7, y, 1, c) + kern(7, y, -1, c2); }) + g('translate(0 -118)', p('M0,6 C-13,-8 -11,-28 0,-42 C11,-28 13,-8 0,6 Z', c, 5, YX) + ln('M-3,-26 C-6,-16 -5,-8 -2,-4', YH, 4));
      const STK = 'M176,318 C182,372 146,440 104,526 L128,540 L152,530 L176,546 L202,534 L226,550 L250,536 L274,550 L298,534 L324,546 L348,530 L372,540 L396,526 C354,440 318,372 324,318 Z';
      const CR = 'M146,344 L122,226 L180,274 L206,196 L250,256 L294,196 L320,274 L378,226 L354,344 C300,366 200,366 146,344 Z';
      const word = (y, sz, w, t) => (f, e = '') => text(250, y, sz, f, FN, t, fit(w) + e);
      const T1 = word(462, 84, 500, 'GRAIN KINGS'), T2 = word(521, 38, 232, 'WINNIPEG');
      const pts = [[122, 226], [206, 196], [294, 196], [378, 226]];
      const sil = (c, w) => EARS.map(e => put(e, p(EARD, c, w, c) + p('M-15,-116 L-24,-168 L-9,-150 L0,-186 L9,-150 L24,-168 L15,-116 Z', c, w, c))).join('') + p(STK, c, w, c) + p(CR, c, w, c) + pts.map(q => dot(q[0], q[1], 13, c, w, c)).join('') + T1(c, halo(c, w + 6)) + T2(c, halo(c, w));
      return box(-24, -34, 548, 612)
        + sil(K, 40) + sil(W, 26) + sil(K, 11)
        + p('M250,344 L96,250 C130,120 370,120 404,250 Z', BD)
        + EARS.map((e, i) => put(e, ear(i % 2 ? Y : YL, i % 2 ? YD : Y))).join('') + p('M150,330 L140,250 C200,200 300,200 360,250 L350,330 Z', YX, 0, 'none', ' opacity=".55"') + FR.map(e => put(e, ear(YL, Y))).join('')
        // straw
        + p(STK, Y, 8, K) + clip('wpgs', STK, range(23, i => { const u = (i - 11) / 11, x0 = 250 + u * 72, x1 = 250 + u * 148; return ln(`M${n1(x0)},318 C${n1(x0)},380 ${n1((x0 + x1) / 2)},440 ${n1(x1)},556`, [YL, YD, YH, YX, Y, YD][i % 6], i % 3 ? 6 : 8); })) + p(STK, 'none', 6, K) + clip('wpgt', STK, p('M90,340 C200,376 300,376 410,340 V386 C300,400 200,400 90,386 Z', YX, 0, 'none', ' opacity=".6"'))
        // the crown that ties it
        + p(CR, B, 10, K) + clip('wpgc', CR, p('M250,190 H390 V370 H250 Z', BD, 0, 'none', ' opacity=".55"') + p('M122,226 L180,274 L160,350 H140 Z M206,196 L250,256 L228,360 H190 Z M294,196 L320,274 L306,360 H276 Z', BL) + ln('M131,244 L182,288 L208,216 L250,274 L292,216 L318,288 L369,244', Y, 8)
          + p('M138,302 C200,326 300,326 362,302 V350 C300,370 200,370 138,350 Z', Y, 6, K) + ln('M146,314 C200,334 300,334 354,314', YH, 5)) + p(CR, 'none', 8, K)
        + pts.map(([x, y]) => dot(x, y, 13, YL, 6, K) + dot(x - 4, y - 4, 4, YH)).join('')
        + p('M250,320 L272,338 L250,356 L228,338 Z', R, 5, K) + p('M250,325 L265,338 H235 Z', RL) + both(dot(196, 333, 8, W, 5, K) + p('M166,316 L178,328 L168,338 L157,324 Z', R, 4, K))
        // the name
        + g('translate(0 9)', T1(K, halo(K, 24))) + T1(BD, halo(K, 24)) + g('translate(0 5)', T1(B, halo(B, 8))) + T1(W, halo(B, 4)) + `<clipPath id="wpgu"><path d="M-10,436 H510 V480 H-10 Z"/></clipPath><g clip-path="url(#wpgu)">${T1('#D6E0F5')}</g>`
        + T2(K, halo(K, 20)) + T2(YL, halo(YL, 2.5)); } };

  // ---------- Algiers: the fennec in the crescent ----------
  out['algiers_fennecs_1991.png'] = { colors: ['#006233', '#FFFFFF', '#D21034'],
    about: 'The Algerian flag, half green and half white with a red crescent and star, and the fennec has curled itself up into the crescent, brush and all, with one paw on the star. Below is الجزائر, which is the name of the city and of the country too: Arabic has one word for both. The older badge had its name in Arabic and French, and this one drops the French. On 16 January 1991 a law ordered that signs and emblems be in Arabic only, by 5 July 1992, thirty years to the day after independence; the date was put off when it came. The country was changing in other ways: a new constitution in 1989 had ended the single party\'s monopoly, and the first round of free parliamentary elections was held in December 1991. The army stepped in the next month, and a civil war followed that lasted most of the decade.',
    svg: () => { const G = '#006233', GL = '#2A8A57', GD = '#00401F', GX = '#00240F', W = '#FFFFFF', S = '#E6EDE8', R = '#D21034', RL = '#F0506B', RD = '#8E0A22', T = '#D9B680', TL = '#F0D9AE', TH = '#FFF3DC', TD = '#A97F48', TX = '#6E4C22', K = '#0A1A10';
      const SH = 'M20,34 C100,52 180,46 250,16 C320,46 400,52 480,34 C492,120 494,230 482,320 C466,440 372,516 250,574 C128,516 34,440 18,320 C6,230 8,120 20,34 Z';
      const IN = g => `<g transform="translate(250 290) scale(${g}) translate(-250 -290)">`;
      const BODY = 'M286,72 C200,48 104,94 76,186 C50,280 104,374 196,398 C250,410 300,392 322,366 C278,370 226,350 204,300 C184,252 196,204 236,176 C262,160 300,160 316,150 Z';
      const TAIL = 'M150,352 C190,390 250,384 296,350 C330,326 352,288 396,276 C416,272 430,262 440,246 C452,288 444,334 416,366 C376,412 300,430 236,420 C186,412 156,390 150,352 Z';
      const HEAD = 'M-56,-8 C-54,-48 -14,-66 20,-56 C46,-48 60,-26 78,-8 C92,4 108,8 116,16 C122,27 112,37 98,39 C80,43 62,50 48,60 L38,52 L28,74 L12,62 L-6,82 L-18,64 L-42,74 L-42,54 L-66,52 L-56,34 L-74,20 L-58,10 Z';
      const E1 = 'M-50,-14 C-98,-70 -112,-140 -96,-198 C-46,-172 2,-120 14,-50 Z', E2 = 'M4,-50 C4,-110 30,-166 74,-192 C98,-146 88,-80 48,-34 Z';
      const LEG = 'M198,196 C196,154 214,130 250,126 L300,140 C268,172 256,190 262,208 C272,220 284,218 298,224 C310,230 312,250 296,256 C280,262 262,254 246,248 C214,242 200,224 198,196 Z';
      const FOOT = 'M200,316 C214,342 250,348 284,340 C304,334 318,346 312,360 C304,374 262,380 228,376 C196,372 170,350 168,326 C168,308 190,302 200,316 Z';
      const hd = s => g('translate(300 128) rotate(8)', s);
      const sil = (c, w) => p(SH, c, w, c) + hd([HEAD, E1, E2].map(d => p(d, c, w, c)).join(''));
      const AR = (f, e = '') => text(256, 484, 112, f, 'Dubai, Tahoma, sans-serif', 'الجزائر', fit(216) + ' font-weight="700" direction="rtl"' + e);
      const LOW = 'M-10,392 C120,446 380,446 510,392 V600 H-10 Z';
      return box(-14, -88, 528, 690)
        + sil(K, 40) + sil(W, 26) + sil(K, 11)
        + p(SH, R, 8, K) + IN(.935) + p(SH, W, 8, K) + clip('algs', SH, p('M-10,-10 H250 V600 H-10 Z', G) + p('M-10,-10 H60 C30,140 40,320 110,440 H-10 Z', GD) + p('M440,-10 H510 V460 H390 C460,320 470,140 440,-10 Z', S)
          + p(LOW, GD, 9, K) + ln('M-10,404 C120,458 380,458 510,404', GL, 6)) + p(SH, 'none', 7, K) + '</g>'
        // the star
        + p(starD(336, 236, 70, .42), R, 20, W) + p(starD(336, 236, 66, .42), R, 12, K) + facets(336, 236, 63, .42, RL, RD) + p(starD(336, 236, 63, .42), 'none', 3, R)
        // body
        + p(BODY, W, 22, W) + p(TAIL, W, 22, W) + p(BODY, T, 9, K) + clip('algb', BODY, p('M330,140 C250,140 186,190 190,270 C194,330 250,376 330,372 V420 L240,360 C160,330 140,220 210,150 Z', TL) + p('M60,120 C40,280 90,400 240,410 L200,420 H40 Z', TD) + range(7, i => { const a = 200 - i * 17, q = at(212, 236, 138, a), r = at(212, 236, 112, a - 7); return ln(`M${P(q)} L${P(r)}`, TX, 5); })
          + ln('M250,82 C180,82 120,120 98,190', TH, 7)) + p(BODY, 'none', 6, K)
        + p(TAIL, T, 9, K) + clip('algt', TAIL, p('M150,352 C200,400 270,390 316,352 C350,322 370,296 400,284 L300,300 L140,330 Z', TL) + p('M160,390 C240,430 360,420 430,340 V440 H150 Z', TD) + p('M392,262 L384,300 L402,306 L396,330 L416,332 L410,356 L430,372 L470,300 L450,230 Z', K) + range(5, i => ln(`M${206 + i * 40},${404 - i * 7} q16,-4 28,-16`, TX, 5)) + ln('M438,268 C440,290 434,310 426,324', '#4C6656', 5)) + p(TAIL, 'none', 6, K)
        + p(FOOT, TL, 8, K) + ln('M292,350 L288,362 M304,352 L300,364', K, 5) + ln('M164,252 C132,272 126,322 160,346', TX, 6) + ln('M154,268 C140,286 138,310 150,326', TL, 5)
        + p(LEG, TL, 8, K) + clip('algl', LEG, p('M196,190 C200,224 214,242 246,248 L300,262 V246 L252,238 C224,232 212,210 212,170 Z', T)) + p(LEG, 'none', 6, K) + ln('M286,238 L282,252 M300,239 L297,252', K, 5) + ln('M232,176 C228,204 238,220 254,226', TH, 6)
        // head
        + hd(p(E2, T, 9, K) + p('M20,-56 C22,-106 40,-146 70,-170 C82,-130 74,-86 44,-50 Z', RD) + p('M28,-58 C32,-100 46,-134 68,-154 C64,-120 56,-86 38,-52 Z', R)
          + p(E1, TL, 9, K) + p('M-42,-30 C-80,-76 -94,-130 -86,-176 C-48,-150 -12,-106 0,-56 Z', RD) + p('M-34,-36 C-66,-78 -80,-122 -76,-156 C-44,-130 -16,-94 -8,-56 Z', R) + p('M-46,-20 C-54,-46 -64,-70 -78,-94 C-62,-86 -54,-76 -48,-64 C-46,-78 -44,-88 -38,-100 C-32,-86 -28,-76 -24,-62 C-20,-70 -14,-76 -8,-82 C-6,-70 -4,-60 0,-46 Z', TH)
          + p(HEAD, T, 9, K) + clip('algh', HEAD, p('M-60,20 C-30,6 -10,20 14,22 C44,24 70,14 120,14 V70 H-60 Z', TH) + p('M-60,40 L-30,30 L-34,44 L-10,38 L-12,54 L20,48 L10,70 H-60 Z', TL) + p('M10,-60 C40,-50 60,-20 88,4 L66,4 C50,-12 30,-36 -10,-44 Z', TD) + ln('M-42,-14 C-38,-36 -18,-48 2,-48', TH, 6)) + p(HEAD, 'none', 6, K)
          + p('M12,0 C20,-22 46,-24 62,2 C44,14 26,12 12,0 Z', K) + dot(38, -6, 12, GL) + dot(40, -6, 7, K) + dot(44, -10, 3.6, W) + ln('M60,3 L76,12', K, 6)
          + p('M100,8 C112,6 122,14 120,24 C112,30 102,24 100,8 Z', K) + ln('M108,32 C96,42 84,42 72,38', K, 5) + ln('M62,24 L30,34 M66,30 L38,44', K, 3))
        // the name
        + g('translate(0 4)', AR(GX, halo(GX, 14))) + AR(W); } };

  // ---------- Dhaka: the road is a line of writing ----------
  out['dhaka_rickshaws_1991.png'] = { colors: ['#D81B60', '#FFC72C', '#141012', '#FFFFFF'],
    about: 'A rickshaw rolling along the top of a word. The letters of the Bengali alphabet hang from a line, called the matra, and here the line under ঢাকা, Dhaka, is the road. The 1970 mark showed the painted back of a rickshaw; this is the whole machine from the side, with its hood pulled up, its cut-out flowers and its streamers. A visitor who knew the city in the 1980s reckoned that about four in five of its rickshaws were decorated. Bengali is the only script on the badge. Bangladesh made it the language of its government offices and courts by law in 1987. The club brought it out in a year that began with hope: weeks of protest had forced General Ershad to resign in December 1990, and the election of 27 February 1991 was widely called the fairest the country had held. At the end of April a cyclone struck the coast near Chittagong and killed well over a hundred thousand people.',
    svg: () => { const M = '#D81B60', ML = '#F2588E', MH = '#FFA9C6', MD = '#9A0F42', Y = '#FFC72C', YL = '#FFE07E', YH = '#FFF3C4', YD = '#E09A10', K = '#141012', KL = '#4A3F45', W = '#FFFFFF', B = '#1565A8', BL = '#4A9BDC', G = '#0E7A46', GL = '#3FB277', FN = 'Nirmala UI, Vrinda, sans-serif';
      const DISC = 'M4,352 C4,216 114,96 250,96 C386,96 496,216 496,352 Z';
      const HC = [182, 214], HR = 176;
      const seg = (a0, a1, r0, r1) => `M${P(at(...HC, r0, a0))} L${P(at(...HC, r1, a0))} Q${P(at(...HC, r1 * 1.10, (a0 + a1) / 2))} ${P(at(...HC, r1, a1))} L${P(at(...HC, r0, a1))} Z`;
      const A = Array.from({ length: 7 }, (_, i) => 176 + i * 21.5);
      const HOOD = A.slice(0, -1).map((a, i) => seg(a, A[i + 1], 0, HR)).join(' ');
      const flower = (x, y, r, c, d) => range(6, i => dot(...at(x, y, r * .62, i * 60 + 30), r * .42, c, 3, K)) + dot(x, y, r * .36, d, 3, K);
      const wheel = (x, y, r) => dot(x, y, r, K) + dot(x, y, r - 11, W) + dot(x, y, r - 17, Y, 4, K) + dot(x, y, r - 25, M, 4, K)
        + range(12, i => ln(`M${P(at(x, y, 10, i * 30))} L${P(at(x, y, r - 24, i * 30))}`, YL, 4)) + range(8, i => g(`translate(${x} ${y}) rotate(${i * 45})`, p('M0,0 C-10,-10 -9,-22 0,-29 C9,-22 10,-10 0,0 Z', W, 3, K))) + dot(x, y, 9, Y, 4, K) + ln(`M${P(at(x, y, r - 5, 200))} A${r - 5},${r - 5} 0 0 1 ${P(at(x, y, r - 5, 262))}`, KL, 4);
      const SEAT = 'M62,214 H296 C300,240 312,262 340,272 L336,290 H246 C226,268 118,262 96,284 C74,268 62,244 62,214 Z';
      const T = (f, e = '') => text(250, 512, 200, f, FN, 'ঢাকা', fit(430) + ' font-weight="700"' + e);
      const ROAD = 'M4,352 H496 V384 H4 Z';
      const sil = (c, w) => [DISC, HOOD, ROAD].map(d => p(d, c, w, c)).join('') + dot(166, 286, 68, c, w, c) + dot(412, 288, 66, c, w, c) + T(c, halo(c, w + 28));
      const tube = (d, c) => ln(d, K, 17) + ln(d, c, 8);
      return box(-18, -2, 536, 572)
        + sil(K, 40) + sil(W, 26) + sil(K, 11)
        // the sun
        + p(DISC, Y, 8, K) + clip('dhkd', DISC, range(12, i => p(`M250,352 L${P(at(250, 352, 330, 180 + i * 15))} L${P(at(250, 352, 330, 187.5 + i * 15))} Z`, YH)) + p(DISC, 'none', 22, YD)) + p(DISC, 'none', 7, K)
        // cycle
        + tube('M166,286 L300,292 L322,186 M300,292 L386,196 L324,204', B) + wheel(412, 288, 66) + tube('M378,152 L388,206 L412,288', B) + ln('M344,276 C352,226 400,196 446,214', K, 16) + ln('M346,274 C354,230 400,204 442,218', M, 7)
        + p('M294,178 C302,164 336,164 356,172 C358,182 344,190 326,190 C308,192 294,190 294,178 Z', K, 6, K) + ln('M306,176 C316,170 330,171 342,175', KL, 5)
        + ln('M378,154 C370,138 350,138 338,146 M378,154 C392,140 406,142 414,150', K, 15) + ln('M376,152 C368,142 352,142 342,147', W, 5) + range(4, i => ln(`M414,150 C${428 - i * 5},${156 + i * 4} ${434 - i * 7},${168 + i * 3} ${436 - i * 12},${188 + i * 3}`, K, 11) + ln(`M414,150 C${428 - i * 5},${156 + i * 4} ${434 - i * 7},${168 + i * 3} ${436 - i * 12},${188 + i * 3}`, [M, W, G, BL][i], 6))
        + dot(300, 292, 15, W, 6, K) + dot(300, 292, 4, K) + ln('M300,292 L318,318', K, 8) + ln('M306,320 H330', K, 9)
        // hood
        + p(HOOD, M, 11, K) + A.slice(0, -1).map((a, i) => p(seg(a, A[i + 1], 0, HR), i % 2 ? M : ML, 6, K) + ln(`M${P(at(...HC, HR * .98, a + 4))} Q${P(at(...HC, HR * 1.045, a + 10.75))} ${P(at(...HC, HR * .98, a + 17.5))}`, Y, 9) + ln(`M${P(at(...HC, HR * .5, a + 3.5))} L${P(at(...HC, HR * .86, a + 3))}`, MH, 5) + flower(...at(...HC, HR * .78, a + 11.2), 21, i % 2 ? Y : W, i % 2 ? M : G)).join('')
        + p(`M${P(at(...HC, 70, 176))} A70,70 0 0 1 ${P(at(...HC, 70, 305))} L${HC} Z`, MD, 6, K)
        // body with a painted side
        + p(SEAT, G, 10, K) + clip('dhks', SEAT, p('M50,206 H310 V228 H50 Z', Y, 5, K) + range(12, i => dot(72 + i * 21, 218, 5, M)) + p('M60,230 H330 V239 H60 Z', GL) + g('translate(262 262)', p('M0,-22 C12,-12 12,2 0,10 C-12,2 -12,-12 0,-22 Z M-22,-14 C-6,-10 -4,2 0,10 C-14,12 -24,2 -22,-14 Z M22,-14 C6,-10 4,2 0,10 C14,12 24,2 22,-14 Z', MH, 4, K))) + p(SEAT, 'none', 8, K)
        + p('M120,196 H292 C302,196 304,212 292,214 H112 C106,206 110,196 120,196 Z', W, 7, K) + ln('M126,206 H284', M, 5)
        + wheel(166, 286, 68)
        // the word and its headline
        + T(K, halo(K, 38)) + g('translate(0 6)', T(MD)) + T(M) + `<clipPath id="dhku"><path d="M0,384 H500 V424 H0 Z"/></clipPath><g clip-path="url(#dhku)">${T(ML)}</g>` + p(ROAD, Y, 9, K) + p('M8,356 H492 V366 H8 Z', YH) + p('M8,376 H492 V381 H8 Z', YD); } };

  // ---------- 1991 All-Star Game: the songbird's cage ----------
  out['allstar_1991.png'] = { colors: ['#B3202C', '#E0A03A', '#0E5A5A', '#7FA62E'],
    about: 'Singapore hosts the 1991 All-Star Game, and the stars of its Sunday mornings are birds. Men carried their songbirds to the coffee shop in bamboo cages, hung them side by side on hooks and sat down underneath to listen. The best known corner was in Tiong Bahru, where hundreds of people came in the 1980s, and there were contests: a national one was held in 1983 and 1984. The singer here is a mata puteh, Malay for white eye, a little green bird with a white ring around each eye. The red base has the name of the game in English and in Chinese (全明星赛), two of the country\'s four official languages, in the simplified characters Singapore uses.',
    svg: () => { const R = '#B3202C', RL = '#DB4A4C', RD = '#741019', Y = '#E0A03A', YL = '#F8CB72', YH = '#FFEDBE', YD = '#9C6416', YX = '#4E2C08', T = '#0E5A5A', TL = '#1D8480', TD = '#083B3D', K = '#1A0C08', W = '#FFFFFF', G = '#7FA62E', GL = '#A9CC4C', GD = '#4F7118', GX = '#2D430C', C = '#FFF1CF', S = '#C9CFC4', FN = 'Rockwell, DejaVu Serif, serif', CN = 'Microsoft YaHei, SimHei, sans-serif';
      const CAGE = 'M74,392 C62,300 64,214 92,156 C124,92 190,60 250,58 C310,60 376,92 408,156 C436,214 438,300 426,392 Z';
      const DRUM = 'M40,372 C150,412 350,412 460,372 L450,470 C350,508 150,508 50,470 Z', RING = 'M66,464 C160,500 340,500 434,464 L426,520 C420,536 400,546 384,534 C330,556 170,556 116,534 C100,546 80,536 74,520 Z';
      const HOOK = 'M250,52 V8 C250,-10 236,-14 228,-26 C214,-48 230,-76 256,-76 C282,-76 296,-54 288,-34';
      const sil = (c, w) => [CAGE, DRUM, RING].map(d => p(d, c, w, c)).join('') + ln(HOOK, c, 20 + w) + p('M204,64 C210,34 290,34 296,64 Z', c, w, c);
      const bar = (u, c, w) => { const x = 250 + u * 178, xt = 250 + u * 46, xs = 250 + u * 186; return ln(`M${n1(x)},400 C${n1(xs)},300 ${n1(xs)},214 ${n1(250 + u * 158)},156 C${n1(250 + u * 128)},100 ${n1(250 + u * 70)},70 ${n1(xt)},56`, c, w); };
      const hoop = (y, rx, ry, front) => { const d = `M${250 - rx},${y} C${250 - rx * .6},${y + ry} ${250 + rx * .6},${y + ry} ${250 + rx},${y}`; return ln(d, YX, 17) + ln(d, Y, 10) + ln(d, YH, 3.5); };
      const BODY = 'M318,128 C286,110 244,122 228,158 C214,190 176,206 156,250 C146,276 156,306 186,322 C230,340 296,318 320,270 C336,238 330,214 342,190 C352,166 344,142 318,128 Z';
      const WING = 'M232,190 C196,210 158,246 134,304 C126,326 112,346 100,360 C140,352 176,338 206,320 C240,298 266,262 262,224 C260,204 248,190 232,190 Z';
      const TAIL = 'M170,300 C146,322 122,344 96,378 L112,386 L126,374 L134,388 C164,366 188,344 206,320 Z';
      const BU = 'M330,132 C350,122 374,104 392,82 C394,108 378,134 344,150 Z', BLO = 'M340,152 C360,150 380,146 398,136 C388,158 366,172 340,170 Z';
      return `<path id="sgpA" d="M52,444 C150,484 350,484 448,444" fill="none"/><path id="sgpB" d="M78,512 C160,540 340,540 422,512" fill="none"/>` + box(14, -106, 472, 680)
        + sil(K, 40) + sil(W, 26) + sil(K, 11)
        // hook
        + ln(HOOK, K, 22) + ln(HOOK, S, 11) + ln('M250,50 V8 C250,-10 236,-14 228,-26 C218,-46 230,-68 250,-72', W, 4)
        // inside the cage
        + p(CAGE, T, 9, K) + clip('sgpc', CAGE, p('M50,392 C80,200 160,90 260,60 H60 Z', TL) + p('M60,400 V330 C180,376 320,376 440,330 V400 Z', TD) + range(12, i => bar(-.92 + i * .167, TD, 8)))
        + range(15, i => bar(-1 + i / 7, YX, 11)) + range(15, i => bar(-1 + i / 7, i % 2 ? Y : YL, 5.5))
        + hoop(158, 158, 40) + p(CAGE, 'none', 8, K)
        // perch and bird
        + ln('M84,330 C180,346 320,346 416,330', K, 23) + ln('M84,330 C180,346 320,346 416,330', YD, 13) + ln('M90,327 C180,342 320,342 410,327', YL, 4)
        + p(TAIL, C, 26, C) + p(BODY, C, 26, C) + p(WING, C, 26, C) + p(BU, C, 20, C) + p(BLO, C, 20, C)
        + p(TAIL, GD, 9, K) + ln('M184,316 C160,340 142,356 126,374', K, 5)
        + p(BLO, '#3C3F45', 7, K) + p(BU, '#5E636B', 7, K) + p('M334,142 L356,140 L346,158 Z', R)
        + p(BODY, G, 9, K) + clip('sgpb', BODY, p('M350,150 C320,170 306,186 300,214 C290,262 240,310 170,320 L200,350 H340 L360,200 Z', S) + p('M352,140 C326,150 304,172 304,204 C318,214 334,206 344,190 Z', '#F4C92E') + p('M150,300 C176,322 220,322 250,306 L230,340 H150 Z', '#F4C92E') + p('M236,150 C256,122 290,118 316,130 C290,132 262,146 246,176 Z', GL)
          + range(3, i => ln(`M${292 - i * 18},${244 + i * 18} q10,12 20,6`, '#8D9488', 5))) + p(BODY, 'none', 6, K)
        + dot(304, 152, 21, W, 5, K) + dot(306, 152, 13, K) + dot(311, 147, 4.6, W)
        + p(WING, G, 8, K) + clip('sgpw', WING, p('M240,180 C190,220 150,270 140,320 L90,360 L120,270 L200,190 Z', GL) + p('M262,220 C262,270 220,320 100,366 L210,340 L280,250 Z', GX) + range(4, i => ln(`M${240 - i * 12},${226 + i * 22} C${220 - i * 10},${262 + i * 16} ${190 - i * 8},${296 + i * 8} ${150 - i * 6},${326 + i * 6}`, i ? GX : GD, 6)) + ln('M206,226 q18,2 24,18 M184,250 q18,2 24,18', GD, 6) + ln('M232,198 C206,214 180,238 164,262', '#D3EA86', 6)) + p(WING, 'none', 6, K)
        + ln('M236,322 V338 M264,314 V336', K, 13) + ln('M224,340 H246 M254,338 H276', K, 12) + ln('M226,339 H244 M256,337 H274', '#8D949C', 4)
        // cap of the cage
        + p('M202,66 C208,32 292,32 298,66 C270,76 230,76 202,66 Z', R, 9, K) + ln('M220,52 C232,44 250,42 264,44', RL, 6)
        // lacquer base
        + p(RING, RD, 9, K) + p(DRUM, R, 10, K) + clip('sgpd', DRUM, p('M30,366 C150,406 350,406 470,366 V386 C350,424 150,424 30,386 Z', Y, 6, K) + ln('M36,376 C150,414 350,414 464,376', YH, 4) + range(18, i => { const x = 62 + i * 22, y = 384 + 21 * Math.sin(Math.PI * (x - 40) / 420); return ln(`M${x},${n1(y - 5)} v11`, YX, 4); })
          + ln('M40,462 C150,500 350,500 460,462', Y, 6) + ln('M46,404 C150,440 350,440 454,404', RL, 5)) + p(DRUM, 'none', 7, K)
        + onPath('sgpA', 50, K, FN, 'ALL-STAR GAME', 366, ' font-weight="800"' + halo(K, 11)) + onPath('sgpA', 50, W, FN, 'ALL-STAR GAME', 366, ' font-weight="800"')
        + onPath('sgpB', 27, YL, `Rockwell, ${CN}`, 'SINGAPORE 全明星赛 1991', 316, ' font-weight="700"'); } };

  // Non-Latin text as numeric references, so a page with no declared encoding cannot garble it.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
