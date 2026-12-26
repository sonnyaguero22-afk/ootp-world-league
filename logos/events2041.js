// The All-Star Games of 2041 in Algiers, 2042 in Little Rock and 2043 in Delhi. The World Series of those years are in
// series.js. `data-edge` marks what the renderer trims to. Arabic and Devanagari are sized with a transform, never with
// textLength, which can break the joins between their letters.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);

  // ---------- Algiers: the mandole ----------
  out['allstar_2041.png'] = { colors: ['#E0912F', '#0F5E8C', '#7A2A12', '#FFF6DC'],
    about: "Algiers hosts the 2041 All-Star Game for the first time and has brought its own guitar. The mandole was made here in the early 1930s. El Hadj M'Hamed El Anka, a singer from the city, thought the mandolas in the old Andalusian orchestras were too sharp and too quiet, so he went to Jean Bélido, who made instruments in Bab El Oued, and told him what he wanted: a bigger body, a longer neck and a voice that could fill a room. It has been the sound of chaabi ever since. Chaabi means of the people, and it is the music of the Casbah, the old town on the hill. The body is shaped like an almond, the back is flat, and the hole is usually cut as a diamond, which a ballpark can do something with. مباراة النجوم is the game of the stars. Alger, on the blue tiles below, is what the city is called in French.",
    svg: () => { const K = '#1C0F12', Y = '#E9A23C', YL = '#FFD37A', YH = '#FFF1C2', YD = '#A8541A', W = '#7A2A12', WL = '#BF5A2A', WD = '#3E1208', B = '#0F5E8C', BL = '#49B0D8', BD = '#08304E', C = '#FFF6DC', T = 'translate(206 210) rotate(36)';
      const BODY = 'M0,236 C-118,236 -208,158 -208,48 C-208,-66 -112,-150 -52,-226 C-40,-242 -34,-252 -32,-268 H32 C34,-252 40,-242 52,-226 C112,-150 208,-66 208,48 C208,158 118,236 0,236 Z';
      const NECK = 'M-31,-120 L-26,-410 H26 L31,-120 Z', HEAD = 'M-28,-402 L-52,-436 V-536 C-52,-564 -26,-556 -18,-574 C-10,-592 10,-592 18,-574 C26,-556 52,-564 52,-536 V-436 L28,-402 Z';
      const PY = [-528, -500, -472, -444], PEGS = f => PY.map(y => f(-1, y) + f(1, y)).join('');
      const BASE = 'M-52,428 H464 L486,450 V532 L464,554 H-52 L-74,532 V450 Z';
      const all = (c, w) => g(T, p(BODY, c, w, c) + p(NECK, c, w, c) + p(HEAD, c, w, c) + PEGS((s, y) => ell(s * 76, y, 13, 10, c, w, c) + ln(`M0,${y} H${s * 70}`, c, 9 + w))) + p(BASE, c, w, c);
      const inlay = (r, c, w, d) => g(`scale(${r})`, ln(BODY, c, w, d));
      const FR = Array.from({ length: 12 }, (_, i) => -232 - 178 * (1 - Math.pow(.88, 12 - i)) / (1 - Math.pow(.88, 12)));
      const DI = 'M0,-176 L58,-104 L0,-32 L-58,-104 Z';
      const ar = (x, y, z, sx, t, f, o) => { const q = (c, k = '', dy = 0) => g(`translate(${x} ${y + dy}) scale(${sx} 1)`, text(0, 0, z, c, 'Dubai, Arial" font-weight="700', t, ' direction="rtl"' + k)); return q(K, halo(K, o), 7) + q(K, halo(K, o)) + q(f, halo(C, 2)); };
      const tile = i => g(`translate(${-34 + i * 60} 491)`, p('M-30,-54 H30 V54 H-30 Z', i % 2 ? B : '#1773A8') + p('M0,-54 L30,-24 V24 L0,54 L-30,24 V-24 Z', i % 2 ? '#1773A8' : B) + p('M-30,-54 h18 l-18,18 Z M30,-54 h-18 l18,18 Z M-30,54 h18 l-18,-18 Z M30,54 h-18 l18,-18 Z', Y) + ln('M-30,-54 V54', BD, 4));
      const wd = (f, k = '', dy = 0) => text(206, 519 + dy, 78, f, 'Britannic" font-weight="700', 'ALGER 2041', fit(460) + k);
      return `<defs>${rg('as41b', [[0, YH], [.38, YL], [.68, Y], [.88, '#C4641E'], [1, W]], 'gradientUnits="userSpaceOnUse" cx="-30" cy="40" r="240"')}${lin('as41n', [[0, WD], [.3, WL], [.6, W], [1, WD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('as41p', [[0, '#FFFFFF'], [.5, C], [1, '#CDB88A']])}${lin('as41w', [[0, '#FFFFFF'], [.55, '#FFF3CE'], [1, YL]])}${lin('as41h', [[0, WL], [.5, W], [1, WD]], 'x1="0" y1="0" x2="1" y2="1"')}</defs>` + sil(all, K)
        + g(T,
          PEGS((s, y) => ln(`M0,${y} H${s * 70}`, K, 11) + ln(`M0,${y} H${s * 70}`, '#D9DDE6', 4) + ell(s * 76, y, 13, 10, 'url(#as41p)', 6, K)),
          p(HEAD, 'url(#as41h)', 11, K), p('M0,-562 L16,-544 L0,-526 L-16,-544 Z', YL, 4, K),
          p(BODY, W, 12, K), clip('as41c', BODY,
            g('translate(0 8) scale(.955)', p(BODY, 'url(#as41b)')) + range(23, i => ln(`M${-196 + i * 18},-250 C${-200 + i * 18},-60 ${-190 + i * 18},60 ${-198 + i * 18},240`, i % 3 ? '#B8651C' : '#8C3F12', 2.4, ' opacity=".28"'))
            + p('M208,-80 V240 H-60 C90,220 176,130 164,-10 C160,-60 130,-110 90,-160 Z', WD, 0, 'none', ' opacity=".25"')),
          g('translate(0 8)', inlay(.93, K, 17, '') + inlay(.93, C, 10, '') + inlay(.93, B, 10, ' style="stroke-linecap:butt" stroke-dasharray="15 15"')), p(BODY, 'none', 12, K),
          ln('M-172,24 C-164,-28 -132,-70 -104,-104', '#FFFFFF', 11, ' opacity=".6"'),
          // diamond sound hole with its lattice
          g('translate(0 -126) scale(1.12) translate(0 104)', p(DI, C, 7, K), g('translate(0 -104) scale(.8) translate(0 104)', p(DI, '#2A0E0A', 5, K), clip('as41d', DI, range(7, i => ln(`M${-90 + i * 30},-190 l116,144 M${90 - i * 30},-190 l-116,144`, YL, 5))), p(DI, 'none', 5, K))),
          p('M-31,-196 L-26,-410 H26 L31,-196 Z', 'url(#as41n)', 10, K), FR.map(y => ln(`M${n1(-29)},${n1(y)} H29`, '#E8D9B0', 4)).join(''), [-248, -304, -356].map(y => p(`M0,${y - 12} l8,12 l-8,12 l-8,-12 Z`, C)).join(''),
          p('M-30,-410 H30 V-398 H-30 Z', C, 5, K),
          p('M-86,150 C-60,138 60,138 86,150 L92,170 H-92 Z', 'url(#as41h)', 8, K),
          [-18, -6, 6, 18].map(x => ln(`M${n1(x * .95)},-406 L${x * 1.7},154`, K, 5, ' opacity=".55"') + ln(`M${n1(x * .95)},-406 L${x * 1.7},154`, '#FFF9E8', 2.6)).join(''))
        + ar(176, 258, 88, 1.12, 'مباراة', 'url(#as41w)', 22) + ar(188, 356, 120, 1.04, 'النجوم', 'url(#as41w)', 28)
        + p(BASE, B, 11, K) + clip('as41e', BASE, range(9, tile)) + p(BASE, 'none', 11, K) + p('M-42,442 H454 L472,458 V524 L454,540 H-42 L-60,524 V458 Z', 'none', 5, C)
        + wd(K, halo(K, 22), 5) + wd(K, halo(K, 22)) + wd('url(#as41w)')
        + box(-80, -302, 672, 862); } };

  // ---------- Little Rock: cheese dip in a skillet ----------
  out['allstar_2042.png'] = { colors: ['#FFC22E', '#2B2F3A', '#C8321E', '#FFF6DC'],
    about: "Little Rock hosts the 2042 All-Star Game for the first time, and in Little Rock there is a bowl of this on the table before anybody sits down. Cheese dip is yellow, hot and eaten with tortilla chips. Texas has queso, and Arkansas will explain the difference for as long as you like. The usual story is that Blackie Donnelly and his wife served the first of it at their restaurant, Mexico Chiquito, on the other side of the river in 1935. Donnelly was a Texan, which does not come up as often. The World Cheese Dip Championship was first held in 2010, with 23 dips entered and a ballpark to hold it in. In 2016 two senators from Arkansas challenged two from Texas to a blind tasting, and Arkansas won. The skillet is cast iron, and the chips stand up around the back of it like a crowd.",
    svg: () => { const K = '#17131C', Y = '#FFC22E', YL = '#FFDC63', YH = '#FFF6C0', YD = '#E08A12', YX = '#9C4F08', I = '#2F3441', IL = '#6E7688', ID = '#14161F', R = '#C8321E', RL = '#F2694A', RD = '#7C1408', T = '#F0B252', TL = '#FFDF9A', TD = '#B46A1E', C = '#FFF6DC', G = '#3E9A42';
      const FN = 'Berlin Sans FB" font-weight="700';
      const WALL = 'M-30,246 C-28,364 4,450 44,480 C150,530 350,530 456,480 C496,450 528,364 530,246 Z';
      const HAND = 'M506,236 C540,222 556,196 592,178 C634,158 680,166 686,200 C692,234 658,256 620,262 C584,270 556,306 506,318 Z';
      const RIM = (c, w) => ell(250, 246, 280, 168, c, w, c);
      const CHIP = 'M-14,-150 C-6,-162 6,-162 14,-150 C34,-104 54,-60 80,-10 C84,2 78,10 66,10 C24,2 -24,2 -66,10 C-78,10 -84,2 -80,-10 C-54,-60 -34,-104 -14,-150 Z';
      const CH = [[66, 186, -40, 1], [434, 186, 40, 1], [122, 158, -26, 1.12], [378, 158, 26, 1.12], [186, 142, -12, 1.2], [314, 142, 12, 1.2], [250, 156, 0, 1.32]];
      const chips = f => CH.map(([x, y, a, s], i) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, f(i))).join('');
      const all = (c, w) => p(WALL, c, w, c) + p(HAND, c, w, c) + RIM(c, w) + chips(() => p(CHIP, c, w, c));
      const chip = i => p(CHIP, i % 2 ? 'url(#as42t)' : 'url(#as42u)', 8, K) + clip('as42c' + i, CHIP, p('M20,-170 L90,12 H36 C44,-50 30,-110 8,-160 Z', TD, 0, 'none', ' opacity=".45"') + range(13, k => ell(-46 + (k * 37 + i * 17) % 92, -118 + (k * 29) % 112, 3.6, 2.6, k % 3 ? TD : YX)) + ell(-24 + i * 6 % 40, -44, 15, 10, TL, 3, TD) + ell(14, -84, 11, 8, TL, 3, TD)) + ln('M-14,-132 C-28,-96 -42,-66 -58,-32', '#FFFFFF', 7, ' opacity=".7"');
      // the cheese: a wavy edge round the feet of the chips, then two runs over the front rim
      const CH2 = 'M4,226 C0,186 40,176 58,190 C78,164 116,160 138,176 C158,150 204,150 220,172 C236,152 268,152 282,172 C300,150 344,150 362,176 C386,160 424,164 442,190 C462,176 500,186 496,226 C500,330 384,388 250,388 C116,388 0,330 4,226 Z';
      const run = (x, y, w, h) => `M${x - w},${y - 84} C${x - w},${y} ${x - w * .7},${y + h * .5} ${x - w * .6},${y + h - w * .5} C${x - w * .5},${y + h + w * .3} ${x + w * .5},${y + h + w * .3} ${x + w * .6},${y + h - w * .5} C${x + w * .7},${y + h * .5} ${x + w},${y} ${x + w},${y - 84} Z`;
      const RUNS = [[56, 362, 25, 76], [104, 388, 20, 30], [442, 362, 25, 54]];
      const arc = (id, y, rx, ry) => `<path id="${id}" d="M${250 - rx},${y} A${rx},${ry} 0 0 0 ${250 + rx},${y}"/>`;
      const wd = (id, z, w, t, f, o, d, e) => { const q = (c, k = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${c}" text-anchor="middle"${k}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`); return q(d, halo(d, o), e) + q(d, halo(d, o)) + q(f); };
      return `<defs>${lin('as42t', [[0, TL], [.6, T], [1, '#D98C32']])}${lin('as42u', [[0, '#FFD98A'], [.6, '#E8A244'], [1, '#C87A26']])}${rg('as42y', [[0, YH], [.35, YL], [.75, Y], [1, '#F2A21C']], 'cx=".4" cy=".35" r=".75"')}${lin('as42i', [[0, ID], [.16, IL], [.36, I], [.75, '#232733'], [1, ID]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('as42h', [[0, IL], [.4, I], [1, ID]])}${lin('as42r', [[0, RL], [.45, R], [1, '#A81E0E']])}${lin('as42w', [[0, '#FFFFFF'], [1, '#FFE9A8']])}${arc('as42a', 236, 560, 50)}${arc('as42b', 324, 560, 50)}${arc('as42d', 424, 300, 60)}</defs>` + sil(all, K)
        + p(HAND, 'url(#as42h)', 11, K) + ln('M536,240 C562,222 582,204 608,194', '#A4ACBD', 8) + p('M604,222 C604,202 656,188 660,206 C664,226 608,242 604,222 Z', '#FFFFFF', 9, K)
        + p(WALL, 'url(#as42i)', 11, K)
        + clip('as42x', WALL, range(60, i => dot((i * 97) % 540 - 20, 340 + (i * 53) % 210, 1.8 + i % 2, i % 3 ? '#0B0C12' : IL, 0, 'none', ' opacity=".6"')) + ln('M36,464 C150,514 350,514 464,464', '#0B0C12', 6))
        + ell(250, 246, 280, 168, 'url(#as42h)', 11, K) + ln('M-14,226 C-4,160 60,116 140,98', '#A4ACBD', 7) + ell(250, 246, 258, 150, ID, 8, K)
        + ell(250, 246, 250, 143, YD) + chips(chip)
        + RUNS.map(a => p(run(...a), K, 17, K)).join('') + p(CH2, K, 18, K) + RUNS.map(a => p(run(...a), '#FFC838')).join('') + p(CH2, 'url(#as42y)')
        + ln('M22,222 C22,200 44,196 60,206 M148,192 C168,170 194,170 210,188 M292,188 C312,170 338,172 352,190', '#FFFFFF', 7, ' opacity=".9"') + ln('M36,318 C90,360 170,374 250,374 C330,374 410,360 464,318', YD, 7, ' opacity=".8"')
        + [[46, 266], [456, 262], [424, 222], [82, 230], [250, 194], [96, 322], [408, 326]].map(([x, y], i) => ell(x, y, 9, 6, i % 2 ? G : R, 4, YX)).join('')
        + RUNS.map(a => ln(`M${a[0] - a[2] * .35},${a[1] + 4} V${a[1] + a[3] * .55}`, '#FFFFFF', 6, ' opacity=".85"') + ln(`M${a[0] + a[2] * .42},${a[1] + 6} L${a[0] + a[2] * .3},${a[1] + a[3] * .6}`, YD, 5, ' opacity=".8"')).join('')
        + wd('as42a', 78, 330, 'ALL-STAR', K, 27, K, 5) + wd('as42a', 78, 330, 'ALL-STAR', 'url(#as42r)', 15, C, 0) + wd('as42b', 72, 214, 'GAME', 'url(#as42r)', 27, K, 5) + wd('as42b', 72, 214, 'GAME', 'url(#as42r)', 15, C, 0)
        + wd('as42d', 60, 372, 'LITTLE ROCK 2042', 'url(#as42w)', 14, '#0B0C12', 4)
        + box(-46, -70, 746, 596); } };

  // ---------- Delhi: the flower fan ----------
  out['allstar_2043.png'] = { colors: ['#F58A1F', '#B5123F', '#FFD23F', '#2F8A3C'],
    about: "Delhi hosts the 2043 All-Star Game for the first time, and somebody has brought a fan, though not the kind who shouts. This is a pankha, a great hand fan covered with flowers, from the Phool Walon Ki Sair, the procession of the flower sellers. The story goes back to the time of the Mughal emperor Akbar Shah II, in about 1812. His son Mirza Jahangir had been sent away from Delhi by the British, and the boy's mother vowed to take flowers to the shrine of the saint Qutbuddin Bakhtiar Kaki at Mehrauli if he came home. He did, and the whole city went along. The emperor had flowers taken to the temple of Yogmaya close by as well, and since then Hindus and Muslims have carried the fans to both places together. The British stopped it in 1942, and it was brought back in the early 1960s. This one is bound in marigolds and roses. ऑल-स्टार गेम is All-Star Game, and दिल्ली is Delhi.",
    svg: () => { const K = '#22091A', O = '#F58A1F', OL = '#FFB84A', OD = '#C2500C', Y = '#FFD23F', YH = '#FFF3AE', YD = '#D98F10', R = '#B5123F', RL = '#EE4A78', RD = '#5E0624', P = '#F27BA6', G = '#2F8A3C', GL = '#6CC25A', GD = '#134A1E', C = '#FFF9EA';
      const SEG = [[[250, -112], [262, -50], [318, -22], [384, 22]], [[384, 22], [472, 82], [508, 190], [470, 292]], [[470, 292], [436, 382], [346, 420], [250, 424]]];
      const at = ([a, b, c, d], t) => [0, 1].map(k => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k]);
      const fine = SEG.flatMap(s => Array.from({ length: 60 }, (_, i) => at(s, i / 59))), len = [0]; fine.forEach((q, i) => i && len.push(len[i - 1] + Math.hypot(q[0] - fine[i - 1][0], q[1] - fine[i - 1][1])));
      const along = n => Array.from({ length: n + 1 }, (_, i) => fine[Math.min(fine.length - 1, len.findIndex(l => l >= len[len.length - 1] * i / n - 1e-6))]);
      const ring = n => { const a = along(n); return [...a, ...a.slice(1, -1).reverse().map(([x, y]) => [500 - x, y])]; };
      const D = 'M250,-112 C262,-50 318,-22 384,22 C472,82 508,190 470,292 C436,382 346,420 250,424 C154,420 64,382 30,292 C-8,190 28,82 116,22 C182,-22 238,-50 250,-112 Z';
      const inn = (s, ...q) => g(`translate(250 196) scale(${s}) translate(-250 -196)`, ...q);
      const ruff = (r, n, a = 0) => { const q = i => { const t = (i / n * 360 + a) * Math.PI / 180; return [r * Math.cos(t), r * Math.sin(t)]; }, z = n1(r * Math.sin(Math.PI / n) * 1.12); return `M${q(0).map(n1)} ` + Array.from({ length: n }, (_, i) => `A${z},${z} 0 0 1 ${q(i + 1).map(n1)}`).join(' ') + ' Z'; };
      const mari = (x, y, s, y2, a) => g(`translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(${s})`, p(ruff(33, 13), y2 ? YD : OD, 7, K), p(ruff(27, 12, 12), y2 ? Y : O), p(ruff(20, 10, 4), y2 ? YD : OD), p(ruff(17, 9, 4), y2 ? '#FFE272' : OL), p(ruff(10, 7, 20), y2 ? YD : OD), p(ruff(7.5, 6, 20), y2 ? YH : '#FFDB8C'));
      const RING = [[250, -112], [250, -46], ...ring(16).slice(2, -1)], rose = ring(22);
      const POLE = 'M234,400 H266 L262,640 C262,662 238,662 238,640 Z';
      const RIB = 'M4,480 C90,456 410,456 496,480 L500,568 C410,544 90,544 0,568 Z', TAIL = 'M36,500 L-54,512 L-28,552 L-60,594 L44,582 Z', mir = s => g('translate(500 0) scale(-1 1)', s);
      const all = (c, w) => p(D, c, w, c) + RING.map(([x, y]) => dot(x, y, 34, c, w, c)).join('') + p(POLE, c, w, c) + p(RIB, c, w, c) + p(TAIL, c, w, c) + mir(p(TAIL, c, w, c));
      const hi = (x, y, z, sx, t, f, o) => { const q = (c, k = '', dy = 0) => g(`translate(${x} ${y + dy}) scale(${sx} 1)`, text(0, 0, z, c, 'Nirmala UI" font-weight="700', t, k)); return q(K, halo(K, o), 6) + q(K, halo(K, o)) + q(f, ' stroke="#FFE9A0" stroke-width="3"'); };
      const vine = p('M150,250 C120,230 104,196 116,160', 'none', 5, Y);
      const leaf = (x, y, a, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,0 C10,-14 30,-16 44,0 C30,16 10,14 0,0 Z', Y, 3, RD));
      const arc = '<path id="as43p" d="M4,542 C90,518 410,518 496,542"/>';
      const dl = (c, k = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-size="60" fill="${c}" text-anchor="middle" font-family="Nirmala UI" font-weight="700"${k}><textPath href="#as43p" startOffset="50%">दिल्ली 2043</textPath></text>`);
      return `<defs>${rg('as43r', [[0, '#E23467'], [.55, R], [1, RD]], 'cx=".5" cy=".35" r=".7"')}${lin('as43y', [[0, '#FFFFFF'], [.45, '#FFF0B0'], [1, '#FFC53A']])}${lin('as43g', [[0, GL], [.45, G], [1, GD]])}${lin('as43o', [[0, YD], [.3, YH], [.6, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}${arc}</defs>` + sil(all, K, [48, 32, 12])
        + p(POLE, 'url(#as43o)', 10, K) + clip('as43q', POLE, range(9, i => ln(`M226,${420 + i * 30} l50,-26`, R, 9)))+ p(POLE, 'none', 10, K) + dot(250, 652, 17, 'url(#as43o)', 8, K)
        + p(D, 'url(#as43r)', 9, K)
        + inn(.8, p(D, 'none', 30, K), rose.map(([x, y], i) => g(`translate(${n1(x)} ${n1(y)})`, i % 2 ? p(ruff(13, 7), C, 5, K) + dot(0, 0, 5, Y) : p(ruff(16, 7), RL, 5, K) + ln('M-6,2 C-6,-8 8,-8 6,2 C4,8 -2,6 0,1', RD, 3.5))).join(''))
        + inn(.7, p(D, 'none', 6, Y))
        + [0, 1].map(m => { const s = vineSide(); return m ? mir(s) : s; }).join('')
        + g('translate(250 26)', p('M0,-44 C16,-22 16,-6 0,10 C-16,-6 -16,-22 0,-44 Z', Y, 5, RD), leaf(6, 8, -28), g('scale(-1 1)', leaf(6, 8, -28)), dot(0, 14, 7, P, 4, RD))
        + RING.map(([x, y], i) => mari(x, y, 1.02, i % 2, i * 41)).join('')
        + hi(250, 206, 92, .98, 'ऑल-स्टार', 'url(#as43y)', 20) + hi(250, 312, 104, 1.08, 'गेम', 'url(#as43y)', 20)
        + p(TAIL, GD, 10, K) + mir(p(TAIL, GD, 10, K)) + p(RIB, 'url(#as43g)', 11, K) + ln('M14,490 C100,468 400,468 486,490 M12,556 C100,534 400,534 488,556', Y, 4)
        + dl(K, halo(K, 14), 4) + dl(K, halo(K, 14)) + dl('url(#as43y)')
        + box(-72, -156, 644, 836);
      function vineSide() { return ln('M170,346 C128,330 98,296 92,250 M92,150 C98,116 118,92 146,76', Y, 5) + leaf(120, 318, -150, .8) + leaf(98, 282, 60, .7) + leaf(100, 118, -10, .7) + leaf(128, 88, -130, .7) + dot(174, 347, 7, P, 4, RD) + dot(152, 72, 7, P, 4, RD); } } };

  return out;
};
