// 1994: Guatemala City, San José and Kinshasa redrawn (a quetzal bent into a Q, an ox under a painted yoke, a leopard in
// a suit), alternate marks for Nashville, Singapore and Porto (a rooster with a burning comb, a bumboat's eyes, a dragon
// round the Clérigos Tower) and the All-Star Game in São Paulo (an orelhão). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none', a = 0) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${a ? ` transform="rotate(${a} ${n1(x)} ${n1(y)})"` : ''}/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => el(x, y, r, r, fill, w, stroke);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  // A tapering body along a smooth line through [x, y, half width]: its outline, and points across it at t (0 to 1), v (-1 to 1).
  const tube = (pts, steps = 14) => {
    const P = i => pts[Math.max(0, Math.min(pts.length - 1, i))], S = [];
    const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < steps; j++) S.push([0, 1, 2].map(k => cr(P(i - 1)[k], P(i)[k], P(i + 1)[k], P(i + 2)[k], j / steps)));
    S.push(P(pts.length - 1));
    const N = S.map((s, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
    const xy = (t, v) => { const i = Math.max(0, Math.min(S.length - 1, Math.round(t * (S.length - 1)))), w = Math.max(0, S[i][2]); return [S[i][0] + N[i][0] * w * v, S[i][1] + N[i][1] * w * v]; };
    const line = (v, a = 0, b = 1) => { const o = []; for (let i = Math.round(a * (S.length - 1)); i <= Math.round(b * (S.length - 1)); i++) o.push(xy(i / (S.length - 1), v).map(n1).join(',')); return o; };
    const band = (v0, v1, a = 0, b = 1) => 'M' + line(v0, a, b).concat(line(v1, a, b).reverse()).join(' L') + ' Z';
    return { d: band(-1, 1), xy, band, edge: (v, a, b) => 'M' + line(v, a, b).join(' L') };
  };
  const pt = a => a.map(n1).join(',');

  // ---------- Guatemala City: the quetzal bent into a Q ----------
  out['guatemala_city_quetzales_1994.png'] = { colors: ['#00704A', '#C8102E'],
    about: 'The first mark flew the quetzal small, inside a kite. In 1994 the bird is the whole badge, and his tail is the reason. A male\'s two streamers can grow a meter long, and here they sweep right round him to make a Q, with a loose feather for the stroke. The peoples of old Mexico and Central America prized those feathers, and in some places it was a crime to kill a quetzal: the bird was caught, its plumes were taken and it was let go. Guatemala\'s money is named for it as well. The name is lettered in little blocks, as if woven into a huipil, the blouse of the Maya highlands. In 1994 the country was still in the civil war that had begun in 1960; peace was signed in December 1996.',
    svg: () => { const G = '#00704A', GD = '#00432C', GL = '#2A9A6A', GLL = '#8ADBA8', R = '#C8102E', RD = '#870A1E', RL = '#EE5562', Y = '#F2B632', YD = '#B97A14', K = '#04201A', W = '#FFFFFF', C = '#FFF6DF';
      const tail = tube([[126, 250, 26], [146, 312, 31], [220, 358, 33], [312, 346, 32], [384, 284, 31], [410, 196, 29], [384, 104, 26], [316, 40, 21], [240, 24, 12], [206, 34, 1]]);
      const loose = tube([[282, 236, 1], [312, 270, 14], [360, 322, 21], [416, 372, 20], [466, 388, 12], [498, 372, 1]]);
      const feather = (t, id, n, a0, a1) => p(t.d, G, 9, K) + clip(id, t.d, p(t.band(.25, 1.1), GD) + p(t.band(-1.1, -.45), GL) + range(n, i => { const q = a0 + (a1 - a0) * i / n, f = .055; return ln(`M${pt(t.xy(q, 0))} L${pt(t.xy(Math.min(1, q + f), 1))}`, K, 3.5) + ln(`M${pt(t.xy(q, 0))} L${pt(t.xy(Math.min(1, q + f), -1))}`, i % 2 ? GD : GLL, 3.5); })) + ln(t.edge(0, .02, .97), C, 5) + ln(t.d, K, 9);
      const HEAD = 'M96,118 C84,92 88,64 104,44 L98,10 L126,26 L134,-14 L154,14 L176,-18 L182,18 L212,0 L206,34 L236,32 L216,60 L238,72 L214,90 C224,150 214,200 196,236 L120,240 C84,220 58,190 58,160 C64,140 80,128 96,118 Z';
      const BODY = 'M60,150 C36,200 44,262 92,306 C116,328 150,334 176,318 C206,290 218,220 210,150 Z';
      const WING = 'M208,120 C226,176 222,250 190,322 L176,296 L160,318 L156,282 L136,298 L140,258 L118,266 L132,226 L112,226 C134,200 150,160 160,132 Z';
      const BEAK = 'M104,68 C82,62 52,68 40,92 C38,104 44,110 52,108 C70,116 90,114 106,106 Z';
      const PL = 'M28,412 H472 V430 H490 V476 H472 V494 H28 V476 H10 V430 H28 Z';
      const sil = (c, w) => [tail.d, loose.d, HEAD, BODY, BEAK, PL].map(d => p(d, c, w, c)).join('');
      const F = { Q: ['01110', '11011', '11011', '11011', '11011', '01110', '00011'], U: ['11011', '11011', '11011', '11011', '11011', '11011', '01110'], E: ['11111', '11000', '11000', '11110', '11000', '11000', '11111'], T: ['11111', '11111', '01110', '01110', '01110', '01110', '01110'], Z: ['11111', '00011', '00110', '01110', '01100', '11000', '11111'], A: ['01110', '11011', '11011', '11011', '11111', '11011', '11011'], L: ['11000', '11000', '11000', '11000', '11000', '11000', '11111'], S: ['01111', '11000', '11000', '01110', '00011', '00011', '11110'] };
      const u = 8.1, letters = (f, w) => p([...'QUETZALES'].map((ch, i) => F[ch].map((r, y) => [...r].map((b, x) => b === '1' ? `M${n1(33.7 + i * u * 6 + x * u)},${n1(424.6 + y * u)} h9 v9 h-9 Z` : '').join('')).join('')).join(' '), f, w, f);
      return box(-8, -36, 516, 548) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + feather(tail, 'gu94t', 26, .06, .95) + feather(loose, 'gu94l', 11, .08, .9)
        + p(BODY, R, 9, K) + clip('gu94b', BODY, p('M40,230 C60,300 120,340 190,316 L170,340 H40 Z', RD) + p('M62,180 C52,214 62,244 80,262 C74,236 78,206 88,186 Z', RL)) + ln(BODY, K, 9)
        + p(HEAD, G, 9, K) + clip('gu94h', HEAD, p('M150,-20 H250 V250 H170 C196,180 200,110 180,60 Z', GD) + p('M96,60 C104,40 120,34 142,34 C124,52 116,70 116,92 Z', GL)
          + ln('M108,40 L104,20 M134,34 L136,4 M160,34 L172,2 M186,42 L204,16 M200,62 L226,42', GLL, 5) + ln('M84,150 C92,158 100,158 108,150 M108,170 C116,178 126,178 134,170 M132,146 C140,154 150,154 158,146', GL, 6))
        + p('M58,160 C64,186 90,206 122,200 C140,196 156,186 168,176 L196,240 L120,246 L60,220 Z', R) + ln('M58,160 L72,182 L84,186 L94,200 L108,196 L122,206 L134,192 L150,192 L160,176', K, 8)
        + p(WING, GD, 9, K) + clip('gu94w', WING, p('M208,110 C214,170 206,220 186,262 L150,200 L160,120 Z', G) + ln('M196,130 C196,180 188,230 178,284 M178,140 C176,190 166,230 156,270 M164,150 C158,190 146,220 136,248', GLL, 5)) + ln(WING, K, 9)
        + p(BEAK, Y, 8, K) + p('M50,100 C70,104 88,102 104,96 L105,106 C88,114 68,114 52,108 Z', YD) + ln('M44,97 C66,102 86,100 106,92', K, 5)
        + el(136, 76, 20, 19, Y, 7, K) + dot(133, 78, 11, K) + dot(129, 73, 4, W) + ln('M112,58 C126,50 148,52 162,64', K, 9)
        + p(PL, R, 9, K) + clip('gu94p', PL, p('M0,478 H500 V500 H0 Z', RD) + p('M28,412 H472 V420 H28 Z', RL)) + ln(PL, K, 9) + letters(K, 6) + letters(C, 0); } };

  // ---------- San José: the ox under a painted yoke ----------
  out['san_josé_cafetaleros_1994.png'] = { colors: ['#4B2A1C', '#D9343B'],
    about: 'The coffee that made San José rich left it behind oxen. The carts went down from the Central Valley to the port of Puntarenas, a trip of ten to fifteen days. Early in the 20th century the drivers began to paint them, at first in a pattern for each region, so that you could tell where a driver came from by his wheels, and in Sarchí the painters do the yokes as well. In March 1988 the oxcart was made Costa Rica\'s national symbol of labor. The first crest had the coffee pot; this one has the worker. An oxcart\'s yoke is cut for two, but there was room on the badge for one, and he has helped himself to the load.',
    svg: () => { const B = '#4B2A1C', BD = '#2A150C', BL = '#7C4B31', BLL = '#AD7650', R = '#D9343B', RD = '#97202B', RL = '#F47A78', C = '#FFF1D8', CD = '#E0C79C', H = '#F3E3BF', HD = '#C09C68', Y = '#F2B632', LF = '#3E8E4B', LD = '#235C2E', LL = '#86C979', K = '#170A05', W = '#FFFFFF', PK = '#E7A894', PD = '#B9705E';
      const YK = 'M22,52 C60,26 120,36 152,54 C196,20 304,20 348,54 C380,36 440,26 478,52 C496,84 492,120 468,138 C424,152 384,146 350,134 C310,160 190,160 150,134 C116,146 76,152 32,138 C8,120 4,84 22,52 Z';
      const horn = tube([[186, 198, 27], [128, 200, 25], [74, 170, 21], [44, 112, 16], [44, 46, 10], [66, -6, 1]]);
      const HEAD = 'M158,196 C190,168 310,168 342,196 C358,232 350,268 336,300 C328,336 330,356 330,376 C326,416 290,430 250,430 C210,430 174,416 170,376 C170,356 172,336 164,300 C150,268 142,232 158,196 Z';
      const EAR = 'M166,226 C130,212 84,222 48,256 C76,284 130,284 168,258 Z';
      const MUZ = 'M250,336 C300,334 334,352 332,384 C328,418 290,432 250,432 C210,432 172,418 168,384 C166,352 200,334 250,336 Z';
      const PL = 'M24,450 C160,430 340,430 476,450 L484,522 C340,502 160,502 16,522 Z', TB = 'M154,500 H346 L334,552 H166 Z';
      const sil = (c, w) => [YK, HEAD, MUZ, PL, TB].map(d => p(d, c, w, c)).join('') + both(p(horn.d, c, w, c) + p(EAR, c, w, c)) + SPR.map(q => at(...q, p(LEAF, c, w / q[3], c))).join('') + BER.map(q => dot(...q, c, w, c)).join('');
      const LEAF = 'M0,0 C14,-26 50,-30 78,-6 C52,18 16,20 0,0 Z', SPR = [[112, 392, 188, 1], [128, 372, 244, .8]], BER = [[150, 398, 19], [110, 406, 19], [130, 370, 18]];
      const pet = (x, y, a, s, c, d) => at(x, y, a, s, p('M0,0 C-14,-12 -14,-34 0,-46 C14,-34 14,-12 0,0 Z', c, 4, K) + ln('M0,-10 V-32', d, 4));
      const flower = (x, y, s) => range(8, i => pet(x, y, i * 45, s, i % 2 ? Y : C, i % 2 ? R : '#4AA3C7')) + dot(x, y, 10 * s, R, 4, K);
      const cherry = (x, y, r) => dot(x, y, r, R, 6, K) + el(x - r * .3, y - r * .35, r * .32, r * .22, RL, 0, 'none', -30) + dot(x + r * .45, y + r * .5, 3, RD);
      const leaf = (x, y, a, s) => at(x, y, a, s, p(LEAF, LF, 6.5, K) + p('M4,0 C24,14 50,12 74,-5 C50,-2 24,2 4,0 Z', LD) + ln('M6,0 C28,-6 50,-8 68,-6', LL, 4));
      return box(0, -26, 500, 596) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the yoke
        + p(YK, R, 9, K) + clip('sj94y', YK, p('M0,112 C80,140 120,120 150,112 C190,142 310,142 350,112 C380,120 420,140 500,112 V170 H0 Z', RD) + ln('M34,58 C70,38 118,48 152,68 C196,34 304,34 348,68 C382,48 430,38 466,58', Y, 6) + ln('M34,128 C76,140 116,134 150,122 C190,146 310,146 350,122 C384,134 424,140 466,128', Y, 6)
          + both(ln('M176,92 C150,70 124,80 124,98 C126,112 142,112 144,100', C, 6) + p('M176,92 C166,76 150,74 142,80 C150,92 164,98 176,92 Z', LF, 3.5, K) + dot(204, 88, 7, '#4AA3C7', 3.5, K) + dot(100, 92, 8, C, 3.5, K))) + ln(YK, K, 9) + flower(250, 88, .98)
        // horns, lashed to the yoke
        + both(p(horn.d, H, 9, K) + clip('sj94h', horn.d, p(horn.band(-1.1, -.2), HD) + ln(horn.edge(.45, .1, .8), W, 6) + ln(`M${pt(horn.xy(.3, -1))} L${pt(horn.xy(.32, 1))} M${pt(horn.xy(.38, -1))} L${pt(horn.xy(.4, 1))}`, HD, 5) + p(horn.band(-1.2, 1.2, .82, 1), B)) + ln(horn.d, K, 9)
          + p('M122,120 L146,126 L142,228 L116,224 Z', BLL, 7, K) + ln('M120,146 L144,152 M119,172 L143,178 M118,198 L142,204', BD, 5))
        // ears and head
        + both(p(EAR, B, 9, K) + p('M150,238 C120,232 90,240 68,256 C92,268 126,266 152,252 Z', PK, 5, K) + p('M150,246 C124,246 96,252 74,257 C96,268 126,266 152,252 Z', PD))
        + p(HEAD, B, 9, K) + clip('sj94f', HEAD, both(p('M140,180 H190 C170,220 176,280 196,330 L160,350 Z', BD) + p('M206,196 C190,230 196,280 214,320 L232,320 C222,280 222,230 226,196 Z', BL))
          + p('M250,200 C272,232 274,290 286,344 H214 C226,290 228,232 250,200 Z', C) + p('M250,200 C272,232 274,290 286,344 H262 C258,290 256,240 250,200 Z', CD))
        + p('M196,178 C206,160 294,160 304,178 C310,204 296,206 290,222 C280,212 272,218 266,238 C256,222 246,222 238,234 C230,212 220,212 210,220 C206,204 192,202 196,178 Z', BD, 8, K) + ln('M222,178 C220,190 224,198 228,206 M250,176 C250,190 254,204 258,212 M278,178 C280,188 278,198 280,206', BL, 5)
        // eyes
        + both(p('M174,268 C186,248 214,250 228,276 C212,294 186,290 174,268 Z', '#8A5230', 7, K) + el(203, 271, 14, 14, K) + dot(208, 264, 5, W) + el(196, 279, 5, 3, BLL) + p('M166,256 C186,236 216,240 232,268 L226,276 C208,256 190,252 172,266 Z', K) + ln('M182,292 C194,298 208,298 216,292', K, 5))
        // muzzle
        + p(MUZ, PK, 9, K) + clip('sj94m', MUZ, p('M160,400 C210,420 290,420 340,400 V440 H160 Z', PD) + p('M200,350 C230,342 270,342 300,350 C280,358 220,358 200,350 Z', '#F7CFC0')) + ln(MUZ, K, 9)
        + both(p('M192,374 C196,358 220,358 226,374 C224,384 216,388 212,380 C206,374 200,384 192,374 Z', K)) + ln('M250,384 V400 M196,404 C220,396 280,396 304,404', K, 6)
        // the load
        + ln('M232,404 C180,416 130,404 92,372', K, 15) + ln('M232,404 C180,416 130,404 92,372', LD, 6) + SPR.map(q => leaf(...q)).join('') + BER.map(q => cherry(...q)).join('')
        // the name
        + p(TB, R, 9, K) + clip('sj94t', TB, p('M140,540 H360 V560 H140 Z', RD)) + ln(TB, K, 9) + text(250, 542, 31, C, 'Rockwell, DejaVu Serif, serif', 'SAN JOSÉ', ' font-weight="800"' + fit(142))
        + p(PL, B, 9, K) + clip('sj94p', PL, ln('M30,462 C160,442 340,442 470,462 M24,510 C160,492 340,492 476,510', Y, 4.5)) + ln(PL, K, 9)
        + `<path id="sj94w" d="M34,506 C160,488 340,488 466,506" fill="none"/><text font-family="Bernard MT Condensed, Rockwell, serif" font-size="60" fill="${C}" text-anchor="middle"${halo(K, 9)}><textPath href="#sj94w" startOffset="50%" textLength="410" lengthAdjust="spacingAndGlyphs">CAFETALEROS</textPath></text>`; } };

  // ---------- Kinshasa: the leopard in a suit ----------
  out['leopoldville_leopards_1994.png'] = { colors: ['#007A5E', '#F7D618'],
    about: 'The last crest had to carry the ruling party\'s torch. This one carries a suit. From 1972 Mobutu\'s "authenticity" campaign banned the Western jacket, shirt and tie in Zaire and put men in a tunic called the abacost, from the French for down with the suit. Kinshasa\'s sapeurs, dandies who live for a good label, dressed up anyway, and the singer Papa Wemba made them famous. In 1990, when Mobutu announced the end of the one-party state, he allowed the suit and tie again. The leopard had been a sign of chiefs, then of Mobutu\'s hat; he has given the hat back. The name is the label from his jacket. The promise of democracy was not kept: in 1994 Mobutu was still in power.',
    svg: () => { const G = '#007A5E', GD = '#004536', GL = '#2BA283', GLL = '#8FD9C2', Y = '#F7D618', YD = '#CF9A00', YL = '#FFF08A', F = '#F3A62C', FD = '#C26C14', FL = '#FFD27D', C = '#FFF6DF', CD = '#E2CFA2', K = '#071912', W = '#FFFFFF', BR = '#4A2408', RS = '#C9544C';
      const SH = 'M34,440 C36,356 78,316 138,298 C174,288 196,276 204,256 H296 C304,276 326,288 362,298 C422,316 464,356 466,440 Z';
      const EAR = 'M132,96 C104,72 100,28 128,8 C158,-8 192,14 200,44 Z';
      const HD = 'M250,22 C322,20 366,62 372,122 C388,140 398,158 402,176 C388,180 380,184 376,190 C372,232 330,276 250,280 C170,276 128,232 124,190 C120,184 112,180 98,176 C102,158 112,140 128,122 C134,62 178,20 250,22 Z';
      const LB = 'M30,392 H470 V522 H30 Z';
      const headG = s => `<g transform="rotate(-5 250 160)">${s}</g>`;
      const sil = (c, w) => p(SH, c, w, c) + p(LB, c, w, c) + headG(p(HD, c, w, c) + both(p(EAR, c, w, c)));
      const ros = (x, y, r, a) => at(x, y, a, r / 10, dot(0, 0, 6, FD) + ln('M-9,-3 C-8,-9 -3,-11 1,-10 M7,-8 C11,-4 11,1 9,4 M4,9 C-1,12 -7,9 -9,5', BR, 5));
      const LAP = 'M204,268 L150,292 L128,338 L164,344 L150,364 L236,420 L250,420 L250,372 Z';
      const LENS = 'M140,134 C168,122 214,124 234,136 C238,170 226,198 190,198 C156,198 138,170 140,134 Z';
      const glint = id => clip(id, LENS, p('M150,120 H186 L160,200 H124 Z', GL) + p('M196,120 H206 L180,200 H170 Z', GLL));
      return box(12, -40, 476, 580) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // jacket, shirt, bow tie
        + p(SH, G, 9, K) + clip('ki94s', SH, both(p('M20,330 C70,320 96,380 100,450 H20 Z', GD) + ln('M72,346 C96,322 120,312 142,306', GL, 8)) + range(12, i => ln(`M${10 + i * 44},280 V450`, GL, 2.5, ' opacity=".7"'))) + ln(SH, K, 9)
        + p('M200,258 H300 L330,300 L250,440 L170,300 Z', C, 8, K) + p('M200,258 H300 L306,276 C280,296 220,296 194,276 Z', CD) + ln('M250,340 V420', CD, 5)
        + both(p(LAP, G, 8, K) + clip('ki94l', LAP, p('M196,268 L250,372 V430 L226,414 L190,320 Z', GD) + ln('M156,300 L140,332 L178,338 L164,362', GLL, 4)) + ln(LAP, K, 8))
        + p('M386,352 L430,346 L436,392 H392 Z', GD, 7, K) + p('M382,354 L392,326 L408,344 L420,318 L434,348 Z', Y, 7, K) + ln('M398,340 L402,350 M420,334 L422,346', YD, 4)
        + both(p('M246,310 C214,282 184,278 170,284 C164,306 166,332 176,350 C198,352 226,342 246,320 Z', Y, 8, K) + p('M246,316 C220,322 196,336 172,340 L176,350 C198,352 226,342 246,320 Z', YD) + dot(192, 302, 5.5, G) + dot(188, 326, 5.5, G) + dot(214, 312, 5.5, G)) + p('M232,296 H268 C274,308 274,322 268,334 H232 C226,322 226,308 232,296 Z', Y, 8, K) + dot(250, 315, 5.5, G)
        // head
        + headG(both(p(EAR, F, 9, K) + p('M146,82 C126,62 124,38 138,28 C156,20 174,34 182,50 Z', BR, 5, K) + p('M154,78 C142,64 142,50 150,44 C160,42 168,48 174,56 Z', RS))
          + p(HD, F, 9, K) + clip('ki94h', HD, both(p('M90,90 C140,110 130,220 200,290 L90,290 Z', FD) + p('M124,190 C150,192 168,206 176,226 C186,250 206,268 230,284 L170,284 Z', C)) + p('M228,20 H272 L264,130 H236 Z', FL)
            + both(ros(214, 62, 13, 10) + ros(176, 84, 14, 60) + ros(220, 98, 10, 120) + ros(148, 122, 11, 200) + ln('M104,170 L124,172 M112,150 L128,156', BR, 6)) + ros(250, 42, 9, 0))
          + ln(HD, K, 9)
          // muzzle
          + p('M250,196 C286,182 324,196 326,226 C324,262 286,278 250,280 C214,278 176,262 174,226 C176,196 214,182 250,196 Z', C) + p('M176,236 C190,262 220,268 250,268 C280,268 310,262 324,236 C320,264 286,280 250,280 C214,280 180,264 176,236 Z', CD)
          + p('M214,120 H286 L280,186 L266,204 H234 L220,186 Z', F) + p('M262,120 H286 L280,186 L266,204 L258,200 Z', FD)
          + p('M222,190 C236,182 264,182 278,190 C276,208 262,218 250,222 C238,218 224,208 222,190 Z', '#8A3A32', 7, K) + el(242, 194, 9, 4, '#E08A80')
          + p('M204,240 C220,250 236,246 250,232 C268,250 304,246 318,216 C316,252 290,268 256,264 C232,262 214,254 204,240 Z', '#5A120F', 7, K) + p('M282,243 L292,258 L300,235 Z', W, 4, K) + p('M222,247 L230,256 L236,245 Z', W, 4, K)
          + both(dot(196, 222, 4, BR) + dot(186, 234, 4, BR) + dot(204, 232, 4, BR) + ln('M184,226 C166,223 150,224 136,229 M184,240 C168,241 156,246 146,253', K, 4.5))
          // glasses
          + ln('M108,130 L142,142 M392,130 L358,142', K, 13) + ln('M230,146 C240,138 260,138 270,146', K, 12) + ln('M230,145 C240,137 260,137 270,145', Y, 5)
          + both(p(LENS, GD, 13, K) + p(LENS, GD, 5, Y)) + glint('ki94g') + `<g transform="translate(124 0)">${glint('ki94i')}</g>`
          + both(ln('M142,112 C164,96 200,98 226,116', K, 10)))
        // the label
        + p(LB, K, 9, K) + p('M42,404 H458 V510 H42 Z', G) + p('M42,484 H458 V510 H42 Z', GD) + ln('M52,414 H448 V500 H52 Z', Y, 4) + both(range(3, i => ln(`M28,${418 + i * 34} L46,${430 + i * 34} M46,${418 + i * 34} L28,${430 + i * 34}`, YL, 5)))
        + text(250, 461, 53, Y, 'Broadway, Rockwell, serif', 'LEOPARDS', fit(360) + halo(K, 7)) + text(250, 491, 26, C, 'Broadway, Rockwell, serif', 'KINSHASA', fit(176)); } };

  // ---------- Nashville alternate: the rooster with a burning comb ----------
  out['nashville_sounds_alt_1994.png'] = { colors: ['#DD052B', '#19235F'],
    about: 'A cap insignia with the loudest singer in the yard. Nashville\'s own dish is hot chicken, fried and painted with cayenne. The story told of it is that Thornton Prince, a man about town, came home too late one night, and his lady put a fistful of pepper on his chicken to pay him back. He liked it, and he and his brothers opened a place to sell it, in the 1930s or in 1945, depending on who tells it. His great-niece André Prince Jeffries took over in 1980 and named it Prince\'s Hot Chicken Shack.',
    svg: () => { const R = '#DD052B', RD = '#93001E', RL = '#FF5B6B', N = '#19235F', ND = '#0C1233', NL = '#3E52B0', NLL = '#8EA0EA', Y = '#FFC22E', YD = '#D4850F', YL = '#FFE58C', O = '#FF7A1F', K = '#070B22', W = '#FFFFFF';
      const NECK = 'M176,150 C112,196 66,284 34,408 L74,392 L70,452 L118,420 L128,486 L176,438 L202,500 L240,442 L276,488 L300,430 L344,462 L352,404 L398,418 C366,356 344,290 346,216 Z';
      const TIER = 'M176,150 C136,182 104,240 84,316 L122,304 L128,360 L168,326 L188,382 L224,336 L250,388 L278,336 L316,372 L330,322 L366,340 C350,300 344,260 346,216 Z';
      const HEAD = 'M176,150 C186,96 236,68 292,82 C326,92 350,116 352,150 C354,196 346,226 330,250 C290,276 220,262 192,226 C176,204 170,176 176,150 Z';
      const COMB = 'M330,108 C348,84 344,52 318,30 C320,50 312,62 300,66 C306,30 292,-6 250,-28 C258,2 250,24 232,40 C226,14 204,-6 172,-10 C188,12 190,36 180,56 C164,42 142,38 118,44 C142,58 152,76 150,98 C134,92 114,94 98,106 C124,112 140,128 146,152 C152,170 164,184 182,188 C184,140 214,106 262,102 C288,100 312,104 330,108 Z';
      const UP = 'M318,98 C352,76 402,50 452,34 C440,84 408,132 350,162 C332,150 318,124 318,98 Z', LOW = 'M338,196 C372,194 404,182 428,160 C432,196 404,232 344,238 Z';
      const MOUTH = 'M344,130 C372,126 396,106 418,88 L416,176 C392,206 362,214 338,210 Z';
      const WAT = 'M330,226 C360,236 376,270 366,310 C358,336 328,338 318,310 C310,284 306,256 312,234 Z';
      const sil = (c, w) => [NECK, HEAD, COMB, UP, LOW, MOUTH, WAT].map(d => p(d, c, w, c)).join('');
      return box(14, -50, 460, 572) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(NECK, N, 9, K) + clip('na94n', NECK, p('M20,420 C60,300 110,210 190,160 L210,210 C150,280 120,380 110,500 H20 Z', NL) + p('M300,220 H420 V480 H270 C300,400 300,300 300,220 Z', ND)
          + ln('M150,216 C110,280 86,340 74,392 M184,246 C150,310 126,370 118,420 M216,262 C194,330 180,390 176,438 M250,270 C240,340 238,400 240,442 M286,266 C290,330 296,390 300,430 M320,250 C326,310 340,370 352,404', K, 8)
          + ln('M134,256 C112,300 94,350 86,376 M170,290 C152,340 140,380 134,412 M208,306 C196,350 192,390 190,420', NLL, 6) + ln('M262,300 C260,350 262,390 266,424 M302,290 C306,340 316,380 324,406', NL, 6)) + ln(NECK, K, 9)
        + p(TIER, N, 9, K) + clip('na94t', TIER, p('M150,140 L230,250 C190,280 170,330 160,390 H60 Z', NL) + p('M300,220 H380 V400 H290 Z', ND) + ln('M160,204 C140,236 124,270 114,304 M194,244 C174,276 164,306 158,336 M232,264 C220,296 214,324 212,350 M272,268 C268,300 268,326 270,350 M310,256 C314,286 320,312 328,336', NLL, 6)) + ln(TIER, K, 9)
        // the burning comb
        + p(COMB, R, 9, K) + clip('na94c', COMB, p('M332,112 C334,90 330,70 322,54 C322,74 306,86 290,84 C292,50 284,24 268,6 C270,34 254,58 232,68 C222,46 212,30 200,20 C206,46 198,74 182,84 C172,72 158,62 146,60 C160,76 166,98 162,118 C150,112 134,108 122,108 C142,120 154,140 162,164 L186,190 C190,140 220,110 262,104 Z', O)
          + p('M300,106 C308,98 312,92 312,86 C300,98 284,100 272,98 C276,74 272,54 264,40 C262,66 246,84 226,92 C218,80 214,70 210,60 C212,84 204,100 188,106 C180,100 174,96 170,94 C176,112 176,130 174,150 L186,180 C190,140 220,110 262,104 Z', Y)
          + p('M268,104 C270,92 268,82 264,74 C258,92 244,102 228,108 C218,104 214,100 212,96 C210,112 200,124 188,130 L186,170 C192,136 226,108 268,104 Z', YL)) + ln(COMB, K, 9)
        // mouth, beak
        + p(MOUTH, '#4A0010', 7, K) + p('M344,200 C356,170 384,150 414,148 C414,172 384,206 344,212 Z', RL, 6, K)
        + p(HEAD, R, 9, K) + clip('na94h', HEAD, p('M170,140 C190,200 240,240 340,236 V280 H170 Z', RD) + ln('M214,112 C236,96 264,92 288,98', RL, 8) + range(9, i => dot(206 + i * 13, 214 + (i % 2) * 14 + i * 1.5, 4, RL))) + ln(HEAD, K, 9)
        + p(WAT, R, 9, K) + clip('na94w', WAT, p('M344,230 C360,260 360,300 340,330 H380 V230 Z', RD) + ln('M326,254 C322,274 324,290 328,302', RL, 7)) + p('M212,186 C198,190 190,212 200,230 C214,240 230,228 230,210 C230,194 224,184 212,186 Z', W, 7, K)
        + p(UP, Y, 9, K) + clip('na94u', UP, p('M318,140 C370,130 420,80 456,30 V170 H318 Z', YD) + ln('M334,98 C366,80 400,62 428,54', YL, 7)) + ln(UP, K, 9) + ln('M352,100 L364,96', K, 7)
        + p(LOW, Y, 9, K) + clip('na94l', LOW, p('M330,220 C370,220 410,200 434,170 V250 H330 Z', YD)) + ln(LOW, K, 9)
        // eye
        + dot(272, 152, 27, W, 7, K) + dot(276, 150, 17, YD) + dot(278, 148, 11, K) + dot(282, 143, 4, W) + p('M228,148 C236,118 272,108 306,124 L312,140 C288,128 256,130 240,152 Z', K); } };

  // ---------- Singapore alternate: the bumboat's eyes ----------
  out['singapore_merlions_alt_1994.png'] = { colors: ['#560F73', '#111111', '#F2B632', '#FFFFFF'],
    about: 'A cap insignia that looks back at you: a bumboat, bow on, with the eyes that were painted on it so that it could see danger ahead. Lighters like this, called twakow, first came to the Singapore River in the second half of the 19th century and carried cargo between the ships and the warehouses along the banks. Some 800 lighters were moved out to Pasir Panjang by September 1983 as the river was cleaned, and the clean-up was declared complete in 1987. Some of the boats stayed in work, carrying tourists up and down the river. The hull is in the club\'s purple and gold.',
    svg: () => { const P = '#560F73', PD = '#300342', PL = '#8238A6', PLL = '#C493DF', Y = '#F2B632', YD = '#B67C12', YL = '#FFE08A', K = '#111111', W = '#FFFFFF', S = '#D9CCE4', SD = '#A98FBD';
      const HULL = 'M250,96 C300,130 396,138 482,96 C492,200 452,310 372,384 C336,414 292,436 250,446 C208,436 164,414 128,384 C48,310 8,200 18,96 C104,138 200,130 250,96 Z';
      const STEM = 'M226,24 C238,14 262,14 274,24 L278,120 L268,470 H232 L222,120 Z';
      const ROOF = 'M92,124 C92,40 170,2 250,2 C330,2 408,40 408,124 Z';
      const WAVE = 'M250,398 C226,424 196,432 168,424 C178,410 176,394 162,386 C140,378 116,388 108,408 C88,392 60,396 46,416 C64,414 74,422 78,434 C60,436 44,446 36,462 C90,500 170,512 250,512 C330,512 410,500 464,462 C456,446 440,436 422,434 C426,422 436,414 454,416 C440,396 412,392 392,408 C384,388 360,378 338,386 C324,394 322,410 332,424 C304,432 274,424 250,398 Z';
      const sil = (c, w) => [HULL, STEM, ROOF, WAVE].map(d => p(d, c, w, c)).join('');
      const plank = k => `M250,${n1(96 + k)} C${n1(200)},${n1(130 + k)} 104,${n1(138 + k)} 0,${n1(84 + k * .82)}`;
      const eye = `<g transform="rotate(12 146 230)">` + el(146, 230, 82, 66, Y, 9, K) + el(146, 233, 80, 62, YD) + el(146, 228, 79, 61, Y) + p('M72,230 C92,180 196,176 222,236 C196,284 96,284 72,230 Z', W, 8, K) + clip('si94e', 'M72,230 C92,180 196,176 222,236 C196,284 96,284 72,230 Z', p('M60,250 C100,290 200,290 230,244 V300 H60 Z', S)) + dot(158, 231, 34, P, 7, K) + dot(158, 231, 25, PL) + dot(158, 233, 17, K) + dot(170, 218, 9, W) + dot(148, 244, 4.5, PLL) + '</g>';
      return box(-8, -16, 516, 546) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the awning
        + p(ROOF, Y, 9, K) + clip('si94r', ROOF, p('M90,130 C96,60 160,20 250,20 C340,20 404,60 410,130 V40 L250,0 L90,40 Z', YL) + p('M118,130 C124,66 180,40 250,40 C320,40 376,66 382,130 Z', PD) + ln('M106,130 C110,56 170,28 250,28 C330,28 390,56 394,130', YD, 5) + both(ln('M130,60 L142,76 M170,28 L178,48 M212,12 L216,34 M104,92 L120,102', K, 5))) + ln(ROOF, K, 9)
        // hull
        + p(HULL, P, 9, K) + clip('si94h', HULL, both(p('M0,200 C40,330 130,420 250,450 V460 H0 Z', PD) + p('M250,96 C200,130 104,138 0,84 V140 C104,180 200,170 250,136 Z', Y) + p('M250,96 C200,130 104,138 0,84 V98 C104,150 200,142 250,108 Z', YL) + ln(plank(40), K, 8) + ln(plank(64), PL, 8) + ln(plank(210), PL, 5) + ln(plank(250), K, 5) + ln(plank(256), PL, 4) + ln('M214,166 C206,260 216,360 232,440', PD, 10)
          + ln('M30,96 V126 M74,112 V142 M120,120 V150 M166,121 V151 M208,114 V144', YD, 6))) + ln(HULL, K, 9)
        + both(eye)
        // stem post
        + p(STEM, K, 9, K) + p('M232,30 C242,24 258,24 268,30 L271,120 L262,440 H238 L229,120 Z', PL) + p('M250,26 C258,26 264,28 268,30 L271,120 L262,440 H250 Z', P) + p('M229,92 H271 V126 H229 Z', Y, 7, K) + ln('M234,100 H266', YL, 5) + p('M230,40 H270 V56 H230 Z', Y, 6, K) + ln('M240,140 L243,380', PLL, 5)
        // bow wave
        + p(WAVE, W, 9, K) + clip('si94w', WAVE, both(p('M250,426 C220,452 180,460 140,450 C110,446 90,456 60,470 L60,520 H250 Z', S) + p('M250,466 C210,484 150,482 90,476 L100,520 H250 Z', SD) + ln('M160,404 C150,396 134,400 130,412 M82,418 C76,410 66,408 58,412', SD, 6))) + ln(WAVE, K, 9); } };

  // ---------- Porto alternate: the dragon on the Clérigos Tower ----------
  out['porto_dragões_alt_1994.png'] = { colors: ['#32939C', '#000000'],
    about: 'A cap insignia: the Clérigos Tower stands up straight for the stem of a P, and the dragon climbs it for the rest. Nicolau Nasoni designed the tower, the bell tower of the church beside it. It was finished in July 1763, more than 75 meters high, and it can be seen from all over the city. The dragon is the one from Porto\'s old coat of arms, which has been the club\'s from the beginning.',
    svg: () => { const T = '#32939C', TD = '#195A62', TL = '#6CC6CB', TLL = '#C6ECEC', K = '#000000', W = '#FFFFFF', S = '#EDF1F1', SM = '#C3CFD1', SD = '#8A9CA0', Y = '#F2B632', RD = '#B4232C';
      const drg = tube([[44, 292, 1], [48, 346, 11], [92, 392, 18], [168, 392, 25], [262, 352, 31], [352, 312, 35], [418, 238, 37], [416, 146, 36], [350, 82, 34], [264, 64, 32], [186, 88, 31], [132, 120, 30]]);
      const TOW = 'M160,-46 L172,14 C188,22 194,40 194,58 L206,66 V82 H200 V226 H212 V242 H206 V404 H220 V424 L228,500 H92 L100,424 V404 H114 V242 H108 V226 H120 V82 H114 V66 L126,58 C126,40 132,22 148,14 Z';
      const HEAD = 'M176,92 C172,58 148,44 122,50 C96,56 70,76 44,88 C24,98 8,112 6,128 C10,140 24,142 38,138 L30,160 L52,146 L66,152 C50,170 30,176 16,174 C30,196 66,200 98,184 C134,180 172,160 182,130 Z';
      const HORN = 'M140,58 C146,28 176,10 214,16 C190,30 180,48 182,76 Z', HORN2 = 'M166,130 C184,150 214,160 240,150 C230,126 210,108 182,102 Z';
      const spines = f => range(17, i => { const t = .3 + i * .036; return f(`M${pt(drg.xy(t, .9))} L${pt(drg.xy(t + .008, 1.62))} L${pt(drg.xy(t + .034, .9))} Z`); });
      const DART = 'M44,304 L12,296 L38,244 L74,290 Z', CROSS = 'M160,-68 V-40 M150,-58 H170';
      const sil = (c, w) => [TOW, drg.d, HEAD, HORN, HORN2, DART].map(d => p(d, c, w, c)).join('') + spines(d => p(d, c, w, c)) + ln(CROSS, c, w);
      const arch = (x, y, w, h) => p(`M${x - w},${y} V${y - h} C${x - w},${y - h - w * 1.4} ${x + w},${y - h - w * 1.4} ${x + w},${y - h} V${y} Z`, K) + ln(`M${x - w - 5},${y} V${y - h} C${x - w - 5},${y - h - w * 1.4 - 7} ${x + w + 5},${y - h - w * 1.4 - 7} ${x + w + 5},${y - h} V${y}`, SD, 5);
      return box(-22, -96, 528, 624) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the tower
        + ln(CROSS, K, 13) + ln(CROSS, Y, 5)
        + p(TOW, S, 9, K) + clip('po94t', TOW, p('M172,-50 H240 V510 H180 V60 Z', SM) + p('M198,60 H240 V510 H214 L200,420 V60 Z', SD) + p('M160,-46 L190,20 H130 Z', T) + p('M160,-46 L190,20 H164 Z', TD)
          + ln('M126,58 H194 M114,82 H206 M108,226 H212 M108,242 H212 M100,404 H220 M100,424 H220', K, 6) + range(9, i => ln(`M${118 + i * 11},229 V240 M${118 + i * 11},69 V80`, SD, 4)) + ln('M130,92 V218 M130,252 V396 M112,434 L106,490', W, 5) + arch(162, 218, 17, 46) + arch(160, 366, 16, 36) + arch(160, 492, 17, 26) + dot(160, 274, 19, W, 6, K) + ln('M160,262 V274 L169,280', K, 5) + ln('M160,26 V50', SD, 9)) + ln(TOW, K, 9)
        // the dragon
        + p(DART, TL, 9, K) + ln('M40,290 L40,262', TD, 6) + spines(d => p(d, TL, 7, K)) + p(drg.d, T, 9, K) + clip('po94d', drg.d, p(drg.band(-1.2, -.3), TLL) + p(drg.band(-.42, -.24), TD) + p(drg.band(.62, 1.1), TL)
          + range(34, i => ln(`M${pt(drg.xy(.12 + i * .026, -.36))} L${pt(drg.xy(.125 + i * .026, -1.1))}`, T, 4)) + range(26, i => range(2, j => { const t = .2 + i * .03 + j * .015, v = 0 + j * .34; return ln(`M${pt(drg.xy(t, v - .16))} L${pt(drg.xy(t + .012, v))} L${pt(drg.xy(t, v + .16))}`, TD, 4.5); }))) + ln(drg.d, K, 9)
        // head
        + p(HORN2, S, 8, K) + p('M172,126 C190,142 214,150 234,148 C214,136 200,122 184,110 Z', SD) + p(HORN, S, 9, K) + p('M168,54 C172,38 184,26 204,19 C188,32 180,48 181,70 Z', SD)
        + p(HEAD, T, 9, K) + clip('po94h', HEAD, p('M190,96 C160,120 130,148 100,156 C70,176 40,176 10,172 V210 H190 Z', TD) + ln('M112,62 C86,72 62,88 38,100', TL, 9) + p('M16,176 C50,182 90,170 120,158 L110,196 H20 Z', TLL)) + ln(HEAD, K, 9)
        + p('M38,138 C62,132 84,130 104,136 C94,146 82,152 66,152 Z', RD, 6, K) + p('M64,133 L70,146 L80,131 Z M88,131 L92,142 L100,135 Z', W, 3, K) + el(27, 114, 6, 4, K, 0, 'none', -30)
        + p('M90,90 C102,78 124,78 134,92 C122,104 102,104 90,90 Z', Y, 6, K) + el(114, 91, 4, 9, K) + p('M82,86 C100,66 128,68 146,90 L134,92 C120,80 104,80 90,90 Z', K); } };

  // ---------- The All-Star Game: São Paulo's orelhão ----------
  out['allstar_1994.png'] = { colors: ['#F47B20', '#1C4E9C', '#C8202F', '#FFF3D6'],
    about: 'São Paulo hosts the 1994 All-Star Game, the Jogo das Estrelas, and you can call home about it from any corner. The orelhão, the big ear, is the telephone hood that the architect Chu Ming Silveira, born in Shanghai, designed for the Brazilian telephone company at the start of the 1970s. It is an egg of fiberglass, light and strong and right for the climate. The first ones were tried in São Paulo, and in January 1972, for its birthday, the city got 170 of them. They were orange and blue, the telephone was red, and before long they were on corners all over Brazil. In 1992 a card began to take the place of the token. The star is on the keypad, bottom left, where telephones keep it.',
    svg: () => { const O = '#F47B20', OD = '#BE4C0C', OL = '#FFAE5C', OLL = '#FFD9A6', B = '#1C4E9C', BD = '#0E2C63', BL = '#5B93E0', R = '#C8202F', RD = '#841019', RL = '#F0626B', C = '#FFF3D6', CD = '#DCC59A', Y = '#FFC933', K = '#161028', W = '#FFFFFF', M = '#AEB8C6';
      const EGG = 'M250,-8 C384,-8 466,96 466,214 C466,300 432,364 392,398 H108 C68,364 34,300 34,214 C34,96 116,-8 250,-8 Z';
      const IN = 'M250,64 C340,64 396,138 396,224 C396,300 374,360 346,404 H154 C126,360 104,300 104,224 C104,138 160,64 250,64 Z';
      const SGN = 'M20,386 H480 C492,386 498,394 496,404 L482,520 C480,530 474,534 464,534 H36 C26,534 20,530 18,520 L4,404 C2,394 8,386 20,386 Z';
      const PH = 'M182,146 H318 C328,146 334,152 334,162 V400 H166 V162 C166,152 172,146 182,146 Z';
      const HS = 'M122,168 C122,146 134,136 152,136 H184 C198,136 204,146 204,158 V180 C204,192 196,198 184,198 H176 V312 H184 C196,312 204,318 204,330 V352 C204,364 198,374 184,374 H152 C134,374 122,364 122,342 Z';
      const sil = (c, w) => [EGG, SGN].map(d => p(d, c, w, c)).join('');
      const STAR = (x, y, r) => p('M' + Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .46 : r, a = -Math.PI / 2 + i * Math.PI / 5; return n1(x + q * Math.cos(a)) + ',' + n1(y + q * Math.sin(a)); }).join(' L') + ' Z', Y, 5, K);
      return box(-18, -28, 536, 582) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the shell
        + p(EGG, O, 10, K) + clip('as94e', EGG, p('M330,-20 C440,60 440,300 380,420 H500 V-20 Z', OD) + p('M250,2 C130,2 48,100 48,214 C48,280 62,330 88,370 C74,320 76,240 90,190 C116,100 190,50 290,34 C340,26 360,20 370,22 C340,8 300,2 250,2 Z', OL) + ln('M78,170 C98,100 146,54 206,36', OLL, 11) + ln('M232,30 L250,28', OLL, 11)) + ln(EGG, K, 10)
        + p('M250,44 C354,44 416,130 416,222 C416,300 394,364 366,410 H134 C106,364 84,300 84,222 C84,130 146,44 250,44 Z', OLL, 8, K) + p('M250,48 C352,48 412,132 412,222 C412,300 390,362 362,406 H340 C380,350 398,290 398,222 C398,140 340,62 250,58 Z', OL)
        + p(IN, B, 8, K) + clip('as94i', IN, p('M250,60 C160,60 100,138 100,224 C100,300 126,370 160,410 H190 C150,350 134,290 140,224 C148,140 200,100 280,90 C330,86 370,110 390,150 V60 Z', BD) + ln('M382,250 C378,300 366,340 350,376', BL, 8) + ln('M370,176 C376,190 380,204 382,220', BL, 8))
        // the telephone
        + p(PH, R, 9, K) + clip('as94p', PH, p('M306,140 H340 V410 H306 Z', RD) + p('M160,146 H340 V156 H160 Z', RL)) + ln(PH, K, 9)
        + p('M220,166 H312 V200 H220 Z', BD, 7, K) + ln('M230,176 H262', BL, 6) + p('M296,214 H314 V222 H296 Z', K) + ln('M224,218 H280', RD, 8)
        + p('M216,234 H318 V378 H216 Z', C, 7, K) + p('M308,238 H315 V375 H308 Z', CD)
        + range(12, i => { const x = 235 + (i % 3) * 31, y = 252 + Math.floor(i / 3) * 34; return i === 9 ? '' : `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="5" fill="${W}" stroke="${K}" stroke-width="4.5"/><rect x="${x - 8}" y="${y + 3}" width="16" height="5" rx="2" fill="${M}"/>`; }) + STAR(236, 354, 24)
        // handset and cord
        + ln('M154,370 C146,404 170,398 184,384', K, 15) + ln('M154,370 C146,404 170,398 184,384', M, 6)
        + p(HS, K, 9, K) + p('M130,168 C130,152 140,144 154,144 H160 V366 H154 C140,366 130,358 130,342 Z', '#4A4468') + ln('M140,176 V334', '#8C86AE', 6) + p('M176,150 H188 C194,150 197,154 197,160 V178 C197,186 192,190 186,190 H176 Z', '#4A4468') + p('M176,320 H188 C194,320 197,326 197,332 V350 C197,358 192,362 186,362 H176 Z', '#4A4468')
        // the sign
        + p(SGN, B, 10, K) + clip('as94s', SGN, p('M0,494 H500 V540 H0 Z', BD) + p('M0,386 H500 V396 H0 Z', BL)) + ln(SGN, K, 10)
        + text(250, 422, 28, Y, "'Bauhaus 93', 'Berlin Sans FB', sans-serif", 'JOGO DAS', fit(150)) + text(250, 484, 72, C, "'Bauhaus 93', 'Berlin Sans FB', sans-serif", 'ESTRELAS', fit(410) + halo(K, 8)) + text(250, 519, 30, OL, "'Berlin Sans FB', sans-serif", 'SÃO PAULO 1994', ' font-weight="700"' + fit(262)); } };

  return out;
};
