// 1989: San Juan, Managua, Little Rock, Sydney (Waratahs) and Veracruz redrawn, none of them an animal on a plate: a
// flag with a script, a crater, a mountain made of letters, a leadlight window and a letter that is a ship. Each has an
// outline of its own; `data-edge` marks what the renderer trims to.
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
  const poly = q => 'M' + q.map(a => a.map(n1).join(',')).join(' L') + ' Z';
  // The same uneven numbers on every render
  const noise = s => { let x = s; return () => (x = (x * 16807) % 2147483647) / 2147483647; };

  // ---------- San Juan: the island's flag as the club's pennant ----------
  out['san_juan_senadores_1989.png'] = { colors: ['#1E1E9E', '#C0C0C0'],
    about: 'The club had put the stone sentry box, the Capitol and the paving bricks of Old San Juan on its badge, and in 1989 it put up a flag. It is Puerto Rico\'s, one star on a triangle and five stripes, in the club\'s own blue and silver where the real one has red. Showing the real one was a crime under the Gag Law of 1948; it became official in 1952, and the law was repealed in 1957. In January 1989 the island\'s political leaders asked Washington for a vote on what Puerto Rico should be, a state, a commonwealth or a country, and that year the question went before the senators there. The Senadores of San Juan signed their name across the flag.',
    svg: () => { const B = '#1E1E9E', BD = '#12126A', BL = '#4C5BE0', K = '#0B0B3A', W = '#FFFFFF', S = '#C0C0C0', SL = '#E9EBF2', SD = '#8A8DA6', FN = "'Brush Script MT', cursive";
      // the cloth: u along the fly, v down the hoist, both 0 to 1, hung on three folds
      const F = (u, v) => [58 + u * 424 + 6 * Math.sin(v * 3), 66 + v * 262 + 26 * Math.sin(u * 7.4 + .5) * (.35 + .65 * u) - u * 8];
      const seg = (a, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => F(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n));
      const patch = (...q) => poly(q.flatMap((a, i) => seg(a, q[(i + 1) % q.length])));
      const CLOTH = patch([0, 0], [1, 0], [1, 1], [0, 1]), TRI = patch([0, 0], [.46, .5], [0, 1]);
      const POLE = 'M36,44 H58 V400 H36 Z';
      const [sx, sy] = F(.155, .5), STAR = poly(Array.from({ length: 10 }, (_, i) => polar(sx, sy, i % 2 ? 23 : 56, -90 + i * 36)));
      const TAIL = 'M70,440 C170,420 330,420 452,430 C478,434 480,458 456,462 C350,460 220,474 124,508 C96,514 56,468 70,440 Z';
      const word = (c, x = '', dy = 0) => text(256, 402 + dy, 172, c, FN, 'Senadores', fit(462) + x);
      const all = (c, w) => p(CLOTH, c, w, c) + p(POLE, c, w, c) + dot(47, 36, 16 + w / 2, c) + word(c, halo(c, w + 6)) + p(TAIL, c, w, c);
      return box(-6, -8, 514, 536) + all(K, 36) + all(W, 23)
        + p(POLE, S, 8, K) + p('M48,44 H56 V400 H48 Z', SD) + ln('M42,60 V300', W, 4) + dot(47, 34, 15, S, 7, K) + dot(42, 30, 4.5, W)
        + p(CLOTH, W, 9, K) + clip('sj89', CLOTH, range(5, i => p(patch([0, i / 5], [1, i / 5], [1, (i + 1) / 5], [0, (i + 1) / 5]), i % 2 ? SL : B))
          + range(3, i => p(patch([0, i * .4], [1, i * .4], [1, i * .4 + .035], [0, i * .4 + .035]), BL))
          // folds: the far side of each wave in shade
          + [[.0, .1, .9], [.36, .62, 1], [.86, 1, 1]].map(([a, b]) => range(5, i => p(patch([a, i / 5], [b, i / 5], [b - .06, (i + 1) / 5], [a - .02, (i + 1) / 5]), i % 2 ? S : BD))).join('')
          + ln('M' + seg([.62, 0], [.56, 1]).map(a => a.map(n1).join(',')).join(' L'), K, 4, ' opacity=".55"'))
        + p(TRI, W, 14, W) + p(TRI, BL, 7, K) + clip('sj89t', TRI, p(patch([0, .5], [.5, .5], [.4, 1], [0, 1.05]), '#3441BE') + ln('M' + seg([.02, .06], [.4, .47]).map(a => a.map(n1).join(',')).join(' L'), '#8E9BFF', 6)) + ln(TRI, K, 7)
        + p(STAR, W, 7, K) + range(5, i => { const a = polar(sx, sy, 56, -90 + i * 72), b = polar(sx, sy, 23, -54 + i * 72); return p(`M${n1(sx)},${n1(sy)} L${a.map(n1)} L${b.map(n1)} Z`, S); })
        // the script and its tail
        + p(TAIL, B, 9, K) + ln('M96,488 C100,496 112,500 124,497 C220,464 350,450 452,452', BL, 5) + path('sj89a', 'M120,488 C230,452 340,445 452,446') + on('sj89a', 29, W, 'Rockwell, serif', 'SAN JUAN', 190, ' font-weight="bold"')
        + word(K, halo(K, 18), 6) + word(K, halo(K, 18)) + word(W, halo(W, 5))
        + `<clipPath id="sj89w"><rect x="0" y="356" width="500" height="80"/></clipPath><g clip-path="url(#sj89w)">` + word(S, halo(S, 5)) + '</g>' + word('none', ` stroke="${W}" stroke-width="0"`); } };

  // ---------- Managua: the crater seen from above ----------
  out['managua_volcanes_1989.png'] = { colors: ['#A10D0D', '#111111'],
    about: 'The view from the edge, looking down. Every badge before this one showed the volcano from outside; the 1989 mark is the crater itself, and the ball in it is a crust of black rock that has split along its seams over the lava. Nicaraguans can stand on a rim like that at Masaya, a short drive from Managua, where lava showed again in the crater in February 1989. The letters are stencils, as the walls of Managua were covered in the 1980s with the stenciled figure of Augusto Sandino. The club has worn red and black since 1871, but they are also the colors of the Sandinista Front, which had ruled since 1979, so the badge says more than it used to. It came at a hard time: years of war with the contras, prices that had risen about 43,000 percent in twelve months, and a hurricane, Joan, that wrecked Bluefields in October 1988 and crossed the country. In February 1989 the government agreed to hold early elections, a year away.',
    svg: () => { const R = '#A10D0D', RD = '#6A0808', RL = '#D63A22', K = '#111111', G = '#2B2627', GL = '#4A4243', GH = '#6E6362', O = '#F26A1B', Y = '#FFC83A', YL = '#FFF0A6', W = '#FFF6E6', FN = 'Stencil, Impact, sans-serif', c = 250;
      const rnd = noise(1989), jag = (r, n, j, o = 0) => Array.from({ length: n }, (_, i) => polar(c, c, r + (rnd() - .5) * 2 * j, o + i * 360 / n + (rnd() - .5) * 4));
      const A = jag(236, 22, 15), M = jag(208, 22, 7, 7), RIM = poly(A);
      const wall = jag(204, 40, 1.5), t1 = jag(148, 24, 4), t2 = jag(137, 22, 4, 6);
      const all = (q, w) => p(RIM, q, w, q);
      const lit = a => { const l = Math.cos((a + 125) * Math.PI / 180); return l > .55 ? GH : l > 0 ? GL : l > -.6 ? G : '#1B1718'; };
      // the ball: a crust of cooled rock on the lava, split along its seams
      const seam = s => `M${250 + s * 62},${154} C${250 + s * 18},${212} ${250 + s * 18},${288} ${250 + s * 62},${346}`;
      const bez = (s, t) => { const f = (a, b, d, e) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * d + t ** 3 * e; return [250 + s * f(62, 18, 18, 62), f(154, 212, 288, 346)]; };
      const stitch = s => range(8, i => { const [x, y] = bez(s, .06 + i * .126), k = (i - 3.5) * 3.2; return `M${n1(x - s * 17)},${n1(y - 7 - k * .2)} L${n1(x)},${n1(y + 3)} L${n1(x + s * 17)},${n1(y - 7 + k * .3)} `; });
      const CR = 'M136,214 L158,222 L170,212 M142,300 L164,290 L176,300 L172,318 M364,214 L342,222 L330,212 M358,300 L336,290 L324,300 L328,318 M238,136 L246,160 L240,176 M262,364 L254,342 L260,326 M250,236 L242,250 L254,262';
      const BALL = 108;
      return box(-8, -8, 516, 516) + all(K, 38) + all(W, 26) + p(RIM, G, 11, K)
        // the broken rock of the rim
        + A.map((a, i) => { const b = A[(i + 1) % 22], m = M[i], m0 = M[(i + 21) % 22], ang = i * 360 / 22; return p(poly([a, b, m]), lit(ang), 2.5, K) + p(poly([a, m, m0]), lit(ang + 40), 2.5, K); }).join('')
        + clip('mg89r', RIM, [[14, 1], [152, -1], [200, 1], [318, -1]].map(([a, k]) => { const q = [[262, a - 2 * k], [242, a], [226, a + 4 * k], [214, a - 3 * k], [200, a + 2 * k]].map(([rr, b]) => polar(c, c, rr, b).map(n1)).join(' L'); return ln('M' + q, K, 15) + ln('M' + q, O, 8) + ln('M' + q, YL, 3); }).join('')) + ln(RIM, K, 7)
        // the red wall with the name painted on it
        + p(poly(wall), R, 9, K) + clip('mg89', poly(wall), ln(`M${polar(c, c, 196, 172).map(n1)} A196,196 0 0 1 ${polar(c, c, 196, 300).map(n1)}`, RL, 8) + p('M250,250 L470,170 L470,480 L160,480 Z', RD, 0, 'none', ' opacity=".55"'))
        + path('mg89a', 'M89,250 A161,161 0 0 1 411,250') + path('mg89b', 'M63.5,250 A186.5,186.5 0 0 0 436.5,250')
        + ['mg89a', 'mg89b'].map((id, i) => on(id, i ? 33 : 42, W, FN, i ? 'MANAGUA' : 'VOLCANES', i ? 214 : 318, halo(K, 8))).join('')
        + [[72, 292], [428, 292]].map(([x, y]) => at(x, y, 0, 1, p('M0,-13 L11,7 H-11 Z', Y, 5, K))).join('')
        // down the terraces to the lava
        + p(poly(t1), K, 8, K) + p(poly(t2), RL, 0) + dot(c, c, 127, O) + dot(c, c, 120, Y) + dot(c, c, 114, YL)
        + dot(c, c, BALL, G, 6, K) + `<clipPath id="mg89c"><circle cx="250" cy="250" r="${BALL - 2}"/></clipPath><g clip-path="url(#mg89c)">`
        + p('M140,140 H300 C230,170 190,230 176,320 L140,330 Z', GL) + p('M150,150 H260 C200,176 172,214 158,262 L140,260 Z', GH) + p('M362,180 C360,270 300,330 200,352 V370 H370 Z', '#1B1718')
        + ln(CR, K, 9) + ln(CR, O, 4) + [-1, 1].map(s => ln(seam(s) + ' ' + stitch(s), K, 19)).join('') + [-1, 1].map(s => ln(seam(s) + ' ' + stitch(s), RL, 13) + ln(seam(s) + ' ' + stitch(s), O, 9) + ln(seam(s) + ' ' + stitch(s), YL, 3.5)).join('') + '</g>'
        + ln(`M${polar(c, c, 101, 190).map(n1)} A101,101 0 0 1 ${polar(c, c, 101, 262).map(n1)}`, '#9C8E8A', 5); } };

  // Block letters with cut corners, 100 high: width, outer edge, then any hole
  const GLYPH = { P: [55, '0,0 42,0 55,13 55,50 42,63 18,63 18,100 0,100', '18,17 33,17 38,22 38,41 33,46 18,46'], I: [18, '0,0 18,0 18,100 0,100'], N: [60, '0,0 17,0 42,56 42,0 60,0 60,100 43,100 18,44 18,100 0,100'],
    C: [54, '13,0 41,0 54,13 54,33 37,33 37,22 32,17 22,17 17,22 17,78 22,83 32,83 37,78 37,67 54,67 54,87 41,100 13,100 0,87 0,13'], L: [46, '0,0 18,0 18,83 46,83 46,100 0,100'], E: [48, '0,0 48,0 48,17 18,17 18,41 42,41 42,58 18,58 18,83 48,83 48,100 0,100'],
    S: [55, '13,0 42,0 55,13 55,31 38,31 38,22 33,17 22,17 17,22 17,36 22,41 42,41 55,54 55,87 42,100 13,100 0,87 0,69 17,69 17,78 22,83 33,83 38,78 38,63 33,58 13,58 0,45 0,13'] };

  // ---------- Little Rock: the word is the mountain ----------
  out['little_rock_pinnacles_1989.png'] = { colors: ['#14532D', '#A9D6E5'],
    about: 'PINNACLES has nine letters and the one in the middle is an A, so the word was a mountain all along. The 1989 mark cuts the letters to the slope and lets the A stand up out of them as Pinnacle Mountain, the steep cone west of Little Rock, bare rock on both sides with the light coming from the left. The mountain rises 756 feet from the bottomland around it. The land became a state park in 1977, the first in Arkansas next door to a big city. The diamond, the rainbow stripes and the towboat of the older badges are gone.',
    svg: () => { const G = '#14532D', GD = '#0B3520', GM = '#2C7A47', GL = '#62AE6E', GH = '#A6D89A', K = '#06210F', W = '#FFFFFF', A = '#A9D6E5', AL = '#DDF1F7', AD = '#6FAFC6', FN = 'Rockwell, serif', base = 384;
      // the skyline the letters are cut to, falling away from the peak on both sides
      const top = x => { const d = Math.min(1, Math.abs(x - 250) / 246); return 278 - 118 * Math.pow(1 - d, 1.4) / Math.pow(1 - 88 / 246, 1.4); };
      const word = (w, x0, x1, gap) => { const tot = [...w].reduce((n, l) => n + GLYPH[l][0] + gap, -gap), k = (x1 - x0) / tot; let x = 0;
        return [...w].map(l => { const [wd, ...q] = GLYPH[l], d = q.map(r => poly(r.split(' ').map(a => { const [u, v] = a.split(',').map(Number), px = x0 + (x + u) * k, t = top(px); return [px, t + (base - t) * v / 100]; }))).join(' '); x += wd + gap; return d; }).join(' '); };
      const LEFT = word('PINN', 0, 160, 13), RIGHT = word('CLES', 340, 500, 13), WD = LEFT + ' ' + RIGHT;
      const PEAK = 'M250,42 L266,74 L272,104 L288,146 L292,176 L308,230 L314,276 L328,332 L334,384 H288 L282,344 H218 L212,384 H166 L172,332 L186,276 L192,230 L208,176 L212,146 L228,104 L234,74 Z', HOLE = 'M250,196 L262,232 L264,258 L275,300 H225 L236,258 L238,232 Z';
      const PLATE = 'M44,400 H456 L472,418 L462,452 L440,466 H60 L38,452 L28,418 Z';
      // the ground behind the letters, so that no gap between them shows through
      const HALF = Array.from({ length: 13 }, (_, i) => [4 + i * 12.6, top(4 + i * 12.6) + 12]), BACK = poly([[4, 390], ...HALF, [155, 390]]) + ' ' + poly([[496, 390], ...HALF.map(([x, y]) => [500 - x, y]), [345, 390]]);
      const all = (c, w) => p(BACK, c, 0) + p(WD, c, w, c) + p(PEAK, c, w, c) + p(PLATE, c, w, c) + p('M10,340 H490 V410 H10 Z', c, w, c);
      const even = ' fill-rule="evenodd"';
      const lit = `<clipPath id="lr89w"><path d="${WD}" clip-rule="evenodd"/></clipPath><g clip-path="url(#lr89w)">`;
      return box(-14, 20, 528, 468) + all(K, 34) + all(W, 22) + all(K, 8)
        // sky-blue letters, white where the light comes over the top
        + p(WD, K, 13, K) + p(WD, A, 0, 'none', even) + lit + p('M0,100 H500 V' + n1(top(500) + 30) + ' ' + Array.from({ length: 26 }, (_, i) => { const x = 500 - i * 20; return `L${x},${n1(top(x) + (base - top(x)) * .34 + (i % 2 ? 9 : -9))}`; }).join(' ') + ' Z', AL)
          + p('M0,400 V352 ' + Array.from({ length: 21 }, (_, i) => `L${i * 25},${i % 2 ? 336 : 354}`).join(' ') + ' V400 Z', AD) + '</g>'
        // the A: a cone of broken rock
        + p(PEAK + ' ' + HOLE, K, 16, K) + p(HOLE, A) + p('M250,196 L262,232 L264,258 L275,300 H250 Z', AD) + p(PEAK + ' ' + HOLE, GM, 0, 'none', even) + `<clipPath id="lr89a"><path d="${PEAK} ${HOLE}" clip-rule="evenodd"/></clipPath><g clip-path="url(#lr89a)"><g transform="translate(250 384) scale(.755 .945) translate(-250 -384)">`
          + p('M250,10 L256,70 L246,110 L258,150 L250,180 L264,214 L266,244 L284,292 L276,340 H290 L300,392 H380 V20 Z', G) + p('M250,10 L290,80 L300,150 L330,230 L360,330 L372,392 H336 L318,330 L304,270 L290,220 L280,160 L266,110 Z', GD)
          + p('M250,14 L232,58 L224,88 L204,132 L200,164 L178,222 L170,272 L148,330 L138,392 H158 L176,330 L188,280 L206,226 L214,176 L228,140 L234,100 L246,70 Z', GL) + p('M250,14 L236,54 L244,78 L252,58 Z M222,92 L206,134 L216,150 L228,120 Z M198,168 L180,222 L192,240 L206,200 Z M168,276 L150,330 L164,344 L182,296 Z', GH)
          + ln('M250,24 L256,70 L246,110 L258,150 L250,176 M224,88 L236,104 L230,140 M178,222 L198,236 L192,276 L206,300 M276,88 L268,112 L284,150 M322,222 L304,240 L312,276 M170,330 L192,346 L186,384 M330,300 L316,322 L328,352 M238,290 L246,314 L240,340', K, 4.5) + '</g></g>'
        + p(PLATE, G, 9, K) + p('M44,404 H456 L464,414 H36 Z', GL) + p('M40,450 L62,462 H438 L460,450 L464,440 H36 Z', GD) + text(250, 451, 41, W, FN, 'LITTLE ROCK', ' font-weight="800"' + fit(356)); } };

  // ---------- Sydney: a waratah in leadlight ----------
  out['sydney_waratahs_1989.png'] = { colors: ['#B3122F', '#0F4F46'],
    about: 'A waratah in colored glass, held together with lead. The French artist Lucien Henry taught in Sydney in the 1880s and built his decorative art out of Australian plants, the waratah above all; he even designed a tower in the shape of one. His two great windows light the stairs of Sydney Town Hall, finished in 1889, with waratahs in their side panels. A hundred years later the Waratahs took a round-headed window for their badge. The design is the club\'s own, not a copy of his. It shows the flower from the side, red bracts spread under a cone of florets, and each floret is one piece of glass.',
    svg: () => { const R = '#B3122F', RD = '#7C0A20', RL = '#DB3A4B', RH = '#F47C7C', G = '#0F4F46', GD = '#08322C', GM = '#1F7A63', GL = '#56A67F', GH = '#A8D3A0', K = '#0A1F1B', W = '#FFFFFF', C = '#FFF4D2', CM = '#F6DFA0', CD = '#E9BF6A', SK = '#D6ECE2', SKD = '#A9D3C8', FN = 'Harrington, Georgia, serif', cx = 250, L = 5.5;
      const arch = (i, b) => `M${54 + i},${b} V${212 + 0} A${196 - i},${196 - i} 0 0 1 ${446 - i},212 V${b} Z`;
      const OUT = arch(0, 484), IN = arch(22, 462), LIGHT = arch(66, 392);
      const g = (d, f) => p(d, f, L, K);
      const FL = [250, 214];
      const rays = range(18, i => { const a = -200 + i * 220 / 17, b = a + 220 / 17, m = FL; return g(poly([m, polar(...m, 300, a), polar(...m, 300, b)]), [C, CM, SK, C, CD, SK][i % 6]); });
      // border panes round the arch
      const bord = range(9, i => { const a = 180 + i * 20, b = a + 20; const [x1, y1] = polar(cx, 212, 174, a), [x2, y2] = polar(cx, 212, 174, b), [x3, y3] = polar(cx, 212, 130, b), [x4, y4] = polar(cx, 212, 130, a); return g(`M${n1(x1)},${n1(y1)} A174,174 0 0 1 ${n1(x2)},${n1(y2)} L${n1(x3)},${n1(y3)} A130,130 0 0 0 ${n1(x4)},${n1(y4)} Z`, G); });
      const sides = [212, 272, 332].map((y, i) => both(g(`M76,${y} H120 V${y + 60} H76 Z`, i % 2 ? R : GM) + p(`M82,${y + 52} L112,${y + 10} H98 L82,${y + 34} Z`, i % 2 ? RL : GL))).join('');
      // long toothed leaves
      const leaf = (x, y, a, s, f, h) => at(x, y, a, s, g('M0,0 C-8,-26 -26,-44 -24,-74 L-31,-84 L-21,-92 L-24,-108 L-13,-114 L0,-152 L13,-114 L24,-108 L21,-92 L31,-84 L24,-74 C26,-44 8,-26 0,0 Z', f) + p('M-3,-14 C-8,-36 -19,-50 -18,-76 L-9,-108 L-3,-126 Z', h) + ln('M0,0 V-134', K, 4));
      // red bracts, then the dome of florets
      const br = (a, r, w, f, h) => at(250, 232, a, 1, g(`M${-w * .5},-20 C${-w * 1.2},${-r * .45} ${-w * .9},${-r * .75} 0,${-r} C${w * .9},${-r * .75} ${w * 1.2},${-r * .45} ${w * .5},-20 Z`, f) + p(`M${-w * .3},-26 C${-w * .85},${-r * .45} ${-w * .6},${-r * .72} -2,${-r + 12} L-2,-26 Z`, h));
      const BR = [[-68, 158, 25], [68, 158, 25], [-120, 158, 27], [120, 158, 27], [-94, 176, 28], [94, 176, 28], [-148, 134, 26], [148, 134, 26], [180, 118, 27]].map(([a, r, w], i) => br(a, r, w, i % 4 < 2 ? R : RD, i % 4 < 2 ? RL : R)).join('');
      const DOME = 'M170,232 C160,176 184,112 250,86 C316,112 340,176 330,232 C322,268 288,284 250,284 C212,284 178,268 170,232 Z';
      // florets, each a flame of glass, the lower rows over the upper
      const rows = [[116, 1, 0], [140, 2, 17], [164, 3, 36], [188, 4, 52], [212, 5, 64], [236, 6, 74], [260, 5, 62], [283, 4, 44]];
      const flo = rows.map(([y, n, w], r) => range(n, i => { const t = n > 1 ? i / (n - 1) * 2 - 1 : 0, x = 250 + t * w; return at(x, y - 6 * t * t, t * 26, 1, g('M-17,10 C-21,-8 -10,-22 2,-36 C10,-26 21,-10 17,10 C10,20 -10,20 -17,10 Z', (r + i) % 2 ? R : '#C92640') + p('M-12,6 C-14,-6 -6,-16 1,-27 C2,-14 -4,-6 -4,8 Z', RL) + ln('M1,-29 L5,-22', C, 5)); })).join('');
      const PANEL = 'M76,392 H424 V462 H76 Z';
      return box(36, -2, 428, 504) + p(OUT, K, 34, K) + p(OUT, W, 22, W) + p(OUT, GD, 9, K) + ln(arch(9, 475), GL, 4) + p(IN, G, L, K)
        + bord + path('sy89a', `M${250 - 141},212 A141,141 0 0 1 ${250 + 141},212`) + on('sy89a', 36, C, FN, 'SYDNEY', 236, ' font-weight="bold"' + halo(C, 1.5)) + sides
        + clip('sy89', LIGHT, p(LIGHT, C) + rays + range(4, i => p(`M${100 + i * 90},400 L${190 + i * 90},60 h14 L${114 + i * 90},400 Z`, W, 0, 'none', ' opacity=".35"'))
          + leaf(250, 396, -58, 1.02, GM, GL) + leaf(250, 396, 58, 1.02, GM, GL) + g('M241,280 H259 V400 H241 Z', GL)
          ) + ln(LIGHT, K, 8) + BR
        + p(DOME, RD, 8, K) + clip('sy89d', DOME, flo) + ln(DOME, K, 7)
        + g(PANEL, R) + p('M80,396 H420 V408 L80,420 Z', RL) + p('M80,458 H420 V440 L80,454 Z', RD) + text(250, 446, 60, K, FN, 'WARATAHS', ' font-weight="bold"' + fit(322) + halo(K, 9)) + text(250, 446, 60, C, FN, 'WARATAHS', ' font-weight="bold"' + fit(322) + halo(C, 2)) + ln(IN, K, 6); } };

  // ---------- Veracruz: the V is a ship coming in ----------
  out['veracruz_jarochos_1989.png'] = { colors: ['#C8202F', '#12564D'],
    about: 'A ship coming straight at you is a V. Veracruz was founded in April 1519 by Hernán Cortés as the Villa Rica de la Vera Cruz, was the chief port of New Spain for the three centuries of Spanish rule, and is still one of the busiest in Mexico. The 1989 mark is a freighter seen from the water in front of her: red sides, green below the waterline, an anchor on each side and the white bridge standing in the notch of the letter. The wave she pushes up carries the club\'s name. The hat, the dancer and the great stone head came before her.',
    svg: () => { const R = '#C8202F', RD = '#8C1020', RL = '#EC5A58', G = '#12564D', GD = '#0A3731', GM = '#2B8A78', GL = '#8CCDBB', K = '#0B1D1B', W = '#FFFFFF', S = '#CFE3DE', SD = '#93B5AE', Y = '#F2B83B', FN = "'Showcard Gothic', Impact, sans-serif";
      // one side of the hull, stem on the axis; the other is its mirror, in shade
      const SIDE = 'M250,418 C214,366 120,250 18,66 L22,48 H128 L136,62 C172,128 214,188 250,222 Z';
      const HOUSE = 'M176,30 H324 V70 L314,70 V240 H186 V70 H176 Z', MAST = 'M242,-38 H258 L282,34 H218 Z M222,-22 H278 V-8 H222 Z';
      const FOAM = 'M18,352 C40,318 84,318 100,346 C112,326 146,322 162,346 C186,334 222,352 250,388 C278,352 314,334 338,346 C354,322 388,326 400,346 C416,318 460,318 482,352 C506,372 500,412 484,426 L470,474 C400,500 100,500 30,474 L16,426 C0,412 -6,372 18,352 Z';
      const all = (c, w) => both(p(SIDE, c, w, c)) + p(HOUSE, c, w, c) + p(MAST, c, w, c) + p(FOAM, c, w, c);
      const plate = (id, f, hi, lo) => p(SIDE, f, 9, K) + clip(id, SIDE, p('M0,40 H150 L160,62 C190,120 220,168 260,206 V240 C200,190 150,130 118,72 H0 Z', hi) + p('M250,440 C214,390 120,280 0,66 L40,60 C130,220 210,310 250,352 Z', lo)
        // green below the waterline, then the white line
        + p('M100,268 C150,300 206,320 250,326 V440 H80 Z', G) + p('M110,300 C160,330 214,350 250,356 V440 H100 Z', GD) + ln('M90,256 C150,296 206,316 260,322', W, 9)
        + ln('M66,118 C120,132 160,138 178,140 M104,190 C150,214 200,226 250,230', lo, 4)) + ln(SIDE, K, 7);
      const anchor = at(112, 142, -32, 1.02, [[K, 21], [W, 9]].map(([c, w]) => `<circle cx="0" cy="-34" r="8" fill="none" stroke="${c}" stroke-width="${w}"/>` + ln('M0,-24 V36 M-17,-12 H17 M-30,12 C-28,34 -14,40 0,42 C14,40 28,34 30,12 M-38,20 L-30,8 L-20,18 M38,20 L30,8 L20,18', c, w)).join(''));
      return box(-16, -62, 532, 568) + all(K, 38) + all(W, 25)
        + p(MAST, S, 8, K) + p('M250,-30 L274,30 H250 Z', SD) + ln('M236,4 H264 M230,20 H270', K, 5) + p('M222,-22 H278 V-8 H222 Z', W, 6, K) + dot(250, -38, 9, Y, 5, K)
        + p(HOUSE, W, 9, K) + p('M270,34 H320 V68 H310 V240 H270 Z', S) + p('M190,38 H310 V62 H190 Z', G, 5, K) + range(4, i => ln(`M${214 + i * 24},38 V62`, K, 5)) + ln('M196,44 H208 M220,44 H232', GL, 4) + ln('M190,84 H310', SD, 5)
        + [212, 250, 288].map(x => dot(x, 108, 9, G, 5, K)).join('') + ln('M190,132 H310', SD, 5) + p('M226,146 H274 V240 H226 Z', G, 5, K)
        + plate('vz89l', R, RL, RD) + mirror(plate('vz89r', '#AE1827', '#D23A40', '#760C1A')) + both(anchor) + ln('M250,224 V400', K, 9) + ln('M246,236 V330', RL, 4)
        // the bow wave with the name in it
        + p(FOAM, W, 9, K) + clip('vz89f', FOAM, p('M-10,396 C40,372 70,392 100,380 C140,366 180,372 210,390 C230,402 270,402 290,390 C320,372 360,366 400,380 C430,392 460,372 510,396 V510 H-10 Z', GM) + p('M-10,440 C80,424 160,430 250,436 C340,430 420,424 510,440 V510 H-10 Z', G)
          + both(ln('M34,366 C46,346 70,346 78,362 M118,358 C128,346 144,348 150,360', SD, 6) + ln('M16,400 C40,386 66,398 96,392', GL, 6)))
        + text(250, 463, 84, K, FN, 'JAROCHOS', fit(440) + halo(K, 20)) + text(250, 463, 84, W, FN, 'JAROCHOS', fit(440)) + `<clipPath id="vz89t"><rect x="0" y="432" width="500" height="60"/></clipPath><g clip-path="url(#vz89t)">` + text(250, 463, 84, S, FN, 'JAROCHOS', fit(440)) + '</g>'; } };

  return out;
};
