// 1988: Fukuoka, Osaka, Calgary and Lima redrawn. Each has an outline of its own; `data-edge` marks what the renderer trims to.
// `spine` gives points on a bent, tapering tube by length and width.
module.exports = () => {
  const out = {};
  const f1 = n => +(+n).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const poly = a => 'M' + a.map(q => q.map(f1).join(',')).join(' L') + ' Z';
  const mix = (a, b, t) => a + (b - a) * t;
  const curve = (P, n = 14) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < n; j++) { const t = j / n; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } } o.push(P[P.length - 1]); return o; };
  const spine = (pts, w0, w1, pow = 1) => { const c = curve(pts), n = c.length - 1;
    const P = (t, v) => { const i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, a = c[i], b = c[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = v * (w0 + (w1 - w0) * t ** pow); return [a[0] + (b[0] - a[0]) * u - (b[1] - a[1]) / d * k, a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) / d * k]; };
    const run = (a, b, v) => Array.from({ length: 41 }, (_, i) => P(a + (b - a) * i / 40, v));
    return { P, body: poly([...run(0, 1, -1), ...run(0, 1, 1).reverse()]), strip: (a, b, v0, v1) => poly([...run(a, b, v0), ...run(a, b, v1).reverse()]), across: (t, b = .05) => `M${P(t, -1).map(f1)} Q${P(Math.min(1, t + b), 0).map(f1)} ${P(t, 1).map(f1)}` }; };

  // ---------- Fukuoka: a goshawk coming down feet first ----------
  out['fukuoka_hawks_1988.png'] = { colors: ['#091F40', '#EF4923'],
    about: 'A goshawk, the bird of Japan\'s falconers, with its red eye and white eyebrow, coming down feet first on the club\'s name. The name is in katakana, ホークス, hōkusu, which is how Hawks is said and written in Japan. Under it is a belt of Hakata-ori, the stiff striped silk that Fukuoka weaves for the sashes of kimono. Its old pattern is made from two tools of a Buddhist altar, the ritual scepter called tokko and the dish for scattering flowers. It is called kenjō, "presented", because Kuroda Nagamasa, the first lord of Fukuoka, sent the cloth as a gift to the shogun\'s government in the early 1600s.',
    svg: () => { const N = '#091F40', NM = '#173C74', NL = '#3E6FB4', NH = '#9CC0EC', K = '#050D1C', W = '#FFFFFF', C = '#FFF5E4', CD = '#D9CBB6', O = '#EF4923', OD = '#B02C10', OL = '#FF8A57', Y = '#FFB52E', YD = '#D07A10';
      const FE = (l, w) => `M0,${-w * .45} C${l * .3},${-w} ${l * .8},${-w * .95} ${l},${w * .1} C${l * .85},${w * .85} ${l * .35},${w} 0,${w * .45} Z`;
      const feather = (x, y, a, l, w, id, c, m, tip) => at(x, y, a, p(FE(l, w), c, 7, K) + clip(id, FE(l, w), p(`M0,${-w} H${l} V${-w * .1} L0,0 Z`, m) + (tip ? p(`M${l * .74},${-w * 1.2} L${l * .66},${w * 1.2} H${l + 9} V${-w * 1.2} Z`, tip) + p(`M${l * .5},${-w * 1.2} L${l * .42},${w * 1.2} h${l * .09} L${l * .59},${-w * 1.2} Z`, tip) : '')) + p(FE(l, w), 'none', 6, K) + ln(`M8,0 L${l * .9},${w * .08}`, K, 3));
      // [x, y, angle, length, width] from the wing tip round to the body
      const near = Array.from({ length: 10 }, (_, i) => { const t = i / 9; return [mix(330, 262, t ** 1.3), mix(52, 214, t ** 1.2), mix(-66, 24, t ** .85), mix(196, 172, t), 25]; });
      const cov = Array.from({ length: 8 }, (_, i) => { const t = i / 7; return [mix(326, 252, t ** 1.2), mix(62, 214, t ** 1.1), mix(-58, 28, t ** .85), mix(104, 96, t), 20]; });
      const far = Array.from({ length: 7 }, (_, i) => { const t = i / 6; return [mix(212, 226, t), mix(40, 150, t), mix(-122, -42, t), mix(168, 150, t), 23]; });
      const tail = Array.from({ length: 5 }, (_, i) => [392, 280 + i * 5, -20 + i * 10, 150 - Math.abs(i - 2) * 6, 20]);
      const BODY = 'M84,164 C90,126 122,102 162,108 C208,116 252,156 292,192 C340,224 384,244 424,262 L404,312 C352,330 300,338 250,330 C188,318 142,276 118,226 C102,216 88,196 84,164 Z';
      const ARM = 'M206,170 C216,120 252,70 304,34 C322,22 346,30 346,50 C346,70 326,82 316,104 C304,134 306,170 300,206 C290,240 246,250 222,226 C206,210 202,190 206,170 Z';
      const FARM = 'M168,140 C164,90 176,50 200,26 C216,14 234,26 232,46 C226,80 236,110 250,150 Z';
      const BK = 'M100,136 C70,134 36,148 24,186 C22,198 26,208 33,214 C38,202 48,194 62,193 C78,193 92,197 104,202 Z', LB = 'M92,204 C74,202 60,208 52,220 C68,234 98,232 114,216 Z';
      const PL = 'M48,350 H532 L506,524 H22 Z';
      const thigh = (x, y) => p(`M${x + 6},${y - 60} C${x + 50},${y - 66} ${x + 62},${y - 24} ${x + 34},${y + 4} L${x + 20},${y + 26} L${x + 4},${y + 14} L${x - 8},${y + 22} C${x - 18},${y - 8} ${x - 14},${y - 42} ${x + 6},${y - 60} Z`, C, 7, K) + ln(`M${x + 4},${y - 22} l12,10 l14,-10 M${x + 2},${y - 2} l10,8 l12,-8`, O, 5);
      const toe = (x, y, a) => at(x, y, a, p('M-12,-14 C-14,8 -12,24 -6,34 L8,34 C14,22 14,6 12,-14 Z', Y, 6, K) + p('M-6,-10 C-8,6 -6,20 -2,30 H4 C2,18 2,4 4,-10 Z', '#FFDC86') + p('M-8,31 C-10,42 -5,50 4,57 C5,47 10,40 9,31 Z', K, 3, K), .78);
      const foot = (x, y) => p(`M${x - 4},${y - 34} H${x + 20} L${x + 22},${y + 2} H${x - 8} Z`, YD, 6, K) + toe(x - 17, y + 2, 16) + toe(x + 31, y + 2, -16) + toe(x + 7, y + 1, 0);
      const wing = (L, id, c, m, tip) => L.map((q, i) => feather(...q, id + i, c, m, tip)).join('');
      const sil = (c, w) => [...near, ...far, ...tail].map(([x, y, a, l, b]) => at(x, y, a, p(FE(l, b), c, w, c))).join('') + [BODY, ARM, FARM, BK, LB, PL].map(d => p(d, c, w, c)).join('');
      // katakana drawn as strokes in 100-unit squares
      const kana = [['M8,31 H92', 'M50,4 V96', 'M22,68 L13,86', 'M78,68 L87,86'], ['M8,50 H92'], ['M36,4 L10,46', 'M32,24 H88 L78,58 L34,96'], ['M12,14 H82 L62,54 L10,94', 'M58,56 L90,92']];
      const word = (c, w, dy = 0) => `<g transform="translate(70 ${392 + dy}) skewX(-8)" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter" stroke-linecap="square">` + kana.map((s, i) => `<g transform="translate(${i * 110} 0) scale(.97 .78)">${s.map(d => `<path d="${d}"/>`).join('')}</g>`).join('') + '</g>';
      const OB = 'M33,482 H513 L506.5,524 H22 Z';
      const motif = x => p(`M${x - 17},503 l9,-9 l8,6 l8,-6 l9,9 l-9,9 l-8,-6 l-8,6 Z`, C) + dot(x, 503, 3.5, OD) + p(`M${x + 26},494 l8,9 l-8,9 l-8,-9 Z`, N) + dot(x + 26, 503, 2.8, C);
      return box(-14, -152, 602, 714) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + wing(far, 'fkf', N, NM, O) + p(FARM, NM, 7, K) + ln('M184,120 C182,84 190,58 206,40', NL, 7)
        + wing(tail, 'fkt', NM, NL, C)
        + p(BODY, N, 8, K) + clip('fkb', BODY, p('M80,206 C130,196 176,214 214,246 C262,284 330,296 420,284 V350 H80 Z', C) + p('M130,250 C180,310 260,332 410,304 V350 H130 Z', CD)
          + [[146, 236], [184, 252], [222, 276], [262, 294], [164, 272], [202, 298], [306, 302], [244, 314], [350, 304]].map(([x, y]) => ln(`M${x - 13},${y - 6} L${x},${y + 6} L${x + 13},${y - 8}`, O, 6)).join('') + ln('M150,120 C190,124 226,150 256,180', NL, 8))
        + ln(BODY, K, 8)
        + wing(near, 'fkn', NM, NL, O) + wing(cov, 'fkc', N, NM, null) + p(ARM, NM, 8, K) + clip('fka', ARM, p('M196,180 C210,110 260,60 330,20 L340,44 C280,80 238,130 228,220 Z', NL) + ln('M222,176 C232,130 262,88 306,56', NH, 7)) + [[262, 128], [286, 96], [252, 164], [282, 144], [258, 200], [284, 184]].map(([x, y]) => at(x, y, -50, ln('M-14,-9 C-2,-12 12,-8 18,0 C12,8 -2,12 -14,9', K, 5))).join('') + ln(ARM, K, 8)
        // head
        + p(LB, YD, 6, K) + p('M50,196 C66,190 92,194 114,206 L104,218 C88,206 72,204 54,214 Z', '#8E1B12', 4, K) + p(BK, Y, 7, K) + p('M74,146 C52,152 38,166 32,188 C44,172 58,164 76,162 Z', '#FFDC86') + p('M100,137 C90,136 80,138 72,142 C80,158 78,176 84,194 L104,201 L112,170 Z', YD) + ln('M72,142 C80,158 78,176 84,194', K, 4) + ln(BK, K, 7) + ln('M86,158 l8,6', K, 6)
        + p('M100,140 C124,124 158,126 188,146 L206,166 C176,156 146,152 112,158 Z', W, 5, K) + p('M104,164 C116,156 134,156 148,164 C144,182 120,188 104,164 Z', O, 5, K) + dot(126, 168, 6, K) + dot(123, 165, 2.4, W) + ln('M98,158 C116,150 136,152 158,164', K, 9)
        // the name on its plate
        + p(PL, N, 9, K) + p('M56,358 H524 L506,480 H38 Z', NM) + word(K, 40, 3) + word(O, 24) + clip('fkw', 'M0,340 H560 V428 H0 Z', word(OL, 24))
        + p(OB, O, 7, K) + clip('fko', OB, p('M20,480 H520 V488 H20 Z M20,518 H520 V526 H20 Z', N) + ln('M20,491.5 H520 M20,514.5 H520', C, 2.5) + range(12, i => motif(48 + i * 52)) + p('M176,476 H372 L364,530 H168 Z', N, 5, C)) + ln(OB, K, 7)
        + text(270, 513, 27, W, 'Arial Black', 'FUKUOKA', fit(158))
        + thigh(206, 322) + thigh(132, 306) + foot(140, 352) + foot(222, 352); } };

  // ---------- Osaka: the ox that lies at the shrine ----------
  out['osaka_buffaloes_1988.png'] = { colors: ['#203468', '#A1A9AD'],
    about: 'Tenjin, the god of learning, was once a man, the scholar Sugawara no Michizane, who died in exile in 903. The story goes that the ox pulling his funeral cart lay down in the road and would not get up, and so he was buried there. His shrines keep statues of an ox, and people stroke them for luck or for a cure, each on the part of the body that needs one. There is a bronze one at Dōmyōji Tenmangū, in Osaka prefecture. The 1988 mark is the club\'s buffalo in that place of honor, lying on a cushion with a red bib that says 大阪, Osaka. The old marks had it charging and glaring. This one does not have to get up.',
    svg: () => { const N = '#203468', NM = '#3352A0', NL = '#6C8CDA', NH = '#BFD0F8', ND = '#131F45', K = '#0A1026', S = '#A1A9AD', SL = '#DDE3E6', SD = '#6C757C', W = '#FFFFFF', R = '#C8202F', RD = '#8D101E', RL = '#EC5A5F', Y = '#F3C04B';
      const BODY = 'M190,150 C236,98 300,92 352,116 C424,130 492,176 512,254 C526,316 512,366 482,398 H128 C140,340 150,300 160,260 C160,220 168,180 190,150 Z';
      const HEAD = 'M128,120 C156,98 208,102 226,136 C242,172 232,224 208,254 C188,276 152,284 128,300 C106,318 68,322 50,302 C36,284 42,256 56,240 C82,208 96,152 128,120 Z';
      const HA = 'M352,398 C330,344 344,262 408,238 C470,220 518,268 516,330 C514,370 498,398 480,398 Z';
      const HL = 'M436,334 C390,334 340,350 306,362 C286,370 284,398 304,398 H470 Z', FL = 'M262,304 C206,312 150,332 108,352 C86,364 88,398 112,398 H286 C306,372 300,316 262,304 Z';
      const h1 = spine([[190, 134], [254, 108], [304, 52], [300, -36]], 30, 3, 1.25), h2 = spine([[146, 126], [98, 94], [70, 36], [96, -40]], 27, 3, 1.25);
      const CU = 'M48,392 C160,404 420,404 532,392 C548,392 552,404 546,414 C536,432 536,462 546,480 C552,492 546,504 532,502 C420,514 160,514 48,502 C34,504 28,492 34,480 C44,462 44,432 34,414 C28,404 32,392 48,392 Z';
      const EAR = 'M216,148 C240,132 274,136 292,158 C272,180 238,184 218,170 Z';
      const BIB = 'M184,262 C218,254 246,232 262,196 L300,214 C322,254 326,300 316,338 C280,352 232,352 196,338 C186,314 182,288 184,262 Z';
      const sil = (c, w) => [BODY, HEAD, h1.body, h2.body, CU, FL].map(d => p(d, c, w, c)).join('') + [[30, 400], [550, 400], [30, 494], [550, 494]].map(([x, y]) => dot(x, y, 12, c, w, c)).join('');
      const horn = (h, id, far) => p(h.body, S, 8, K) + clip(id, h.body, p(h.strip(0, 1, far ? -1 : .25, far ? -.25 : 1), SL) + p(h.strip(0, 1, far ? .45 : -1, far ? 1 : -.45), SD) + [.1, .2, .3, .4, .5, .6].map(t => ln(h.across(t), K, 3.5)).join('')) + ln(h.body, K, 8);
      const curl = (x, y, k, a, c, w) => at(x, y, a, ln('M0,0 C4,-14 26,-12 26,6 C26,30 -8,36 -24,18 C-42,-6 -22,-42 12,-44 C44,-44 62,-22 72,-4', c, w), k);
      const tassel = (x, y, a) => at(x, y, a, p('M-3,-4 C-14,8 -18,20 -16,34 L16,34 C18,20 14,8 3,-4 Z', R, 6, K) + ln('M-6,14 V31 M4,12 V31', RL, 3)) + dot(x, y, 9, Y, 5, K);
      return box(-26, -70, 632, 616) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(CU, SL, 9, K) + clip('osc', CU, p('M20,470 C160,486 420,486 560,470 V520 H20 Z', S) + p('M20,492 C160,506 420,506 560,492 V520 H20 Z', SD) + p('M150,392 C240,416 420,416 510,392 Z', SD) + ln('M52,414 C60,432 60,462 52,480 M528,414 C520,432 520,462 528,480', SD, 5)) + ln(CU, K, 9)
        + p(BODY, N, 9, K) + clip('osb', BODY, p('M180,170 C240,110 300,104 350,128 C420,144 470,180 494,240 C440,190 380,180 330,196 C290,170 230,170 200,210 Z', NM) + ln('M282,112 C320,110 350,124 372,134 C420,150 458,176 482,212', NL, 9) + p('M150,398 C240,380 330,350 344,260 C350,330 350,370 356,400 Z', ND))
        + p(HA, N, 8, K) + clip('osh', HA, p('M360,398 C346,330 366,264 420,248 C466,236 500,260 508,300 C470,270 420,280 402,330 Z', NM) + ln('M366,300 C376,272 398,256 426,252 C450,250 470,256 484,268', NL, 8)) + curl(436, 312, .8, 0, NH, 9) + ln(HA, K, 8)
        + p(HL, N, 8, K) + clip('osl', HL, p('M290,372 C340,352 400,342 450,344 V358 C400,356 350,368 300,384 Z', NM) + p('M280,340 L338,352 L330,402 H270 Z', S) + p('M280,380 L334,378 V402 H280 Z', SD)) + ln('M338,354 C330,368 330,384 334,398', K, 6) + ln(HL, K, 8)
        + p(BIB, R, 8, K) + clip('osi', BIB, p('M184,320 C230,336 290,336 330,318 V360 H184 Z', RD) + p('M252,196 L290,206 C284,236 226,276 180,284 V262 Z', RL)) + ln('M196,326 C236,338 282,338 312,326', Y, 5) + ln(BIB, K, 8)
        + text(259, 293, 44, W, 'Yu Gothic, MS Gothic', '大阪', ` font-weight="bold"${halo(W, 2)}`)
        + p(FL, N, 8, K) + clip('osf', FL, p('M100,364 C150,340 210,322 268,318 C280,322 286,332 288,344 C220,344 160,362 110,384 Z', NM) + ln('M160,346 C196,332 230,326 262,326', NL, 7) + p('M80,340 L146,340 C138,360 138,380 142,402 H80 Z', S) + p('M84,380 H142 V402 H84 Z', SD)) + ln('M146,340 C138,360 138,380 142,396', K, 6) + ln(FL, K, 8)
        + horn(h2, 'osq', true)
        + p(EAR, N, 8, K) + p('M228,158 C246,148 264,150 278,158 C262,168 244,170 230,166 Z', '#D9A6A0', 4, K)
        + p(HEAD, N, 9, K) + clip('osd', HEAD, p('M124,124 C100,160 88,210 58,244 L90,260 C120,220 132,170 170,120 Z', NM) + p('M150,284 C190,264 226,220 232,150 L250,200 L210,290 Z', ND) + p('M40,256 C62,244 92,250 112,272 C122,288 126,296 128,304 L90,330 H30 Z', S) + p('M40,292 C66,304 100,302 128,290 V330 H40 Z', SD) + ln('M108,156 C100,180 90,204 74,226', NL, 8)) + ln('M50,252 C72,244 100,254 114,276', K, 5) + ln(HEAD, K, 9)
        + p('M58,270 C66,258 82,260 86,272 C80,280 68,280 58,270 Z', K) + ln('M56,298 C78,304 104,298 124,284 C132,280 140,280 146,284', K, 6)
        + clip('ose', 'M116,192 C134,186 156,186 172,194 C160,212 130,214 116,192 Z', p('M110,180 H180 V214 H110 Z', W) + dot(142, 196, 13, '#E8A33A') + dot(142, 197, 7, K) + dot(138, 193, 3, W)) + ln('M116,192 C130,214 160,212 172,194', K, 6) + ln('M104,186 C128,178 158,180 182,194', K, 13) + ln('M126,216 C142,222 160,218 172,208', NL, 5)
        + horn(h1, 'osp') + p('M146,142 C140,118 152,98 172,94 C170,102 178,104 186,96 C184,106 194,110 206,104 C200,114 210,122 216,124 C214,148 200,160 190,166 C190,154 182,152 174,166 C172,152 164,150 156,158 C156,148 152,144 146,142 Z', S, 7, K) + ln('M164,112 C160,124 162,134 166,142 M184,116 C180,128 182,138 184,144', SL, 6)
        + text(290, 475, 66, N, 'Arial Black', 'BUFFALOES', fit(420) + halo(K, 5)) + text(290, 475, 66, N, 'Arial Black', 'BUFFALOES', fit(420))
        + tassel(32, 400, 60) + tassel(548, 400, -60) + tassel(32, 494, 40) + tassel(548, 494, -40); } };

  // ---------- Calgary: the bronc comes up out of the snow ----------
  out['calgary_broncs_1988.png'] = { colors: ['#A6192E', '#C69C6D'],
    about: 'The Winter Olympics came to Calgary from February 13 to 28, 1988, weeks before the season opened, and the club put its horse in the snow. The bronc of 1977 bucked under the arch of cloud the chinook makes. This one rears straight up through a drift, with its rope snapped and its mane the color of straw. The snow was a wish. The chinook blew during the Games, some days were as warm as spring, and more than twenty events had to be moved to another day.',
    svg: () => { const R = '#A6192E', RD = '#6E0D1C', RL = '#DB4458', T = '#C69C6D', TL = '#EBD2AC', B = '#7A4422', BL = '#A8683A', BH = '#D39A66', BD = '#4B2611', K = '#1D0B08', W = '#FFFFFF', I = '#DCE8F1', ID = '#A9C0D2', FN = 'Rockwell Extra Bold, Rockwell, serif', FIT = fit(468) + ' font-weight="bold"';
      const NECK = 'M190,430 C162,330 172,220 218,130 C236,92 258,56 284,36 L352,140 C330,190 330,240 356,284 C376,330 372,390 352,430 Z';
      const HEAD = 'M272,116 C278,82 312,66 344,80 C376,94 410,120 440,140 C464,154 470,182 454,196 C440,206 420,200 404,190 C394,186 386,188 380,196 C366,210 340,220 318,214 C288,206 266,160 272,116 Z';
      const JAW = 'M316,196 C342,204 364,212 386,216 C406,218 420,228 416,242 C410,256 388,256 368,248 C344,240 318,226 304,206 Z';
      const EAR = 'M276,104 C258,78 258,46 272,18 C296,36 310,62 308,88 Z', EAR2 = 'M308,84 C306,58 316,36 336,20 C346,44 344,68 334,86 Z';
      const MANE = 'M300,84 C262,50 214,42 162,62 C184,66 200,72 212,84 C166,76 122,90 90,126 C116,120 138,122 154,130 C112,142 78,172 66,216 C88,200 110,194 130,196 C98,220 80,256 84,300 C100,278 118,266 138,262 C120,290 114,324 126,360 C138,334 156,314 184,304 C178,240 220,160 290,124 Z';
      const MAN2 = 'M296,92 C264,68 232,64 204,68 C222,74 232,82 238,94 C196,90 156,106 132,130 C154,126 172,130 184,140 C146,152 114,182 104,206 C124,196 144,196 158,204 C130,224 114,254 112,274 C130,258 148,250 164,250 C152,270 148,294 150,310 C160,300 170,294 182,290 C180,236 218,162 286,122 Z';
      const L1 = 'M262,302 C292,276 326,292 360,288 C400,276 430,250 456,238 C478,232 492,246 496,268 C503,300 501,330 494,360 L460,354 C465,326 464,306 452,294 C420,332 350,374 300,378 C258,380 238,330 262,302 Z', L2 = 'M296,232 C350,230 400,206 440,182 C470,162 498,142 522,144 C548,150 572,192 576,248 L543,252 C540,216 530,198 514,190 C470,232 400,280 320,294 Z';
      const HO1 = 'M456,352 L492,362 L506,400 L450,404 Z', HO2 = 'M544,246 L574,244 L596,278 L548,294 Z';
      const DR = 'M12,470 C-6,430 20,398 54,402 C50,366 92,344 120,366 C128,328 178,318 200,350 C226,330 262,342 272,372 C296,348 340,352 352,384 C378,362 416,372 422,402 C450,378 494,388 500,420 C536,408 566,440 552,476 L548,558 H16 Z';
      const HALT = 'M368,94 L398,112 C388,140 376,168 368,208 L344,216 C346,176 354,134 368,94 Z';
      const ROPE = 'M362,212 C372,258 340,280 352,318 C364,352 400,330 424,342';
      const sil = (c, w) => [NECK, L1, L2, HO1, HO2, DR].map(d => p(d, c, w, c)).join('') + UP([HEAD, JAW, EAR, EAR2, MANE].map(d => p(d, c, w, c)).join(''));
      const UP = x => `<g transform="translate(0 -60)">${x}</g>`;
      const flesh = (d, id, c, l) => p(d, c, 8, K) + clip(id, d, l) + ln(d, K, 8);
      // snow lying on the top of a letter
      const cap = (x, w, k = 0) => { const y = 446, d = `M${x - w / 2 - 5},${y + 8} C${x - w / 2 - 10},${y - 14} ${x - w * .2},${y - 20} ${x},${y - 14 - k} C${x + w * .25},${y - 22} ${x + w / 2 + 10},${y - 12} ${x + w / 2 + 5},${y + 8} C${x + w * .4},${y + 20 + k} ${x + w * .3},${y + 4} ${x + w * .16},${y + 8} C${x + w * .06},${y + 26 - k} ${x - w * .1},${y + 22} ${x - w * .16},${y + 8} C${x - w * .3},${y + 2} ${x - w * .4},${y + 18} ${x - w / 2 - 5},${y + 8} Z`; return p(d, W, 6, K) + ln(`M${x - w * .36},${y + 5} C${x - w * .3},${y} ${x - w * .22},${y + 1} ${x - w * .16},${y + 3} M${x + w * .2},${y + 3} C${x + w * .28},${y} ${x + w * .36},${y + 2} ${x + w * .42},${y + 5}`, ID, 4); };
      return box(-36, -74, 668, 674) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + UP(p(EAR2, BD, 7, K))
        + flesh(L2, 'cgu', BD, p('M290,220 C360,226 440,170 520,136 L560,150 L584,250 L562,250 C558,204 542,176 520,164 C470,184 400,244 300,256 Z', B)) + p(HO2, T, 7, K) + ln('M554,260 L580,256', TL, 6)
        + UP(p(MANE, T, 8, K) + p(MAN2, TL) + ln('M286,104 C226,98 174,140 150,200 M262,118 C214,136 178,180 164,232 M262,86 C232,80 206,84 188,92 M150,160 C132,170 120,184 114,196', '#B27F4C', 6))
        + flesh(NECK, 'cgn', B, p('M180,430 C156,320 184,210 234,120 L276,56 L300,110 C250,180 226,290 246,430 Z', BL) + p('M346,140 C302,210 322,320 326,430 H380 V240 Z', BD) + p('M270,90 C222,160 194,250 200,350 L212,350 C210,260 238,170 284,110 Z', BH) + ln('M284,206 C268,250 268,290 284,326', BD, 7))
        + flesh(L1, 'cga', B, p('M250,300 C300,262 400,286 460,228 L500,240 L508,364 L484,360 C490,310 480,274 462,264 C420,296 350,322 262,330 Z', BL) + ln('M284,302 C340,310 400,286 446,254', BH, 7) + p('M270,382 C340,380 420,330 452,286 L440,280 C400,322 340,346 262,350 Z', BD) + p('M450,328 L510,330 V370 H450 Z', W) + p('M450,328 L476,329 L470,364 H450 Z', ID)) + p(HO1, T, 7, K) + p('M454,384 L500,380 L506,400 L450,404 Z', '#96693C') + ln('M466,368 L486,372', TL, 6) + ln(HO1, K, 7)
        // head
        + UP(p(JAW, BD, 8, K) + p('M330,200 C356,206 388,190 408,194 C424,200 436,202 446,200 C440,212 420,218 404,222 C380,220 350,214 330,200 Z', '#8A1420', 5, K) + p('M384,221 C394,216 404,214 414,214 L412,226 C402,230 392,230 384,228 Z', W, 4, K)
        + p(EAR, B, 7, K) + p('M280,86 C272,68 272,50 276,38 C290,52 298,70 298,86 Z', '#D9A17E', 4, K)
        + flesh(HEAD, 'cgh', B, p('M280,110 C290,84 316,74 344,84 C380,100 412,124 444,146 L430,160 C390,140 350,116 318,112 C300,112 290,120 284,136 Z', BL) + p('M330,72 C372,88 420,122 452,146 L440,158 C406,132 364,104 326,92 Z', W) + p('M276,160 C300,190 340,190 366,176 L380,200 L320,226 L270,190 Z', BD) + p('M412,150 C430,134 462,150 470,180 L450,210 L400,192 C400,176 404,162 412,150 Z', '#5E3018'))
        + p('M438,158 C450,156 458,166 456,176 C446,178 438,170 438,158 Z', K) + ln('M432,160 C432,150 440,146 450,150', BH, 4)
        + p('M390,189 C408,198 428,206 446,201 L442,212 C424,216 406,210 390,201 Z', W, 4, K) + ln('M404,196 V206 M418,201 V211 M432,203 V212', K, 3)
        + p('M318,130 C330,116 350,116 362,130 C352,144 332,146 318,130 Z', W, 5, K) + dot(344, 130, 8.5, K) + dot(347, 127, 2.8, W) + ln('M308,122 C324,106 350,106 370,124', K, 9)
        + ln(ROPE, K, 21) + ln(ROPE, TL, 10) + `<path d="${ROPE}" fill="none" stroke="#A8763F" stroke-width="10" stroke-dasharray="4 9"/>` + p('M418,330 l20,2 l-6,8 l14,6 l-15,3 l2,12 l-18,-9 Z', TL, 5, K)
        + p(HALT, R, 6, K) + ln('M372,108 C362,142 356,176 354,206', RL, 6) + p('M294,190 L304,206 C330,212 350,206 366,196 L364,180 C340,192 316,194 294,190 Z', R, 6, K) + dot(362, 200, 13, T, 6, K) + dot(362, 200, 5, K)
        + p('M286,100 C290,78 316,66 340,78 C330,82 332,90 344,96 C330,96 326,104 332,114 C318,108 308,112 304,124 C298,114 292,108 286,100 Z', TL, 6, K))
        // the drift and the name
        + p(DR, W, 9, K) + clip('cgd', DR, p('M12,480 C10,440 34,424 64,430 C70,392 108,380 134,400 C142,366 182,360 206,386 C236,366 262,384 274,408 C300,384 338,390 352,418 C380,398 410,410 424,432 C452,414 486,424 498,448 C530,440 550,460 552,480 V570 H12 Z', I) + ln('M40,424 C48,416 58,414 66,416 M126,384 C134,366 156,356 176,360 M280,388 C296,372 318,370 332,378 M430,414 C444,402 464,402 476,408', ID, 6)) + ln(DR, K, 9)
        + text(280, 531, 112, K, FN, 'BRONCS', FIT + halo(K, 30)) + text(280, 536, 112, RD, FN, 'BRONCS', FIT + halo(RD, 8)) + text(280, 531, 112, R, FN, 'BRONCS', FIT) + clip('cgt', 'M0,430 H560 V490 H0 Z', text(280, 531, 112, '#C92A41', FN, 'BRONCS', FIT))
        + cap(88, 66) + cap(168, 66, 4) + cap(252, 60) + cap(336, 74, 3) + cap(412, 56) + cap(480, 54, 4); } };

  // ---------- Lima: the sun ----------
  out['lima_incas_1988.png'] = { colors: ['#7A1F2B', '#D9A62E'],
    about: 'These were some of the worst years in Peru\'s history. The Shining Path had been at war with the state since 1980, killing thousands, many of them poor people in the highlands, and it blew up power pylons to leave cities in the dark. The government reported that prices rose 1,722 percent in 1988 alone. The money was called the inti, the Quechua word for the sun, whom the Incas worshipped as a god. It had replaced the sol, the Spanish word for the same thing, in 1985, and in 1991 it was replaced in its turn. The club gave Lima the other inti, a face of hammered gold with the red fringe of the Inca emperors on its forehead and the city\'s name on the band.',
    svg: () => { const M = '#7A1F2B', MD = '#4A0F19', ML = '#A93A47', G = '#D9A62E', GL = '#F6D472', GH = '#FFF0B8', GD = '#A06F14', GX = '#6E460B', K = '#1E0709', W = '#FFFFFF', TQ = '#2FA39A', TL = '#8CE0D4', C = 250;
      const P = (r, a) => [C + r * Math.sin(a * Math.PI / 180), C - r * Math.cos(a * Math.PI / 180)];
      const off = (r, a, x) => { const b = P(r, a), t = a * Math.PI / 180; return [b[0] + x * Math.cos(t), b[1] + x * Math.sin(t)]; };
      const RAY = [[28, 150], [21, 208], [29, 208], [0, 268]];
      const ray = a => poly([...RAY.map(([x, r]) => off(r, a, -x)), ...RAY.map(([x, r]) => off(r, a, x)).reverse()]), half = a => poly([...RAY.map(([x, r]) => off(r, a, x)), off(150, a, 0)]);
      const wav = (a, k = 1) => { const c = r => 9 * Math.sin((r - 150) / 88 * Math.PI * 2), w = r => (18 - (r - 150) * .19) * k, R = Array.from({ length: 14 }, (_, i) => 150 + i * 6.8); return poly([...R.map(r => off(r, a, c(r) - w(r))), ...R.map(r => off(r, a, c(r) + w(r))).reverse()]); };
      const A = Array.from({ length: 12 }, (_, i) => i * 30), A2 = A.map(a => a + 15);
      const FACE = 'M142,150 C170,116 210,104 250,104 C290,104 330,116 358,150 C376,186 380,236 374,284 C366,336 334,372 292,388 C264,396 236,396 208,388 C166,372 134,336 126,284 C120,236 124,186 142,150 Z';
      const mir = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
      const sil = (c, w) => [...A.map(ray), ...A2.map(a => wav(a))].map(d => p(d, c, w, c)).join('') + dot(C, C, 172, c, w, c);
      const step = a => at(...P(156, a), a, p('M-15,11 V3 H-9 V-4 H-3 V-11 H3 V-4 H9 V3 H15 V11 Z', G));
      const BAND = 'M124,152 C200,130 300,130 376,152 L382,214 C300,194 200,194 118,214 Z';
      const BROW = 'M144,226 H226 V250 H208 V242 H168 V250 H144 Z';
      return box(-42, -42, 584, 584) + sil(K, 50) + sil(GH, 32) + sil(K, 13)
        + A2.map(a => p(wav(a), ML, 7, K) + p(wav(a, .35), '#E07A6A')).join('') + A.map(a => p(ray(a), GL, 7, K) + p(half(a), GD) + ln(ray(a), K, 7)).join('')
        + dot(C, C, 174, M, 9, K) + range(20, i => step(i * 18 + 9))
        // ear spools
        + mir(dot(116, 270, 34, G, 8, K) + dot(116, 270, 24, GL) + dot(116, 270, 18, TQ, 5, K) + ln('M104,264 A14,14 0 0,1 122,257', TL, 4) + dot(116, 270, 5, GH))
        // the face
        + p(FACE, G, 9, K) + clip('lmf', FACE, p('M250,100 H400 V400 H250 C300,380 330,330 330,280 C330,230 300,200 250,200 Z', '#C08D20') + p('M124,220 H150 C146,290 170,350 220,392 H160 L118,300 Z', GL) + p('M376,220 H352 C354,290 330,350 280,392 H340 L382,300 Z', GD)
          + range(44, i => `<ellipse cx="${138 + (i * 67) % 226}" cy="${230 + (i * 41) % 156}" rx="8" ry="5" fill="${i % 2 ? GL : GD}" opacity=".35"/>`)
          + p('M130,150 C170,110 330,110 370,150 V100 H130 Z', GL) + [160, 190, 220, 250, 280, 310, 340].map(x => ln(`M${x},100 L${250 + (x - 250) * .95},150`, GX, 5)).join('')) + ln(FACE, K, 9)
        // brows, eyes, nose, mouth
        + mir(p(BROW, GD, 6, K) + ln('M150,231 H220', GH, 4) + p('M152,272 C166,254 204,254 218,272 C204,290 166,290 152,272 Z', GH, 7, K) + dot(187, 272, 12, M, 5, K) + dot(183, 268, 3.5, W) + ln('M158,300 H206 M164,312 H198', GX, 5) + p('M150,318 h22 v12 h12 v12 h-12 v12 h-10 v-12 h-12 Z', GL, 5, GX))
        + p('M236,232 H264 L268,292 H286 V316 H214 V292 H232 Z', GL, 7, K) + p('M252,236 H261 L265,295 H282 V312 H252 Z', GD) + ln('M222,306 h14 M264,306 h14', K, 6)
        + p('M200,332 H300 L292,364 H208 Z', MD, 7, K) + p('M210,338 H290 L288,346 H212 Z', GH) + ln('M226,338 V347 M242,338 V347 M258,338 V347 M274,338 V347', K, 3.5) + p('M214,364 H286 L278,374 H222 Z', GD, 5, K)
        // the fringe and the band with the name
        + range(9, i => { const x = 206 + i * 11; return p(`M${x - 5.5},196 H${x + 5.5} V226 L${x},234 L${x - 5.5},226 Z`, i % 2 ? '#C4283A' : '#E04A55', 3.5, K); })
        + p(BAND, M, 8, K) + clip('lmb', BAND, p('M110,130 H390 V160 C300,140 200,140 110,160 Z', ML) + ln('M118,205 C200,185 300,185 382,205', G, 5) + ln('M122,160 C200,139 300,139 378,160', G, 5)) + ln(BAND, K, 8)
        + '<path id="lmt" d="M110,201 Q250,168 390,201" fill="none"/>' + `<text font-family="Showcard Gothic, Impact" font-size="42" fill="${GH}" text-anchor="middle"${halo(K, 8)}><textPath href="#lmt" startOffset="50%" textLength="168" lengthAdjust="spacingAndGlyphs">LIMA</textPath></text>`; } };

  return out;
};
