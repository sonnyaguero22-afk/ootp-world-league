// 1988: Panama City, New York, Caracas and Montréal redrawn. Each has an outline of its own; `data-edge` marks what
// the renderer trims to.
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
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  // A closed outline from its right half: a start point on the axis, then cubic segments down to the axis again
  const sym = H => { const f = m => ([x, y]) => `${m ? 500 - x : x},${y}`; let d = 'M' + f(0)(H[0]); for (const s of H.slice(1)) d += ' C' + s.map(f(0)).join(' '); for (let i = H.length - 1; i >= 1; i--) d += ' C' + [H[i][1], H[i][0], i > 1 ? H[i - 1][2] : H[0]].map(f(1)).join(' '); return d + ' Z'; };

  // ---------- Panama City: the digger, with his pick and shovel ----------
  out['panama_city_canaleros_1988.png'] = { colors: ['#008253', '#FFFFFF'],
    about: 'The men who dug the canal. Most of them came from the islands of the Caribbean, about 20,000 from Barbados alone, and the American commission kept two payrolls: gold for the white Americans, silver, and far less of it, for them. The club has been called the Canaleros since 1871, but until 1988 its badge was always a machine. That year the canal was in the middle of a fight again. General Manuel Noriega held the country, Washington wanted him gone, and in March it put the canal money it owed Panama into escrow while the banks in Panama City shut their doors. The digger stands behind a piece of the rock with his pick and shovel, and has seen worse.',
    svg: () => { const G = '#008253', GD = '#00563A', GL = '#2FB37E', K = '#06231A', W = '#FFFFFF', WS = '#CFDDD6', Y = '#F2B632', YL = '#FFDF8A', YD = '#B97C1C', ST = '#C9D3D6', STD = '#7F9095', SK = '#7A4A2C', SKL = '#9C6540', SKD = '#54301B', SKK = '#371D10', WD = '#A86B35', WDD = '#74451D', FN = 'Rockwell, serif" font-weight="800';
      // tools, each drawn upright on its handle, then crossed
      const PICK = 'M-15,-172 L-24,-206 H24 L15,-172 Z M-20,-206 C-74,-204 -112,-188 -142,-150 C-122,-206 -80,-240 -18,-242 H18 C80,-240 122,-206 142,-150 C112,-188 74,-204 20,-206 Z';
      const PICKO = 'M-24,-172 V-206 C-74,-204 -112,-188 -142,-150 C-122,-206 -80,-240 -18,-242 H18 C80,-240 122,-206 142,-150 C112,-188 74,-204 24,-206 V-172 Z';
      const SHOV = 'M-14,-108 L-20,-136 C-40,-138 -56,-142 -58,-156 V-214 C-56,-244 -26,-262 0,-278 C26,-262 56,-244 58,-214 V-156 C56,-142 40,-138 20,-136 L14,-108 Z';
      const HAND = 'M-11,-215 H11 V230 H-11 Z';
      const T1 = x => at(262, 262, -44, 1, x), T2 = x => at(218, 283, 44, 1, x);
      const HAT = 'M46,170 C70,142 118,126 158,118 C160,70 182,24 214,22 C230,20 238,32 250,32 C262,32 270,20 286,22 C318,24 340,70 342,118 C382,126 430,142 454,170 C462,184 446,194 426,192 C370,180 310,176 250,176 C190,176 130,180 74,192 C54,194 38,184 46,170 Z';
      const FACE = sym([[250, 150], [[300, 150], [334, 160], [340, 180]], [[344, 214], [342, 252], [330, 282]], [[318, 314], [284, 338], [250, 338]]]);
      const BODY = 'M200,312 C196,344 150,346 112,364 C76,382 62,410 56,450 H444 C438,410 424,382 388,364 C350,346 304,344 300,312 Z';
      const ROCK = 'M20,398 L58,384 L92,392 L140,378 L186,388 L250,376 L312,388 L362,378 L410,392 L444,384 L480,398 L472,430 L484,458 L456,492 L408,488 L372,516 L300,508 L250,524 L198,508 L130,516 L92,488 L44,492 L16,458 L28,430 Z';
      const M = x => `<g transform="translate(250 400) scale(.88) translate(-250 -400)">${x}</g>`;
      const all = (c, w) => T1(p(PICKO, c, w, c) + p(HAND, c, w, c)) + T2(p(SHOV, c, w, c) + p(HAND, c, w, c)) + M(p(HAT, c, w / .88, c) + p(FACE, c, w / .88, c) + p(BODY, c, w / .88, c)) + p(ROCK, c, w, c);
      const wood = p(HAND, WD, 8, K) + p('M2,-215 H11 V230 H2 Z', WDD);
      return box(-6, -8, 512, 552) + all(K, 42) + all(W, 28)
        + T1(wood + p(PICKO, ST, 9, K) + p('M-24,-172 V-206 C-74,-204 -112,-188 -142,-150 C-112,-200 -70,-220 -10,-221 H10 C70,-220 112,-200 142,-150 C112,-188 74,-204 24,-206 V-172 Z', STD) + ln('M-96,-208 C-70,-226 -40,-232 -10,-232', W, 6))
        + T2(wood + p(SHOV, ST, 9, K) + p('M0,-140 V-268 C26,-254 52,-240 52,-214 V-158 C50,-146 34,-142 16,-141 L10,-112 H0 Z', STD) + ln('M-42,-166 V-212 C-40,-226 -30,-236 -18,-244', W, 6) + ln('M0,-150 V-216', K, 5))
        // shirt and kerchief
        + M(p(BODY, W, 9, K) + p('M120,372 C96,392 86,416 82,450 H60 C66,410 84,384 120,372 Z M380,372 C404,392 414,416 418,450 H440 C434,410 416,384 380,372 Z M196,356 L214,450 H170 Z M304,356 L286,450 H330 Z', WS)
        + p('M200,306 V340 C220,362 280,362 300,340 V306 Z', SKD, 8, K)
        + p('M188,330 C214,352 286,352 312,330 L322,352 C300,374 274,384 250,398 C226,384 200,374 178,352 Z', G, 8, K) + p('M182,350 C214,372 286,372 318,350 C300,374 274,384 250,398 C226,384 200,374 182,350 Z', GD) + ln('M200,346 C226,360 274,360 300,346', GL, 5)
        // the face, dark under the brim
        + both(p('M166,210 C148,204 146,228 152,244 C158,258 168,260 172,254 Z', SK, 7, K)) + p(FACE, SK, 9, K)
        + clip('pa88f', FACE, p('M150,140 H350 V206 C330,220 300,206 250,212 C200,206 170,220 150,206 Z', SKK) + p('M338,190 C318,220 316,262 300,292 C290,316 270,330 250,340 H350 V190 Z', SKD)
          + both(p('M176,236 C192,232 212,238 218,252 C206,262 184,262 174,254 Z', SKL)) + p('M240,210 H258 L262,256 H238 Z', SKL) + p('M200,340 C214,316 286,316 300,340 Z', SKD))
        + both(p('M186,222 C198,212 216,212 228,224 C216,232 198,232 186,222 Z', W, 5, K) + dot(209, 222, 7, K) + ln('M178,212 C194,200 214,202 232,214', K, 9))
        + p('M236,248 C224,252 220,264 230,270 C238,272 244,276 250,276 C256,276 262,272 270,270 C280,264 276,252 264,248', SK, 6, K) + ln('M242,216 V244', SKL, 5)
        + p(sym([[250, 280], [[272, 268], [298, 278], [312, 306]], [[294, 304], [272, 302], [250, 296]]]), W, 6, K) + ln('M222,286 L204,298 M278,286 L296,298', WS, 5) + ln('M232,314 C244,318 256,318 268,314', K, 6)
        // straw hat
        + p(HAT, Y, 9, K) + clip('pa88h', HAT, p('M280,10 C310,40 322,80 318,130 C370,132 420,150 440,196 H470 V0 H280 Z', YD) + p('M40,186 C120,160 380,160 460,186 V200 H40 Z', YD)
          + ln('M178,104 C180,70 194,42 214,36 M200,104 C202,74 210,52 224,44 M80,164 C120,148 170,140 220,138 M110,170 C160,158 200,154 240,154', YL, 6) + ln('M250,34 V96 M272,38 C280,60 284,80 284,100 M300,46 C310,64 314,84 316,104 M280,140 C330,142 380,150 420,166', WDD, 4))
        + p('M157,120 C158,108 160,98 162,90 C200,104 300,104 338,90 C340,98 342,108 343,120 C300,134 200,134 157,120 Z', G, 8, K) + ln('M172,106 C210,116 250,116 280,113', GL, 5))
        // the rock of the cut, and the name
        + p(ROCK, G, 9, K) + clip('pa88r', ROCK, p('M16,398 L58,384 L92,392 L140,378 L186,388 L250,376 L312,388 L362,378 L410,392 L444,384 L484,398 L440,404 L400,402 L356,394 L310,402 L250,392 L190,402 L140,394 L90,406 L56,400 Z', GL) + p('M10,470 L60,476 L100,470 L150,484 L250,480 L350,486 L410,470 L490,464 V530 H10 Z', GD) + ln('M92,392 L78,410 M362,394 L374,408 M130,516 L140,494 M408,488 L396,474 M28,430 L40,436 M472,430 L460,436', K, 5))
        + text(250, 462, 66, K, FN, 'CANALEROS', fit(400) + halo(K, 15)) + text(250, 462, 66, W, FN, 'CANALEROS', fit(400))
        + text(250, 502, 29, YL, FN, 'PANAMÁ', fit(130) + halo(K, 7)); } };

  // ---------- New York: the torch in Liberty's hand, with the new gold flame ----------
  out['new_york_yankees_1988.png'] = { colors: ['#132448', '#FFFFFF'],
    about: 'The second change in 117 years, and still the torch. The Statue of Liberty got a new one for her hundredth birthday. The old torch had been cut up for windows and let the rain in, so a copy of Bartholdi\'s first design was made, its flame covered in gold leaf as he had wanted, and it was dedicated on the Fourth of July weekend of 1986. The 1988 mark puts that gold flame in her green copper hand, on the club\'s pinstripes, inside a plain navy ring that is meant to last as long as the two marks before it.',
    svg: () => { const N = '#132448', NM = '#23407A', K = '#0A142B', W = '#FFFFFF', SV = '#B8C2D4', C = '#6DB39B', CL = '#A9DCC6', CM = '#4B917C', CD = '#2B6355', Y = '#F2B22C', YL = '#FFE089', YD = '#B8730F', FN = 'Castellar, Perpetua Titling MT, serif', FB = 'Perpetua Titling MT, serif';
      const cy = 285, FL = 'M206,186 C176,158 168,122 190,88 C196,106 204,112 212,112 C200,72 222,34 262,2 C258,32 270,46 286,62 C290,52 290,44 288,34 C322,66 338,112 316,154 C310,168 302,178 294,186 Z';
      const all = (c, w) => dot(250, cy, 232 + w / 2, c) + p(FL, c, w, c);
      const arc = (r, s) => `M${250 - r},${cy} A${r},${r} 0 0 ${s} ${250 + r},${cy}`;
      return box(-6, -20, 512, 561) + all(K, 34) + all(W, 22) + dot(250, cy, 232, N, 6, K)
        + dot(250, cy, 220, 'none', 4, SV) + dot(250, cy, 144, W, 6, SV) + dot(250, cy, 138, W, 6, N)
        + `<clipPath id="ny88"><circle cx="250" cy="${cy}" r="135"/></clipPath><g clip-path="url(#ny88)">` + range(13, i => p(`M${127 + i * 20.5},130 V440`, 'none', 4, N)) + '</g>'
        // lettering on the ring
        + path('ny88a', `M${250 - 160},${cy} A160,160 0 0 1 ${250 + 160},${cy}`) + path('ny88l', 'M83.6,304 A168,168 0 0 1 206,123') + path('ny88r', 'M294,123 A168,168 0 0 1 416.4,304') + path('ny88b', 'M51,335 A205,205 0 0 0 449,335')
        + on('ny88l', 56, W, FB, 'NEW', 128, ' font-weight="bold"') + on('ny88r', 56, W, FB, 'YORK', 158, ' font-weight="bold"') + on('ny88b', 62, W, FB, 'YANKEES', 352, ' font-weight="bold"')
        // forearm in its sleeve, then the hand
        + `<clipPath id="ny88c"><circle cx="250" cy="${cy}" r="138"/></clipPath><g clip-path="url(#ny88c)">`
        + p('M212,360 C214,384 200,410 184,440 H312 C300,410 280,384 278,360 Z', C, 8, K) + p('M256,376 C262,396 274,418 290,440 H312 C300,410 280,384 278,360 Z', CM) + ln('M228,392 C224,404 218,416 212,428', CL, 6) + '</g>'
        + p('M232,246 H268 L264,300 H236 Z', C, 8, K) + p('M252,250 H266 L262,300 H252 Z', CM)
        + p('M214,288 C196,296 192,330 200,352 C206,372 226,384 252,382 C280,380 294,366 292,350 L290,290 Z', C, 8, K) + p('M214,292 C200,304 198,336 206,354 C214,372 240,378 262,376 C240,366 224,350 220,330 Z', CM)
        + [[352, 278, 20], [331, 292, 22], [309, 297, 22]].map(([y, x, h]) => p(`M226,${y + 2} C240,${y - 2} 262,${y - 3} ${x - 8},${y - 1} C${x + 5},${y} ${x + 5},${y + h} ${x - 8},${y + h} C262,${y + h + 1} 242,${y + h + 1} 228,${y + h} C218,${y + h - 4} 218,${y + 8} 226,${y + 2} Z`, C, 6, K) + ln(`M236,${y + 6} C250,${y + 3} 262,${y + 3} ${x - 12},${y + 5}`, CL, 5)).join('')
        + p('M206,316 C204,296 214,280 234,276 C256,272 280,272 296,280 C304,286 302,298 290,300 C274,302 258,300 246,306 C238,316 234,328 222,332 C212,332 206,326 206,316 Z', C, 6.5, K) + ln('M218,306 C222,292 238,286 262,284', CL, 6) + ln('M280,285 C288,284 292,288 288,292', CD, 4)
        // cup, gallery and flame
        + p('M206,206 C210,232 226,246 232,256 H268 C274,246 290,232 294,206 Z', C, 8, K) + p('M254,210 H290 C286,230 272,244 266,254 H254 Z', CM) + ln('M222,214 C226,230 234,240 240,248', CL, 5)
        + p(FL, Y, 8, K) + clip('ny88f', FL, p('M262,2 C258,32 270,46 286,62 C290,52 290,44 288,34 C340,70 350,140 296,190 H262 C300,160 300,120 278,96 C262,78 250,50 262,2 Z', YD) + p('M190,88 C182,124 196,154 226,186 H204 C160,160 160,120 190,88 Z', YL) + p('M256,14 C216,56 210,92 232,124 C242,140 246,160 240,186 H256 C268,150 256,126 242,104 C226,78 232,46 256,14 Z', YL) + ln('M212,112 C214,128 222,140 228,152 M286,62 C284,80 292,96 298,110 M282,128 C284,148 278,166 270,182', YD, 5))
        + p('M184,184 H316 L308,212 H192 Z', C, 8, K) + p('M190,200 H312 L308,210 H193 Z', CM) + range(7, i => ln(`M${199 + i * 17},188 V208`, CD, 4)) + p('M176,176 H324 V190 H176 Z', CL, 7, K); } };

  // ---------- Caracas: a lion whose mane is bars of color ----------
  out['caracas_leones_1988.png'] = { colors: ['#1A347E', '#C8102E', '#FFFFFF'],
    about: 'The lion of Caracas in the art of his own city. Carlos Cruz-Diez spent his life on what happens when stripes of plain color stand side by side: the eye mixes them, and a shape appears that nobody painted. Travelers flying from Caracas walk over one of his works, the floor of the main hall at the airport in Maiquetía, made between 1974 and 1978. Here the stripes are the mane, in the club\'s blue and red with the gold of its old crown, and where they change order a circle shows through.',
    svg: () => { const B = '#1A347E', BL = '#4E7BE0', R = '#C8102E', Y = '#F2B632', YL = '#FFDB7E', YD = '#C67F1B', YK = '#8A4E12', K = '#0A1233', W = '#FFFFFF', CR = '#FFF3D6', FN = "'Bauhaus 93', sans-serif";
      // bars lean back from the brow; each has a tip cut on the slant. Drawn facing left.
      const tops = [240, 96, 58, 32, 16, 6, 2, 6, 16, 32, 54, 82, 114, 154], bots = [346, 372, 390, 402, 410, 414, 414, 410, 402, 390, 372, 346, 312, 264], x0 = 124, w = 26;
      const bar = (i, t, b, a = 0, z = w) => `M${x0 + i * w + a},${t + 18 * (1 - a / w)} L${x0 + i * w + a + z},${t + 18 * (1 - (a + z) / w)} V${b - 18 * ((a + z) / w)} L${x0 + i * w + a},${b - 18 * (a / w)} Z`;
      const MANE = tops.map((t, i) => bar(i, t, bots[i])).join(' ');
      const INNER = 'M170,60 C240,40 330,70 372,140 C402,200 384,290 320,340 C290,366 240,390 200,400 L150,200 Z';
      const FACE = 'M226,82 C200,88 178,102 164,122 C156,130 152,138 148,150 L82,196 C68,198 58,206 56,218 C54,226 60,234 62,242 C60,258 62,270 70,280 C76,286 84,288 90,288 C84,300 82,318 88,332 C98,346 118,346 138,338 C156,338 176,340 192,350 L196,334 L222,342 L222,322 L250,322 L244,300 L270,292 L260,270 L284,254 L272,232 L294,212 L278,194 L294,168 L276,156 C270,122 252,94 226,82 Z';
      const EAR = 'M238,98 C246,74 274,64 294,76 C304,94 294,120 270,130 C256,122 244,112 238,98 Z';
      const skew = x => `<g transform="translate(250 210) skewX(-12) translate(-250 -210)">${x}</g>`;
      const all = (c, q) => skew(p(MANE, c, q, c)) + p(FACE, c, q, c) + text(258, 505, 150, c, FN, 'leones', fit(420) + halo(c, q));
      return box(12, -24, 486, 556) + all(K, 40) + all(W, 27)
        + skew(p(MANE, K, 10, K) + tops.map((t, i) => p(bar(i, t, bots[i]), i % 2 ? R : B) + p(bar(i, t, bots[i], 0, 8), i % 2 ? BL : Y)).join(''))
        + clip('cc88', INNER, skew(tops.map((t, i) => p(bar(i, t, bots[i]), i % 2 ? Y : R) + p(bar(i, t, bots[i], 0, 8), i % 2 ? B : YL)).join('')))
        + p(EAR, Y, 9, K) + p('M254,100 C260,86 276,80 286,88 C288,100 280,112 270,116 C262,112 256,106 254,100 Z', YK)
        + p(FACE, Y, 9, K) + clip('cc88f', FACE, p('M280,180 C262,250 226,290 170,300 C140,306 110,300 92,284 L84,320 L150,350 L230,330 L300,240 Z', YD) + p('M226,82 C196,92 172,112 158,136 C136,152 108,176 84,202 L104,206 C130,186 156,168 176,150 C190,124 214,108 246,104 Z', YL)
          + p('M58,232 C70,250 110,262 140,246 C158,234 172,244 172,264 C168,290 130,296 92,286 C78,276 60,262 58,232 Z', CR) + p('M90,300 C104,296 124,300 136,312 C140,328 128,342 108,342 C94,338 86,318 90,300 Z', CR))
        + p('M96,188 C78,192 60,202 55,216 C56,228 66,236 76,236 C80,226 96,224 104,212 C108,202 104,192 96,188 Z', K, 5, K) + ln('M70,212 C78,205 86,202 94,202', BL, 5)
        + ln('M76,238 C80,250 80,262 80,270 C100,266 124,266 142,272 C154,276 166,278 176,274', K, 8) + ln('M94,290 C106,286 122,288 134,298', YK, 6)
        + dot(112, 244, 3.5, K) + dot(128, 246, 3.5, K) + dot(121, 256, 3.5, K)
        + p('M146,190 C156,174 178,168 198,174 C192,192 172,200 152,198 Z', W, 6, K) + dot(168, 185, 9, B, 4, K) + ln('M136,186 C152,160 182,154 212,166', K, 11) + ln('M150,204 C166,212 186,208 200,196', YK, 6)
        + ln('M112,196 C124,190 134,190 142,198 M224,160 C238,186 240,214 230,240 M206,236 C214,256 206,276 192,288', YK, 6)
        + text(258, 505, 150, K, FN, 'leones', fit(420) + halo(K, 12)) + text(258, 505, 150, B, FN, 'leones', fit(420))
        + `<clipPath id="cc88t"><rect x="30" y="380" width="450" height="66"/></clipPath><g clip-path="url(#cc88t)">` + text(258, 505, 150, '#2C50B4', FN, 'leones', fit(420)) + '</g>'; } };

  // ---------- Montréal: the snowy owl as a fleur-de-lis ----------
  out['montreal_expos_1988.png'] = { colors: ['#003087', '#E4002B'],
    about: 'In 1987 Québec\'s National Assembly made the snowy owl, le harfang des neiges, the bird of the province. The next year it became the bird of Les Expos. Its wings curl over and its tail comes to a point so that the whole owl makes a fleur-de-lis, the flower on Québec\'s flag since 1948, and the red band that ties the flower together carries the name.',
    svg: () => { const B = '#003087', BM = '#2C63C4', BL = '#A9C8F2', BP = '#DCE9FB', K = '#04153C', W = '#FFFFFF', R = '#E4002B', RD = '#A3001F', RL = '#FF6B7E', Y = '#FFC72C', YD = '#D98A00', FN = 'Cooper Black, serif';
      const BODY = sym([[250, 14], [[276, 40], [334, 62], [338, 122]], [[340, 160], [322, 184], [324, 214]], [[326, 270], [300, 310], [292, 360]], [[280, 366], [264, 366], [250, 366]]]);
      const WING = 'M218,366 C212,300 198,238 166,204 C136,170 88,160 50,186 C8,214 -4,274 18,322 C28,344 46,358 66,362 C54,338 58,312 78,304 C108,296 126,326 134,366 Z';
      const TAIL = sym([[250, 392], [[272, 392], [286, 392], [290, 396]], [[292, 430], [282, 474], [250, 520]]]);
      const LOBE = 'M224,392 C220,436 190,478 138,476 C112,474 100,452 112,434 C122,446 140,444 148,430 C154,418 154,406 152,392 Z';
      const BAND = 'M58,344 H442 L458,376 L442,410 H58 L42,376 Z';
      const all = (c, w) => p(BODY, c, w, c) + both(p(WING, c, w, c) + p(LOBE, c, w, c)) + p(TAIL, c, w, c) + p(BAND, c, w, c);
      // a wing's long feathers, following its curl
      const wing = p(WING, W, 9, K) + clip('mo88w', WING, p('M134,366 C126,326 108,296 78,304 C58,312 54,338 66,362 L40,380 L-10,300 C10,320 20,270 60,262 C120,256 160,300 176,366 Z', BL)
        + ln('M196,366 C188,300 172,250 142,224 C108,196 62,204 40,238 C24,262 20,292 30,326 M170,366 C162,316 146,276 116,262 C84,252 52,268 46,300 C42,316 44,330 50,346', B, 6)
        + [[190, 296, 72], [178, 254, 62], [154, 218, 48], [120, 196, 20], [82, 194, -10], [48, 214, -45], [26, 248, -68], [16, 288, -88], [166, 312, 72], [146, 272, 52], [112, 246, 18], [72, 248, -18], [44, 272, -52], [32, 306, -80]].map(([x, y, a]) => at(x, y, a, 1, p('M-11,-6 C-4,-1 4,-1 11,-6 L8,4 C3,7 -3,7 -8,4 Z', B))).join(''));
      const eye = p('M160,122 C176,104 214,108 232,136 C224,160 188,166 172,152 C164,144 160,134 160,122 Z', K, 4, K) + dot(199, 136, 19, Y) + p('M181,142 A19,19 0 0 0 217,142 C206,150 192,150 181,142 Z', YD) + dot(202, 134, 10.5, K) + dot(206, 129, 3.6, W);
      return box(-28, -14, 556, 562) + all(K, 46) + all(W, 33) + all(B, 20)
        + both(wing) + both(p(LOBE, W, 9, K) + clip('mo88l', LOBE, p('M224,392 C214,430 186,462 138,460 C118,458 108,446 108,436 L90,470 L150,490 L240,470 Z', BL) + ln('M190,398 C188,422 172,444 146,450', B, 6)))
        + p(TAIL, W, 9, K) + clip('mo88t', TAIL, p('M250,390 H300 V530 H250 Z', BL) + ln('M222,424 C240,434 260,434 278,424 M226,450 C240,460 260,460 274,450 M236,476 C246,482 254,482 264,476', B, 9))
        + p(BODY, W, 9, K) + clip('mo88b', BODY, p('M250,366 C300,360 306,280 296,210 C330,170 330,90 290,60 L360,60 V380 H250 Z', BP) + p('M176,196 C200,226 300,226 324,196 V222 C296,244 204,244 176,222 Z', BL)
          + both(range(3, r => range(3, i => at(238 - i * 25 - (r % 2) * 10, 254 + r * 32 - i * 6, 8, 1.15, p('M-11,-6 C-4,-1 4,-1 11,-6 L8,4 C3,7 -3,7 -8,4 Z', B))))
            + [[238, 52, 20], [214, 66, 24], [240, 78, 10], [192, 84, 34], [218, 92, 22]].map(([x, y, a]) => at(x, y, -a, .8, p('M-11,-6 C-4,-1 4,-1 11,-6 L8,4 C3,7 -3,7 -8,4 Z', B))).join('')))
        + both(ln('M172,160 C178,186 204,202 236,200', BM, 6) + eye + p('M168,108 C188,102 222,110 246,146 L238,150 C216,126 190,120 168,126 Z', K, 5, K))
        + p(sym([[250, 142], [[262, 146], [270, 158], [270, 168]], [[268, 184], [258, 194], [250, 204]]]), K, 5, K) + p('M246,152 C240,160 240,172 244,182', '#5A6E99')
        + p(BAND, R, 9, K) + p('M58,392 H450 L442,406 H60 Z', RD) + ln('M66,354 H434', RL, 5)
        + text(250, 397, 58, K, FN, 'LES EXPOS', fit(352) + halo(K, 13)) + text(250, 397, 58, W, FN, 'LES EXPOS', fit(352)); } };

  return out;
};
