// The World Baseball Classic of 1996 in Monterrey, and the 2010 All-Star Game in Brooklyn. `data-edge` marks what the
// renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const rad = a => a * Math.PI / 180;
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // points along a smooth curve through the given ones
  const curve = (pts, k = 14) => { const o = [], q = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } return o.concat([pts[pts.length - 1]]); };
  // a trunk, arm, branch or horn: a tube of changing width along a curve; at(t, off) is a point on or beside its middle
  const tube = (pts, w) => { const c = curve(pts), N = c.length - 1, W = t => { const x = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
    const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const at = (t, off = 0) => { const i = Math.round(t * N), n = nor(i), r = W(i / N) / 2; return [c[i][0] + n[0] * off * r, c[i][1] + n[1] * off * r]; };
    const T = c.map((_, i) => i / N), r = w[w.length - 1] / 2;
    const d = 'M' + T.map(t => P(at(t, 1))).join(' L') + ` A${n1(r)},${n1(r)} 0 0 0 ${P(at(1, -1))} L` + T.slice().reverse().map(t => P(at(t, -1))).join(' L') + ' Z';
    const side = (off, a = 0, b = 1) => 'M' + T.filter(t => t >= a && t <= b).map(t => P(at(t, off))).join(' L');
    const rib = (t, a, b, bow = .02) => `M${P(at(t, a))} Q${P(at(Math.min(1, t + bow), (a + b) / 2))} ${P(at(t, b))}`;
    return { d, at, side, rib }; };
  // ---------- the 1996 Classic, Monterrey: the kid in the norteño hat ----------
  out['classic_1996.png'] = { colors: ['#C8202F', '#0F7A45', '#A8622E', '#F3DFB0'],
    about: "Monterrey held the Classic in March 1996, on the vote of 1990, the year the city turned 400: Diego de Montemayor founded it on September 20, 1596. The host is a kid goat. Goats have been herded in the dry country of Nuevo León since colonial times, and cabrito, roasted slowly on a stake over mesquite coals, is the dish the city is known for. This one has every reason to stay in the game. He wears the straw hat of the norteño bands, with his horns through the brim, and a red paliacate with the name of the tournament on it, the Clásico Mundial de Béisbol, hemmed with the stitches of a baseball.",
    svg: () => { const K = '#1A0F14', W = '#FFFFFF', C = '#FFF6E0', B = '#A8622E', BL = '#CF8A4C', BH = '#EDB67E', BD = '#74391A', BX = '#4E2412', S = '#F3DFB0', SL = '#FFF3D2', SD = '#CFA962', SX = '#9C7436', R = '#C8202F', RL = '#EC5A52', RD = '#8A0F22', G = '#0F7A45', GL = '#2FA768', GD = '#07502B', Y = '#F6B72E', YL = '#FFE08A', PK = '#E9A49A', HN = '#6B5A4E', HL = '#A8958A', FN = 'Showcard Gothic, Arial Black, sans-serif';
      const CROWN = 'M132,86 C132,20 138,-46 160,-78 C176,-100 206,-98 224,-84 Q250,-66 276,-84 C294,-98 324,-100 340,-78 C362,-46 368,20 368,86 Z';
      const BRIM = 'M250,152 C176,152 96,134 40,96 C2,70 -34,34 -58,-6 C-70,-28 -46,-42 -28,-26 C16,16 70,52 128,66 Q250,92 372,66 C430,52 484,16 528,-26 C546,-42 570,-28 558,-6 C534,34 498,70 460,96 C404,134 324,152 250,152 Z';
      const FACE = 'M146,112 C138,160 150,206 170,246 C182,274 184,304 192,330 C202,362 226,376 250,376 C274,376 298,362 308,330 C316,304 318,274 330,246 C350,206 362,160 354,112 Z';
      const EAR = 'M162,164 C120,146 60,148 14,176 C-22,198 -40,232 -34,252 C-26,272 12,268 50,258 C100,246 146,232 172,206 Z';
      const SC = 'M14,318 C90,350 170,364 250,364 C330,364 410,350 486,318 C520,308 542,326 534,358 C520,416 486,466 432,512 C376,560 308,598 250,652 C192,598 124,560 68,512 C14,466 -20,416 -34,358 C-42,326 -20,308 14,318 Z';
      const SI = 'M12,340 C90,372 170,383 250,383 C330,383 410,372 488,340 C508,334 516,346 511,364 C498,412 466,456 416,497 C362,542 300,578 250,625 C200,578 138,542 84,497 C34,456 2,412 -11,364 C-16,346 -8,334 12,340 Z';
      const horn = tube([[112, 92], [104, 40], [84, -14], [44, -56]], [56, 48, 34, 9]);
      const NECK = 'M160,232 L148,400 H352 L340,232 Z';
      const TUFT = 'M212,360 C214,396 228,414 250,436 C272,414 286,396 288,360 Z';
      const all = (c, w) => mir(p(EAR, c, w, c) + p(horn.d, c, w, c)) + [CROWN, BRIM, FACE, NECK, SC].map(d => p(d, c, w, c)).join('');
      const word = (y, z, w, t, f, e = '') => text(250, y, z, f, FN, t, fit(w) + e);
      const words = (f, e = '', dy = 0) => word(469 + dy, 60, 428, 'CLÁSICO MUNDIAL', f, e) + word(533 + dy, 58, 282, 'DE BÉISBOL', f, e);
      // the baseball stitches along the two lower hems
      const HEM = curve([[-2, 384], [34, 440], [90, 492], [160, 546], [236, 608]], 10);
      const stitch = range(9, i => { const [x, y] = HEM[Math.round(3 + i * 4)]; return ln(`M${n1(x - 9)},${n1(y + 1)} L${n1(x + 6)},${n1(y - 7)} L${n1(x + 8)},${n1(y + 10)}`, C, 4.5); });
      const pais = (x, y, s, r) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p('M0,-22 C16,-18 20,4 8,16 C-4,26 -20,16 -18,2 C-16,-8 -4,-8 -4,0 C-4,-8 4,-14 0,-22 Z', C) + dot(-2, 8, 5, R));
      return `<defs>${lin('cxh', [[0, SL], [.55, S], [1, SD]])}${lin('cxf', [[0, BD], [.3, B], [1, BL]])}${lin('cxw', [[0, W], [.5, C], [1, YL]])}<path id="cxm" d="M126,55 Q250,80 374,55"/></defs>` + box(-88, -118, 676, 800) + all(K, 50) + all(W, 32) + all(K, 13)
        // ears
        + mir(p(EAR, B, 9, K) + clip('cxe', EAR, ln('M170,158 C120,140 60,146 14,174 C-14,192 -30,222 -30,244', BL, 16) + p('M156,192 C110,178 58,186 26,208 C6,222 -8,238 -4,246 C10,254 46,248 74,240 C110,230 144,216 160,204 Z', PK, 5, BD) + ln('M134,200 C96,198 58,206 24,226', '#C9746C', 6)))
        // the neck and the neckerchief
        + p(NECK, BD, 9, K) + mir(ln('M166,280 L160,356 M178,320 L176,360', B, 7))
        + p(SC, R, 9, K) + clip('cxs', SC, ln('M-34,358 C-20,416 14,466 68,512 C124,560 192,598 250,652', RL, 14) + ln('M534,358 C520,416 486,466 432,512 C376,560 308,598 250,652', RD, 20)) + p(SI, 'none', 4, C) + clip('cxt', SI, p('M-20,320 H520 L510,404 Q250,438 -10,404 Z', RD, 0, 'none', ' opacity=".55"') + mir(pais(36, 384, 1, -20) + pais(96, 398, .8, 24) + pais(150, 402, .6, -10)))
        + mir(stitch)
        // the head
        + p(TUFT, SL, 8, K) + ln('M236,392 L246,418 M262,392 L255,416', SD, 5)
        + p(FACE, 'url(#cxf)', 9, K) + clip('cxg', FACE, p('M250,90 C214,120 222,200 206,262 C196,300 190,330 196,372 H304 C310,330 304,300 294,262 C278,200 286,120 250,90 Z', C) + ln('M292,256 C304,300 310,330 304,372', SD, 14, ' opacity=".7"') + mir(ln('M152,160 C156,206 176,240 184,282', BH, 7)) + p('M130,90 H370 V150 Q250,186 130,150 Z', BX, 0, 'none', ' opacity=".6"'))
        // eyes with the goat's level pupils, the nose and the smile
        + mir(p('M154,204 C164,176 200,172 220,206 C204,226 172,230 154,204 Z', YL, 7, K) + clip('cxi', 'M154,204 C164,176 200,172 220,206 C204,226 172,230 154,204 Z', dot(189, 202, 21, Y)) + `<rect x="172" y="195" width="34" height="13" rx="6" fill="${K}"/>` + dot(180, 192, 5, W) + ln('M148,196 C162,166 202,164 226,204', K, 9) + ln('M146,160 C166,152 192,160 212,178', BX, 11))
        + p('M214,300 C222,286 278,286 286,300 C284,322 264,330 250,336 C236,330 216,322 214,300 Z', PK, 7, K) + mir(p('M226,304 C234,300 242,306 242,314 C234,316 226,312 226,304 Z', K)) + ln('M250,336 V346 M250,346 C238,360 220,358 210,346 M250,346 C262,360 284,358 296,338', K, 7)
        // the hat: woven straw, a green band, the horns up through the brim
        + p(CROWN, 'url(#cxh)', 9, K) + clip('cxc', CROWN, range(12, i => ln(`M120,${-84 + i * 14} Q250,${-60 + i * 14} 380,${-84 + i * 14}`, SD, 3, ' opacity=".55"')) + range(17, i => ln(`M${122 + i * 16},-110 V90`, SD, 2.5, ' opacity=".4"')) + p('M300,-110 H380 V100 H330 C340,30 330,-50 300,-80 Z', SX, 0, 'none', ' opacity=".35"') + p('M224,-84 Q250,-66 276,-84 C272,-46 262,-24 250,-14 C238,-24 228,-46 224,-84 Z', SX, 0, 'none', ' opacity=".7"') + ln('M160,-66 C146,-30 144,0 144,20', W, 9)
          + p('M120,18 Q250,44 380,18 V80 Q250,104 120,80 Z', G, 7, K) + ln('M120,28 Q250,54 380,28', GL, 5) + ln('M120,71 Q250,95 380,71', GD, 6)) + p(CROWN, 'none', 9, K)
        + onPath('cxm', 41, K, FN, 'MONTERREY', 206, halo(K, 9)) + onPath('cxm', 41, YL, FN, 'MONTERREY', 206)
        + p(BRIM, 'url(#cxh)', 9, K) + clip('cxb', BRIM, range(5, i => ln(`M-62,${-22 + i * 16} C-10,${40 + i * 16} 60,${76 + i * 16} 128,${84 + i * 16} Q250,${106 + i * 16} 372,${84 + i * 16} C440,${76 + i * 16} 510,${40 + i * 16} 562,${-22 + i * 16}`, SD, 3, ' opacity=".6"')) + ln('M-54,-22 C-6,30 66,68 128,78 Q250,104 372,78 C434,68 506,30 554,-22', W, 8) + ln('M-50,4 C-10,56 60,112 130,132 Q250,160 370,132 C440,112 510,56 550,4', SX, 12, ' opacity=".6"')) + p(BRIM, 'none', 8, K)
        + mir(p('M78,84 C88,98 134,106 148,96 C146,84 90,72 78,84 Z', K) + p(horn.d, HN, 8, K) + ln(horn.side(-.35, .05, .85), HL, 9) + range(6, i => ln(horn.rib(.12 + i * .12, -.85, .85, -.04), K, 4)) + p('M80,86 C98,100 134,106 146,96 L144,112 C120,118 92,110 74,100 Z', S, 0))
        + words(K, halo(K, 14), 4) + words(K, halo(K, 12)) + words('url(#cxw)')
        + word(590, 54, 116, '1996', K, halo(K, 12)) + word(590, 54, 116, '1996', YL); } };

  // ---------- the 2010 All-Star Game, Brooklyn: the seltzer bottle ----------
  out['allstar_2010.png'] = { colors: ['#1E63B8', '#BFE9F5', '#C3CCD6', '#C8102E'],
    about: "Brooklyn hosts the 2010 All-Star Game, and the drinks are delivered. For most of the 20th century seltzer men carried wooden cases of siphon bottles up the borough's stairs: thick glass, etched with the name of the filler, under a metal head that let the seltzer out at a squeeze and kept the fizz in. Moe Gomberg opened his filling works in Canarsie in 1953, when there were about a dozen in New York. It was still at it in 2010. A squirt from the siphon also makes the borough's own egg cream, which is milk, chocolate syrup and seltzer, with no egg and no cream.",
    svg: () => { const K = '#0B1733', W = '#FFFFFF', B = '#1E63B8', BL = '#4C93E0', BH = '#A9D3FA', BD = '#123F86', BX = '#0C2A5E', A = '#BFE9F5', AL = '#E9FAFF', AD = '#6FBBD8', S = '#C3CCD6', SL = '#F1F5F8', SD = '#7D8A99', SX = '#4B5768', R = '#C8102E', RL = '#EE4B58', RD = '#8B0A22', FN = 'Cooper Black, Georgia, serif', F2 = 'Bernard MT Condensed, Impact, sans-serif';
      const GL = 'M206,112 H294 C296,146 312,160 340,180 C372,202 388,232 388,272 V560 C388,596 372,612 338,612 H162 C128,612 112,596 112,560 V272 C112,232 128,202 160,180 C188,160 204,146 206,112 Z';
      const COL = 'M194,64 H306 L312,122 Q250,136 188,122 Z', CAP = 'M206,-34 C206,-62 224,-76 250,-76 C276,-76 294,-62 294,-34 V68 H206 Z';
      const SPOUT = 'M214,-20 H150 C112,-20 88,2 84,44 L76,58 L120,68 L124,50 C126,32 134,26 152,26 H214 Z';
      const LEV = 'M250,-52 C300,-84 360,-74 392,-34 C414,-6 420,34 416,70 C414,90 388,90 386,70 C386,40 382,14 364,-6 C340,-30 306,-26 286,-8 Z';
      const J = tube([[98, 66], [84, 104], [22, 122], [-44, 170], [-70, 256], [-34, 344], [70, 400], [250, 418], [430, 384], [540, 296]], [34, 40, 56, 78, 104, 130, 142, 142, 138, 104]);
      const FO = [[548, 268, 52], [590, 312, 34], [496, 262, 36], [572, 218, 27], [552, 346, 32], [612, 262, 18], [598, 188, 13], [-104, 226, 20], [-122, 270, 13], [-96, 318, 14]];
      const all = (c, w) => [GL, COL, CAP, SPOUT, LEV, J.d].map(d => p(d, c, w, c)).join('') + FO.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const word = (y, z, w, t, f, fam, e = '') => text(250, y, z, f, fam, t, fit(w) + e);
      const etch = (y, z, w, t) => word(y + 4, z, w, t, BX, F2, halo(BX, 7)) + word(y, z, w, t, AL, F2, halo(AL, 1.5));
      const bk = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('slt', 122, f, FN, 'Brooklyn', 470, e));
      let q = 11; const r = () => (q = (q * 48271) % 2147483647) / 2147483647;
      const star5 = (x, y, z) => 'M' + range(10, i => (i ? ' L' : '') + P([x + (i % 2 ? z * .45 : z) * Math.cos(rad(-90 + i * 36)), y + (i % 2 ? z * .45 : z) * Math.sin(rad(-90 + i * 36))])) + ' Z';
      return `<defs>${lin('sla', [[0, BD], [.18, B], [.42, BL], [.7, B], [1, BX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('slm', [[0, SX], [.2, S], [.4, SL], [.65, S], [1, SX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('slw', [[0, W], [.5, AL], [1, A]])}${lin('slr', [[0, RL], [.45, R], [1, RD]])}<path id="slt" d="M-6,396 C110,471 340,471 494,385"/></defs>` + box(-160, -112, 814, 758) + all(K, 50) + all(W, 32) + all(K, 13)
        // the lever, the spout and the head
        + p(LEV, 'url(#slm)', 9, K) + ln('M296,-50 C336,-62 366,-44 384,-14 C396,10 402,36 402,62', W, 7)
        + p(SPOUT, S, 9, K) + ln('M208,-8 H152 C122,-8 102,8 98,42', W, 8) + ln('M208,16 H150 C130,16 118,28 114,50', SD, 7)
        // the glass
        + p(GL, 'url(#sla)', 9, K) + clip('slc', GL, range(4, i => ln(`M${[156, 214, 286, 344][i]},150 V620`, i < 2 ? BL : BX, 7, ' opacity=".5"')) + ln('M214,122 C212,158 192,172 172,188 C142,208 132,236 132,272 V566', BH, 13) + ln('M372,280 V560', BX, 16, ' opacity=".6"') + p('M100,580 H400 V620 H100 Z', BX, 0, 'none', ' opacity=".55"') + ln('M150,590 H350', BL, 6) + range(30, () => dot(140 + r() * 220, 190 + r() * 380, 2.5 + r() * 5, 'none', 2.5, BH, ' opacity=".7"'))) + p(GL, 'none', 7, K)
        + p(star5(250, 172, 27), BX, 8, BX) + p(star5(250, 168, 27), AL)
        + etch(258, 66, 214, 'ALL-STAR') + etch(320, 62, 140, 'GAME') + ln('M142,302 H166 M334,302 H358', AL, 5) + etch(584, 92, 184, '2010')
        + p(CAP, 'url(#slm)', 9, K) + ln('M212,-24 H288 M212,44 H288', SX, 6) + ln('M226,-40 C228,-54 236,-62 248,-64', W, 8) + p(COL, 'url(#slm)', 9, K) + range(7, i => ln(`M${206 + i * 14.6},76 V118`, SX, 5)) + dot(250, 8, 17, R, 7, K) + dot(245, 3, 5, RL)
        // the seltzer, all the way round
        + p(J.d, 'url(#slw)', 9, K) + ln(J.side(-.62, .06, .9), W, 11) + ln(J.side(.7, .03, .95), AD, 13) + ln(J.side(.45, .04, .3), AD, 5) + ln(J.side(-.2, .05, .28), A, 6)
        + FO.map(([x, y, z]) => dot(x, y, z, AL, 8, K)).join('') + FO.slice(0, 5).map(([x, y, z]) => dot(x, y, z - 3, AL)).join('') + dot(530, 306, 34, AL)
        + FO.slice(0, 8).map(([x, y, z]) => ln(`M${n1(x - z * .55)},${n1(y + z * .15)} A${n1(z * .6)},${n1(z * .6)} 0 0 1 ${n1(x + z * .1)},${n1(y - z * .55)}`, W, 5) + ln(`M${n1(x + z * .6)},${n1(y - z * .1)} A${n1(z * .6)},${n1(z * .6)} 0 0 1 ${n1(x - z * .1)},${n1(y + z * .6)}`, AD, 5)).join('')
        + range(34, () => { const [x, y] = J.at(.12 + r() * .84, (r() > .5 ? 1 : -1) * (.45 + r() * .4)); return dot(x, y, 2.5 + r() * 4.5, W, 2.5, AD); })
        + bk(K, halo(K, 20), 5) + bk(K, halo(K, 17)) + bk('url(#slr)'); } };

  return out;
};
