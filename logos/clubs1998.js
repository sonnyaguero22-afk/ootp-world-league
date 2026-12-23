// 1998: the first logos of the two clubs that join, Las Vegas and Chennai, and that year's All-Star Game in Denver.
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
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  // ---------- Las Vegas: a casino die with the club's name on its faces ----------
  out['las_vegas_high_rollers.png'] = { colors: ['#7A1E5C', '#F5B21A', '#1B1220'],
    about: 'A casino die, standing on nothing, with the club\'s name on two of its faces. Casino dice are not like the ones in a board game: they are clear all the way through, so that anyone can see nothing has been hidden inside, and their spots are filled level with the face, so that every side weighs the same. This one is plum, with a six on top. The opposite sides of a die add up to seven, so the one it is resting on is a one. The strings of light bulbs along the edges are the city\'s own way of framing anything. The High Rollers joined in 1998 and play their games after sundown.',
    svg: () => { const V = '#7A1E5C', VL = '#A83A84', VH = '#D977B4', VX = '#F3BCDD', VD = '#541040', VK = '#360829', K = '#1B1220', Y = '#F5B21A', YL = '#FFD868', YH = '#FFF6D0', YD = '#B06F08', W = '#FFFFFF', FN = 'Bernard MT Condensed, Rockwell, DejaVu Serif, serif';
      const F = [226, 236], L = [-192, -112], R = [240, -90], H = 264, add = (...a) => a.reduce((s, v) => [s[0] + v[0], s[1] + v[1]]), dn = [0, H];
      const A = add(F, L), B = add(F, L, R), C = add(F, R), Fd = add(F, dn), Ad = add(A, dn), Cd = add(C, dn);
      const poly = (...q) => 'M' + q.map(P).join(' L') + ' Z';
      const HEX = poly(A, B, C, Cd, Fd, Ad), TOP = poly(F, A, B, C), LF = poly(A, F, Fd, Ad), RF = poly(F, C, Cd, Fd);
      const mt = `matrix(${-L[0] / -100} ${L[1] / 100} ${R[0] / 100} ${R[1] / 100} ${F[0]} ${F[1]})`, ml = `matrix(1 ${L[1] / L[0]} 0 1 ${A[0]} ${A[1]})`, mr = `matrix(1 ${R[1] / R[0]} 0 1 ${F[0]} ${F[1]})`;
      const pip = (x, y) => dot(x, y + 1.6, 11.5, VK) + dot(x, y, 10.6, YD) + dot(x, y, 9.6, Y) + `<ellipse cx="${x + 2.5}" cy="${y + 1}" rx="5" ry="6" fill="${YL}"/><circle cx="${x + 4}" cy="${y + 2.6}" r="2.2" fill="${YH}"/>`;
      // bulbs along an edge
      const bulbs = (a, b, n) => range(n, i => { const t = i / (n - 1), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return dot(x, y, 7.4, YD, 2.5, K) + dot(x, y, 5.6, YL) + dot(x - 1.4, y - 1.4, 2.7, W); });
      const word = (m, t, w, size, sx) => { const l = (dx, dy, f, e = '') => `<g transform="${m} translate(${w / 2 + dx} ${dy}) scale(1 ${sx})">${text(0, 0, size, f, FN, t, fit(w - 42) + e)}</g>`; return l; };
      const HI = word(ml, 'HIGH', 192, 100, 1.84), RO = word(mr, 'ROLLERS', 240, 100, 1.84);
      const sm = (m, t, w, f, e = '') => `<g transform="${m}">${text(w / 2, 238, 42, f, FN, t, e)}</g>`;
      return `<defs>${grad('lvl', [[0, VL], [.55, V], [1, VD]])}${grad('lvr', [[0, V], [.5, VD], [1, VK]])}${grad('lvt', [[0, VH], [1, VL]], 1, 1)}${grad('lvy', [[0, YH], [.3, YL], [.52, Y], [.53, YD], [.75, Y], [1, YL]])}</defs>`
        + box(6, 6, 488, 522) + p(HEX, K, 60, K) + p(HEX, W, 47, W) + p(HEX, K, 34, K) + p(HEX, Y, 17, YD)
        + p(LF, 'url(#lvl)') + p(RF, 'url(#lvr)') + p(TOP, 'url(#lvt)')
        // light through the plastic: the far edges and the glow at the corners
        + clip('lvT', TOP, p(poly(A, add(A, [96, -36]), add(F, [48, -18]), F), VX, 0, 'none', ' opacity=".35"') + p(poly(B, add(B, [-62, -36 + 60]), add(C, [-60, -34 + 60]), C), VL, 0, 'none', ' opacity=".7"') + ln(`M${P(add(B, [0, 0]))} V400`, VX, 5, ' opacity=".7"'))
        + clip('lvL', LF, p(`M${P(A)} l58,34 V${A[1] + 190} l-58,-34 Z`, VH, 0, 'none', ' opacity=".35"') + p(`M${P(Fd)} V${Fd[1] - 110} L${P(add(Ad, [40, 24]))} Z`, VH, 0, 'none', ' opacity=".28"'))
        + clip('lvR', RF, p(`M${P(C)} V${C[1] + 190} L${P(add(F, [120, -45]))} Z`, VL, 0, 'none', ' opacity=".55"') + p(`M${P(Fd)} l90,-34 L${P(add(Fd, [0, -120]))} Z`, VL, 0, 'none', ' opacity=".5"'))
        + `<g transform="${mt}">` + [[24, 20], [24, 50], [24, 80], [76, 20], [76, 50], [76, 80]].map(q => pip(...q)).join('') + '</g>'
        // the name, on the faces
        + HI(5, 197, K, halo(K, 12)) + HI(0, 192, YH, halo(K, 9)) + HI(0, 192, 'url(#lvy)') + RO(5, 197, K, halo(K, 12)) + RO(0, 192, YH, halo(K, 9)) + RO(0, 192, 'url(#lvy)')
        + sm(ml, 'LAS', 192, W, halo(K, 9) + ' letter-spacing="8"') + sm(mr, 'VEGAS', 240, W, halo(K, 9) + ' letter-spacing="8"')
        // edges and bulbs
        + ln(`M${P(A)} L${P(F)} L${P(C)} M${P(F)} V${Fd[1]}`, K, 19) + ln(`M${P(A)} L${P(F)} L${P(C)} M${P(F)} V${Fd[1]}`, YD, 9) + ln(HEX, K, 19) + ln(HEX, YD, 9)
        + bulbs(A, F, 11) + bulbs(F, C, 12) + bulbs(F, Fd, 12) + bulbs(A, B, 12) + bulbs(B, C, 11) + bulbs(C, Cd, 12) + bulbs(Cd, Fd, 12) + bulbs(Fd, Ad, 11) + bulbs(Ad, A, 12); } };

  // ---------- Chennai: the kattumaram, in a ring of kolam ----------
  out['chennai_catamarans.png'] = { colors: ['#0E6E8C', '#E4572E', '#FFF3DC'],
    about: 'A kattumaram under sail, coming out over the surf. English took the word catamaran from the Tamil one, which means tied logs, and that is what the boat is: a few shaped logs, usually three to five on this coast, lashed side by side with rope. There is no hull to fill, so a wave simply runs out between them, and ashore they can be untied and left to dry in the sun. The ring is a kolam, the pattern of looping lines around dots that women in Tamil Nadu draw at the front door in rice flour before dawn; the lines must close. The sail says Chennai in Tamil. The city was Madras until 1996, and the Catamarans joined in 1998.',
    svg: () => { const T = '#0E6E8C', TL = '#2FA0BC', TH = '#A5DDE6', TD = '#094A60', K = '#062B3A', R = '#E4572E', RL = '#F5835A', RH = '#FFC2A0', RD = '#A93412', C = '#FFF3DC', CD = '#D9C39A', B = '#A9713C', BL = '#D09A5C', BH = '#EFC98F', BD = '#6E4420', FN = 'Cooper Black, Rockwell, DejaVu Serif, serif', TM = 'Nirmala UI, Latha, sans-serif';
      const cx = 250, cy = 262, RO = 236;
      // the kolam: two lines crossing round a ring of dots
      const loop = (s, r0, amp, n) => 'M' + Array.from({ length: 361 }, (_, i) => P(at(cx, cy, r0 + s * amp * Math.sin(i * Math.PI / 180 * n), i))).join(' L') + ' Z', N = 15, KO = 204;
      const kol = (c, w) => ln(loop(1, KO, 17, N), c, w) + ln(loop(-1, KO, 17, N), c, w);
      const dots = range(2 * N, i => dot(...at(cx, cy, KO, (i + .5) * 180 / N), 4.6, C));
      const SAIL = 'M262,-14 C318,70 384,172 424,300 C330,282 214,286 104,312 C174,216 232,104 262,-14 Z';
      // logs, back to front: [dx, dy, length at the stern, bow]
      const log = (dx, dy, f, fl, fd, i) => { const d = `M${34 + dx},${362 + dy} C${18 + dx},${350 + dy} ${20 + dx},${322 + dy} ${40 + dx},${318 + dy} C${170 + dx},${326 + dy} ${300 + dx},${324 + dy} ${384 + dx},${300 + dy} C${418 + dx},${290 + dy} ${444 + dx},${270 + dy} ${468 + dx},${244 + dy} C${472 + dx},${296 + dy} ${440 + dx},${340 + dy} ${398 + dx},${354 + dy} C${300 + dx},${378 + dy} ${160 + dx},${376 + dy} ${34 + dx},${362 + dy} Z`;
        return p(d, f, 8, K) + clip('chl' + i, d, p(`M${10 + dx},${346 + dy} C${170 + dx},${358 + dy} ${300 + dx},${356 + dy} ${394 + dx},${332 + dy} C${430 + dx},${318 + dy} ${456 + dx},${290 + dy} ${470 + dx},${240 + dy} V${390 + dy} H${20 + dx} Z`, fd) + ln(`M${46 + dx},${330 + dy} C${170 + dx},${337 + dy} ${300 + dx},${336 + dy} ${388 + dx},${312 + dy} C${420 + dx},${302 + dy} ${440 + dx},${288 + dy} ${458 + dx},${268 + dy}`, fl, 5)) + p(d, 'none', 6, K); };
      const LG = [[-14, -44], [18, -22], [30, 2], [-2, 26]];
      const hull = (c, w) => LG.map(([x, y]) => p(`M${34 + x},${362 + y} C${18 + x},${350 + y} ${20 + x},${322 + y} ${40 + x},${318 + y} C${170 + x},${326 + y} ${300 + x},${324 + y} ${384 + x},${300 + y} C${418 + x},${290 + y} ${444 + x},${270 + y} ${468 + x},${244 + y} C${472 + x},${296 + y} ${440 + x},${340 + y} ${398 + x},${354 + y} C${300 + x},${378 + y} ${160 + x},${376 + y} ${34 + x},${362 + y} Z`, c, w, c)).join('');
      const SEA = 'M-10,392 C20,372 44,372 66,392 C88,410 112,412 134,394 C156,376 182,376 206,394 C230,412 256,412 280,394 C304,376 330,376 354,394 C376,412 402,410 424,392 C446,374 476,370 510,390 C500,436 474,480 432,512 C330,582 170,582 68,512 C26,480 0,436 -10,392 Z';
      const NM = (c, e = '') => onPath('chn', 74, c, FN, 'CATAMARANS', 408, e);
      const sail = (c, w) => p(SAIL, c, w, c), sil = (c, w) => dot(cx, cy, RO, c, w, c) + sail(c, w) + hull(c, w) + p(SEA, c, w, c);
      const rope = x => { const top = x < 200 ? 278 : 262, d = `M${x - 2},${top} C${x - 14},${top + 34} ${x - 14},${top + 80} ${x - 2},${top + 116}`; return ln(d, K, 36) + ln(d, C, 25) + range(11, i => ln(`M${x - 20 + (i > 1 && i < 9 ? -4 : 0)},${top + 7 + i * 10.5} l23,-8`, CD, 4.5)); };
      return `<defs><path id="chn" d="M36,436 C90,536 410,536 464,436"/>${grad('chs', [[0, RL], [1, R]], 1, 1)}</defs>` + box(-28, -34, 556, 618)
        + sil(K, 38) + sil(C, 25) + sil(K, 11)
        + dot(cx, cy, RO, R) + dot(cx, cy, KO, 'none', 0) + ln(loop(0, 229, 0, 1), RD, 9) + kol(RD, 13) + kol(C, 7) + dots
        + dot(cx, cy, 172, TD, 9, K) + dot(cx, cy, 163, T) + `<clipPath id="chc"><circle cx="${cx}" cy="${cy}" r="163"/></clipPath><g clip-path="url(#chc)">` + range(12, i => p(`M250,330 L${P(at(250, 330, 420, 186 + i * 15.4))} L${P(at(250, 330, 420, 193 + i * 15.4))} Z`, TL, 0, 'none', ' opacity=".5"')) + '</g>'
        // the sail and its yard
        + p(SAIL, 'url(#chs)', 9, K) + clip('chS', SAIL, p('M262,-14 C318,70 384,172 424,300 L380,292 C360,190 310,80 262,-14 Z', RD) + p('M262,-20 C240,110 180,220 104,312 L160,300 C220,220 262,110 262,-20 Z', RH, 0, 'none', ' opacity=".55"') + ln('M262,-14 C274,90 276,190 268,292 M262,-14 C308,90 338,190 344,290', RD, 4, ' opacity=".65"')
          + ln('M200,106 C240,96 300,98 352,114', C, 13) + ln('M188,128 C240,116 306,118 368,136', C, 5)) + p(SAIL, 'none', 7, K) + ln('M88,330 C168,224 230,106 264,-22', K, 18) + ln('M90,326 C168,222 230,104 263,-16', BL, 8)
        + text(258, 241, 96, K, TM, 'சென்னை', ' font-weight="bold"' + fit(222) + halo(K, 17)) + text(258, 241, 96, C, TM, 'சென்னை', ' font-weight="bold"' + fit(222))
        // the raft
        + LG.map(([x, y], i) => log(x, y, [BD, B, BL, B][i], [B, BL, BH, BH][i], ['#4E2E14', BD, B, BD][i], i)).join('') + rope(128) + rope(356)
        // the sea with the name
        + p(SEA, T, 9, K) + clip('chw', SEA, p('M-10,392 C20,372 44,372 66,392 C88,410 112,412 134,394 C156,376 182,376 206,394 C230,412 256,412 280,394 C304,376 330,376 354,394 C376,412 402,410 424,392 C446,374 476,370 510,390 V410 C476,388 450,392 428,410 C404,430 376,430 352,412 C330,396 306,396 282,412 C258,430 230,430 204,412 C182,396 158,396 136,412 C110,430 88,428 64,410 C44,392 20,392 -10,410 Z', C) + ln('M30,470 C110,582 390,582 470,470 M60,524 C160,592 340,592 440,524', TD, 9) + ln('M-6,424 C20,408 44,412 62,426 M438,426 C460,410 480,410 506,424', TL, 7)) + p(SEA, 'none', 8, K)
        + NM(K, halo(K, 20)) + `<g transform="translate(0 4)">${NM(RD, halo(K, 14))}</g>` + NM(C, halo(K, 10)) + NM(C); } };

  // ---------- the 1998 All-Star Game, in Denver ----------
  out['allstar_1998.png'] = { colors: ['#2B5C9E', '#C4322B', '#E9B23C'],
    about: 'Denver hosts the 1998 All-Star Game, and the logo arrives by covered wagon. Gold brought people to the place: the city was founded in 1858, at the start of the rush that took its name from Pikes Peak, and by the spring of 1859 wagons were crossing the plains with "Pike\'s Peak or Bust" painted on their sides. The people in them were called Fifty-Niners. One estimate puts them at 100,000 in a year, and historians think about half turned back before they saw the mountain. This wagon has the game painted on its cover, a gold star at the hub of each wheel, and the blue, white, red and gold of the Colorado flag.',
    svg: () => { const N = '#2B5C9E', NL = '#5A8CCB', NH = '#A8C8EC', ND = '#1A3C6B', K = '#111B2C', R = '#C4322B', RL = '#E8604F', RD = '#861A17', Y = '#E9B23C', YL = '#FFDD80', YD = '#A8741A', C = '#FFF6E2', CS = '#E7D6B4', CD = '#C2A878', I = '#8D9AA8', IL = '#CBD5DE', W = '#FFFFFF', FN = 'Bernard MT Condensed, Rockwell, DejaVu Serif, serif';
      const CV = 'M4,34 C60,58 112,24 168,26 C226,8 282,8 330,24 C392,16 440,40 500,14 C528,60 526,196 474,268 H40 C2,196 -14,100 4,34 Z';
      const MOUTH = 'M500,14 C528,60 526,196 474,268 C448,210 446,90 500,14 Z';
      const BED = 'M22,258 C160,274 350,274 494,250 L468,354 C350,366 160,366 52,354 Z';
      const wheels = [[116, 416, 76, 12], [388, 408, 86, 14]];
      const wheel = (x, y, r, n) => dot(x, y, r, K) + dot(x, y, r - 5, I) + `<path d="${ring(x, y, r - 5)}" fill="none" stroke="${IL}" stroke-width="4"/>` + dot(x, y, r - 12, K) + dot(x, y, r - 15, R) + dot(x, y, r - 15, 'none', 0) + `<path d="M${P(at(x, y, r - 21, 170))} A${r - 21},${r - 21} 0 0 1 ${P(at(x, y, r - 21, 300))}" fill="none" stroke="${RL}" stroke-width="6" stroke-linecap="round"/>` + dot(x, y, r - 29, K) + dot(x, y, r - 32, ND)
        + range(n, i => { const a = i * 360 / n + 5, q = (rr, k) => P(at(x, y, rr, a + k)); return p(`M${q(18, -14)} L${q(r - 27, -3.4)} L${q(r - 27, 3.4)} L${q(18, 14)} Z`, R, 5, K) + ln(`M${q(28, -5)} L${q(r - 34, -1.8)}`, RL, 3.4); })
        + dot(x, y, 29, K) + p('M' + Array.from({ length: 10 }, (_, i) => P(at(x, y, i % 2 ? 13 : 27, -90 + i * 36))).join(' L') + ' Z', Y, 9, K) + range(10, i => p(`M${x},${y} L${P(at(x, y, i % 2 ? 13 : 27, -90 + i * 36))} L${P(at(x, y, i % 2 ? 27 : 13, -54 + i * 36))} Z`, i % 2 ? YD : YL)) + p('M' + Array.from({ length: 10 }, (_, i) => P(at(x, y, i % 2 ? 13 : 27, -90 + i * 36))).join(' L') + ' Z', 'none', 3, Y);
      const ring = (x, y, r) => `M${P(at(x, y, r, 165))} A${r},${r} 0 0 1 ${P(at(x, y, r, 305))}`;
      const YR = 'M190,372 H306 V432 L248,450 L190,432 Z';
      const sil = (c, w) => [CV, BED, YR].map(d => p(d, c, w, c)).join('') + wheels.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('') + p('M200,340 H300 V400 H200 Z', c, w, c);
      const A = (dy, c, e = '') => `<g transform="translate(0 ${dy})">${onPath('dva', 128, c, FN, 'ALL-STAR', 412, e)}</g>`, G = (dy, c, e = '') => `<g transform="translate(0 ${dy})">${onPath('dvg', 92, c, FN, 'GAME', 218, e + ' letter-spacing="2"')}</g>`;
      const fold = (x, b) => `M${x},10 C${x + b},90 ${x + b},190 ${x + b * .4},280`;
      return `<defs><path id="dva" d="M22,162 C150,140 330,140 468,158"/><path id="dvg" d="M110,247 C190,238 310,238 390,246"/></defs>` + box(-32, -18, 564, 540)
        + sil(K, 42) + sil(W, 28) + sil(K, 12)
        // under the bed
        + p('M96,340 H404 V372 H96 Z', RD, 7, K) + p('M100,344 H400 V353 H100 Z', R)
        // cover
        + p(CV, C, 9, K) + clip('dvc', CV, p('M-20,196 C120,226 380,226 520,190 V280 H-20 Z', CS) + p(`M-10,10 H34 C10,110 26,210 60,280 H-10 Z`, CD) + [[112, -10], [226, 0], [340, 12], [436, 14]].map(([x, b]) => p(`${fold(x, b)} L${x + b * .4 + 22},280 C${x + b + 14},190 ${x + b + 14},90 ${x + 9},10 Z`, CS) + ln(fold(x, b), CD, 4)).join('') + ln('M10,52 C60,72 112,42 168,42 C226,26 282,26 330,40 C380,34 420,46 462,46', W, 7))
        + p(MOUTH, K, 9, K) + clip('dvm', MOUTH, p('M500,14 C476,70 474,200 486,268 H440 V14 Z', ND) + ln('M500,30 C476,90 474,190 484,250', CD, 7)) + ln('M500,14 C446,90 448,210 474,268', CD, 9) + ln('M500,14 C446,90 448,210 474,268', K, 3, ' stroke-dasharray="1 12"') + p(CV, 'none', 8, K)
        // the name on the cover
        + A(6, K, halo(K, 20)) + A(0, K, halo(K, 20)) + A(5, RD, halo(RD, 5)) + A(0, C, halo(C, 6)) + A(0, R) + G(5, K, halo(K, 17)) + G(0, K, halo(K, 17)) + G(4, ND, halo(ND, 4)) + G(0, C, halo(C, 5)) + G(0, N)
        // the bed
        + p(BED, N, 9, K) + clip('dvb', BED, p('M0,250 C160,274 350,274 510,246 V270 C350,290 160,290 0,270 Z', NL) + p('M0,330 C160,342 350,342 510,326 V370 H0 Z', ND) + ln('M20,274 C160,284 350,284 490,268', NH, 4)) + p(BED, 'none', 8, K)
        + text(228, 323, 60, K, FN, 'DENVER', fit(246) + halo(K, 13)) + text(228, 323, 60, C, FN, 'DENVER', fit(246))
        + p(YR, Y, 8, K) + p('M194,376 H302 V387 H194 Z', YL) + text(248, 429, 54, K, FN, '1998', fit(96))
        + wheels.map(q => wheel(...q)).join(''); } };

  return out;
};
