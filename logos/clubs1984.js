// 1984: the two clubs that join, Halifax and Chengdu, the All-Star Game in Porto Alegre and the World Baseball Classic in
// Baltimore. Each has an outline of its own; `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner, extra = '') => `<clipPath id="${id}"><path d="${d}"${extra}/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Halifax: the schooner, bow on ----------
  out['halifax_bluenoses.png'] = { colors: ['#0E6377', '#F3DDA3', '#FFFFFF'],
    about: 'Bluenose is an old nickname for anybody from Nova Scotia. It became the name of a ship: the schooner Bluenose, built by Smith and Rhuland in Lunenburg, down the coast from Halifax, and launched on March 26, 1921. She fished the banks for a living, and that October she won the International Fishermen\'s Trophy, the race the Halifax Herald had put up a cup for. She was lost on a reef off Haiti in 1946, and a replica, Bluenose II, was built by the same yard in 1963. The mark is a fishing schooner seen from right ahead, running before the wind with a big sail out on either side, which sailors call wing and wing. The name is on a carved board like the one on a ship\'s bow. The club joined in 1984.',
    svg: () => { const T = '#0E6377', TD = '#083E4C', K = '#06252E', TM = '#1C8098', TL = '#58B3C4', C = '#F3DDA3', CL = '#FFF3D0', CD = '#D9B568', CDD = '#A9803A', W = '#FFFFFF', F = '#D5EAEC', FN = 'Elephant, Rockwell, DejaVu Serif, serif';
      const SAIL = 'M226,106 C190,84 146,56 96,22 C84,92 58,152 8,204 C74,186 160,194 226,226 C216,186 216,146 226,106 Z';
      const TOP = 'M234,-24 C204,-2 164,12 122,14 C160,42 200,66 234,86 Z';
      const HULL = 'M142,238 C186,250 222,240 250,206 C278,240 314,250 358,238 C356,300 316,340 276,378 H224 C184,340 144,300 142,238 Z';
      const BOARD = 'M44,352 H456 C462,340 486,342 490,360 C494,376 482,384 482,400 C482,416 494,424 490,440 C486,458 462,460 456,448 H44 C38,460 14,458 10,440 C6,424 18,416 18,400 C18,384 6,376 10,360 C14,342 38,340 44,352 Z';
      const FOAM = 'M250,372 C226,350 204,330 176,322 C166,302 142,298 128,312 C104,302 82,316 84,338 C68,336 58,346 58,362 H250 Z';
      const LOW = 'M150,440 H350 L336,486 H164 Z';
      const both = s => s + mirror(s);
      const sil = (c, w) => both(p(SAIL, c, w, c) + p(TOP, c, w, c) + p(FOAM, c, w, c)) + p(HULL, c, w, c) + p(BOARD, c, w, c) + p(LOW, c, w, c) + ln('M250,-26 V240', c, 12 + w);
      const sail = (id, right) => p(SAIL, right ? C : CL, 8, K) + clip(id, SAIL,
          p('M90,10 C102,96 78,154 0,214 L0,10 Z', right ? CD : C) + p('M0,214 C74,166 160,172 240,214 V250 H0 Z', right ? CD : C)
          + (right ? p('M230,90 C196,130 192,180 210,240 H244 V90 Z', CDD) : p('M230,90 C204,130 202,180 216,240 H244 V90 Z', CD))
          // the cloths of the sail
          + ln('M134,48 C130,108 112,154 74,196 M178,78 C168,124 158,164 142,200', right ? CDD : CD, 4)
          + ln('M44,176 C108,160 166,168 218,192', right ? CDD : CD, 3.5, ' stroke-dasharray="1 11"')) + p(SAIL, 'none', 7, K)
        + ln('M242,116 C196,88 146,56 90,17', K, 14) + ln('M240,114 C196,87 146,55 93,19', TL, 5.5) + ln('M242,238 L2,208', K, 14) + ln('M240,237.5 L5,208.5', TL, 5.5)
        + p(TOP, right ? CD : CL, 7, K) + p('M231,0 C212,12 188,20 160,24 C188,42 212,56 231,68 Z', right ? C : W);
      return box(-14, -54, 528, 560) + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + sail('hal84a', false) + mirror(sail('hal84b', true))
        + ln('M250,-26 V220', K, 19) + ln('M250,-24 V220', C, 9) + ln('M253,-20 V220', CDD, 3) + ln('M232,92 H268', K, 15) + ln('M233,92 H267', TL, 6)
        // hull: port side lit, starboard in shadow
        + p(HULL, T, 9, K) + clip('hal84h', HULL, p('M250,220 H350 V400 H250 Z', TD) + p('M130,226 C190,268 226,256 250,220 V246 C226,282 186,284 142,262 Z', W) + p('M370,226 C310,268 274,256 250,220 V246 C274,282 314,284 358,262 Z', F)
          + p('M140,274 C178,300 212,336 232,384 L150,384 Z', TM) + ln('M170,294 C196,312 218,338 232,364', TL, 6)) + p(HULL, 'none', 7, K) + ln('M250,222 V376', K, 9) + ln('M244,276 V368', TL, 4.5)
        + both(el(203, 296, 11, 8, K) + el(203, 296, 5.5, 3.6, CD)) + dot(250, 210, 19, K) + dot(250, 210, 12, C) + dot(247, 207, 5, W)
        // the bow wave
        + both(p(FOAM, W, 8, K) + p('M250,372 C226,360 208,346 184,342 C172,326 150,324 138,336 C120,330 104,338 102,354 C92,352 82,356 78,366 H250 Z', F) + ln('M214,354 C204,348 194,346 186,348 M150,346 C142,344 134,348 130,354', TL, 5))
        // the name board
        + p(LOW, TD, 9, K) + text(250, 478, 25, C, FN, 'HALIFAX 1984', fit(158))
        + p(BOARD, T, 10, K) + clip('hal84n', BOARD, p('M0,340 H500 V368 H0 Z', TM) + p('M0,434 H500 V470 H0 Z', TD) + ln('M44,376 H200 M300,376 H452 M50,426 H130 M250,428 H440', TD, 3)) + ln('M46,362 H454', TL, 4) + p(BOARD, 'none', 6, K)
        + both(ln('M34,398 C22,382 22,366 30,364 C38,364 38,376 30,376 M34,402 C22,418 22,434 30,436 C38,436 38,424 30,424', C, 5))
        + text(250, 425, 60, K, FN, 'BLUENOSES', fit(384) + halo(K, 13)) + text(250, 429, 60, CDD, FN, 'BLUENOSES', fit(384)) + text(250, 425, 60, CL, FN, 'BLUENOSES', fit(384)); } };

  // ---------- Chengdu: the panda with the bamboo in his teeth ----------
  out['chengdu_pandas.png'] = { colors: ['#7DB942', '#1F2421', '#FFFFFF'],
    about: 'The giant panda lives in the mountains of western China, most of all in Sichuan, whose capital is Chengdu. He is a bear, with cheekbones built wide to carry the muscles that chew bamboo, and one of the hardest bites for his size of any bear. So the club\'s mark has him doing what he does best, with a stalk in his fists and his teeth going through it. The years before 1984 were hard ones: bamboo flowers and then dies over whole mountainsides, and some 250 pandas are reported to have starved between 1974 and 1983. In 1987 the city opened a breeding base with six that had been rescued. The characters on his chest, 成都, are Chengdu. The club joined in 1984.',
    svg: () => { const G = '#7DB942', GL = '#B9E07A', GD = '#4C8427', GDD = '#2C5518', K = '#1F2421', KD = '#0F1311', KM = '#3A433D', KL = '#5D6A61', W = '#FFFFFF', S = '#DCE5DC', SD = '#A9B8AC', P = '#C9474B', ZH = 'Microsoft YaHei, WenQuanYi Zen Hei, sans-serif', FN = 'Berlin Sans FB Demi, Berlin Sans FB, DejaVu Sans, sans-serif';
      const HEAD = 'M250,26 C292,18 334,30 362,60 C384,84 394,112 396,140 L416,150 L402,168 L420,190 L398,200 L408,226 L380,228 L378,252 L346,248 C328,286 290,304 250,304 C210,304 172,286 154,248 L122,252 L120,228 L92,226 L102,200 L80,190 L98,168 L84,150 L104,140 C106,112 116,84 138,60 C166,30 208,18 250,26 Z';
      const EAR = 'M152,84 C118,92 82,66 84,34 C86,0 124,-18 154,-4 C176,6 188,24 188,44 Z';
      const BODY = 'M70,268 C120,244 380,244 430,268 C462,284 474,330 474,372 C474,414 462,446 434,462 L352,470 L330,494 H170 L148,470 L66,462 C38,446 26,414 26,372 C26,330 38,284 70,268 Z';
      const STALK = 'M22,240 H478 V282 H22 Z', LEAF = 'M0,0 C14,-26 44,-38 78,-34 C62,-6 32,8 0,0 Z';
      const LV = [[452, 244, -62, 1], [462, 252, -8, .8], [44, 246, -150, .9], [36, 262, 152, .75]];
      const both = s => s + mirror(s);
      const sil = (c, w) => both(p(EAR, c, w, c)) + p(HEAD, c, w, c) + p(BODY, c, w, c) + p(STALK, c, w, c) + LV.map(([x, y, a, s]) => at(x, y, a, s, p(LEAF, c, w / s, c))).join('');
      const FIST = 'M62,228 C84,212 142,212 158,232 C170,250 170,280 156,298 C138,314 82,314 64,298 C48,280 48,246 62,228 Z';
      const fist = p(FIST, K, 8, KD) + p('M64,240 C84,222 138,222 152,240 C156,248 156,252 156,256 C130,240 90,240 60,258 C60,250 60,246 64,240 Z', KM) + ln('M84,262 V306 M108,264 V310 M132,262 V306', KL, 5) + [[72, 300], [96, 306], [120, 306], [144, 298]].map(([x, y]) => p(`M${x - 8},${y - 4} L${x},${y + 16} L${x + 8},${y - 4} Z`, S, 4, KD)).join('');
      return box(-38, -34, 576, 552) + sil(KD, 38) + sil(W, 25) + sil(KD, 11)
        // chest and shoulders carry the name
        + p(BODY, K, 6, KD) + clip('ctu84b', BODY, p('M20,372 C26,300 60,276 90,270 L60,250 L0,300 V400 Z', KM) + p('M480,372 C474,300 440,276 410,270 L440,250 L500,300 V400 Z', KM) + p('M20,452 L148,456 L170,482 H330 L352,456 L480,452 V510 H20 Z', GDD))
        + both(p(EAR, K, 6, KD) + p('M106,52 C98,24 124,4 150,12 C132,18 116,32 106,52 Z', KL) + p('M124,66 C120,44 138,28 160,34 L152,76 Z', KM))
        // head
        + p(HEAD, W, 9, KD) + clip('ctu84h', HEAD, both(p('M84,110 C96,190 130,262 230,290 L230,320 H70 V110 Z', S) + p('M96,196 C120,240 150,262 186,274 L150,300 L80,260 Z', SD))) + p(HEAD, 'none', 7, KD)
        + both(p('M222,120 C196,92 156,96 136,126 C118,154 118,190 138,206 C164,212 196,190 214,166 C222,154 228,138 222,120 Z', K, 5, KD) + p('M140,132 C156,108 184,102 204,114 C180,112 158,122 146,142 Z', KL)
          // the eye under its heavy lid
          + p('M156,138 L218,156 C212,184 168,184 156,138 Z', W, 5, KD) + dot(193, 163, 11.5, G, 4, KD) + dot(194, 164, 5, KD) + dot(197, 160, 2.6, W) + p('M140,116 L226,146 L219,162 L148,138 Z', KD))
        // muzzle, nose and the bite
        + p('M250,166 C290,164 322,192 326,226 C326,250 312,262 296,266 H204 C188,262 174,250 174,226 C178,192 210,164 250,166 Z', W, 6, KD) + clip('ctu84m', 'M250,166 C290,164 322,192 326,226 C326,250 312,262 296,266 H204 C188,262 174,250 174,226 C178,192 210,164 250,166 Z', p('M174,226 C196,214 230,214 250,206 C270,214 304,214 326,226 V270 H174 Z', S))
        + p('M188,226 C210,216 236,222 250,212 C264,222 290,216 312,226 C322,262 298,320 250,322 C202,320 178,262 188,226 Z', KD, 7, KD) + p('M206,286 C222,268 278,268 294,286 C284,306 268,314 250,314 C232,314 216,306 206,286 Z', P)
        + p('M218,170 C230,160 270,160 282,170 C286,186 266,202 250,204 C234,202 214,186 218,170 Z', K, 5, KD) + p('M228,172 C238,166 254,166 262,170 C252,174 238,178 230,180 Z', KL) + ln('M250,204 V214', KD, 7)
        // the stalk, split under the teeth
        + p('M22,240 H478 V282 H22 Z', G, 8, KD) + p('M26,244 H474 V255 H26 Z', GL) + p('M26,270 H474 V278 H26 Z', GD) + [178, 322].map(x => `<rect x="${x - 7}" y="235" width="14" height="52" rx="5" fill="${GL}" stroke="${KD}" stroke-width="6"/>`).join('')
        + p('M250,240 L240,254 L252,262 L242,282 H262 L268,264 L256,254 L264,240 Z', KD) + ln('M240,254 L214,250 M268,264 L292,268', KD, 4)
        + [[208, 34], [292, 34]].map(([x, h]) => p(`M${x - 13},222 H${x + 13} L${x},${222 + h} Z`, W, 5, KD)).join('') + [[232, 18], [250, 16], [268, 18]].map(([x, h]) => p(`M${x - 9},220 H${x + 9} L${x + 7},${220 + h} H${x - 7} Z`, W, 4, KD)).join('')
        + [[222, 30], [278, 30]].map(([x, h]) => p(`M${x - 11},298 H${x + 11} L${x},${298 - h} Z`, W, 5, KD)).join('')
        + LV.map(([x, y, a, s]) => at(x, y, a, s, p(LEAF, G, 8, KD) + p('M4,-2 C30,-10 54,-22 74,-33 C44,-34 18,-22 4,-2 Z', GL))).join('') + both(fist)
        // the city
        + [[4, 8, KD, 15], [0, 6, GDD, 3], [0, 0, KD, 13], [0, 0, GL, 1.5]].map(([dx, dy, c, w]) => text(250 + dx * 0, 437 + dy, 128, c, ZH, '成都', ' lang="zh-Hans" font-weight="bold"' + fit(326) + halo(c, w))).join('')
        + text(250, 485, 29, W, FN, 'PANDAS', ' font-weight="bold"' + fit(150)); } };

  // ---------- Porto Alegre: the boleadeiras ----------
  out['allstar_1984.png'] = { colors: ['#1D5C3A', '#C8102E', '#F2C230', '#8A4A22'],
    about: 'Porto Alegre hosts the 1984 All-Star Game, the Jogo das Estrelas, and its emblem is a gaúcho\'s boleadeiras: three weights on three cords, whirled overhead and thrown to wrap around the legs of a running animal. The gaúchos had them from the Charrua and Minuano peoples of the pampas. They are also called Três Marias, the three Marys, which is what Brazilians call the three stars of Orion\'s Belt, so the name already had the stars in it. Here the three weights are baseballs, spinning in the green, red and yellow of the flag of Rio Grande do Sul, which goes back to the Farrapos, the rebels of 1835 that the host club is named for. The board is saddle leather.',
    svg: () => { const G = '#1D5C3A', GD = '#0F3A24', GL = '#2F8152', R = '#C8102E', RD = '#8E0B20', Y = '#F2C230', YL = '#FFE38A', YD = '#C48E14', K = '#1A120C', W = '#FFFDF5', H = '#FBF1DA', HD = '#DDC597', HDD = '#B5946A', L = '#8A4A22', LL = '#B96C35', LD = '#5E2F14', FN = 'Berlin Sans FB Demi, Berlin Sans FB, DejaVu Sans, sans-serif', cx = 250, cy = 196;
      const A = [-90, 30, 150], RB = 158, br = 58;
      const PLATE = 'M36,346 C110,326 390,326 464,346 C484,352 490,372 484,392 L470,452 C466,472 452,480 434,482 C330,494 170,494 66,482 C48,480 34,472 30,452 L16,392 C10,372 16,352 36,346 Z';
      const sil = (c, w) => dot(cx, cy, 158, c, w, c) + A.map(a => dot(...polar(cx, cy, RB, a), br, c, w, c)).join('') + p(PLATE, c, w, c);
      // a cord swings out from the knot to its ball
      const pts = a => Array.from({ length: 15 }, (_, i) => { const t = i / 14; return polar(cx, cy, 24 + (RB - 50) * t, a - 104 * (1 - t) ** 1.2); });
      const cord = a => { const q = pts(a), d = 'M' + q.map(v => v.map(n1).join(',')).join(' L'); return ln(d, K, 27) + ln(d, LL, 17) + q.slice(1, -1).map(([x, y], i) => { const [u, v] = q[i], t = Math.atan2(y - v, x - u) * 180 / Math.PI; return at(x, y, t, 1, p('M-5,-8 C1,-5 4,3 3,8', 'none', 3.6, LD) + p('M-1,-7 L3,-2', 'none', 3, Y)); }).join(''); };
      // the streak each ball leaves behind it
      const blade = (a, o0, o1, c) => { const q = Array.from({ length: 21 }, (_, i) => { const t = i / 20; return [20 + 146 * t, a - 104 * (1 - t) ** 1.2]; }); return p('M' + [...q.map(([r, g]) => polar(cx, cy, r, g - o0)), ...q.reverse().map(([r, g]) => polar(cx, cy, r, g - o1))].map(v => v.map(n1).join(',')).join(' L') + ' Z', c); };
      const ball = (a, i) => { const [x, y] = polar(cx, cy, RB, a);
        const seam = s => `M${s * 20},-54 C${s * -2 + s * 8},-22 ${s * 6},22 ${s * 20},54`;
        const st = s => range(9, k => { const yy = -40 + k * 10, xx = s * (8.4 + 9 * (yy / 44) ** 2); return ln(`M${n1(xx - 8)},${n1(yy - s * 3 - 1)} L${n1(xx)},${n1(yy + 3)} L${n1(xx + 8)},${n1(yy + s * 3 - 1)}`, R, 3.6); });
        return dot(x, y, br, HD, 9, K) + `<clipPath id="poa84${i}"><circle cx="${n1(x)}" cy="${n1(y)}" r="${br - 4}"/></clipPath><g clip-path="url(#poa84${i})">` + dot(x + 14, y + 16, 60, HDD) + dot(x - 1, y - 2, 53, HD) + dot(x - 6, y - 8, 48, H) + el(x - 22, y - 28, 15, 9, W)
          + at(x, y, a + 90 + 38, 1, `<g transform="translate(-24 0)">${ln(seam(-1).replace(/NaN/g, 0), RD, 3)}${st(-1)}</g><g transform="translate(24 0)">${ln(seam(1), RD, 3)}${st(1)}</g>`) + '</g>' + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${br}" fill="none" stroke="${K}" stroke-width="8"/>`; };
      const starD = (R1, r) => 'M' + Array.from({ length: 10 }, (_, i) => polar(0, 0, i % 2 ? r : R1, -90 + i * 36).map(n1).join(',')).join(' L') + ' Z';
      return box(-14, -48, 528, 562) + sil(K, 38) + sil(W, 25) + sil(K, 10)
        + dot(cx, cy, 158, G, 8, K)
        + `<clipPath id="poa84d"><circle cx="${cx}" cy="${cy}" r="154"/></clipPath><g clip-path="url(#poa84d)">` + A.map(a => blade(a, 0, 62, K) + blade(a, 0, 58, Y) + blade(a, 0, 40, YL) + blade(a, 0, 34, K) + blade(a, 0, 31, R) + blade(a, 0, 14, RD)).join('') + range(3, i => blade(A[i], 66, 84, GL)) + '</g>' + `<circle cx="${cx}" cy="${cy}" r="156" fill="none" stroke="${K}" stroke-width="7"/>`
        + A.map(cord).join('') + A.map(ball).join('')
        // the knot, under a star
        + at(cx, cy, 0, 1, dot(0, 0, 44, LD, 7, K) + dot(0, 0, 37, L) + p(starD(56, 24), Y, 8, K) + range(5, i => at(0, 0, i * 72, 1, p('M0,0 L0,-52 L13.5,-18.6 Z', YD) + p('M0,0 L0,-52 L-13.5,-18.6 Z', YL))))
        // tooled leather
        + p(PLATE, L, 9, K) + clip('poa84p', PLATE, p('M0,320 H500 V362 C390,344 110,344 0,362 Z', LL) + p('M0,470 C110,486 390,486 500,470 V500 H0 Z', LD)) + ln('M48,358 C120,341 380,341 452,358 C466,362 472,374 468,390 L456,446 C453,460 446,466 432,468 C330,479 170,479 68,468 C54,466 47,460 44,446 L32,390 C28,374 34,362 48,358 Z', YL, 3.6, ' stroke-dasharray="9 8"') + p(PLATE, 'none', 6, K)
        + text(250, 388, 29, YL, FN, 'JOGO DAS', ' font-weight="bold"' + fit(150)) + text(250, 440, 60, K, FN, 'ESTRELAS', ' font-weight="bold"' + fit(372) + halo(K, 13)) + text(250, 444, 60, RD, FN, 'ESTRELAS', ' font-weight="bold"' + fit(372)) + text(250, 440, 60, W, FN, 'ESTRELAS', ' font-weight="bold"' + fit(372))
        + text(250, 467, 21, YL, FN, 'PORTO ALEGRE 1984', ' font-weight="bold"' + fit(224)); } };

  // ---------- Baltimore: the star fort ----------
  // Block letters with cut corners, 100 high: outer edge, then any holes
  const GLYPH = { W: [78, '0,0 17,0 22,66 33,24 45,24 56,66 61,0 78,0 68,100 50,100 39,60 28,100 10,100'], O: [55, '13,0 42,0 55,13 55,87 42,100 13,100 0,87 0,13', '22,17 17,22 17,78 22,83 33,83 38,78 38,22 33,17'],
    R: [55, '0,0 42,0 55,13 55,47 45,58 55,100 37,100 28,60 17,60 17,100 0,100', '17,17 33,17 38,22 38,38 33,43 17,43'], L: [46, '0,0 17,0 17,83 46,83 46,100 0,100'], D: [55, '0,0 42,0 55,13 55,87 42,100 0,100', '17,17 33,17 38,22 38,78 33,83 17,83'],
    B: [55, '0,0 42,0 53,11 53,40 45,49 55,59 55,87 42,100 0,100', '17,17 32,17 36,21 36,37 32,41 17,41', '17,57 33,57 38,62 38,78 33,83 17,83'], A: [57, '14,0 43,0 57,14 57,100 40,100 40,70 17,70 17,100 0,100 0,14', '22,17 17,22 17,53 40,53 40,22 35,17'],
    S: [55, '13,0 42,0 55,13 55,31 38,31 38,22 33,17 22,17 17,22 17,36 22,41 42,41 55,54 55,87 42,100 13,100 0,87 0,69 17,69 17,78 22,83 33,83 38,78 38,63 33,58 13,58 0,45 0,13'], E: [48, '0,0 48,0 48,17 17,17 17,41 42,41 42,58 17,58 17,83 48,83 48,100 0,100'],
    C: [55, '13,0 42,0 55,13 55,34 38,34 38,22 33,17 22,17 17,22 17,78 22,83 33,83 38,78 38,66 55,66 55,87 42,100 13,100 0,87 0,13'], I: [17, '0,0 17,0 17,100 0,100'] };
  const block = (word, x0, x1, y, h, gap = 9) => { const tot = [...word].reduce((n, c) => n + (c === ' ' ? 20 : GLYPH[c][0]) + gap, -gap), k = (x1 - x0) / tot; let x = 0;
    return [...word].map(c => { if (c === ' ') { x += 20 + gap; return ''; } const [w, ...q] = GLYPH[c], d = q.map(r => 'M' + r.split(' ').map(a => { const [u, v] = a.split(',').map(Number); return n1(x0 + (x + u) * k) + ',' + n1(y + v * h / 100); }).join(' L') + ' Z').join(' '); x += w + gap; return d; }).join(' '); };
  const even = ' fill-rule="evenodd"';
  out['classic_1984.png'] = { colors: ['#B23A2E', '#14284F', '#F2B632', '#4F9A4A'],
    about: 'Baltimore held the Classic in March 1984, the second host in the United States after Los Angeles in 1932. The emblem is Fort McHenry, the brick fort at the mouth of the city\'s harbor, seen from above. It was built from 1798 with five pointed bastions, so that it makes a star. British ships bombarded it for 25 hours on September 13 and 14, 1814, and could not take it. Francis Scott Key watched from a truce ship, saw the flag still flying in the morning and wrote the poem that became The Star-Spangled Banner. The parade ground inside the walls is a ballfield here. The black and gold bars on either side of the name are the arms of the Calverts, the family that founded Maryland, as they are on the state\'s flag.',
    svg: () => { const B = '#B23A2E', BD = '#8F2A20', BL = '#D9614A', S = '#F4EAD2', SD = '#CDBB95', G = '#4F9A4A', GD = '#2F6E38', GL = '#74B95A', N = '#14284F', ND = '#0A1530', NM = '#27457F', W = '#FFFFFF', Y = '#F2B632', YL = '#FFDB7C', E = '#C98246', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', cx = 250, cy = 176;
      // five bastions, joined by curtain walls
      const V = [0, 1, 2, 3, 4].flatMap(i => { const a = -90 + i * 72; return [[-17, 124], [-24, 164], [0, 222], [24, 164], [17, 124]].map(([o, r]) => polar(cx, cy, r, a + o)); });
      const fort = dy => 'M' + V.map(([x, y]) => n1(x) + ',' + n1(y + dy)).join(' L') + ' Z', F = fort(0), H = 30;
      const PLATE = 'M20,344 L44,322 H456 L480,344 V446 L456,468 H376 L362,490 H138 L124,468 H44 L20,446 Z';
      const sil = (c, w) => [0, 10, 20, H].map(d => p(fort(d), c, w, c)).join('') + p(PLATE, c, w, c);
      const L1 = block('WORLD BASEBALL', 48, 452, 338, 44, 10), L2 = block('CLASSIC', 124, 376, 392, 62, 10);
      const side = x => `<clipPath id="bal84${x}"><path d="M${x},394 H${x + 66} V452 H${x} Z"/></clipPath><g clip-path="url(#bal84${x})"><rect x="${x}" y="390" width="66" height="66" fill="${Y}"/>` + range(3, i => p(`M${x + 11 + i * 22},390 h11 v66 h-11 Z`, ND)) + clip('bal84b' + x, `M${x},394 h26 L${x + 66},429 v23 h-26 L${x},417 Z`, range(6, i => `<rect x="${x + i * 11}" y="390" width="11.4" height="66" fill="${i % 2 ? Y : ND}"/>`)) + `</g>` + ln(`M${x},394 H${x + 66} V452 H${x} Z`, ND, 5);
      const bs = (x, y) => p(`M${x},${y - 7} l8,7 l-8,7 l-8,-7 Z`, W, 3, ND);
      return box(-6, -64, 512, 580) + sil(ND, 38) + sil(W, 25) + sil(ND, 11)
        // the outer wall in brick, going down to its foot
        + [H, 24, 18, 12, 6].map(d => p(fort(d), BD, 5, BD)).join('') + V.map(([x, y]) => ln(`M${n1(x)},${n1(y)} V${n1(y + H)}`, ND, 4)).join('') + [10, 20].map(d => ln(fort(d), BL, 2.4, ' stroke-dasharray="13 5"')).join('')
        // from the edge in: stone coping, brick parapet, grass rampart, brick again, the parade ground
        + p(F, GL, 9, ND) + clip('bal84f', F, range(9, i => p(`M${70 + i * 44},-60 h22 v460 h-22 Z`, G)) + ln(F, ND, 74) + ln(F, SD, 64) + ln(F, ND, 54) + ln(F, B, 46) + ln(F, BL, 34, ' stroke-dasharray="20 3"') + ln(F, B, 26) + ln(F, ND, 25) + ln(F, S, 18)) + p(F, 'none', 6, ND)
        // the infield
        + p('M250,250 L180,180 C196,128 304,128 320,180 Z', E, 6, ND) + p('M250,222 L212,184 L250,146 L288,184 Z', G, 3, W) + p('M250,214 L250,154 L220,184 Z', GL) + dot(250, 184, 9, E, 3, ND) + bs(212, 184) + bs(250, 146) + bs(288, 184) + p('M242,226 h16 v7 l-8,8 l-8,-8 Z', W, 3, ND)
        // the plate
        + p(PLATE, N, 9, ND) + clip('bal84p', PLATE, p('M0,320 H500 V332 H0 Z', NM) + p('M0,384 H500 V462 H0 Z', B) + p('M0,384 H500 V390 H0 Z', S) + p('M0,456 H500 V462 H0 Z', S) + p('M0,462 H500 V500 H0 Z', N)) + p(PLATE, 'none', 6, ND)
        + side(46) + side(388)
        + p(L1, ND, 9, ND) + p(L1, W, 0, 'none', even) + p(L2, ND, 11, ND) + p(L2, YL, 0, 'none', even) + clip('bal84c', L2, p('M100,424 H400 V460 H100 Z', Y), ' clip-rule="evenodd"')
        + text(250, 483, 19, W, FN, 'BALTIMORE 1984', fit(204)); } };
  return out;
};
