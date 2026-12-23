// 2018: new marks for Belgrade, Casablanca and Valencia (Venezuela), and the All-Star Game in Nashville.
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

  // ---------- Belgrade: the wolf's head breaks out of the crest, the name between its ears ----------
  out['belgrade_wolves_2018.png'] = { colors: ['#56616E', '#C6363C'],
    about: "Vuk is the Serbian word for a wolf, and also a common name for a boy. Families that had lost children gave it so that witches and evil spirits would leave the next one alone, which is how Vuk Karadžić, who wrote the first dictionary of the reformed Serbian language, came by his. It was printed in 1818, two hundred years before this crest, in the Cyrillic alphabet he had pared down until people could write as they speak and read as it is written. So the wolf wears his letters between its ears: БЕОГРАД, Belgrade, and ВУКОВИ, Wolves. For the first time he looks straight out, and the football shield behind him is striped red and white.",
    svg: () => { const G = '#56616E', GL = '#8995A3', GH = '#BCC5CE', GD = '#3A434E', GX = '#272E37', K = '#12161C', W = '#F6F8FA', R = '#C6363C', RL = '#E8646A', RD = '#8F1E26', RX = '#671119', FN = 'Franklin Gothic Heavy';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s), half = pts => 'M' + pts.concat(pts.slice().reverse().map(([x, y]) => [500 - x, y])).map(P).join(' L') + ' Z';
      const SH = 'M250,-34 C312,-34 372,-22 424,4 C428,90 474,150 474,262 C474,404 372,492 250,556 C128,492 26,404 26,262 C26,150 72,90 76,4 C128,-22 188,-34 250,-34 Z';
      const HEAD = half([[250, 176], [212, 170], [176, 178], [146, 128], [88, 62], [56, 34], [44, 96], [50, 168], [72, 224], [36, 270], [64, 272], [34, 326], [68, 322], [48, 378], [88, 366], [82, 418], [122, 400], [126, 450], [164, 428], [178, 476], [212, 456], [232, 498], [250, 510]]);
      const EARS = 'M68,66 L74,150 L98,210 C112,196 132,186 158,184 L134,142 Z', EARD = 'M68,66 L80,146 L112,196 L98,210 L74,150 Z';
      const all = (c, w) => p(SH, c, w, c) + p(HEAD, c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + onPath('bel18a', 92, f, FN, 'ВУКОВИ', 222, e) + '</g>';
      return `<defs>${lin('bel18r', [[0, RL], [.35, R], [1, RD]])}${lin('bel18f', [[0, GL], [.35, G], [1, GD]])}${lin('bel18m', [[0, GH], [1, W]])}${lin('bel18e', [[0, '#FFE27A'], [1, '#E08A14']])}<path id="bel18a" d="M106,134 Q250,106 394,134"/><path id="bel18b" d="M110,36 Q250,12 390,36"/></defs>` + box(18, -44, 464, 610) + sil(all, K)
        + clip('bel18s', SH, `<rect x="0" y="-50" width="500" height="620" fill="url(#bel18r)"/>` + range(7, i => p(`M${62 + i * 64},150 h32 V560 h-32 Z`, W)) + p('M0,-50 H500 V176 H0 Z', 'url(#bel18r)'))
        + p(SH, 'none', 10, K) + `<g>${onPath('bel18b', 38, W, FN, 'БЕОГРАД', 188)}</g>`
        + p(HEAD, 'url(#bel18f)', 11, K)
        + clip('bel18h', HEAD, mir(
          // the ruff in layers, dark then pale
          p('M30,250 L96,232 L118,300 L150,350 L176,410 L250,440 V520 H20 Z', GD) + p('M250,512 L236,470 L214,462 L206,424 L176,430 L172,392 L138,398 L144,352 L108,352 L124,310 L88,300 L120,262 L170,300 L250,330 Z', GL)
          + p('M250,500 L240,456 L220,444 L214,410 L186,408 L188,372 L156,366 L166,330 L134,318 L156,292 L250,320 Z', 'url(#bel18m)')
          + ln('M62,284 L84,276 M58,338 L84,322 M70,384 L96,360 M104,410 L118,388 M146,440 L150,414 M192,466 L188,444', GL, 6)
          // forehead: a dark blaze between lighter brows
          + p('M250,170 L212,168 L176,178 L196,224 L226,256 L238,300 L250,310 Z', GD) + p('M250,170 L236,170 L230,204 L240,246 L250,262 Z', GX)
          + p('M176,184 C140,194 112,216 98,250 L132,250 C146,236 170,232 196,242 L222,262 L204,222 Z', GH) + p('M176,184 C150,192 128,204 114,222 C146,212 176,216 208,236 L200,216 Z', W)))
        + mir(p(EARS, RD, 7, K) + p(EARD, RX) + ln('M112,196 L98,140 M130,188 L112,150', GH, 6))
        + mir(p('M132,256 C152,240 184,244 216,280 C190,292 150,288 132,256 Z', K, 10, K) + p('M144,260 C160,248 184,252 208,276 C186,284 158,280 144,260 Z', 'url(#bel18e)') + dot(182, 267, 9, K) + dot(179, 263, 3, '#fff') + p('M124,246 C150,226 190,232 224,276 L216,282 C188,250 156,244 130,256 Z', K, 3, K))
        // the muzzle
        + p(half([[250, 268], [226, 276], [214, 330], [186, 372], [190, 404], [216, 424], [250, 430]]), W, 8, K) + clip('bel18z', half([[250, 268], [226, 276], [214, 330], [186, 372], [190, 404], [216, 424], [250, 430]]), mir(p('M250,260 L222,270 L212,336 L236,350 L250,346 Z', G) + p('M250,260 L236,262 L232,340 L250,346 Z', GL) + p('M180,372 L196,372 L222,416 L250,420 V440 H180 Z', GH)))
        + p('M250,470 L222,456 L212,428 L250,436 L288,428 L278,456 Z', GH, 7, K) + p('M226,430 L232,446 L240,434 Z M274,430 L268,446 L260,434 Z', W, 3, K)
        + p('M250,338 C274,336 292,344 292,356 C290,374 268,386 250,392 C232,386 210,374 208,356 C208,344 226,336 250,338 Z', K, 4, K) + p('M224,352 C234,345 262,344 272,349 C262,354 238,356 224,352 Z', '#7D8894') + ln('M250,390 V408 M250,408 C236,424 214,424 200,410 M250,408 C264,424 286,424 300,410', K, 8)
        + [[206, 384], [216, 396], [200, 396]].map(([x, y]) => mir(dot(x, y, 3.4, GD))).join('')
        + p(HEAD, 'none', 11, K)
        + nm(K, halo(K, 22), 6) + nm(K, halo(K, 18)) + nm(W); } };

  // ---------- Casablanca: the aoudad of the Atlas in a lobed Moroccan arch ----------
  out['casablanca_atlas_2018.png'] = { colors: ['#C1272D', '#006233', '#F7EBD0', '#E0A33A'],
    about: "The wild sheep of these mountains is the aoudad, or Barbary sheep, and it is found along the whole Atlas range, from Morocco into Algeria and Tunisia. Its horns sweep out, back and in again and can pass 76 centimeters, and a fringe of long hair hangs from the throat down to the chest. It can live on the water in the plants it eats, though it will drink, and wallow, when it gets the chance. The horns are too big for the crest, a lobed arch over a green lattice of eight-pointed stars. Under the club's name is the city's in Arabic, الدار البيضاء, the white house.",
    svg: () => { const R = '#C1272D', RD = '#7E1218', RL = '#E45A54', V = '#006233', VL = '#1C8A53', VD = '#00391E', C = '#F7EBD0', K = '#1A0F0A', Y = '#E0A33A', YL = '#F8D283', YD = '#A86A1C', YX = '#6E3F10', FN = 'Wide Latin';
      const lobe = (r, n, cy) => { const a0 = 180, st = 180 / n; let d = 'M' + P(at(250, cy, r, a0)); for (let i = 1; i <= n; i++) { const q = r * Math.sin(rad(st / 2)) * 1.12; d += ` A${n1(q)},${n1(q)} 0 0 1 ${P(at(250, cy, r, a0 + i * st))}`; } return d; };
      const sh = (r, k) => lobe(r, 7, 196) + ` V${380 - k * .3} C${250 + r},${470 - k} 350,${530 - k} 250,${572 - k * 1.3} C150,${530 - k} ${250 - r},${470 - k} ${250 - r},${380 - k * .3} Z`;
      const SH = sh(214, 0), IN = sh(188, 22);
      const H1 = tube([[306, 170], [296, 96], [238, 26], [140, 2], [46, 40], [10, 128], [40, 204], [84, 226]], [92, 92, 86, 76, 62, 44, 24, 9]), H2 = tube([[346, 164], [352, 96], [316, 20], [240, -28], [150, -34], [90, -10]], [70, 70, 64, 54, 40, 18]);
      const ribs = (h, a, b, n) => range(n, i => { const t = a + (b - a) * i / (n - 1); return ln(h.rib(t, -.95, .95, .03), YX, 7 - i * .22) + ln(h.rib(t + .014, -.8, .3, .03), YL, 4 - i * .14); });
      const HEAD = 'M268,150 C300,130 344,136 364,164 C382,196 404,238 432,278 C446,298 450,316 440,330 C432,346 412,352 392,348 C366,350 346,356 330,374 C300,384 262,372 246,340 C228,300 226,190 268,150 Z';
      const NECK = 'M250,190 C196,220 140,300 112,390 L90,500 H372 C368,404 352,372 336,346 Z';
      const EAR = 'M262,206 C226,192 184,196 150,222 C176,250 226,256 266,238 Z';
      const LK = [[328, 366, 330, 470, 26], [300, 360, 286, 476, 28], [272, 340, 244, 480, 28], [354, 366, 374, 452, 22], [252, 306, 206, 470, 26]];
      const HD = s => g('translate(48 -8) scale(.86)', s);
      const lock = ([x, y, u, v, w], i) => p(`M${x - w * .7},${y} C${x - w * 1.4},${y + 50} ${u - w * 1.5},${v - 50} ${u - 4},${v} C${u + w * .4},${v - 40} ${x + w * 1.4},${y + 60} ${x + w * .7},${y} Z`, i % 2 ? YL : C, 7, K) + ln(`M${x},${y + 14} C${x - w * .4},${y + 50} ${u - w * .2},${v - 60} ${u},${v - 26}`, YD, 5);
      const star8 = (x, y, r) => p('M' + range2(16, i => P(at(x, y, i % 2 ? r * .74 : r, i * 22.5))).join(' L') + ' Z', 'none', 3.5, VL);
      const all = (c, w) => p(SH, c, w, c) + HD(p(H1.d, c, w / .86, c) + p(H2.d, c, w / .86, c) + p(HEAD, c, w / .86, c));
      const ar = (f, e = '', dy = 0) => text(250, 520 + dy, 44, f, 'Dubai', 'الدار البيضاء', ' font-weight="700" direction="rtl"' + e);
      const nm = (f, e = '', dy = 0) => text(250, 470 + dy, 84, f, FN, 'ATLAS', fit(330) + e);
      return `<defs>${lin('cas18g', [[0, VL], [.5, V], [1, VD]])}${lin('cas18r', [[0, RL], [.3, R], [1, RD]])}${lin('cas18h', [[0, YL], [.5, Y], [1, YD]])}${lin('cas18i', [[0, Y], [1, YX]])}${lin('cas18f', [[0, '#F0BE68'], [.6, '#D08F3A'], [1, YD]])}</defs>` + box(18, -92, 454, 674) + sil(all, K)
        + p(SH, C, 9, K) + p(IN, 'url(#cas18g)', 8, K)
        + clip('cas18c', IN, range(6, j => range(6, i => star8(62 + i * 76, 60 + j * 76, 34))) + p('M0,404 H500 V600 H0 Z', 'url(#cas18r)'))
        + clip('cas18n', IN, HD(p(NECK, 'url(#cas18f)', 9, K) + ln('M226,236 C184,280 160,340 146,392 M212,300 C196,330 186,356 180,392', YD, 7)))
        + clip('cas18k', IN, HD(LK.slice().reverse().map(lock).join('')) + p('M0,404 H500 V600 H0 Z', 'url(#cas18r)') + ln('M0,404 H500', K, 18) + ln('M0,404 H500', Y, 7))
        + p(IN, 'none', 8, K)
        + HD(p(H2.d, 'url(#cas18i)', 10, K) + ribs(H2, .06, .8, 12) + p(H2.d, 'none', 10, K)
        + p(HEAD, 'url(#cas18f)', 10, K)
        + clip('cas18d', HEAD, p('M330,140 C352,190 372,250 396,300 L460,300 L420,200 L370,140 Z', YL) + p('M382,290 C400,276 424,274 450,290 V360 H360 C364,330 370,304 382,290 Z', C) + p('M240,330 C290,350 330,346 366,330 L350,390 H230 Z', YD) + ln('M262,300 C288,318 316,318 340,304', YD, 7))
        + p(HEAD, 'none', 10, K)
        + p('M424,284 C436,290 440,302 436,312 C426,308 420,296 424,284 Z', K, 4, K) + ln('M440,328 C422,332 404,328 392,316', K, 7)
        + p('M296,216 C312,198 340,198 356,218 C342,236 312,236 296,216 Z', C, 8, K) + dot(330, 216, 13, YX) + p('M317,211 h27 v9 h-27 Z', K, 3, K) + ln('M286,206 C308,190 342,190 368,212', K, 10) + dot(336, 208, 3.4, '#fff')
        + p(EAR, 'url(#cas18f)', 9, K) + p('M250,216 C222,208 196,212 174,224 C200,236 226,236 250,228 Z', YX)
        + p(H1.d, 'url(#cas18h)', 11, K) + ln(H1.side(-.55, .5, .95), YL, 6) + ribs(H1, .04, .86, 19) + p(H1.d, 'none', 11, K))
        + nm(K, halo(K, 24), 6) + nm(K, halo(K, 20)) + nm(C) + ar(K, halo(K, 11)) + ar(YL); } };

  // ---------- Valencia: a heaving line with a monkey's fist, thrown like a ball ----------
  out['valencia_navegantes_2018.png'] = { colors: ['#004C6D', '#F2B134'],
    about: "The ball is a knot. A monkey's fist is tied in the end of a heaving line to give it weight, so that a sailor can throw it from the ship to the shore. Valencia's port is Puerto Cabello, on the coast to the north. Cabello means hair, and the story told there is that the water was so calm a ship could be tied up with a single one. Some historians say that it was only the name of a smuggler, Andrés Cabello. The club has gone with rope.",
    svg: () => { const N = '#004C6D', NL = '#1F86AD', NH = '#8FD0E6', ND = '#00293D', K = '#04151F', Y = '#F2B134', YL = '#FFE08A', YD = '#B8761A', YX = '#6B3E0A', W = '#FFFFFF', FN = 'Forte';
      const line = q => 'M' + q.map(P).join(' L'), CX = 250, CY = 118, Q = 168;
      // a laid rope along a curve: gold with the twist of its strands
      const rope = (pts, w, n) => { const T = tube(pts, [w, w]); return { d: T.d, s: p(T.d, 'url(#val18y)', 9, K) + clip('val18' + n + pts.length, T.d, range(n, i => { const t = i / n, u = Math.min(1, t + .62 / n); return ln(`M${P(T.at(t, -1.1))} Q${P(T.at((t + u) / 2 - .1 / n, 0))} ${P(T.at(u, 1.1))}`, YX, 5) + ln(`M${P(T.at(Math.min(1, t + .32 / n), -.75))} Q${P(T.at(Math.min(1, (t + u) / 2 + .2 / n), 0))} ${P(T.at(Math.min(1, u + .3 / n), .6))}`, YL, 4); })) + p(T.d, 'none', 9, K) }; };
      // the knot: a ball wound three ways, four turns each; every side shows the turns of one winding
      const rx = rad(-27), ry = rad(-38), rz = rad(-9);
      const rot = ([x, y, z]) => { let a = x * Math.cos(ry) + z * Math.sin(ry), c = -x * Math.sin(ry) + z * Math.cos(ry), b = y * Math.cos(rx) - c * Math.sin(rx); return [a * Math.cos(rz) - b * Math.sin(rz), a * Math.sin(rz) + b * Math.cos(rz)]; };
      const S = (f, s, t, k = 1) => { const u = Math.tan(s * Math.PI / 4), v = Math.tan(t * Math.PI / 4), a = [[u, v, 1], [1, u, v], [v, -1, u]][f], l = Math.hypot(...a), [x, y] = rot(a.map(k => k / l)); return [CX + x * Q * k, CY + y * Q * k]; };
      const seq = (n, f) => range2(n + 1, i => f(-1 + 2 * i / n));
      // each turn is a round rope, so it stands proud of the ball and its ends tuck under the next winding
      const H = 1 / 3, turn = (f, i) => { const m = -1 + H + i * 2 * H, b = (s, q) => S(f, s, m + q * H * .97, 1 + .085 * Math.sqrt(Math.max(0, 1 - q * q)) - .02), D = line([...seq(14, s => S(f, s, m - H * .97, .985)), ...range2(9, q => b(1, -1 + q / 4)), ...seq(14, s => S(f, -s, m + H * .97, .985)), ...range2(9, q => b(-1, 1 - q / 4))]) + ' Z';
        return { d: D, s: p(D, 'url(#val18y)', 8, K) + clip('val18t' + f + i, D, ln(line(seq(14, s => S(f, s, m + H * .8))), YX, 12, ' opacity=".45"') + ln(line(seq(14, s => S(f, s, m - H * .85))), YX, 7, ' opacity=".35"') + range(7, j => { const s = -1.32 + j * .4, tw = (o, a, z) => line(range2(9, q => { const u = a + (z - a) * q / 8; return S(f, s + o + .2 * u + .05 * Math.sin(u * Math.PI), m + u * H); })); return ln(tw(0, -1, 1), YX, 7) + ln(tw(.17, -.62, .3), YL, 8); })) + p(D, 'none', 11, K) }; };
      const TURNS = [0, 1, 2].flatMap(f => [0, 2, 1].map(i => turn(f, i)));
      const TAIL = rope([[392, 60], [480, 40], [560, 96], [588, 220], [560, 352], [470, 420], [330, 436], [160, 430], [20, 440], [-48, 470]], 34, 58);
      const nm = (f, e = '', dy = 0, dx = 0) => text(250 + dx, 340 + dy, 158, f, FN, 'Navegantes', fit(590) + e);
      const ci = (f, e = '', dy = 0) => text(262, 506 + dy, 58, f, 'Franklin Gothic Heavy', 'VALENCIA', fit(300) + e);
      const all = (c, w) => dot(CX, CY, Q, c, w, c) + TURNS.map(t => p(t.d, c, w, c)).join('') + p(TAIL.d, c, w, c) + nm(c, halo(c, w + 22)) + ci(c, halo(c, w + 16));
      return `<defs>${lin('val18y', [[0, YL], [.45, Y], [1, YD]])}${lin('val18n', [[0, NL], [.5, N], [1, ND]])}${lin('val18w', [[0, W], [.55, W], [1, NH]])}<radialGradient id="val18s" cx=".36" cy=".3" r=".78"><stop offset=".55" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}" stop-opacity=".5"/></radialGradient></defs>` + box(-74, -68, 690, 604) + sil(all, K)
        + TAIL.s + dot(CX, CY, Q * .97, YX, 8, K) + TURNS.map(t => t.s).join('') + dot(CX, CY, Q * 1.03, 'url(#val18s)')
        + p('M-62,458 L-34,452 L-28,486 L-56,492 Z', N, 7, K)
        + ci(K, halo(K, 16)) + ci(Y)
        + nm(K, halo(K, 40), 7) + nm(K, halo(K, 34)) + nm(N, halo('url(#val18n)', 22)) + nm(K, halo(K, 6)) + nm('url(#val18w)'); } };

  // ---------- the 2018 All-Star Game: blocks of wood type, locked up for a poster ----------
  out['allstar_2018.png'] = { colors: ['#DD052B', '#19235F', '#F3DDB0'],
    about: "Nashville hosts the 2018 All-Star Game, and it is announced the way the city has announced its shows since 1879, when the brothers Charles and Herbert Hatch opened the printing shop that became Hatch Show Print. It still sets its posters by hand from wood type, one color at a time. The logo is a stack of those blocks in letters that don't match, with a star standing in for the hyphen. On real blocks the letters are cut backwards, so that they print the right way round; these have been turned to save anyone finding a mirror.",
    svg: () => { const R = '#DD052B', RD = '#9A0018', RL = '#F4506A', N = '#19235F', NL = '#3A4A9C', ND = '#0C1338', C = '#F6E3BA', CL = '#FFF6DE', CD = '#D9B277', T = '#B5793C', TD = '#7C4A1D', TX = '#4F2B0E', K = '#140C08', Y = '#F4B93A', YL = '#FFE08C', YD = '#B87812';
      const ink = { r: ['url(#as18r)', CL, RD, RL], n: ['url(#as18n)', CL, ND, NL], c: ['url(#as18c)', R, CD, '#fff'], d: ['url(#as18c)', N, CD, '#fff'] }, Z = 20;
      // a block: x, y, width, height, what is on it, its font and size, the width of the word, the ink
      const B = [[-6, -8, 128, 138, 'A', 'Rockwell', 134, 108, 'r'], [128, 4, 112, 126, 'L', 'Bernard MT Condensed', 126, 76, 'd'], [246, -2, 112, 132, 'L', 'Bernard MT Condensed', 132, 76, 'n'], [364, -20, 146, 150, '*', '', 0, 0, 'c'],
        [6, 156, 112, 134, 'S', 'Elephant', 134, 84, 'c'], [124, 156, 128, 134, 'T', 'Rockwell', 134, 100, 'n'], [258, 156, 128, 134, 'A', 'Elephant', 134, 112, 'r'], [392, 156, 128, 134, 'R', 'Rockwell', 134, 104, 'd'],
        [-10, 316, 306, 108, 'GAME', 'Rockwell', 100, 272, 'n'], [302, 316, 206, 108, '2018', 'Bernard MT Condensed', 102, 176, 'c'],
        [4, 450, 510, 84, 'NASHVILLE', 'Bernard MT Condensed', 78, 474, 'r']];
      const cap = { Rockwell: .69, 'Bernard MT Condensed': .795, Elephant: .74, 'Wide Latin': .68 };
      const blk = ([x, y, w, h, t, f, s, tw, c], i) => { const [bg, fg, sh, hi] = ink[c], cx = x + w / 2, by = y + h / 2 + s * cap[f] / 2, D = `M${x + 5},${y} H${x + w - 5} Q${x + w},${y} ${x + w},${y + 5} V${y + h - 5} Q${x + w},${y + h} ${x + w - 5},${y + h} H${x + 5} Q${x},${y + h} ${x},${y + h - 5} V${y + 5} Q${x},${y} ${x + 5},${y} Z`;
        const grain = range(Math.round(h / 13), j => { const v = y + 8 + j * 13, b = Math.sin(i * 7 + j * 2.3) * 5; return ln(`M${x},${n1(v)} C${n1(x + w * .3)},${n1(v + b)} ${n1(x + w * .7)},${n1(v - b)} ${x + w},${n1(v + b * .5)}`, sh, 2.4, ' opacity=".5"'); });
        const wd = (fill, e = '', dy = 0) => text(cx, by + dy, s, fill, f, t, fit(tw) + ' font-weight="' + (f === 'Rockwell' ? 900 : 400) + '"' + e);
        const art = t === '*' ? dot(cx, y + h / 2, 61, N, 5, K) + dot(cx, y + h / 2, 53, 'none', 3, CL) + p(star5(cx, y + h / 2 + 7, 56, .46), K, 8, K) + p(star5(cx, y + h / 2 + 3, 56, .46), 'url(#as18y)', 5, K) + range(5, k => p(`M${P([cx, y + h / 2 + 3])} L${P(at(cx, y + h / 2 + 3, 56, -90 + k * 72))} L${P(at(cx, y + h / 2 + 3, 25.8, -54 + k * 72))} Z`, YD, 0, 'none', ' opacity=".75"')) + p(star5(cx, y + h / 2 + 3, 56, .46), 'none', 5, K) : wd(sh, halo(sh, 5), 4) + wd(fg);
        return p(`M${x},${y + h - 8} V${y + h + Z} H${x + w} V${y + h - 8} Z`, 'url(#as18w)', 7, K) + range(Math.round(w / 22), j => ln(`M${n1(x + 10 + j * 22)},${y + h + 5} q4,6 0,${Z - 8}`, TX, 2.6, ' opacity=".6"')) + p(D, bg, 7, K) + clip('as18b' + i, D, grain + ln(`M${x + 7},${y + h - 4} V${y + 7} H${x + w - 6}`, hi, 5, ' opacity=".7"') + art) + p(D, 'none', 7, K); };
      const all = (c, w) => B.map(([x, y, a, h]) => p(`M${x},${y} h${a} v${h + Z} h${-a} Z`, c, w, c)).join('') + p('M6,100 H510 V540 H6 Z', c, w, c);
      return `<defs>${lin('as18r', [[0, '#EE2C4A'], [.5, R], [1, '#B80322']])}${lin('as18n', [[0, '#2B3987'], [1, N]])}${lin('as18c', [[0, CL], [1, C]])}${lin('as18w', [[0, TD], [.35, T], [1, TD]])}${lin('as18y', [[0, YL], [1, Y]])}</defs>` + box(-20, -30, 550, 594) + sil(all, K)
        + p('M6,100 H510 V540 H6 Z', K) + B.map(blk).join(''); } };

  return out;
};
