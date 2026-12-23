// 2015: new marks for Caracas, Montreal, Atlanta, Havana Almendares and Asunción.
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
  const onPathY = (id, size, fill, fam, t, w, extra, dy) => g(`translate(0 ${dy})`, onPath(id, size, fill, fam, t, w, extra));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  // ---------- Caracas: the lion in flower ----------
  out['caracas_leones_2015.png'] = { colors: ['#1A347E', '#C8102E', '#FFFFFF'],
    about: "This mane is a tree. The araguaney drops its leaves in the dry months at the start of the year and then flowers all at once, thousands of yellow trumpets on bare branches. Rómulo Gallegos, the novelist, called it the golden spring of the araguaneyes, la primavera de oro. In 1948 he was president of Venezuela, and on May 29 of that year the araguaney was made the national tree. He was not president for long: he had taken office that February, and the army threw him out in November. The tree kept its title. The lion under the flowers has turned the club's blue.",
    svg: () => { const B = '#1A347E', BL = '#3A60C4', BH = '#7C9BEA', BD = '#0F2158', K = '#081233', R = '#C8102E', RL = '#EF4A5E', RD = '#7E0A1E', W = '#FFFFFF', S = '#D6DFF4', Y = '#FFC629', YL = '#FFE480', O = '#E88A12', OD = '#A85A08', FN = 'Cooper Black', X = 250, V = 214;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      // one trumpet flower, five ruffled petals round a dark throat
      const petal = 'M0,4 C-10,-10 -26,-20 -22,-38 C-16,-48 -8,-40 0,-46 C8,-40 16,-48 22,-38 C26,-20 10,-10 0,4 Z';
      const bloom = (x, y, s, a, c = Y) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})`, range(5, i => g(`rotate(${i * 72})`, p(petal, c, 5, K), ln('M-9,-34 C-8,-26 -4,-18 0,-10 M9,-34 C8,-26 4,-18 0,-10', c === Y ? O : Y, 3.5), ln('M-14,-37 C-10,-42 -6,-38 -3,-40', YL, 4))), dot(0, 0, 10, O, 3, OD), dot(0, 1, 4.5, OD));
      const ring = (n, r, s, off, c) => range(n, i => { const a = off + i * 360 / n; return bloom(...at(X, V, r, a), s, a + 90 + i * 23, c); });
      const EAR = 'M128,150 C96,132 92,86 122,74 C154,64 182,88 188,118 Z';
      const FACE = 'M250,76 C208,76 168,92 152,130 C138,166 142,200 152,228 C154,254 160,274 172,292 C188,328 218,350 250,352 C282,350 312,328 328,292 C340,274 346,254 348,228 C358,200 362,166 348,130 C332,92 292,76 250,76 Z';
      const eye = p('M168,178 C182,162 208,166 222,190 C204,200 182,198 168,178 Z', Y, 6, K) + dot(197, 181, 8.5, K) + dot(201, 177, 3, W) + ln('M164,174 C182,156 210,162 226,190', K, 8) + p('M158,152 C178,140 204,142 226,166 C206,158 180,158 160,166 Z', BH, 0) + ln('M226,190 L222,206', K, 6);
      
      const nm = (f, e = '', dy = 0) => onPathY('ccs15a', 122, f, FN, 'LEONES', 470, e, dy), ct = (f, e = '') => onPath('ccs15b', 44, f, FN, 'CARACAS', 250, e);
      const all = (c, w) => range(18, i => dot(...at(X, V, 194, i * 20), 46, c, w, c)) + dot(X, V, 214, c, w, c) + nm(c, halo(c, w + 8)) + ct(c, halo(c, w + 8));
      return `<defs><path id="ccs15a" d="M-60,374 Q250,556 560,374"/><path id="ccs15b" d="M20,464 Q250,584 480,464"/>${lin('ccs15f', [[0, BL], [.6, B], [1, BD]])}${lin('ccs15w', [[0, W], [.6, W], [1, S]])}</defs>` + box(-46, -84, 592, 674) + sil(all, K)
        + dot(X, V, 200, OD, 8, K) + ring(18, 194, 1.02, 0, O) + ring(18, 178, 1.02, 10, Y) + ring(14, 128, 1.05, 4, Y)
        + both(p(EAR, B, 9, K) + p('M132,134 C112,118 112,96 128,90 C146,86 160,98 166,114 Z', RL, 0) + p('M132,134 C124,122 126,108 134,102 C146,102 156,108 162,116 Z', R))
        + p(FACE, 'url(#ccs15f)', 10, K)
        + clip('ccs15c', FACE, both(p('M250,60 C216,70 190,84 176,120 C196,112 214,116 228,132 L240,186 H250 Z', BL) + p('M140,220 C160,232 176,262 186,300 L160,320 Z', BL) + p('M160,226 C174,232 196,234 212,224 C204,244 194,262 184,268 Z', BH, 0, 'none', ' opacity=".55"')) + both(ln('M176,118 C186,104 198,98 212,96 M190,130 C200,118 210,114 222,114', BH, 6)) + p('M236,120 H264 L274,214 H226 Z', BH) + p('M243,116 H257 L262,210 H238 Z', '#A9C0F6'))
        + eye + mir(eye)
        // the muzzle, chin and nose
        + p('M206,294 C208,328 230,344 250,344 C270,344 292,328 294,294 Z', S, 7, K) + p('M222,288 C224,312 236,320 250,320 C264,320 276,312 278,288 Z', R, 6, K) + both(p('M206,284 L216,284 L213,306 Z', W, 3, K))
        + both(p('M250,226 C222,218 180,234 170,264 C166,292 192,306 218,302 C236,300 246,288 250,274 Z', 'url(#ccs15w)', 7, K) + dot(208, 262, 3.6, B) + dot(218, 274, 3.6, B) + dot(202, 276, 3.6, B) + ln('M196,250 L120,236 M194,264 L116,264 M196,278 L124,292', W, 3.6))
        + p('M204,210 C220,200 280,200 296,210 C296,232 270,248 250,254 C230,248 204,232 204,210 Z', R, 8, K) + ln('M226,217 C238,212 254,211 266,213', RL, 7) + ln('M250,250 V276', K, 7)
        + nm(K, halo(K, 30), 8) + nm(K, halo(K, 28)) + nm(R, halo(R, 14), 5) + nm(RL, halo(RL, 5), 3) + nm(W, halo(W, 2))
        + ct(K, halo(K, 20)) + ct(Y); } };

  // ---------- Montreal: the ice palace ----------
  out['montreal_expos_2015.png'] = { colors: ['#003087', '#E4002B', '#FFFFFF'],
    about: "Other cities try to forget about winter. In 1883 Montréal cut it into blocks and built a palace with it. The palace of the first Winter Carnival stood in Dominion Square, and the city's own historians call it the first ice palace built in North America. The architect, Alexander Cowper Hutchison, drew the plans for the ones that followed too. They ran to thousands of blocks, and the great night of the carnival was the siege, when hundreds of snowshoers marched on the walls with fireworks. The carnivals came to an end in 1889. Every one of the palaces, of course, fell to the same enemy, which was spring.",
    svg: () => { const B = '#003087', BL = '#2F6FD0', I1 = '#EAF5FF', I2 = '#C4E0FA', I3 = '#9CC8F2', I4 = '#74ACE6', R = '#E4002B', RL = '#FF5A70', RD = '#93001B', K = '#03163F', W = '#FFFFFF', FN = 'Bahnschrift';
      const mer = (x0, x1, y, h, n) => { const w = (x1 - x0) / (2 * n - 1); return range(n, i => `L${n1(x0 + 2 * i * w)},${y - h} H${n1(x0 + (2 * i + 1) * w)} ` + (i < n - 1 ? `V${y} H${n1(x0 + (2 * i + 2) * w)} ` : '')); };
      const tower = (x0, x1, y, b, h, n, fl) => { const m = 9; return `M${x0},${b} V${y + 44} L${x0 - fl},${y + 22} V${y - h} ${mer(x0 - fl, x1 + fl, y, h, n)} V${y + 22} L${x1},${y + 44} V${b} Z`; };
      const KEEP = tower(168, 332, 62, 460, 26, 4, 16), T1 = tower(26, 122, 158, 460, 24, 3, 13), T2 = tower(378, 474, 158, 460, 24, 3, 13), WALL = `M110,460 V212 ${mer(110, 390, 236, 24, 7)} V460 Z`;
      // courses of cut ice, every block caught by the light its own way
      const ice = (id, d, x0, x1, y0, bw, bh, bow, seed, top) => { let s = '', k = seed; for (let r = 0, y = y0; y < 470; r++, y += bh) for (let x = x0 - 40 - (r % 2) * bw / 2; x < x1 + 40; x += bw) { k = (k * 73 + 41) % 997; const c = [I1, I2, I2, I3, I1, I4, I3][k % 7], f = t => bow * (1 - Math.pow((t - (x0 + x1) / 2) / ((x1 - x0) / 2), 2)), q = t => n1(y + f(t)), z = t => n1(y + bh + f(t));
          s += p(`M${n1(x)},${q(x)} L${n1(x + bw)},${q(x + bw)} V${z(x + bw)} L${n1(x)},${z(x)} Z`, c, 3.4, BL) + ln(`M${n1(x + 6)},${n1(+z(x) - 7)} V${n1(+q(x) + 7)} H${n1(x + bw * .55)}`, W, 3.4) + (k % 3 ? '' : ln(`M${n1(x + bw * .5)},${n1(+z(x) - 6)} L${n1(x + bw * .82)},${n1(+q(x) + 8)}`, W, 4, ' opacity=".8"')); }
        return p(d, I2, 9, K) + clip(id, d, s + p(`M${x0 + (x1 - x0) * .7},0 H${x1 + 40} V470 H${x0 + (x1 - x0) * .7} Z`, B, 0, 'none', ' opacity=".2"') + p(`M${x0 - 30},${top} H${x1 + 30} V${top + 16} H${x0 - 30} Z`, B, 0, 'none', ' opacity=".34"')) + p(d, 'none', 9, K); };
      const flag = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, ln('M0,30 V-62', K, 11) + ln('M0,28 V-58', W, 3.5) + p('M4,-60 C22,-70 36,-50 62,-58 L50,-42 L62,-26 C38,-18 22,-38 4,-28 Z', R, 6, K) + ln('M12,-54 C24,-58 34,-46 46,-49', RL, 5));
      const win = (x, y, w, h) => p(`M${x - w},${y + h} V${y} C${x - w},${y - w * .9} ${x - w * .4},${y - w * 1.5} ${x},${y - w * 1.9} C${x + w * .4},${y - w * 1.5} ${x + w},${y - w * .9} ${x + w},${y} V${y + h} Z`, B, 7, K) + p(`M${x - w * .45},${y + h - 4} V${y} C${x - w * .4},${y - w * .5} ${x - w * .2},${y - w * .9} ${x},${y - w * 1.1} V${y + h - 4} Z`, BL);
      const SNOW = 'M-34,452 C-30,424 4,414 40,424 C70,406 116,406 146,420 C196,402 304,402 354,420 C384,406 430,406 460,424 C496,414 530,424 534,452 C536,486 514,508 484,508 H16 C-14,508 -36,486 -34,452 Z';
      const nm = (f, e = '', dy = 0) => `<text font-family="${FN}" font-weight="700" font-size="186" fill="${f}" text-anchor="middle"${e} transform="translate(0 ${dy})"><textPath href="#mtl15" startOffset="50%"${fit(486)}>EXPOS</textPath></text>`;
      const ct = (f, e = '') => text(250, 484, 58, f, FN, 'MONTRÉAL', fit(330) + ' font-weight="700"' + e);
      const icic = (x0, x1, y, n, bow = 6) => range(n, i => { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, w = (x1 - x0) / n * [.3, .22, .34, .24][i % 4], l = [38, 20, 48, 26, 34, 16, 42][i % 7], q = y + bow * 4 * t * (1 - t); return p(`M${n1(x - w)},${n1(q)} H${n1(x + w)} L${n1(x)},${n1(q + l)} Z`, W, 4, BL); });
      const all = (c, w) => [KEEP, T1, T2, WALL, SNOW].map(d => p(d, c, w, c)).join('') + nm(c, halo(c, w + 6)) + [[250, 40, 1.1], [74, 138, .84], [426, 138, .84]].map(([x, y, s]) => g(`translate(${x} ${y}) scale(${s})`, p('M-2,30 V-62 L62,-58 V-26 L4,-26 Z', c, w, c))).join('');
      return `<defs><path id="mtl15" d="M-30,398 Q250,340 530,398"/>${lin('mtl15r', [[0, RL], [.45, R], [1, '#C00024']])}</defs>` + box(-60, -54, 620, 590) + sil(all, K)
        + flag(250, 40, 1.1) + flag(74, 138, .84) + flag(426, 138, .84)
        + ice('mtl15k', KEEP, 152, 348, 30, 44, 30, 8, 5, 84) + icic(160, 340, 86, 9, 8) + win(212, 164, 13, 36) + win(250, 158, 16, 42) + win(288, 164, 13, 36)
        + ice('mtl15w', WALL, 110, 390, 206, 42, 28, 0, 17, 236)
        + ice('mtl15a', T1, 13, 135, 128, 38, 28, 8, 29, 180) + ice('mtl15b', T2, 365, 487, 128, 38, 28, 8, 71, 180) + icic(18, 130, 180, 6, 8) + icic(370, 482, 180, 6, 8) + win(74, 234, 10, 20) + win(426, 234, 10, 20)
        + p(SNOW, W, 9, K) + p('M-20,476 C60,498 440,498 520,476 C514,494 500,500 484,502 H16 C0,500 -14,494 -20,476 Z', I3)
        + nm(K, halo(K, 32), 9) + nm(K, halo(K, 30)) + nm(W, halo(W, 16)) + nm(RD, halo(RD, 4), 5) + nm('url(#mtl15r)')
        + ct(B); } };

  // ---------- Atlanta: the firefighters' cross ----------
  out['atlanta_braves_2015.png'] = { colors: ['#002D59', '#D0043C'],
    about: "On May 21, 1917, Atlanta burned for the second time. The fire took about 1,900 buildings over some 300 acres and left thousands of people without a home. Engines came from nine Georgia towns, some as far off as Macon and Augusta, and from Chattanooga and Knoxville in Tennessee, and houses were dynamited to clear a gap the flames could not jump. The club has carried fire in its badges since 1871. The 2015 mark is for the braves who run toward it. The cross with four flared arms is the American firefighter's badge, and nobody is quite sure how it came to be. The Dalmatian is easier to explain. He is a carriage dog, at home among horses, so when horses pulled the engines he ran ahead to clear the street, and when the motors came he kept the job of sitting in the firehouse.",
    svg: () => { const N = '#002D59', NL = '#1F5C98', K = '#04152B', R = '#D0043C', RL = '#FF4A6E', RD = '#86002A', O = '#F58A1F', Y = '#FFC83D', YL = '#FFE9A0', W = '#FFFFFF', S = '#DDE3EC', FN = `Rockwell" font-weight="800`;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      // four flared arms with rounded ends
      const cross = k => { const a = 46 * 1, q = [[-a, -a], [-62, -128], [-104, -196 + 0], [-132, -212]]; let d = ''; for (let i = 0; i < 4; i++) { const r = (x, y) => { const t = rad(i * 90), X1 = x * k, Y1 = y * k; return P([250 + X1 * Math.cos(t) - Y1 * Math.sin(t), 250 + X1 * Math.sin(t) + Y1 * Math.cos(t)]); };
          d += `${i ? 'L' : 'M'}${r(-78, -78)} C${r(-84, -130)} ${r(-104, -168)} ${r(-140, -196)} C${r(-90, -262)} ${r(90, -262)} ${r(140, -196)} C${r(104, -168)} ${r(84, -130)} ${r(78, -78)} `; } return d + 'Z'; };
      const C1 = cross(1.08), C2 = cross(.98), C3 = cross(.9);
      // the firehouse Dalmatian, looking right
      const HEAD = 'M150,330 C140,250 142,190 158,140 C168,92 198,52 246,46 C280,42 304,56 318,82 C336,94 368,100 394,112 C414,120 420,140 412,158 C408,172 400,180 388,184 C380,206 352,216 322,214 C304,214 296,222 296,240 C298,276 312,306 330,340 Z';
      const EAR = 'M206,52 C172,44 138,62 122,102 C108,142 108,186 122,216 C134,222 152,212 164,194 C182,166 204,142 220,118 C232,94 228,62 206,52 Z';
      const spot = (x, y, rx, ry, a) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="${N}"/>`;
      const flame = (x, y, w, h, c) => p(`M${x - w},${y} C${x - w * 1.2},${y - h * .4} ${x - w * .3},${y - h * .5} ${x - w * .1},${y - h} C${x + w * .5},${y - h * .7} ${x + w * .3},${y - h * .5} ${x + w * .6},${y - h * .5} C${x + w * 1.3},${y - h * .3} ${x + w},${y} ${x + w},${y} Z`, c, 6, K);
      const nm = (f, e = '', dy = 0) => text(250, 362 + dy, 140, f, FN, 'BRAVES', fit(506) + e);
      const ct = (f, e = '') => onPath('atl15p', 46, f, FN, 'ATLANTA', 214, e);
      const all = (c, w) => p(C1, c, w, c) + p(HEAD, c, w, c) + p(EAR, c, w, c) + nm(c, halo(c, w + 8));
      return `<defs><path id="atl15p" d="M112,432 Q250,472 388,432"/>${lin('atl15', [[0, NL], [.5, N], [1, '#001D3C']])}${lin('atl15w', [[0, W], [.6, W], [1, S]])}${lin('atl15b', [[0, RL], [.5, R], [1, RD]])}</defs>` + box(-46, -46, 592, 592) + sil(all, K)
        + p(C1, Y, 8, K) + ln(cross(1.03), '#B87A10', 4) + p(C2, R, 6, K) + p(C3, 'url(#atl15)', 6, K)
        + clip('atl15c', C3, [[96, 300, 40, 120, R], [404, 300, 40, 120, R], [60, 310, 34, 70, O], [440, 310, 34, 70, O]].map(a => flame(...a)).join(''))
        + p(HEAD, 'url(#atl15w)', 10, K) + clip('atl15d', HEAD, p('M130,350 C190,330 260,300 288,226 C300,206 340,210 392,190 L340,230 L300,360 Z', '#B9C6DA') + spot(262, 78, 17, 13, 20) + spot(224, 160, 15, 12, 40) + spot(196, 222, 19, 15, 10) + spot(256, 214, 13, 16, 20) + spot(298, 186, 9, 7, 0) + spot(166, 262, 13, 16, 0) + spot(240, 262, 15, 12, 0) + spot(236, 118, 9, 11, 10) + spot(268, 158, 7, 8, 0) + spot(326, 186, 6, 5, 0) + spot(344, 172, 4.5, 4, 0) + spot(350, 190, 4, 3.5, 0) + spot(312, 74, 8, 6, 30))
        + ln('M322,178 C348,186 378,180 398,166', K, 7) + ln('M322,178 C314,174 310,168 310,162', K, 6)
        + p('M376,106 C396,102 420,110 422,128 C420,144 400,146 390,138 C380,130 372,116 376,106 Z', K, 5, K) + ln('M388,113 C396,111 404,114 409,119', '#8FA3C4', 5)
        + p('M280,112 C290,98 312,98 322,114 C314,126 292,128 280,112 Z', Y, 7, K) + dot(306, 112, 8, K) + dot(309, 108.5, 2.8, W) + ln('M272,104 C286,84 312,84 328,102', K, 8)
        + p(EAR, N, 10, K) + ln('M196,68 C168,64 146,82 136,112 C130,136 128,160 130,180', NL, 9) + ln('M206,96 C196,122 176,140 160,164', '#001D3C', 7)
        + p('M150,268 C200,296 262,286 300,252 L312,284 C268,320 200,326 150,304 Z', R, 8, K) + ln('M160,284 C204,304 262,296 298,270', RL, 6)
        + nm(K, halo(K, 32), 10) + nm(K, halo(K, 30)) + nm(R, halo(R, 16), 5) + nm(R, halo(R, 14)) + nm('url(#atl15w)')
        + ct(K, halo(K, 14)) + ct(Y); } };

  // ---------- Havana: down the tiled wall ----------
  out['havana_almendares_alacranes_2015.png'] = { colors: ['#1F4FA3', '#E9B93A', '#FFFFFF'],
    about: "The blue scorpion is real. Cuba's commonest scorpion, Heteroctenus junceus, lives nowhere else, and people call it the alacrán azul for the blue tone of its tail and sting, though the rest of it is a dark red. The club has made it blue from end to end. Its venom has long been a folk remedy on the island. The sting hurts, but is seldom dangerous. Here it comes down the wall head first, over the patterned cement tile that Cubans call losa hidráulica or mosaico. The tiles came from Spain, where Catalan makers had them by the 1860s, and early in the 20th century Havana was turning them out itself. In 1908 the best seller of all the Cuban factories was a five-year-old firm named La Cubana.",
    svg: () => { const B = '#1F4FA3', BL = '#4C86DE', BH = '#A9CBF8', BD = '#12316B', K = '#071633', Y = '#E9B93A', YL = '#FFE08C', YD = '#A97A14', W = '#FFFFFF', C = '#F7EFDA', CD = '#DCCFAE', FN = 'Broadway', X = 250, V = 222;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      const dia = r => `M${X},${V - r} L${X + r},${V} L${X},${V + r} L${X - r},${V} Z`;
      // four cement tiles laid as one, a flower where they meet
      const leaf = 'M0,-6 C-30,-30 -34,-74 0,-108 C34,-74 30,-30 0,-6 Z';
      const quarter = p('M0,0 H190 V190 H0 Z', C, 4, CD) + `<path d="M190,60 A130,130 0 0 0 60,190" fill="none" stroke="${YD}" stroke-width="34"/><path d="M190,60 A130,130 0 0 0 60,190" fill="none" stroke="${Y}" stroke-width="24"/>` + p('M190,96 A94,94 0 0 0 96,190 H190 Z', BL) + p('M190,126 A64,64 0 0 0 126,190 H190 Z', C) + p('M190,150 A40,40 0 0 0 150,190 H190 Z', B)
        + g('rotate(135)', p(leaf, B, 4, BD), p('M0,-22 C-14,-40 -16,-66 0,-88 C16,-66 14,-40 0,-22 Z', BL)) + dot(116, 44, 11, Y, 4, YD) + dot(44, 116, 11, Y, 4, YD);
      const tile = g(`translate(${X} ${V}) rotate(45)`, range(4, i => g(`rotate(${i * 90})`, quarter)));
      const seg = (x, y, w, h, a, i) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(`M${-w},${h * .5} C${-w * 1.12},0 ${-w},${-h * .5} ${-w * .8},${-h * .6} C${-w * .3},${-h * .8} ${w * .3},${-h * .8} ${w * .8},${-h * .6} C${w},${-h * .5} ${w * 1.12},0 ${w},${h * .5} C${w * .4},${h * .74} ${-w * .4},${h * .74} ${-w},${h * .5} Z`, 'url(#hav15)', 7, K) + ln(`M${-w * .62},${-h * .22} C${-w * .3},${-h * .42} ${w * .1},${-h * .44} ${w * .4},${-h * .34}`, BH, 6) + ln(`M${-w * .8},${h * .34} C${-w * .3},${h * .5} ${w * .3},${h * .5} ${w * .8},${h * .34}`, BD, 5));
      const BACK = [[276, 62], [250, 64], [224, 62], [198, 57], [172, 50], [147, 42]];
      const TAIL = [[250, 116, 27, 34, 0], [246, 80, 26, 36, -8], [234, 42, 25, 38, -24], [206, 10, 25, 40, -56], [164, -4, 25, 42, -92]];
      const leg = (y, a, b) => { const l = tube([[206, y], [a[0], a[1]], [b[0], b[1]]], [24, 19, 7]); return p(l.d, B, 7, K) + ln(l.side(-.3, .1, .8), BL, 6); };
      const legs = leg(262, [130, 200], [58, 240]) + leg(240, [132, 160], [62, 178]) + leg(218, [140, 124], [84, 112]) + leg(196, [152, 98], [112, 62]);
      const arm = tube([[216, 308], [150, 296], [72, 280], [14, 316], [2, 356]], [34, 32, 38, 40, 34]);
      const CLAW = 'M-26,340 C-62,366 -72,420 -44,470 C-36,484 -20,494 0,496 C-14,476 -14,458 -8,440 C2,452 14,456 30,452 C48,430 50,380 28,344 C12,330 -10,330 -26,340 Z';
      const HEAD = 'M202,286 C196,310 206,334 226,344 C240,350 260,350 274,344 C294,334 304,310 298,286 C280,276 220,276 202,286 Z';
      const PL = 'M0,382 H500 L484,424 L500,468 H0 L16,424 Z', TB = 'M126,462 H374 L352,514 H148 Z';
      const nm = (f, e = '', dy = 0) => text(250, 450 + dy, 72, f, FN, 'ALACRANES', fit(384) + e);
      const ct = (f, e = '') => text(250, 500, 32, f, FN, 'ALMENDARES', fit(184) + e);
      const STG = 'M150,18 C118,24 92,8 92,-16 C94,-42 126,-52 150,-28 Z', ST2 = 'M98,-26 C74,-14 66,10 78,42 C86,22 100,14 118,12 Z';
      const all = (c, w) => p(dia(262), c, w, c) + TAIL.map(([x, y, a, h]) => dot(x, y, a + 2, c, w, c)).join('') + p(STG, c, w, c) + p(ST2, c, w, c) + both(p(CLAW, c, w, c) + p(arm.d, c, w, c)) + p(PL, c, w, c) + p(TB, c, w, c);
      return `<defs>${lin('hav15', [[0, BL], [.55, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('hav15p', [[0, BD], [1, K]])}${lin('hav15y', [[0, YL], [.5, Y], [1, '#CF9A22']])}</defs>` + box(-96, -72, 692, 618) + sil(all, K)
        + p(dia(262), BD, 8, K) + p(dia(250), Y, 0) + clip('hav15t', dia(238), tile) + p(dia(238), 'none', 6, K)
        + p(TB, B, 8, K)
        + both(legs) + both(p(arm.d, 'url(#hav15)', 8, K) + ln(arm.side(.4, .06, .4), BL, 7) + ln('M86,262 L70,300 M20,296 L38,322', K, 6))
        + p(ST2, Y, 7, K) + ln('M92,-10 C82,2 80,14 82,24', YL, 5) + p(STG, 'url(#hav15)', 7, K) + ln('M106,-24 C116,-34 130,-32 140,-24', BH, 6)
        + TAIL.slice().reverse().map(([x, y, w, h, a], i) => seg(x, y, w, h, a, i)).join('') + BACK.slice().reverse().map(([y, w], i) => seg(250, y, w, 38, 0, i)).join('')
        + p(HEAD, 'url(#hav15)', 8, K) + ln('M220,296 C240,288 262,288 278,294', BH, 7) + both(dot(238, 312, 6.5, Y, 4, K) + dot(214, 322, 4.5, Y, 3, K)) + both(p('M226,342 C222,358 230,370 242,372 C250,364 250,352 246,346 Z', B, 6, K))
        + p(PL, 'url(#hav15p)', 9, K) + ln('M22,390 H478 M22,460 H478', Y, 3)
        + nm('url(#hav15y)') + ct(W)
        + both(p(CLAW, 'url(#hav15)', 9, K) + ln('M-36,368 C-54,396 -52,430 -36,456', BH, 8) + ln('M-8,440 C-10,420 -4,404 6,392', K, 7) + dot(4, 356, 6, BL)); } };

  // ---------- Asunción: a sun of lace ----------
  out['asuncion_guaranies_2015.png'] = { colors: ['#A63A1E', '#F2E6CF', '#FFFFFF'],
    about: "Ñandutí again, the lace that gave wings to the club's first hummingbird, and this time the whole wheel. The name is Guaraní and goes back to a spider and its white web. The lace is needlework: threads are stretched like spokes over cloth in a frame, and the figures are woven across them round and round. When it is done the lace is cut away from the cloth, washed and starched. There are more than 350 of these figures, and many have Guaraní names, such as arasa poty, the guava blossom. The best known makers are in Itauguá, near the capital, whose pieces are said to look like suns or wheels. The wheel on this shield is the club's own design, on stripes the color of the country's red earth.",
    svg: () => { const R = '#A63A1E', RL = '#D4603C', RH = '#F0946E', RD = '#6E2010', K = '#2C0B05', C = '#F2E6CF', CD = '#D3BD94', W = '#FFFFFF', X = 250, V = 308, FN = `Berlin Sans FB" font-weight="700`;
      const sh = k => { const q = (x, y) => P([250 + (x - 250) * k, 270 + (y - 270) * k]); return `M${q(20, 34)} C${q(100, 44)} ${q(190, 34)} ${q(250, 4)} C${q(310, 34)} ${q(400, 44)} ${q(480, 34)} C${q(490, 120)} ${q(490, 210)} ${q(478, 300)} C${q(460, 420)} ${q(370, 500)} ${q(250, 556)} C${q(130, 500)} ${q(40, 420)} ${q(22, 300)} C${q(10, 210)} ${q(10, 120)} ${q(20, 34)} Z`; };
      const S0 = sh(1), S1 = sh(.93), th = W;
      const pol = (r, a) => at(X, V, r, a);
      const spokes = (n, a, b, w, c, off = 0) => ln(range(n, i => `M${P(pol(a, off + i * 360 / n))} L${P(pol(b, off + i * 360 / n))} `), c, w);
      const circ = (r, w, c = th) => dot(X, V, r, 'none', w, c);
      // fans, seeds and petals, the figures the needle weaves over the threads
      const fan = (n, r0, r1, sp, c, off = 0) => range(n, i => { const a = off + i * 360 / n; return p(`M${P(pol(r0, a))} L${P(pol(r1, a - sp))} Q${P(pol(r1 + 9, a))} ${P(pol(r1, a + sp))} Z`, c, 2.5, RD) + ln(`M${P(pol(r0 + 12, a))} L${P(pol(r1, a - sp * .45))} M${P(pol(r0 + 12, a))} L${P(pol(r1, a + sp * .45))}`, CD, 2.4); });
      const seed = (n, r, l, w, c, off = 0) => range(n, i => { const a = off + i * 360 / n, [x, y] = pol(r, a); return g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a + 90)})`, `<ellipse rx="${w}" ry="${l}" fill="${c}" stroke="${RD}" stroke-width="2.5"/>` + ln(`M0,${-l * .5} V${l * .5}`, CD, 2.6)); });
      const Q = 156, scal = (r, n, s, c, w, o) => range(n, i => { const [x, y] = pol(r, i * 360 / n); return dot(x, y, s, c, w, o); });
      const wheel = scal(Q, 24, 27, K, 0) + scal(Q, 24, 20, W, 0) + scal(Q + 2, 24, 10, RD, 3, CD) + dot(X, V, Q, RD, 8, W)
        + spokes(72, 30, Q, 2, RH) + fan(12, 84, 142, 12, W) + seed(12, 122, 22, 9, C, 15) + circ(80, 8) + fan(12, 30, 72, 12, W, 15) + circ(28, 6) + dot(X, V, 25, R) + range(8, i => ln(`M${P(pol(0, i * 45))} L${P(pol(26, i * 45))}`, W, 4.5)) + dot(X, V, 9, W, 3, RD);
      const CH = 'M-20,-20 H520 V136 C430,112 340,104 250,104 C160,104 70,112 -20,136 Z';
      const RB = 'M66,424 C180,470 320,470 434,424 L426,494 C320,532 180,532 74,494 Z';
      const nm = (f, e = '', dy = 0) => onPathY('asu15a', 92, f, FN, 'GUARANÍES', 412, e, dy), ct = (f, e = '') => onPath('asu15b', 46, f, FN, 'ASUNCIÓN', 266, e);
      const all = (c, w) => p(S0, c, w, c) + p(RB, c, w, c);
      return `<defs><path id="asu15a" d="M-10,160 Q250,100 510,160"/><path id="asu15b" d="M70,470 Q250,530 430,470"/>${lin('asu15r', [[0, RL], [1, R]])}</defs>` + box(-22, -30, 544, 618) + sil(all, K)
        + p(S0, R, 9, K) + p(sh(.965), C, 0) + clip('asu15s', S1, p('M0,0 H500 V560 H0 Z', 'url(#asu15r)') + range(5, i => p(`M${61 + i * 84},0 H${103 + i * 84} V570 H${61 + i * 84} Z`, RD)) + g(`translate(${X} ${V}) scale(.93) translate(${-X} ${-V})`, wheel) + p('M-20,-20 H520 V196 C430,166 340,156 250,156 C160,156 70,166 -20,196 Z', C, 8, K) + p('M-20,178 C70,150 160,140 250,140 C340,140 430,150 520,178 V186 C430,158 340,148 250,148 C160,148 70,158 -20,186 Z', R)) + p(S1, 'none', 7, K)
        + p(RB, 'url(#asu15r)', 9, K) + ln('M80,440 C186,480 314,480 420,440 M84,482 C186,518 314,518 416,482', C, 3)
        + nm(W, halo(W, 8)) + nm(R) + ct(K, halo(K, 8), 3) + ct(W); } };

  return out;
};
