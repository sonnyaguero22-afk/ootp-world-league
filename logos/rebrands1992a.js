// 1992: Cairo, Rome, Dakar and Tel Aviv redrawn, four different ideas: a king in the blue crown inside a cartouche, a
// floor mosaic of a gladiator behind his shield, a baobab built like a wrestler and a prickly pear growing as a hamsa.
// Each has an outline of its own; `data-edge` marks what the renderer trims to.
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
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const pt = (cx, cy, r, deg) => polar(cx, cy, r, deg).map(n1).join(',');
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const ell = (cx, cy, rx, ry) => `M${cx - rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx - rx},${cy} Z`;
  const hash = (a, b) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };

  // ---------- Cairo: the blue crown in a cartouche ----------
  out['cairo_pharohs_1992.png'] = { colors: ['#F37A03', '#1F3A8A', '#FFFFFF'],
    about: 'A pharaoh\'s name was written inside a cartouche, a loop of rope tied at the bottom, and here the loop holds the king himself. He wears the khepresh, the blue crown, studded with small discs and with the cobra at the brow. It is often called the war crown, because Ramesses II wears it in the carvings of the Battle of Kadesh. No real one has ever been found, so nobody knows whether it was leather, cloth or metal. The name is الفراعنة, the Pharaohs.',
    svg: () => { const O = '#F37A03', OD = '#C45500', OL = '#FFB04D', B = '#1F3A8A', BD = '#13245C', BL = '#4A6FD0', BLL = '#9DB9F5', K = '#0B1433', W = '#FFFFFF', G = '#FFD07A', GD = '#D9912B', SK = '#B9703C', SD = '#8E4E26', SL = '#DB9A62';
      const LOOP = 'M250,14 C352,14 424,92 424,216 C424,300 404,352 372,392 H128 C96,352 76,300 76,216 C76,92 148,14 250,14 Z';
      const BAR = 'M58,384 H442 Q462,384 462,402 V482 Q462,500 442,500 H58 Q38,500 38,482 V402 Q38,384 58,384 Z';
      const CROWN = 'M330,212 C342,176 348,132 334,92 C324,62 300,36 262,28 C206,18 132,34 72,82 C58,94 60,112 74,122 C112,150 140,186 158,250 L196,262 C240,238 290,222 330,212 Z';
      const FACE = 'M330,206 C336,220 337,232 336,240 C346,254 358,268 362,278 C364,286 356,290 346,291 C350,297 350,302 345,306 C351,311 351,319 343,324 C346,340 334,352 312,350 C296,349 282,346 270,340 L268,400 H168 C176,350 176,300 168,250 Z';
      const TAIL = 'M166,246 C150,276 122,300 84,312 L70,338 L100,340 L104,366 C146,340 176,300 184,256 Z';
      const COB = 'M332,206 C350,204 352,184 348,168 C344,150 350,136 364,128 C384,122 398,136 394,152 C392,160 382,162 378,158 C384,184 382,214 356,226 L336,226 Z';
      const COLLAR = 'M118,394 C128,364 150,344 178,338 C206,360 252,366 282,352 C318,356 346,370 356,394 Z';
      const all = (c, w) => [LOOP, BAR, CROWN, TAIL, COB].map(d => p(d, c, w, c)).join('');
      return box(14, -10, 472, 534) + all(K, 38) + all(W, 24) + all(K, 9)
        + p(LOOP, G, 9, K) + clip('ca92l', LOOP, range(46, i => { const a = 128 + i * 6.3; return ln(`M${pt(250, 210, 120, a)} L${pt(250, 210, 240, a + 9)}`, GD, 6); })) + ln(LOOP, K, 9)
        + `<g transform="translate(250 214) scale(.845 .85) translate(-250 -214)">${p(LOOP, O, 9, K) + clip('ca92i', LOOP, dot(250, 210, 158, OL) + dot(250, 210, 158, 'none', 5, G) + p('M60,330 H440 V420 H60 Z', OD))}</g>`
        // ribbons of the crown
        + p(TAIL, W, 8, K) + clip('ca92t', TAIL, p('M184,256 C176,300 146,340 104,366 L96,340 C136,322 160,286 170,250 Z', BLL)) + ln('M172,262 C156,294 128,318 92,330', B, 5) + ln(TAIL, K, 8)
        // face
        + p(FACE, SK, 9, K) + clip('ca92f', FACE, p('M168,240 H232 C224,290 244,330 300,352 L268,410 H160 Z', SD) + p('M330,206 L337,240 L362,278 L340,284 C326,262 318,236 318,206 Z', SL) + p('M286,268 C300,270 304,290 292,300 C280,304 270,290 274,278 Z', SL)
          + p('M268,340 L268,400 H240 C248,376 246,354 236,330 Z', '#6F3A1B'))
        + ln(FACE, K, 9)
        // brow, eye with its long line of kohl
        + ln('M262,240 C280,226 304,224 322,232', K, 9) + p('M264,260 C278,244 304,242 322,254 C308,268 284,272 264,260 Z', W, 6, K) + dot(300, 256, 9, K) + dot(297, 253, 3, W) + ln('M266,260 L230,264', K, 8)
        + ln('M334,284 C326,286 322,282 322,276', SD, 6) + p('M346,302 C332,298 322,300 312,308 C322,318 336,320 346,318 Z', '#9C3D22', 4, K) + ln('M344,308 L314,308', K, 5)
        // ear
        + p('M206,252 C190,250 184,268 190,284 C196,300 208,308 216,302 C224,290 226,258 206,252 Z', SK, 7, K) + ln('M208,266 C198,268 200,284 210,290', SD, 6)
        // collar
        + p(COLLAR, B, 8, K) + clip('ca92c', COLLAR, ln('M168,346 C204,374 258,380 296,358', G, 7) + ln('M148,354 C196,392 270,396 322,366', O, 9) + ln('M132,368 C160,392 190,400 200,402 M344,378 C330,390 310,396 300,400', G, 7))
        // crown
        + p(CROWN, B, 10, K) + clip('ca92k', CROWN, p('M60,96 C130,150 190,160 250,132 C300,108 330,100 350,96 V20 H60 Z', BL) + p('M60,100 C120,150 150,196 160,262 H196 C176,196 140,140 86,104 Z', BD)
          + range(9, r => range(15, i => { const x = 78 + i * 22 + (r % 2) * 11, y = 44 + r * 22; return dot(x, y, 6.2, y < 130 ? B : BD, 3.6, G); }))
          + ln('M92,84 C146,46 210,34 262,44 C296,52 314,72 322,98', BLL, 6))
        + ln('M74,122 C136,150 196,152 250,128 C290,110 316,104 338,108', K, 9) + ln('M78,114 C138,142 194,142 246,119 C288,101 314,95 335,98', BLL, 4)
        + ln(CROWN, K, 10)
        // gold band over the brow
        + p('M158,250 C210,224 276,204 332,196 L334,216 C282,224 226,240 192,266 Z', G, 8, K) + ln('M184,250 C230,230 280,216 324,208', GD, 5)
        // cobra
        + p(COB, O, 8, K) + clip('ca92b', COB, p('M364,120 H400 V230 H362 C376,196 372,164 364,140 Z', OD) + ln('M350,186 H366 M350,200 H366 M348,214 H362', K, 5) + ln('M356,146 C352,156 356,168 358,178', G, 5)) + ln(COB, K, 8) + dot(380, 142, 4.5, K)
        // the bar of the cartouche with the name
        + p(BAR, B, 10, K) + clip('ca92n', BAR, p('M30,384 H470 V398 H30 Z', BL) + p('M30,486 H470 V502 H30 Z', BD)) + ln(BAR, K, 10)
        + both(p('M46,392 H66 V492 H46 Z', G, 6, K) + ln('M50,410 L62,402 M50,430 L62,422 M50,450 L62,442 M50,470 L62,462 M50,488 L62,480', GD, 5))
        + text(250, 472, 100, W, "'Dubai', 'Segoe UI', sans-serif", '&#1575;&#1604;&#1601;&#1585;&#1575;&#1593;&#1606;&#1577;', ' font-weight="700" direction="rtl"' + halo(K, 8)); } };

  // ---------- Rome: a floor mosaic ----------
  out['rome_gladiators_1992.png'] = { colors: ['#791730', '#A1A9AD', '#FFFFFF'],
    about: 'Rome kept its gladiators underfoot. The mosaic from Torrenova, dug up on the Borghese estate outside the city in 1834 and now in the Galleria Borghese, shows them fighting with their names written beside them. The 1992 crest is a round floor in the same technique, set in small cut stones: a heavily armed gladiator, all shield and visor, with ROMA where his name would be.',
    svg: () => { const M = '#791730', MD = '#520C1E', ML = '#A93A54', S = '#A1A9AD', SD = '#6E777D', SL = '#D9DFE2', K = '#1F0A10', W = '#FFFFFF', C = ['#F6EEDD', '#EFE3CB', '#E7D8BB', '#F9F4E8', '#EADFC9'], GR = '#8E7F6A', SK = ['#D9A077', '#C98A60', '#E3B08A'];
      const mix = (arr, i, j) => arr[Math.floor(hash(i, j) * arr.length)];
      // stones laid on a (turned) grid inside a shape; col(x, y, i, j) picks each stone
      const tess = (id, d, [x0, y0, x1, y1], q, rot, col, warp = () => 0) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2, ax = rot ? cx - R : x0, bx = rot ? cx + R : x1, ay = rot ? cy - R : y0, by = rot ? cy + R : y1, a = rot * Math.PI / 180, cells = {};
        for (let j = 0, y = ay; y < by; j++, y += q) for (let i = 0, x = ax; x < bx; i++, x += q) { const u = x + q / 2 - cx, v = y + q / 2 - cy, X = cx + u * Math.cos(a) - v * Math.sin(a), Y = cy + u * Math.sin(a) + v * Math.cos(a); if (X < x0 - q || X > x1 + q || Y < y0 - q || Y > y1 + q) continue; const c = col(X, Y, i, j); (cells[c] = cells[c] || []).push(`M${n1(x + .9)},${n1(y + .9 + warp(x + q / 2))}h${n1(q - 1.8)}v${n1(q - 1.8)}h-${n1(q - 1.8)}z`); }
        return p(d, K) + clip(id, d, `<g transform="rotate(${rot} ${n1(cx)} ${n1(cy)})">${Object.entries(cells).map(([c, v]) => `<path fill="${c}" d="${v.join('')}"/>`).join('')}</g>`); };
      const ring = (r, q, col, X = 250, Y = 250) => { const n = Math.round(2 * Math.PI * r / q), cells = {}; for (let i = 0; i < n; i++) { const a = i * 360 / n, b = a + 360 / n, g = 60 / r, c = col(i, n); (cells[c] = cells[c] || []).push(`M${pt(X, Y, r + q / 2 - .9, a + g)}L${pt(X, Y, r + q / 2 - .9, b - g)}L${pt(X, Y, r - q / 2 + .9, b - g)}L${pt(X, Y, r - q / 2 + .9, a + g)}z`); } return Object.entries(cells).map(([c, v]) => `<path fill="${c}" d="${v.join('')}"/>`).join(''); };
      const DISC = ell(250, 250, 236, 236);
      const SH = 'M130,282 Q250,246 370,282 L366,448 Q250,488 134,448 Z';
      const BLADE = 'M96,196 L68,60 L82,24 L110,50 L132,188 Z', GUARD = 'M78,202 L146,186 L150,204 L82,220 Z', FIST = 'M98,218 L142,208 C154,220 154,246 142,256 L112,262 C98,252 92,232 98,218 Z';
      const ARM = 'M106,250 L146,240 C160,262 178,262 196,258 L196,330 C150,334 116,300 106,250 Z';
      const CREST = 'M250,-6 C290,-4 312,22 316,66 L300,112 H200 L184,66 C188,22 210,-4 250,-6 Z';
      const DOME = 'M250,46 C304,46 334,84 338,132 L338,150 H162 L162,132 C166,84 196,46 250,46 Z', BRIM = 'M120,158 C160,130 340,130 380,158 C372,180 340,184 326,178 H174 C160,184 128,180 120,158 Z';
      const VIS = 'M170,174 H330 L324,244 L302,300 H198 L176,244 Z';
      const all = (c, w) => [DISC, BLADE, CREST].map(d => p(d, c, w, c)).join('');
      const steel = (x, y, i, j) => { const v = (x - 250) / 100 + (hash(i, j) - .5) * .35; return v < -.35 ? SL : v < -.05 ? '#F3F6F7' : v < .35 ? S : v < .6 ? '#8A9399' : SD; };
      return box(6, -22, 488, 516) + all(K, 38) + all(W, 24) + all(K, 9)
        + dot(250, 250, 236, K)
        // border: two plain rows and a row of teeth
        + ring(230.5, 11, i => hash(i, 1) > .5 ? M : '#8A2440') + ring(219.5, 11, i => hash(i, 2) > .5 ? M : '#6B1329')
        + range(40, i => { const a = i * 9; return p(`M${pt(250, 250, 213, a + .6)} L${pt(250, 250, 213, a + 8.4)} L${pt(250, 250, 192, a + 4.5)} Z`, i % 2 ? SL : S) + p(`M${pt(250, 250, 192, a + 5.4)} L${pt(250, 250, 192, a + 12.6)} L${pt(250, 250, 212, a + 9)} Z`, M); })
        + ring(186, 9, i => hash(i, 3) > .5 ? M : MD)
        // the field, stones in circles
        + dot(250, 250, 181, GR) + range(15, k => ring(175 - k * 12, 12, i => mix(C, i, k)))
        // sword arm
        + p(ARM, K, 13, K) + tess('ro92a', ARM, [100, 236, 200, 336], 11, -20, (x, y, i, j) => x + y > 440 ? SK[1] : mix(SK, i, j))
        + p(BLADE, K, 13, K) + tess('ro92b', BLADE, [60, 18, 140, 200], 10.5, -11.5, (x, y, i, j) => x < 88 + (y - 24) * .2 ? (hash(i, j) > .3 ? W : SL) : (hash(i, j) > .3 ? S : SD)) + ln('M84,40 L114,190', SD, 4)
        + p(GUARD, K, 12, K) + p(GUARD, M) + ln('M88,208 L142,196', ML, 5) + p(FIST, K, 12, K) + p(FIST, SK[0]) + ln('M104,226 L146,217 M106,240 L148,231', K, 4.5) + p('M106,252 L148,242 L154,262 L112,274 Z', S, 7, K)
        // helmet: crest of feathers, dome, brim, barred visor
        + p(CREST, K, 13, K) + clip('ro92c', CREST, range(11, i => { const a = -90 + (i - 5) * 15; return p(`M250,120 L${pt(250, 96, 120, a - 7)} L${pt(250, 96, 120, a + 7)} Z`, i % 2 ? M : ML, 4, K); }) + range(11, i => dot(...polar(250, 96, 82, -90 + (i - 5) * 15), 4.5, i % 2 ? S : W)))
        + p(DOME, K, 13, K) + p(DOME, K) + clip('ro92d', DOME, range(9, k => { const R = 100 - k * 11.5; return ring(R, 11.5, (i, n) => steel(250 + R * Math.cos((i + .5) / n * 2 * Math.PI), 0, i, k), 250, 146); })) + ln('M250,48 V140', K, 6)
        + p(VIS, K, 13, K) + p(VIS, SD) + clip('ro92v', VIS, p('M160,170 H250 V290 H160 Z', S) + both(p(ell(207, 212, 30, 24), K) + ln('M192,184 V242 M207,184 V242 M222,184 V242 M174,200 H240 M174,226 H240', SD, 3.5) + p('M182,204 L232,216 Q226,230 208,228 Q188,226 182,204 Z', W, 5, K) + dot(212, 218, 6.5, K) + p(ell(207, 212, 30, 24), 'none', 7, SL) + dot(180, 244, 4, K) + dot(196, 250, 4, K) + dot(214, 253, 4, K)) + p('M240,170 H260 V290 H240 Z', SL, 5, K) + p('M251,173 H258 V290 H251 Z', S))
        + p(BRIM, K, 13, K) + clip('ro92r', BRIM, p('M110,120 H390 V190 H110 Z', S) + p('M110,166 C200,152 300,152 390,166 V190 H110 Z', SD) + ln('M134,154 C190,138 300,138 350,150', W, 6))
        + both(dot(184, 163, 4.5, K)) + dot(250, 158, 4.5, K)
        // the shield
        + p(SH, K, 15, K) + tess('ro92s', SH, [118, 281, 382, 497], 12, 0, (x, y, i, j) => { const u = (x - 250) / 126, yy = y - 18 * (1 - u * u), e = i === 0 || i === 21 || x < 142 || x > 358 || j === 0 || yy > 434 + 20 * (1 - u * u), h = hash(i, j); return e ? (h > .35 ? S : SL) : u < -.5 ? (h > .4 ? ML : '#94294A') : u > .45 ? (h > .5 ? MD : '#5F1024') : (h > .5 ? M : '#8A2440'); }, x => -18 * (1 - ((x - 250) / 126) ** 2))
        + ln(SH, K, 7)
        // boss and laurel under the name
        + both(range(4, i => { const [x, y] = [218 - i * 19, 436 - i * i * 2]; return at(x, y - 8, -24 - i * 5, 1.15, p('M8,0 Q-3,-9 -14,0 Q-3,7 8,0 Z', SL, 3.5, K)) + at(x, y + 9, 14 - i * 5, 1.15, p('M8,0 Q-3,-9 -14,0 Q-3,7 8,0 Z', S, 3.5, K)); }))
        + dot(250, 436, 20, S, 8, K) + dot(250, 436, 10, SL, 4, SD) + dot(247, 432, 4, W)
        + path('ro92n', 'M140,396 Q250,380 360,396') + on('ro92n', 88, K, "'Felix Titling', serif", 'ROMA', 206, ' font-weight="bold"' + halo(K, 19)) + on('ro92n', 88, W, "'Felix Titling', serif", 'ROMA', 206, ' font-weight="bold"' + halo(W, 5)); } };

  // ---------- Dakar: a baobab built like a wrestler ----------
  out['dakar_baobabs_1992.png'] = { colors: ['#12813F', '#F2B705'],
    about: 'Wrestling, laamb in Wolof, is Senegal\'s national sport, and here the baobab of the country\'s coat of arms has taken it up, all trunk and shoulders. Wrestlers go into the ring in a loincloth, hung with gris-gris, charms filled with verses of the Quran to give them strength and protection, and he wears his on both arms.',
    svg: () => { const G = '#12813F', GD = '#0A5228', GL = '#4DB868', GLL = '#A6E08A', Y = '#F2B705', YD = '#C48500', YL = '#FFE27A', K = '#1C1008', W = '#FFFFFF', T = '#A39480', TD = '#776856', TDD = '#4C4033', TL = '#D2C6B0', R = '#C8372D', FN = "'Berlin Sans FB Demi', 'Cooper Black', sans-serif";
      const TRUNK = 'M176,130 C170,170 166,184 142,206 C122,226 118,262 128,300 C136,334 134,360 112,392 L92,436 H408 L388,392 C366,360 364,334 372,300 C382,262 378,226 358,206 C334,184 330,170 324,130 C290,112 210,112 176,130 Z';
      // left arm: a branch bent at the elbow, ending in a fist of twigs
      const ARM = 'M168,196 C132,190 112,206 92,228 C84,220 82,204 86,186 C90,170 92,160 88,146 L40,150 C28,176 22,214 32,250 C40,280 66,296 94,290 C124,282 142,266 156,248 Z';
      const FIST = 'M34,158 C18,146 14,120 22,104 C30,90 46,88 54,94 C62,84 78,84 84,94 C98,92 108,104 106,120 C106,140 100,152 92,160 C74,168 50,168 34,158 Z';
      const CL = [[250, 44, 62], [176, 62, 50], [324, 62, 50], [122, 92, 34], [378, 92, 34]];
      const leaf = (cx, cy, r, i, c, w, f) => { const n = 9; let d = ''; for (let k = 0; k < n; k++) { const a = k * 360 / n + i * 17, b = a + 360 / n; d += (k ? '' : 'M' + pt(cx, cy, r, a)) + ` Q${pt(cx, cy, r * 1.32, (a + b) / 2)} ${pt(cx, cy, r, b)}`; } return p(d + ' Z', f, w, c); };
      const BASE = 'M46,424 C110,404 180,396 250,396 C320,396 390,404 454,424 L482,436 L470,508 C400,490 320,484 250,484 C180,484 100,490 30,508 L18,436 Z';
      const all = (c, w) => p(TRUNK, c, w, c) + both(p(ARM, c, w, c) + p(FIST, c, w, c)) + CL.map(([x, y, r], i) => leaf(x, y, r, i, c, w, c)).join('') + p(BASE, c, w, c);
      const twig = d => ln(d, K, 34) + ln(d, T, 20);
      const side = p(ARM, T, 9, K) + clip('da92a', ARM, p('M160,250 C130,276 96,288 60,276 C40,262 30,220 44,170 L20,150 V300 H170 Z', TD) + ln('M58,176 C48,206 50,234 62,254 M76,180 C70,202 70,222 78,238', TDD, 5) + ln('M108,232 C122,216 140,208 160,208', TL, 8) + ln('M100,262 C122,256 138,246 150,232', TDD, 5)) + ln(ARM, K, 9)
        // gris-gris on the upper arm and the wrist
        + ln('M112,208 Q134,230 134,266', K, 22) + ln('M112,208 Q134,230 134,266', R, 11) + at(130, 236, -28, 1, `<rect x="-15" y="-14" width="30" height="28" rx="4" fill="${Y}" stroke="${K}" stroke-width="6"/>` + ln('M-7,-6 L7,6 M7,-6 L-7,6', K, 4))
        + ln('M34,172 Q62,182 92,170', K, 20) + ln('M34,172 Q62,182 92,170', Y, 10)
        + p(FIST, T, 9, K) + clip('da92f', FIST, p('M10,130 H110 V172 H10 Z', TD) + ln('M30,108 Q34,100 42,102', TL, 6)) + ln('M54,94 C50,108 50,118 54,128 M82,94 C78,106 78,118 80,126', K, 6) + ln('M28,134 C46,124 74,124 90,138', K, 7) + ln(FIST, K, 9);
      return box(-2, -34, 504, 560) + all(K, 38) + all(W, 24) + all(K, 9)
        // crown of leaves on short branches
        + [3, 4, 1, 2, 0].map(i => { const [x, y, r] = CL[i]; return leaf(x, y, r, i, K, 9, G) + clip('da92l' + i, ell(x, y, r * 1.1, r * 1.1), p(ell(x + 10, y + r * .55, r * 1.05, r * .8), GD) + range(7, k => { const a = -160 + k * 24, [u, v] = polar(x, y, r * .62, a); return at(u, v, a + 90, r / 56, p('M0,-16 Q11,0 0,14 Q-11,0 0,-16 Z', k % 2 ? GL : GLL)); }) + range(5, k => { const a = 20 + k * 34, [u, v] = polar(x, y, r * .55, a); return at(u, v, a + 90, r / 60, p('M0,-14 Q10,0 0,12 Q-10,0 0,-14 Z', G)); })); }).join('')
        + p('M176,132 Q150,132 138,112 Q116,110 122,84 H378 Q384,110 362,112 Q350,132 324,132 Z', GD, 9, K) + twig('M196,140 L170,96') + twig('M304,140 L330,96') + twig('M250,130 V84') + twig('M196,140 L140,112') + twig('M304,140 L360,112')
        // trunk
        + p(TRUNK, T, 9, K) + clip('da92t', TRUNK, p('M322,120 C334,190 376,210 380,260 C376,330 372,380 420,440 H330 C330,360 338,280 306,214 Z', TD) + p('M176,130 C174,172 168,186 146,208 C128,226 124,260 134,300 L152,296 C144,262 150,232 168,216 C188,196 196,168 196,122 Z', TL)
          + ln('M206,248 C196,280 200,306 190,330 M236,262 C230,290 236,306 230,326 M268,258 C276,284 266,304 274,328 M300,246 C296,270 310,296 304,326 M166,262 C162,282 170,300 164,318 M338,262 C344,282 334,298 340,316 M160,380 C152,400 136,418 120,430 M196,380 C194,400 180,416 170,430 M232,380 L226,430 M268,380 L276,430 M304,380 C306,400 320,416 330,430 M340,380 C348,400 364,418 380,430', TDD, 7) + p(ell(252, 284, 15, 20), TDD, 6, K) + ln('M246,274 C242,284 244,294 250,298', TD, 4))
        // necklace
        + ln('M150,206 Q250,264 350,206', K, 15) + ln('M150,206 Q250,264 350,206', R, 7) + at(250, 238, 0, 1, p('M-15,-12 H15 V8 L0,20 L-15,8 Z', Y, 6, K) + dot(0, 0, 4.5, K))
        + ln(TRUNK, K, 9)
        // face in the bark
        + p('M190,146 C208,138 232,146 246,162 L254,162 C268,146 292,138 310,146 L306,160 C288,158 272,166 262,178 H238 C228,166 212,158 194,160 Z', TDD, 6, K)
        + both(p('M198,162 C212,160 226,166 234,177 C222,184 204,180 198,162 Z', Y, 5, K) + dot(218, 171, 5, K)) + ln('M244,180 L250,190 L256,180', TDD, 6) + p('M204,210 Q250,184 296,210 L286,220 Q250,204 214,220 Z', K, 5, K) + both(p('M222,207 L226,196 L235,203 Z', W, 0) + p('M240,206 L245,197 L250,206 Z', TL))
        + side + mirror(side.replace(/da92/g, 'da92m'))
        // loincloth
        + p('M208,344 H292 L298,392 L250,408 L202,392 Z', G, 8, K) + p('M206,384 L250,398 L294,384', 'none', 6, Y) + p('M131,322 C200,342 300,342 369,322 L371,346 C300,364 200,364 129,346 Z', Y, 8, K) + range(9, i => p(`M${138 + i * 26},${n1(340 + 7 * Math.sin(i / 8 * Math.PI))} l8,-7 l8,7 l-8,7 Z`, i % 2 ? R : GD))
        // the ground with the name
        + p(BASE, Y, 10, K) + clip('da92b', BASE, p('M0,400 C110,392 390,392 500,400 V424 C400,404 100,404 0,424 Z', YL) + p('M0,510 C110,474 390,474 500,510 V496 C400,466 100,466 0,496 Z', YD)) + ln(BASE, K, 10)
        + path('da92n', 'M40,484 Q250,452 460,484') + on('da92n', 78, K, FN, 'BAOBABS', 400, halo(K, 16)) + on('da92n', 78, W, FN, 'BAOBABS', 400); } };

  // ---------- Tel Aviv: the hamsa cactus ----------
  out['tel_aviv_sabras_1992.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF', '#FFEA01'],
    about: 'The hamsa, from the Arabic word for five, is an open hand that keeps off the evil eye. In Israel it was long associated with the Jews who came from North Africa and the Middle East, and it has since spread to necklaces, key rings and walls all over the country. This one grew: it is a sabra, a prickly pear, with five pads for the fingers, a ripe fruit on each tip and the watching eye in the palm. The name is Tel Aviv in Hebrew: תל אביב.',
    svg: () => { const B = '#1F5FA8', BD = '#123E73', BLL = '#A9D2F7', O = '#E8743B', OD = '#B54A1C', OL = '#FFA873', Y = '#FFEA01', YD = '#E0A800', K = '#0B2038', W = '#FFFFFF', CR = '#FFF3DC';
      const PALM = 'M250,176 C330,176 384,226 384,298 C384,356 352,398 324,418 H176 C148,398 116,356 116,298 C116,226 170,176 250,176 Z';
      const pad = (l, r) => `M0,14 C${-r * .7},10 ${-r},${-l * .36} ${-r},${-l * .62} C${-r},${-l * .88} ${-r * .55},${-l} 0,${-l} C${r * .55},${-l} ${r},${-l * .88} ${r},${-l * .62} C${r},${-l * .36} ${r * .7},10 0,14 Z`;
      const THUMB = 'M136,330 C84,338 34,308 24,258 C18,226 30,196 52,192 C74,190 84,206 88,226 C94,250 112,262 142,262 Z';
      const FR = 'M0,8 C-17,6 -21,-12 -17,-30 L-9,-38 H9 L17,-30 C21,-12 17,6 0,8 Z', FL = 'M-11,-37 L-14,-52 L-5,-45 L0,-57 L5,-45 L14,-52 L11,-37 Z';
      const FI = [[172, 212, -13, 138, 37], [328, 212, 13, 138, 37], [250, 196, 0, 166, 40]], TIP = FI.map(([x, y, a, l]) => { const t = a * Math.PI / 180; return [x + Math.sin(t) * (l - 4), y - Math.cos(t) * (l - 4), a]; });
      const CUFF = 'M66,398 H434 L456,416 L448,494 L428,508 H72 L52,494 L44,416 Z';
      const tips = f => TIP.map(([x, y, a]) => at(x, y, a, 1, f)).join('') + at(46, 200, -14, .92, f) + at(454, 200, 14, .92, f);
      const all = (c, w) => p(PALM, c, w, c) + FI.map(([x, y, a, l, r]) => at(x, y, a, 1, p(pad(l, r), c, w, c))).join('') + both(p(THUMB, c, w, c)) + p(CUFF, c, w, c) + tips(p(FR, c, w, c) + p(FL, c, w, c));
      const spine = (x, y, s = 1) => at(x, y, 0, s, ln('M0,6 L0,-9 M0,6 L-8,-5 M0,6 L8,-5', K, 7) + ln('M0,6 L0,-9 M0,6 L-8,-5 M0,6 L8,-5', W, 3.6));
      const fruit = p(FR, O, 7, K) + p('M4,-36 H9 L16,-29 C19,-12 15,4 2,6 C8,-8 8,-24 4,-36 Z', OD) + ln('M-10,-26 C-12,-16 -11,-8 -8,-2', OL, 5) + dot(1, -10, 2.4, CR) + dot(5, -23, 2.4, CR) + p(FL, Y, 6, K) + ln('M-6,-40 H6', YD, 4);
      const finger = ([x, y, a, l, r], i) => { const d = pad(l, r); return at(x, y, a, 1, p(d, B, 9, K) + clip('ta92p' + i, d, p(`M${r * .3},${-l} H${r + 4} V20 H-6 C${r * .7},${-l * .3} ${r * .6},${-l * .75} ${r * .3},${-l} Z`, BD) + ln(`M${-r * .62},${-l * .42} C${-r * .72},${-l * .7} ${-r * .5},${-l * .86} ${-r * .24},${-l * .9}`, BLL, 6)) + ln(d, K, 9) + spine(0, -l * .72) + spine(-13, -l * .48) + spine(13, -l * .48)); };
      const thumbIn = id => clip(id, THUMB, ln('M34,250 C32,226 38,210 50,204', BLL, 6) + p('M20,270 C40,312 90,330 140,316 V350 H20 Z', BD));
      const EYE = 'M150,300 C184,250 316,250 350,300 C316,350 184,350 150,300 Z';
      // the name, cut in square letters, right to left: tav, lamed, then alef, bet, yod, bet (strokes, 60 high)
      const LET = { t: ['M6,8 H38 Q48,8 48,18 V60', 'M15,8 V52 H1'], l: ['M7,-17 V8 H40 V22 Q40,38 22,58'], a: ['M7,2 L47,58', 'M45,2 V16 Q45,29 31,34', 'M20,22 Q8,31 8,58'], b: ['M4,8 H32 Q42,8 42,18 V52', 'M0,52 H54'], y: ['M3,8 H19 V34'] };
      const WORD = [['t', 356], ['l', 300], ['a', 214], ['b', 150], ['y', 118], ['b', 54]];
      const word = (c, w) => WORD.map(([k, x]) => `<g transform="translate(${x + 8} 424)">` + LET[k].map(d => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="square"/>`).join('') + '</g>').join('');
      const NAME = `<g transform="translate(250 454) scale(.92) translate(-241 -454)">${word(K, 27)}${word(W, 13)}</g>`;
      return box(4, -48, 492, 574) + all(K, 38) + all(W, 24) + all(K, 9)
        + tips(fruit)
        + both(p(THUMB, B, 9, K)) + thumbIn('ta92h') + mirror(thumbIn('ta92g')) + both(ln(THUMB, K, 9) + spine(56, 236) + spine(72, 274) + spine(106, 296))
        + FI.map(finger).join('')
        // palm
        + p(PALM, B, 10, K) + clip('ta92m', PALM, p('M310,176 C360,240 360,350 290,420 H400 V176 Z', BD) + ln('M134,290 C136,240 174,204 224,194', BLL, 7))
        + ln(PALM, K, 10) + [[250, 208], [208, 220], [292, 220], [170, 246], [330, 246], [142, 340], [358, 340], [176, 366], [324, 366], [214, 380], [286, 380]].map(([x, y]) => spine(x, y)).join('')
        // eye
        + p(EYE, OL, 26, K) + p(EYE, O, 13, O) + p(EYE, CR, 6, K) + clip('ta92e', EYE, p('M150,300 C184,250 316,250 350,300 C316,272 184,272 150,300 Z', '#E4C79C') + dot(250, 300, 38, O, 7, K) + range(16, i => ln(`M${pt(250, 300, 21, i * 22.5)} L${pt(250, 300, 32, i * 22.5)}`, i % 2 ? Y : OL, 5)) + dot(250, 300, 18, K) + dot(242, 291, 6.5, W)) + ln(EYE, K, 6)
        // cuff with the name
        + p(CUFF, O, 10, K) + clip('ta92c', CUFF, p('M40,396 H460 V410 H40 Z', OL) + p('M40,494 H460 V512 H40 Z', OD)) + ln(CUFF, K, 10)
        + NAME; } };

  return out;
};
