// 2023: new marks for Panama City, Oklahoma City, Mexico City and Baltimore.
// `data-edge` marks what the renderer trims to.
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
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';
  const range2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  const M = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const both = d => d + M(d);
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // a symmetric solid from its half profile [half width, y], about x = 250
  const turned = q => poly(q.map(([w, y]) => [250 + w, y]).concat(q.slice().reverse().map(([w, y]) => [250 - w, y])));

  // steady pseudo-random numbers, so a drawing never changes between renders
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

  // ---------- Panama City: the golden frog ----------
  out['panama_city_canaleros_2023.png'] = { colors: ['#008253', '#F2B632'],
    about: "The golden frog of Panama, seen from above on a leaf, with one hand up. It lived beside mountain streams, where the water can be too loud for a croak to carry, so it also signals by waving its hands, at rivals and at mates. Strictly speaking it is a toad. Panama keeps a National Golden Frog Day every August 14. A skin fungus reached its streams in the 2000s, the last confirmed sighting in the wild was in 2009, and the species has gone on since in zoos and breeding centers in Panama and abroad. It wears the club's gold without having to be painted.",
    svg: () => { const G = '#008253', GL = '#2FB381', GH = '#9BE6C6', GD = '#00583A', GX = '#003A28', K = '#06211A', Y = '#F2B632', YL = '#FFD873', YH = '#FFF3C4', YD = '#BF7A12', W = '#FFFFFF', C = '#FFF6DC', FN = 'Berlin Sans FB" font-weight="700';
      // a cecropia leaf: lobes standing out round the stalk like the ribs of an umbrella
      const O = [250, 236], LO = range2(11, i => i * 360 / 11 + 90 + 180 / 11), lobe = (a, r) => { const q = (m, d) => P(at(...O, m, a + d)); return `M${q(40, -30)} C${q(r * .5, -15)} ${q(r * .8, -19)} ${q(r * .95, -9)} Q${q(r * 1.05, 0)} ${q(r * .95, 9)} C${q(r * .8, 19)} ${q(r * .5, 15)} ${q(40, 30)} Z`; };
      const LR = a => 262 + 14 * Math.abs(Math.cos(rad(a))), LEAF = LO.map(a => lobe(a, LR(a))).join(' ');
      const F = f => g('translate(246 226) rotate(-14) scale(1.42)', f);
      const BODY = 'M0,-144 C16,-144 36,-128 48,-100 C53,-84 44,-74 40,-64 C52,-50 58,-32 52,-6 C46,18 42,32 38,56 C32,80 16,90 0,90 C-16,90 -32,80 -38,56 C-42,32 -46,18 -52,-6 C-58,-32 -52,-50 -40,-64 C-44,-74 -53,-84 -48,-100 C-36,-128 -16,-144 0,-144 Z';
      const limbs = [ // [curve, widths, hand angle, finger length, fingers]
        [[[38, -40], [84, -44], [112, -84], [122, -132]], [32, 28, 22, 18], -84, 34, 4],
        [[[-38, -40], [-86, -26], [-104, -62], [-112, -96]], [32, 27, 22, 18], -104, 28, 4],
        [[[30, 52], [88, 14], [126, 24], [110, 62], [140, 80]], [40, 38, 28, 22, 17], 24, 32, 5],
        [[[-30, 52], [-88, 2], [-128, 8], [-114, 46], [-142, 62]], [40, 38, 28, 22, 17], 160, 32, 5]].map(([c, w, a, l, n]) => { const T = tube(c, w), e = c[c.length - 1];
        const tips = range2(n, i => { const q = a + (i - (n - 1) / 2) * (n === 4 ? 33 : 27), L = l * (1 - .07 * Math.abs(i - (n - 1) / 2)); return [at(...e, L * .55, q + 3), at(...e, L, q)]; });
        return { T, e, tips }; });
      const toe = (l, c, w, r) => l.tips.map(([m, t]) => ln(`M${P(l.e)} Q${P(m)} ${P(t)}`, c, w) + dot(...t, r, c)).join('');
      const lsil = (c, w) => limbs.map(l => p(l.T.d, c, w, c) + toe(l, c, 12 + w, 8 + w / 2)).join('');
      const limb = (l, i) => toe(l, K, 21, 12.5) + p(l.T.d, 'url(#pa23y)', 9, K) + toe(l, Y, 11, 7.5) + l.tips.map(([, t]) => dot(t[0] - 1.5, t[1] - 2, 3.4, YL)).join('')
        + clip('pa23l' + i, l.T.d, ln(l.T.side(i % 2 ? -.62 : .62), YD, 7) + ln(l.T.side(i % 2 ? .45 : -.45, .08, .95), YH, 4) + [.36, .6, .8].slice(0, i < 2 ? 2 : 3).map((t, j) => ln(l.T.rib(t, j % 2 ? 1.2 : .6, j % 2 ? -.5 : -1.2), K, j === 1 ? 13 : 10)).join(''));
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('pa23a', 108, f, FN, 'CANALEROS', 560, e)}</g>`;
      const cy = (f, e = '') => onPath('pa23b', 50, f, FN, 'PANAMÁ', 172, e);
      const all = (c, w) => p(LEAF, c, w, c) + F(lsil(c, w / 1.42)) + nm(c, halo(c, w * 1.05 + 16), 5) + cy(c, halo(c, w * .9 + 8));
      const lobes = LO.map((a, i) => { const r = LR(a), d = lobe(a, r); return p(d, 'url(#pa23g)', 10, K) + clip('pa23s' + i, d, p(`M${P(O)} L${P(at(...O, 330, a))} L${P(at(...O, 330, a + 22))} Z`, GD, 0, 'none', ' opacity=".6"') + ln(`M${P(O)} L${P(at(...O, r * .93, a))}`, GH, 5) + range(4, k => { const m = at(...O, 130 + k * 32, a); return ln(`M${P(m)} L${P(at(...m, 50, a - 42))} M${P(m)} L${P(at(...m, 50, a + 42))}`, GL, 3.2); })); }).join('');
      return `<defs>${lin('pa23g', [[0, GL], [.4, G], [1, GD]])}${lin('pa23y', [[0, YL], [.5, Y], [1, '#DE9A1E']])}${lin('pa23w', [[0, W], [.55, C], [1, '#F6D88C']])}<path id="pa23a" d="M-36,392 Q250,512 536,392"/><path id="pa23b" d="M150,494 Q250,520 350,494"/></defs>` + box(-66, -72, 632, 634) + sil(all, K)
        + dot(...O, 110, GD) + lobes + clip('pa23c', LEAF, `<g transform="translate(9 13)" opacity=".5">${F(lsil(K, 4) + p(BODY, K, 6, K))}</g>`)
        + F(limbs.map(limb).join('') + p(BODY, 'url(#pa23y)', 9, K)
          + clip('pa23d', BODY, p('M30,-140 C64,-60 70,30 30,96 L80,96 V-140 Z', YD, 0, 'none', ' opacity=".75"') + ln('M-30,-108 C-34,-70 -44,-30 -42,16', YH, 6)
            + p('M-16,-88 C-4,-100 20,-96 24,-82 C26,-70 8,-62 2,-52 C-6,-44 -22,-52 -20,-64 C-19,-74 -26,-80 -16,-88 Z M20,-40 C36,-46 48,-30 44,-14 C40,2 22,4 14,-6 C6,-16 8,-34 20,-40 Z M-34,-24 C-18,-34 -4,-18 -8,0 C-10,14 4,20 2,34 C-2,48 -26,44 -34,28 C-42,12 -46,-16 -34,-24 Z M20,22 C34,16 46,28 38,44 C32,58 24,72 8,70 C-2,68 4,52 10,44 C14,38 12,26 20,22 Z M-12,-126 C-6,-130 4,-128 4,-120 C2,-112 -14,-116 -12,-126 Z', K))
          + p(BODY, 'none', 9, K) + [-1, 1].map(s => p(`M${s * 28},-114 C${s * 40},-124 ${s * 54},-112 ${s * 53},-96 C${s * 52},-84 ${s * 42},-80 ${s * 34},-86 Z`, Y, 7, K) + dot(s * 44, -99, 8.5, K) + dot(s * 44 - 2.5, -102.5, 2.8, W)).join('') + dot(-7, -133, 2.4, K) + dot(7, -133, 2.4, K))
        + nm(K, halo(K, 30), 8) + nm(K, halo(K, 24)) + nm('url(#pa23w)') + cy(K, halo(K, 14)) + cy(YL); } };

  // ---------- Oklahoma City: the wind pump that is a comet ----------
  out['oklahoma_city_comets_2023.png'] = { colors: ['#005DAA', '#89D1F4'],
    about: "A farm windmill is built like a comet: a round bright head, and a tail behind it that shows which way the wind blows, though a comet's wind comes from the sun. On a windmill the tail is called the vane. It swings the wheel around to face the wind, so that it can pump water up for the cattle. The makers put their names on it, and the club has done the same. A museum in Shattuck, in the west of Oklahoma, has been collecting old ones since 1994 and has dozens of them standing in a park.",
    svg: () => { const B = '#005DAA', BL = '#3E93D9', S1 = '#89D1F4', SH = '#D9F2FF', BD = '#003C78', K = '#071A33', W = '#FFFFFF', A = '#5AA9DA', FN = 'Franklin Gothic Heavy';
      const c = [150, 300], R = 186;
      // the vane: a sheet of steel cut into streaming points
      const TAIL = 'M110,130 C250,130 370,84 470,-8 C454,34 446,50 440,64 C526,28 612,-24 690,-100 C662,-30 640,2 622,28 C674,14 718,-10 760,-38 C738,36 706,80 664,116 C704,116 738,110 774,98 C724,170 660,214 604,238 C634,246 662,248 690,246 C590,316 410,390 180,452 Z';
      const blade = a => { const q = (r, d) => P(at(...c, r, a + d)); return `M${q(70, -9)} L${q(R - 8, -8.6)} Q${q(R + 12, -4)} ${q(R + 8, 8)} L${q(70, 5)} Z`; };
      const bl = range2(15, i => i * 24);
      // the four legs of the tower and their cross braces, as far down as the badge goes
      const BASE = 'M136,330 H164 L238,640 H62 Z';
      const steel = (c, w) => ln('M144,340 L80,632 M156,340 L220,632 M104,520 H196 M84,606 H216 M104,520 L212,606 M196,520 L88,606', c, w);
      // letters grow along the vane, away from the wheel
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + [['C', 372, 300, 124, 62], ['O', 437, 271, 134, 68], ['M', 515, 237, 142, 84], ['E', 587, 204, 150, 56], ['T', 643, 178, 158, 60], ['S', 701, 150, 166, 62]].map(([t, x, y, s, w]) => `<g transform="translate(${x} ${y}) rotate(-24)">${text(0, 0, s, f, FN, t, fit(w) + e)}</g>`).join('') + '</g>';
      const cy = (f, e = '') => onPath('ok23c', 44, f, FN, 'OKLAHOMA CITY', 290, e);
      const ring = (r, w) => dot(...c, r, 'none', w + 11, K) + dot(...c, r, 'none', w, S1) + dot(c[0], c[1] - 1.5, r, 'none', w * .35, SH);
      const all = (q, w) => p(BASE, q, w, q) + p(TAIL, q, w, q) + bl.map(a => p(blade(a), q, w, q)).join('') + dot(...c, R - 14, q, w, q) + nm(q, halo(q, w));
      return `<defs>${lin('ok23t', [[0, BL], [.45, B], [1, BD]])}${lin('ok23w', [[0, W], [.5, SH], [1, S1]])}<radialGradient id="ok23b" gradientUnits="userSpaceOnUse" cx="100" cy="220" r="290"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="${SH}"/><stop offset="1" stop-color="${S1}"/></radialGradient><path id="ok23c" d="M354,366 Q500,326 646,254"/></defs>` + box(-72, -128, 875, 798) + sil(all, K)
        + p(BASE, K, 12, K) + steel(K, 28) + steel(S1, 14) + ln('M142,340 L77,632 M153,340 L217,632', SH, 5)
        + p(TAIL, 'url(#ok23t)', 10, K)
        + clip('ok23k', TAIL, p('M200,150 C310,130 390,90 452,26 C430,100 340,150 240,190 Z', S1) + p('M440,64 C530,30 610,-20 676,-82 C640,10 520,80 380,140 Z', BL) + p('M664,116 C580,220 420,290 200,350 L200,460 L700,330 L780,90 Z', BD) + ln('M250,166 C350,140 420,90 458,14 M390,128 C500,90 610,24 684,-84 M630,46 C680,32 720,8 756,-26', SH, 5) + ln('M320,404 C450,366 580,318 680,254', S1, 5))
        + p(TAIL, 'none', 10, K)
        + dot(...c, R - 14, K, 9, K) + bl.map((a, i) => p(blade(a), 'url(#ok23b)', 9, K) + p(`M${P(at(...c, 68, a - 1))} L${P(at(...c, R + 5, a + 2))} L${P(at(...c, R + 5, a + 7))} L${P(at(...c, 68, a + 4))} Z`, A) ).join('')
        + dot(...c, 66, K) + range(5, i => { const d = `M${P(at(...c, 20, i * 72 + 12))} L${P(at(...c, 70, i * 72 + 12))}`; return ln(d, S1, 8); }) + ring(70, 9) + ring(138, 6)
        + dot(...c, 36, 'url(#ok23t)', 9, K) + dot(...c, 21, S1, 6, K) + dot(c[0] - 5, c[1] - 6, 7, W) + range(6, i => dot(...at(...c, 28.5, i * 60 + 40), 2.6, SH))
        + nm(K, halo(K, 26), 7) + nm(K, halo(K, 22)) + nm('url(#ok23w)')
        + cy(K, halo(K, 13)) + cy(S1); } };

  // ---------- Mexico City: the devil's heart ----------
  out['mexico_city_diablos_rojos_2023.png'] = { colors: ['#9B0101', '#111111', '#FFFFFF'],
    about: "A heart of painted tin, the kind that hangs by the dozen in the craft markets of Mexico. Tinsmiths cut it from sheet metal, press the lines in from the back and scallop the edge, and many have a flame on top. This one belongs to a devil. The flame has parted into a pair of horns, and a tail comes out at the point. The lettering is Old English, which in Mexico is at least as much at home on a car window or a forearm as in a book. After seven devils, a pepper, a salamander and a skull, it was time somebody asked what was inside.",
    svg: () => { const R = '#B80A0A', R0 = '#9B0101', RL = '#E23A2E', RH = '#FF9C86', RD = '#5E0000', K = '#111111', Y = '#F6B32C', YL = '#FFE08A', O = '#EC6A1C', W = '#FFFFFF', T = '#D9DDDF', TL = '#F6F8F9', TD = '#8E979C', TX = '#5E676C', FN = 'Old English Text MT';
      const HP = 'M250,470 C214,420 62,342 46,220 C36,140 92,92 150,96 C200,98 236,126 250,164 C264,126 300,98 350,96 C408,92 464,140 454,220 C438,342 286,420 250,470 Z';
      // scallops along the edge: the right half sampled, then mirrored
      const bez = (a, b, d, e, t) => [0, 1].map(i => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * d[i] + t ** 3 * e[i]);
      const fine = [[[250, 164], [264, 126], [300, 98], [350, 96]], [[350, 96], [408, 92], [464, 140], [454, 220]], [[454, 220], [438, 342], [286, 420], [250, 470]]].flatMap(s => range2(120, i => bez(...s, i / 120)));
      const sc = []; { let L = 0; const len = fine.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - fine[i][0], q[1] - fine[i][1]), 0), n = 17, st = len / n; let next = st * 1.5; for (let i = 1; i < fine.length; i++) { L += Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]); if (L >= next && sc.length < n - 2) { sc.push(fine[i]); next += st; } } }
      const scal = (c, w, r = 33) => both(sc.map(q => dot(...q, r, c, w, c)).join(''));
      const HORN = 'M252,150 C262,120 300,112 328,84 C352,58 350,16 322,-34 C384,-6 418,52 400,104 C388,140 352,152 324,156 C300,160 270,168 252,186 Z';
      const HIN = 'M262,158 C284,136 324,128 350,96 C368,72 370,42 360,16 C388,46 394,84 380,108 C362,136 304,138 262,168 Z';
      const TL1 = tube([[250, 462], [262, 510], [318, 534], [390, 512], [448, 460], [510, 446], [550, 404], [546, 326]], [40, 34, 28, 25, 22, 19, 17, 15]);
      const TIP = 'M546,248 C566,276 582,304 598,338 C580,330 564,326 546,332 C530,326 512,330 494,338 C512,306 528,276 546,248 Z';
      const BAND = 'M-6,226 Q250,176 506,226 L488,352 Q250,304 12,352 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('mx23a', 150, f, FN, 'Diablos', 420, e)}</g>`;
      const cy = (f, e = '') => onPath('mx23b', 62, f, FN, 'México', 150, e);
      const all = (c, w) => p(HP, c, w, c) + scal(c, w) + both(p(HORN, c, w, c)) + p(TL1.d, c, w, c) + p(TIP, c, w, c) + p(BAND, c, w, c);
      const rays = range(40, i => { const a = i * 9; return p(`M250,280 L${P(at(250, 280, 330, a))} L${P(at(250, 280, 330, a + 4.5))} Z`, i % 2 ? RL : R0, 0, 'none', ' opacity=".62"'); });
      return `<defs>${lin('mx23r', [[0, RL], [.45, R], [1, RD]])}${lin('mx23t', [[0, '#DDE1E3'], [.5, '#BEC5C9'], [1, '#8A9398']])}${lin('mx23h', [[0, RL], [.6, R], [1, RD]])}${lin('mx23w', [[0, W], [.6, '#F4F0E6'], [1, '#C9C4B8']])}<path id="mx23a" d="M20,322 Q250,274 480,322"/><clipPath id="mx23e"><path d="M500,300 H620 V480 H500 Z"/></clipPath><path id="mx23b" d="M150,388 Q250,366 350,388"/></defs>` + box(-32, -60, 656, 620) + sil(all, K)
        + both(sc.map(q => dot(...q, 33, 'url(#mx23t)', 9, K)).join('')) + p(HP, '#BEC5C9', 42, '#BEC5C9') + both(sc.map(q => { const a = Math.atan2(q[1] - 270, q[0] - 250) * 180 / Math.PI; return dot(...at(...q, 18, a), 5.5, TX) + dot(...at(...q, 18, a).map(v => v + 1.4), 3, TL); }).join(''))
        + p(TL1.d, 'url(#mx23h)', 9, K) + clip('mx23c', TL1.d, ln(TL1.side(-.6), RD, 7) + ln(TL1.side(.4, .1), RH, 4))
        + both((p(HORN, 'url(#mx23h)', 9, K) + p(HIN, Y, 5, K) + ln('M288,152 C330,142 368,124 374,78', YL, 6) + ln('M334,-8 C350,20 354,44 346,68', RH, 6)))
        + p(HP, 'url(#mx23r)', 9, K) + clip('mx23d', HP, rays + p(HP, 'none', 44, RD, ' opacity=".55"') + ln('M84,214 C78,160 110,128 150,130 C178,132 200,142 216,160', RH, 9) + ln('M292,150 C310,134 330,130 352,130', RH, 7))
        + p(HP, 'none', 4, YL, ' stroke-dasharray=".1 13" transform="translate(250 282) scale(.88) translate(-250 -282)"') + p(HP, 'none', 9, K)
        + p(BAND, K, 9, K) + ln('M6,238 Q250,190 494,238 M20,338 Q250,291 480,338', Y, 5)
        + p(TL1.d, 'url(#mx23h)', 9, K, ' clip-path="url(#mx23e)"') + p(TIP, 'url(#mx23h)', 9, K) + ln('M546,272 V316', RH, 5) + p('M546,250 L598,340 C580,332 564,328 546,332 Z', RD, 0, 'none', ' opacity=".45"')
        + nm(R, halo(R, 9), 5) + nm(K, halo(K, 6)) + nm('url(#mx23w)', halo(W, 2.5))
        + cy(K, halo(K, 13)) + cy(YL, halo(YL, 1.5)); } };

  // ---------- Baltimore: the hanging nest ----------
  out['baltimore_orioles_2023.png'] = { colors: ['#DF4601', '#000000'],
    about: "Other birds build a nest. The Baltimore oriole weaves one. It hangs from the end of a branch like a sock, and it is made of grass and strips of bark and whatever else is around: horsehair in the old days, twine and yarn since. The female does the weaving, in about a week, and the male has been known to bring her material. On this one somebody has brought plenty of orange. The one at the door, in the black hood, is the male, which is fair enough, since the black and orange are what got the bird named for the Calverts, the Lords Baltimore.",
    svg: () => { const O = '#DF4601', OL = '#FF7A2B', OH = '#FFC08A', OD = '#972C00', K = '#0B0A0A', KL = '#3A3A40', KH = '#75767F', N = '#CFA76B', NL = '#EFD5A0', NH = '#FFF1CF', ND = '#8A6433', NX = '#523716', W = '#FFFFFF', A = '#A9B4BE', AH = '#E6ECF1', AD = '#66727D', FN = 'Elephant';
      const NEST = 'M122,286 C100,330 60,372 54,434 C50,520 150,556 190,604 C214,632 286,632 310,604 C350,556 450,520 446,434 C440,372 400,330 378,286 Z';
      const BIRD = 'M126,304 C112,250 126,190 160,142 C176,68 216,22 270,20 C308,18 336,36 350,62 C384,72 420,84 456,104 C420,112 382,116 346,118 C350,142 376,168 388,212 C396,250 390,284 380,304 Z';
      const HOOD = 'M90,320 L140,150 C176,128 178,66 216,22 L270,0 L380,40 L470,104 L346,118 C356,142 356,166 350,192 C338,184 332,196 328,210 C318,198 308,204 300,220 C290,206 278,208 268,226 C258,214 248,216 242,226 C232,244 230,280 232,320 Z';
      const WING = 'M136,226 C156,196 196,194 224,218 C236,246 236,280 230,320 H110 C112,286 120,252 136,226 Z', SHO = 'M142,222 C160,198 196,198 220,218 C224,232 220,242 212,250 C190,238 160,238 134,250 C134,240 136,232 142,222 Z';
      const BILL = 'M344,58 C384,68 424,84 462,105 C424,114 384,120 342,118 C334,98 334,76 344,58 Z';
      const TW = tube([[14, 232], [76, 276], [160, 300], [250, 306], [340, 298], [424, 270], [486, 220]], [34, 32, 28, 26, 24, 20, 14]);
      const leaf = (x, y, a, k, id) => { const D = 'M0,0 C10,-14 14,-22 12,-32 C34,-22 52,-30 62,-44 C62,-62 54,-72 50,-88 C32,-84 18,-90 0,-112 C-18,-90 -32,-84 -50,-88 C-54,-72 -62,-62 -62,-44 C-52,-30 -34,-22 -12,-32 C-14,-22 -10,-14 0,0 Z';
        return { s: (c, w) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p(D, c, w / k, c)), d: g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p(D, 'url(#ba23o)', 9 / k, K), clip(id, D, p('M0,10 L0,-120 L80,-120 V10 Z', OD, 0, 'none', ' opacity=".5"')), ln('M0,0 V-94 M0,-34 L42,-52 M0,-34 L-42,-52 M0,-54 L34,-78 M0,-54 L-34,-78', OH, 4.5)) }; };
      const LV = [leaf(24, 240, -40, .98, 'ba23l1'), leaf(62, 272, 205, .8, 'ba23l2'), leaf(478, 228, 38, .98, 'ba23l3'), leaf(440, 262, 152, .8, 'ba23l4')];
      const r = rnd(1871), pick = q => q[Math.floor(r() * q.length)];
      // the weave: long strands swinging round the pouch, then short ones laid across them
      const strands = range(150, () => { const y = 280 + r() * 345, x = 40 + r() * 420, l = 60 + r() * 130, s = (r() - .5) * 90, b = 16 + r() * 30; return ln(`M${n1(x - l / 2)},${n1(y - s / 2)} Q${n1(x)},${n1(y + b)} ${n1(x + l / 2)},${n1(y + s / 2)}`, pick([ND, NL, NL, NH, NX, N, ND, O, NL]), 3 + r() * 4); })
        + range(70, () => { const x = 60 + r() * 380, y = 290 + r() * 325, l = 26 + r() * 50, t = (x - 250) / 190; return ln(`M${n1(x)},${n1(y - l / 2)} Q${n1(x + t * 16)},${n1(y)} ${n1(x + (r() - .5) * 26)},${n1(y + l / 2)}`, pick([NL, NX, NH, ND, O, K]), 3 + r() * 3); });
      const BAND = 'M42,374 Q250,430 458,374 L464,488 Q250,544 36,488 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ba23a', 104, f, FN, 'ORIOLES', 400, e)}</g>`;
      const cy = (f, e = '') => onPath('ba23b', 38, f, FN, 'BALTIMORE', 206, e);
      const all = (c, w) => p(NEST, c, w, c) + p(BIRD, c, w, c) + p(TW.d, c, w, c) + LV.map(l => l.s(c, w)).join('') + p(BAND, c, w, c);
      const wraps = [.2, .235, .27, .7, .735, .77, .8].map((t, i) => { const a = TW.at(t, 1.25), b = TW.at(t + .012, -1.25), d = `M${P(a)} L${P(b)}`; return ln(d, K, 15) + ln(d, i % 3 === 1 ? OL : NL, 8); }).join('');
      return `<defs>${lin('ba23o', [[0, OL], [.5, O], [1, OD]])}${lin('ba23b2', [[0, OL], [.6, OL], [1, O]])}${lin('ba23n', [[0, NL], [.5, N], [1, ND]])}${lin('ba23k', [[0, KL], [.4, '#1B1B1F'], [1, K]])}${lin('ba23t', [[0, '#A87B4B'], [1, '#4C3118']])}${lin('ba23a1', [[0, AH], [.45, A], [1, AD]])}${lin('ba23w', [[0, '#FFA257'], [.45, OL], [1, O]])}<path id="ba23a" d="M36,460 Q250,518 464,460"/><path id="ba23b" d="M146,546 Q250,574 354,546"/></defs>` + box(-84, -10, 668, 662) + sil(all, K)
        + LV.map(l => l.d).join('')
        + p(BIRD, 'url(#ba23b2)', 10, K) + clip('ba23c', BIRD, ln('M262,300 C262,270 276,246 296,232 M304,300 C306,274 318,248 338,226 M344,300 C350,276 356,250 360,228', OL, 7) + p('M388,212 C396,250 390,284 380,304 L340,310 C366,280 372,240 356,180 Z', OD, 0, 'none', ' opacity=".6"') + ln('M362,170 C376,190 384,214 384,240', OH, 5) + p(HOOD, 'url(#ba23k)') + ln('M196,92 C206,62 230,42 262,38', KH, 8) + ln('M206,150 C200,164 194,174 184,184 M240,146 C236,160 230,172 222,182 M276,146 C274,162 268,176 262,188 M312,146 C312,162 308,174 304,186', KL, 6) + p(WING, 'url(#ba23k)', 7, K) + p('M130,262 C160,250 194,250 214,262 L216,276 C190,264 158,264 126,278 Z', W, 5, K) + ln('M150,290 V310 M176,284 V310 M202,286 V310', AH, 5) + p(SHO, 'url(#ba23o)', 6, K) + ln('M154,222 C170,208 192,208 208,220', OH, 5))
        + p(BILL, 'url(#ba23a1)', 9, K) + ln('M344,94 C384,96 420,100 452,105', K, 5) + ln('M356,74 C380,80 402,88 422,96', W, 4)
        + dot(306, 78, 16, '#2B2B30', 0) + dot(306, 78, 11.5, '#8A3B12', 4, KH) + dot(307, 78, 6.5, K) + dot(303, 73, 3.6, W) + p('M280,64 C296,54 318,56 334,68 C316,64 298,64 280,64 Z', KH)
        + p(BIRD, 'none', 10, K)
        + p(NEST, 'url(#ba23n)', 10, K) + clip('ba23d', NEST, strands + p('M122,286 H378 L392,322 Q250,352 104,322 Z', NX, 0, 'none', ' opacity=".5"') + p('M446,434 C440,372 400,330 378,286 L470,286 V640 H250 C320,560 404,520 398,434 Z', NX, 0, 'none', ' opacity=".42"'))
        + p(NEST, 'none', 10, K)
        + p(TW.d, 'url(#ba23t)', 9, K) + ln(TW.side(.3, .03, .97), '#D3A876', 4) + wraps
        + p(BAND, '#17171A', 9, K) + clip('ba23e', BAND, range(60, i => ln(`M${40 + i * 7.2},360 l-5,200`, i % 2 ? '#2E2E34' : '#050505', 3))) + ln('M50,389 Q250,443 450,389 M46,476 Q250,531 454,476', NL, 5, ' stroke-dasharray="12 8"')
        + nm(K, halo(K, 22), 6) + nm(K, halo(K, 16)) + nm('url(#ba23w)') + `<mask id="ba23m">${nm('#FFFFFF')}</mask><g mask="url(#ba23m)">${range(75, i => ln(`M${30 + i * 6},384 l10,160`, OH, 1.6, ' opacity=".6"'))}</g>`
        + cy(K, halo(K, 15)) + cy(NH); } };

  return out;
};
