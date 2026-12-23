// 2025: first marks for Kingston and Tunis, new marks for Vancouver, Jakarta, Prague and Little Rock.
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

  // ---------- Kingston: the doctorbird ----------
  out['kingston_doctorbirds.png'] = { colors: ['#0A7D55', '#F2B71C', '#15171A'],
    about: "The doctorbird is a hummingbird, and the two streamers are its tail. They are longer than the rest of the bird, and here they cross and close around the club's name. It is Jamaica's national bird and lives nowhere else. Nobody is certain where the name comes from. The usual story is that the black crest and the long tail made people think of the top hat and tailcoat of an old-time doctor. The green, gold and black are its colors and the flag's as well. The red bill is just the bird. The Doctorbirds joined in 2025 and play in the Caribbean division.",
    svg: () => { const G = '#0A7D55', GL = '#23B47D', GH = '#97F2C4', GD = '#054C35', GX = '#032B1F', K = '#0C0F10', X = '#15171A', XL = '#4A5257', Y = '#F2B71C', YL = '#FFD966', YH = '#FFF3C0', YD = '#B97C06', R = '#D8322A', RL = '#FF7A62', RD = '#8E1713', W = '#FFFFFF', FN = 'Showcard Gothic';
      const TL = tube([[262, 300], [214, 330], [120, 340], [34, 366], [2, 432], [56, 500], [180, 528], [300, 552], [404, 604]], [24, 34, 38, 40, 40, 40, 40, 44, 14]);
      const PANEL = 'M250,330 C330,344 420,338 470,372 C516,410 500,470 444,498 C390,520 320,526 250,542 C180,526 110,520 56,498 C0,470 -16,410 30,372 C80,338 170,344 250,330 Z';
      const RT = [[292, 214], [322, 196], [348, 176], [372, 156]];
      // primaries out at the wing tip, secondaries folding back to the body
      const fe = [[-27, 214, 34, 3], [-15, 212, 36, 3], [-3, 194, 36, 3], [9, 172, 36, 2], [22, 146, 36, 2], [36, 120, 34, 1], [50, 98, 32, 1], [64, 84, 32, 0]].map(([a, l, w, r]) => { const [x, y] = RT[r], q = at(x, y, l, a), m = at(x, y, l * .55, a + 7); return tube([[x, y], m, q], [w * .8, w, w * .42]); });
      const ARM = 'M262,226 C284,190 330,150 384,118 C402,112 414,124 406,142 C388,186 338,232 292,262 Z';
      const wing = fe.map((T, i) => p(T.d, i < 5 ? 'url(#ki25x)' : 'url(#ki25g)', 7, K) + ln(T.side(-.3, .2, .86), i < 5 ? XL : GH, 4.5)).reverse().join('')
        + p(ARM, 'url(#ki25g)', 8, K) + clip('ki25a', ARM, range(4, r => range(9, i => { const x = 280 + i * 16 - r * 4, y = 236 - i * 13 + r * 17 - 14; return ln(`M${x - 9},${y - 3} q9,12 18,-4`, r % 2 ? GD : GH, 4); }))) + p(ARM, 'none', 8, K);
      const BODY = 'M250,128 C296,134 318,176 312,226 C308,268 284,304 250,334 C216,304 192,268 188,226 C182,176 204,134 250,128 Z';
      const HEAD = 'M204,148 C196,104 210,62 250,52 C292,44 320,68 322,100 C322,134 296,160 256,164 C234,166 214,162 204,148 Z';
      const CAP = 'M204,140 C186,142 166,152 142,174 C146,146 158,126 174,112 C156,112 140,116 122,128 C136,88 176,42 236,40 C286,36 322,62 326,96 C304,84 282,84 266,94 C246,106 232,130 204,140 Z';
      const BILL = 'M298,66 C346,38 392,2 434,-46 C438,-50 444,-46 442,-40 C408,20 364,66 316,104 Z';
      const all = (c, w) => p(PANEL, c, w, c) + both(p(TL.d, c, w, c) + fe.map(T => p(T.d, c, w, c)).join('')) + p(BODY, c, w, c) + p(CAP, c, w, c) + p(BILL, c, w, c);
      const str = p(TL.d, 'url(#ki25x)', 8, K) + ln(TL.side(-.42, .06, .95), '#8B969C', 6) + ln(TL.side(.3, .08, .95), GL, 7);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ki25n', 91, f, FN, 'DOCTORBIRDS', 428, e)}</g>`;
      return `<defs>${lin('ki25x', [[0, '#3A4246'], [.5, X], [1, '#050707']])}${lin('ki25g', [[0, GL], [.5, G], [1, GD]])}${lin('ki25b', [[0, GH], [.3, GL], [.65, G], [1, GD]], 'x1=".75" y1="0" x2=".3" y2="1"')}${lin('ki25n1', [[0, YH], [.4, YL], [.62, Y], [1, '#DB9410']])}${lin('ki25p', [[0, GD], [.5, G], [1, GX]])}${lin('ki25r', [[0, RL], [.45, R], [1, RD]])}<path id="ki25n" d="M36,454 Q250,400 464,454"/></defs>` + box(-96, -78, 692, 710) + sil(all, K)
        + p(PANEL, 'url(#ki25p)', 8, K) + clip('ki25q', PANEL, range(24, i => p(`M250,250 L${P(at(250, 250, 460, i * 15))} L${P(at(250, 250, 460, i * 15 + 6))} Z`, GL, 0, 'none', ' opacity=".28"')))
        + both(wing) + g('translate(500 0) scale(-1 1)', str) + str
        + p(BODY, 'url(#ki25b)', 9, K) + clip('ki25c', BODY, range(9, r => range(9, i => { const x = 178 + i * 19 + (r % 2) * 9.5, y = 160 + r * 19; return ln(`M${x - 9},${y} q9,13 18,0`, x > 250 && r < 6 ? W : GD, 3.6, x > 250 && r < 6 ? ' opacity=".55"' : ''); })) + p('M188,150 C184,240 210,300 250,336 H180 Z', GX, 0, 'none', ' opacity=".35"')) + p(BODY, 'none', 9, K)
        + p(HEAD, 'url(#ki25b)', 8, K) + clip('ki25h', HEAD, range(4, r => range(8, i => ln(`M${208 + i * 17 + (r % 2) * 8},${118 + r * 14} q8,11 16,0`, GD, 3.4))))
        + p(BILL, 'url(#ki25r)', 8, K) + clip('ki25i', BILL, p('M414,-70 H460 V20 L436,2 L404,-22 Z', X)) + ln('M310,86 C356,54 398,14 430,-28', K, 4.5) + ln('M320,66 C346,50 368,32 388,12', '#FFC2B4', 5)
        + p(CAP, 'url(#ki25x)', 8, K) + ln('M150,112 C172,82 204,58 244,56 M166,150 C178,136 192,128 206,122', XL, 7) + ln('M262,56 C284,56 302,66 312,78', XL, 6)
        + dot(284, 106, 14, X, 5, YL) + dot(289, 101, 4.6, W)
        + nm(K, halo(K, 24), 6) + nm(K, halo(K, 18)) + nm('url(#ki25n1)')
        + p('M142,470 Q250,446 358,470 L350,512 Q250,490 150,512 Z', Y, 7, K) + onPath('ki25k', 34, X, FN, 'KINGSTON', 176) + '<path id="ki25k" d="M150,502 Q250,480 350,502" fill="none"/>'; } };

  // ---------- Tunis: the glass head ----------
  out['tunis_carthaginians.png'] = { colors: ['#7B1E57', '#D8A23A', '#1D1A22'],
    about: "The people of Carthage made small heads of glass, with staring eyes and the hair and beard wound into curls, and a loop on top for a cord. They are thought to have been worn as amulets, to keep trouble off. They have turned up around the whole Mediterranean, and Carthage itself is a suburb of Tunis now. This one is a good deal bigger than the originals, which fit in the palm of a hand. Tunis is written on his headband in Arabic, تونس, and the club's name is strung underneath between two beads. The Carthaginians joined in 2025, in the Mediterranean division, where they will meet Rome again.",
    svg: () => { const M1 = '#7B1E57', ML = '#A93F82', MH = '#E08FC0', MD = '#4C0E34', MX = '#2C0720', K = '#170812', Y = '#D8A23A', YL = '#F3CB72', YH = '#FFF0C4', YD = '#9A6A17', YX = '#5F3D09', W = '#FFFFFF', C = '#FFF9EA', FN = 'Britannic" font-weight="700';
      const curl = (x, y, r, s = 1, a = 0) => g(`translate(${n1(x)} ${n1(y)}) scale(${s} 1) rotate(${a})`, dot(0, 0, r, 'url(#tu25c)', 6.5, K) + ln(`M${n1(-r * .66)},${n1(r * .1)} A${n1(r * .66)},${n1(r * .66)} 0 1 1 ${n1(r * .1)},${n1(r * .62)} A${n1(r * .4)},${n1(r * .4)} 0 0 1 ${n1(-r * .3)},${n1(-r * .02)} A${n1(r * .24)},${n1(r * .24)} 0 0 1 ${n1(r * .16)},${n1(-r * .04)}`, YL, r * .2));
      const FACE = 'M250,96 C340,96 380,150 380,226 C380,310 340,376 250,384 C160,376 120,310 120,226 C120,150 160,96 250,96 Z';
      const EAR = 'M374,206 C400,190 420,204 416,234 C412,262 392,276 372,268 Z';
      // hair and beard, as rows of curls: [x, y, r]
      const HAIR = [[250, 74, 27], [297, 80, 27], [339, 100, 27], [372, 134, 27], [391, 176, 25]];
      const BEARD = [[372, 292, 25], [386, 336, 27], [350, 326, 26], [330, 372, 28], [374, 380, 28], [292, 386, 27], [250, 390, 27], [346, 420, 28], [304, 430, 28], [271, 432, 24]];
      const PL = 'M-28,440 Q250,506 528,440 V520 Q250,590 -28,520 Z';
      const BD = f => dot(-28, 480, 52, ...f) + dot(528, 480, 52, ...f);
      const UP = (...a) => g('translate(250 450) scale(1.16) translate(-250 -450)', ...a);
      const all = (c, w) => UP(dot(250, 12, 40, c, w / 1.16, c) + p(FACE, c, w / 1.16, c) + both(p(EAR, c, w / 1.16, c) + HAIR.concat(BEARD).map(([x, y, r]) => dot(x, y, r, c, w / 1.16, c)).join(''))) + p(PL, c, w, c) + BD([c, w, c]) + p('M178,560 H322 L304,612 H196 Z', c, w, c);
      const BANDP = 'M118,176 Q250,126 382,176 L386,122 Q250,68 114,122 Z';
      const half = p(EAR, 'url(#tu25f)', 8, K) + ln('M386,220 C396,212 404,218 400,234 C398,246 390,252 384,252', YX, 5)
        // eye: a disc in a ring, as on the beads
        + g('translate(304 226)', dot(0, 0, 37, M1, 7, K) + dot(0, 0, 27, C, 0) + dot(0, 0, 14.5, K) + dot(-5, -6, 5, W) + ln('M-30,-10 A31,31 0 0 1 8,-31', MH, 4.5))
        + p('M262,196 C276,168 324,158 362,190 C366,196 362,202 354,200 C326,184 294,188 270,208 C262,210 258,204 262,196 Z', MD, 6, K) + ln('M280,184 C300,174 326,174 346,186', ML, 5);
      const bead = x => dot(x, 480, 52, 'url(#tu25b)', 9, K) + range(6, i => { const q = at(x, 480, 33, i * 60 + 30); return dot(...q, 10.5, C, 4, K) + dot(...q, 4.6, M1); }) + dot(x, 480, 13, C, 5, K) + dot(x, 480, 5.5, M1) + ln(`M${x - 40},462 A44,44 0 0 1 ${x - 14},438`, YH, 6);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('tu25n', 66, f, FN, 'CARTHAGINIANS', 448, e)}</g>`;
      return `<defs><radialGradient id="tu25c" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${MH}"/><stop offset=".3" stop-color="${ML}"/><stop offset=".62" stop-color="${M1}"/><stop offset="1" stop-color="${MD}"/></radialGradient><radialGradient id="tu25f" cx=".36" cy=".26" r=".9"><stop offset="0" stop-color="${YH}"/><stop offset=".35" stop-color="${YL}"/><stop offset=".72" stop-color="${Y}"/><stop offset="1" stop-color="${YD}"/></radialGradient><radialGradient id="tu25b" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="${YH}"/><stop offset=".4" stop-color="${YL}"/><stop offset=".7" stop-color="${Y}"/><stop offset="1" stop-color="${YD}"/></radialGradient>${lin('tu25p', [[0, ML], [.35, M1], [1, MD]])}${lin('tu25n1', [[0, W], [.5, C], [1, YL]])}<path id="tu25n" d="M16,496 Q250,560 484,496"/><path id="tu25a" d="M120,152 Q250,106 380,152"/></defs>` + box(-112, -134, 724, 776) + sil(all, K)
        + UP(p('M250,-28 A40,40 0 1 0 250,52 A40,40 0 1 0 250,-28 Z M250,-6 A18,18 0 1 1 250,30 A18,18 0 1 1 250,-6 Z', 'url(#tu25b)', 8, K, ' fill-rule="evenodd"') + ln('M224,0 A30,30 0 0 1 244,-17', W, 5)
        + p(FACE, 'url(#tu25f)', 9, K) + clip('tu25k', FACE, p('M330,110 C372,190 366,300 300,390 H400 V100 Z', YD, 0, 'none', ' opacity=".45"') + ln('M140,190 C134,230 138,262 150,290', W, 9, ' opacity=".7"'))
        + both(half)
        + p('M234,206 C236,240 232,266 216,290 C212,308 228,314 238,308 C246,316 254,316 262,308 C272,314 288,308 284,290 C268,266 264,240 266,206 Z', 'url(#tu25f)', 6, K) + ln('M245,222 C245,250 240,274 232,292', W, 6, ' opacity=".8"')
        // beard first, back rows down
        + both(BEARD.slice().reverse().map(([x, y, r], i) => curl(x, y, r, 1, i * 40)).join('') )
        + curl(250, 392, 27)
        // moustache and lips
        + p('M210,344 C226,336 240,340 250,344 C260,340 274,336 290,344 C280,362 264,368 250,368 C236,368 220,362 210,344 Z', '#B8412F', 6, K) + ln('M214,346 C230,350 240,352 250,350 C260,352 270,350 286,346', K, 4.5) + ln('M236,360 H262', '#F09A80', 4)
        + both(p('M250,316 C274,312 304,318 326,330 C334,326 340,316 338,308 C352,320 346,344 326,348 C304,352 272,346 250,336 Z', M1, 6, K) + ln('M264,325 C284,325 302,331 322,338', MH, 4))
        + both(HAIR.slice().reverse().map(([x, y, r], i) => curl(x, y, r, 1, i * 30)).join('')) + curl(250, 74, 27)
        // headband
        + p(BANDP, 'url(#tu25p)', 8, K) + ln('M122,130 Q250,78 378,130 M124,166 Q250,118 376,166', Y, 5) + `<text x="250" y="140" font-family="Dubai" font-weight="700" font-size="58" fill="${K}" text-anchor="middle"${halo(K, 14)}>تونس</text><text x="250" y="140" font-family="Dubai" font-weight="700" font-size="58" fill="${YH}" text-anchor="middle">تونس</text>`
        ) // the name, strung between two beads
        + p('M178,556 H322 L304,612 H196 Z', 'url(#tu25b)', 8, K) + text(250, 600, 38, MD, FN, '2025', fit(84))
        + p(PL, 'url(#tu25p)', 9, K) + ln('M-18,452 Q250,518 518,452 M-18,512 Q250,580 518,512', Y, 5) + bead(-28) + bead(528)
        + nm(K, halo(K, 13), 3) + nm('url(#tu25n1)'); } };

  // ---------- Vancouver: the heron ----------
  out['vancouver_canadians_2025.png'] = { colors: ['#D50032', '#FFFFFF'],
    about: "A great blue heron, with its neck folded and ready to go off, in front of a red sun. Herons nest in Stanley Park, a few minutes from downtown. The colony was first recorded in 1921 and has moved about the park since. In 2001 it settled in the trees by the Park Board's own office, where the herons came back in March 2025 for a 25th year and a camera streams them to anyone who wants to look. The red disc brings back the round badge of 1898. After an orca, a leaf, a goose and a salmon, this is another neighbor.",
    svg: () => { const R = '#D50032', RL = '#FF4A66', RH = '#FFA6AE', RD = '#8E0022', K = '#0E1722', S = '#5F7F98', SL = '#93B2C6', SH = '#D3E5EE', SD = '#38536A', SX = '#1F3244', N = '#16202C', W = '#FFFFFF', C = '#F1F6F9', CD = '#C3D2DC', Y = '#F2B233', YL = '#FFDE8A', YD = '#B8741A', FN = 'Bernard MT Condensed';
      const c0 = [236, 226], RR = 224;
      const NK = tube([[300, 98], [238, 104], [204, 148], [226, 200], [282, 238], [306, 290], [276, 346], [214, 372]], [58, 60, 60, 64, 72, 86, 104, 120]);
      const HEAD = 'M250,110 C246,70 276,46 318,48 C352,50 378,66 392,86 L390,112 C366,128 330,134 300,130 C276,128 256,124 250,110 Z';
      const BUP = 'M376,68 C424,68 484,82 552,108 C500,112 440,112 382,106 Z', BLO = 'M372,104 C430,112 492,114 552,108 C500,128 430,136 376,126 Z';
      const PL1 = 'M330,60 C296,40 252,40 210,58 C176,74 146,78 106,66 C134,98 176,106 214,98 C190,112 164,120 132,120 C172,142 226,130 262,102 C284,86 308,78 340,80 Z';
      const BODY = 'M262,300 C214,262 140,262 84,304 C36,340 0,388 -36,452 H330 C348,400 330,340 262,300 Z';
      const plume = [[[232, 306], [150, 316], [66, 372], [-20, 450]], [[250, 320], [176, 340], [104, 392], [44, 462]], [[264, 336], [208, 362], [154, 408], [112, 468]], [[276, 354], [240, 384], [208, 420], [180, 470]], [[290, 368], [274, 396], [258, 430], [246, 470]]].map(q => tube(q, [30, 44, 42, 10]));
      const wd = [[W, 0]], nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('va25n', 142, f, FN, 'CANADIANS', 520, e)}</g>`;
      const vc = (f, e = '') => onPath('va25v', 48, f, FN, 'VANCOUVER', 250, e);
      const all = (c, w) => dot(...c0, RR, c, w, c) + p(BODY, c, w, c) + p(HEAD, c, w, c) + p(BUP, c, w, c) + p(BLO, c, w, c) + nm(c, halo(c, w + 16)) + vc(c, halo(c, w + 14));
      return `<defs>${lin('va25r', [[0, RL], [.45, R], [1, RD]])}${lin('va25s', [[0, SL], [.45, S], [1, SD]])}${lin('va25b', [[0, YL], [.5, Y], [1, YD]])}${lin('va25h', [[0, W], [.55, C], [1, CD]])}${lin('va25k', [[0, SL], [.5, SL], [1, S]])}${lin('va25w', [[0, W], [.6, W], [1, '#C9DCE8']])}<path id="va25n" d="M-10,500 Q250,456 510,500"/><path id="va25v" d="M110,556 Q250,532 390,556"/></defs>` + box(-66, -36, 664, 634) + sil(all, K)
        + dot(...c0, RR, 'url(#va25r)', 9, K) + clip('va25c', `M${c0[0] - RR + 5},${c0[1]} a${RR - 5},${RR - 5} 0 1 0 ${2 * RR - 10},0 a${RR - 5},${RR - 5} 0 1 0 ${10 - 2 * RR},0 Z`, range(5, i => p(`M-20,${188 + i * 42} C80,${176 + i * 42} 140,${200 + i * 42} 250,${188 + i * 42} S420,${176 + i * 42} 500,${188 + i * 42} v${7 + i * 4} C420,${184 + i * 46} 360,${206 + i * 46} 250,${196 + i * 46} S80,${184 + i * 46} -20,${196 + i * 46} Z`, RD, 0, 'none', ' opacity=".5"')) + ln('M52,150 A200,200 0 0 1 150,40', RH, 9))
        + p(BODY, 'url(#va25s)', 9, K)
        + p(NK.d, 'url(#va25k)', 9, K) + clip('va25d', NK.d, ln(NK.side(-.55), C, 36) + range(17, i => { const t = .16 + i * .05, a = NK.at(t, -.68), b = NK.at(t + .032, -.42); return ln(`M${P(a)} L${P(b)}`, N, 8); }) + ln(NK.side(.7, .1, .8), SH, 7)) + p(NK.d, 'none', 9, K)
        + plume.map((T, i) => p(T.d, i % 2 ? 'url(#va25k)' : 'url(#va25s)', 7.5, K) + ln(T.side(0, .06, .9), SX, 4) + ln(T.side(-.5, .08, .75), SH, 4.5)).join('')
        + p('M196,300 C220,276 262,276 284,300 C296,320 290,344 272,356 C250,330 226,316 196,300 Z', N, 7, K) + ln('M222,298 C240,292 258,296 268,306', S, 6)
        + p(BLO, YD, 8, K) + p(BUP, 'url(#va25b)', 8, K) + ln('M396,80 C430,80 466,88 500,98', W, 5, ' opacity=".8"') + p('M398,90 L426,92 L400,97 Z', YD, 3, K)
        + p(HEAD, 'url(#va25h)', 9, K) + clip('va25e', HEAD, p('M240,140 C300,120 350,122 400,104 V150 H240 Z', CD)) + p(HEAD, 'none', 9, K)
        + p(PL1, 'url(#va25x)', 8, K) + p(PL1, N, 8, K) + ln('M312,60 C276,54 244,60 214,74 C190,84 168,88 144,86', S, 6)
        + p('M330,88 C346,74 366,74 384,86 C370,102 346,104 330,88 Z', YL, 5.5, K) + dot(358, 87, 9.5, K) + dot(361, 83, 3.2, W) + ln('M322,78 C342,64 368,64 388,78', K, 8)
        + nm(K, halo(K, 34), 8) + nm(K, halo(K, 28)) + nm(R, halo(R, 13)) + nm('url(#va25w)', halo(K, 5)) + nm('url(#va25w)')
        + vc(K, halo(K, 20)) + vc(W); } };

  // ---------- Jakarta: ondel-ondel ----------
  out['jakarta_komodos_2025.png'] = { colors: ['#1D556C', '#FFC001'],
    about: "Ondel-ondel are the giant puppets of the Betawi, the people of Jakarta. They go about in pairs, a man and a woman, taller than anyone in the street, with somebody inside doing the walking. They used to be there to keep harm away from a neighborhood, and now they are more or less the face of the city. The tall spikes are kembang kelapa, coconut flowers, made from the ribs of palm leaves wrapped in bright paper. Jakarta's old harbor name, Sunda Kelapa, has the coconut in it too. For 2025 the Komodo dragon puts the headdress on.",
    svg: () => { const T = '#1D556C', TL = '#3C86A2', TH = '#8FCBDD', TD = '#123A4B', TX = '#0A2430', K = '#071A23', Y = '#FFC001', YL = '#FFDC62', YH = '#FFF4C2', YD = '#C07F00', R = '#D83A2E', RL = '#FF7A60', RD = '#8F1A17', W = '#FFFFFF', C = '#FFF8E4', FN = 'Berlin Sans FB" font-weight="700';
      const o = [250, 210], col = [Y, R, C, TL];
      const ANG = range2(17, i => -90 + (i - 8) * 10.6), LEN = i => 268 - (i % 2) * 30 - Math.abs(i - 8) * 4;
      // one paper-wrapped rib: a fringed spike
      const SP = l => 'M-4,-90 ' + range(7, k => `L${n1(-7 - k * .3)},${n1(-120 - k * (l - 140) / 7)} L-15,${n1(-116 - (k + 1) * (l - 140) / 7)} `) + `L0,${-l} ` + range(7, k => `L15,${n1(-116 - (7 - k) * (l - 140) / 7)} L${n1(7 + (6 - k) * .3)},${n1(-120 - (6 - k) * (l - 140) / 7)} `) + 'L4,-90 Z';
      const spikes = f => ANG.map((a, i) => g(`translate(${o.join(' ')}) rotate(${n1(a + 90)})`, f(LEN(i), i))).join('');
      const HEAD = 'M250,196 C300,192 352,204 378,238 C392,260 388,284 376,302 C384,336 366,372 336,390 C310,404 282,410 250,410 C218,410 190,404 164,390 C134,372 116,336 124,302 C112,284 108,260 122,238 C148,204 200,192 250,196 Z';
      const CROWN = 'M112,232 C116,196 130,164 150,140 C164,150 176,150 186,132 C200,142 210,138 220,118 C232,122 242,110 250,88 C258,110 268,122 280,118 C290,138 300,142 314,132 C324,150 336,150 350,140 C370,164 384,196 388,232 C340,204 292,196 250,196 C208,196 160,204 112,232 Z';
      const NEC = 'M130,330 C98,360 66,410 58,480 H442 C434,410 402,360 370,330 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('jk25n', 118, f, FN, 'KOMODOS', 480, e)}</g>`;
      const JP = 'M150,542 Q250,528 350,542 L340,588 Q250,576 160,588 Z';
      const all = (c, w) => spikes(l => p(SP(l), c, w, c)) + p(HEAD, c, w, c) + p(CROWN, c, w, c) + p(NEC, c, w, c) + nm(c, halo(c, w + 14)) + p(JP, c, w, c);
      const sc = rnd(77);
      const side = p('M288,262 C304,238 344,236 366,258 C354,284 312,290 288,262 Z', 'url(#jk25y)', 7, K) + p('M330,240 C338,250 338,272 330,282 C322,272 322,250 330,240 Z', K) + dot(319, 252, 4.6, W)
        + p('M272,250 C292,218 346,210 384,246 L376,260 C348,234 304,238 284,262 Z', TL, 7, K) + ln('M300,236 C324,226 348,230 364,242', TH, 5)
        + p('M270,300 C282,292 296,298 294,310 C286,318 272,314 270,300 Z', K, 3, K);
      return `<defs>${lin('jk25t', [[0, TL], [.45, T], [1, TD]])}${lin('jk25y', [[0, YH], [.35, YL], [.65, Y], [1, YD]])}${lin('jk25r', [[0, RL], [.5, R], [1, RD]])}${lin('jk25n1', [[0, YH], [.4, YL], [.65, Y], [1, '#E09A00']])}<path id="jk25n" d="M12,508 Q250,470 488,508"/><path id="jk25j" d="M160,578 Q250,565 340,578"/></defs>` + box(-30, -90, 560, 712) + sil(all, K)
        + spikes((l, i) => p(SP(l), col[i % 4], 6.5, K) + clip('jk25s' + i, SP(l), p(`M0,0 H30 V${-l} H0 Z`, [YD, RD, '#D9C9A0', TD][i % 4], 0, 'none', ' opacity=".55"') + ln(`M0,-90 V${-l + 14}`, [YH, RL, W, TH][i % 4], 4)))
        + p(NEC, 'url(#jk25t)', 9, K) + clip('jk25k', NEC, range(6, r => range(18, i => ln(`M${50 + i * 24 + (r % 2) * 12},${350 + r * 18} q12,14 24,0`, r % 2 ? TD : TL, 4.5))))
        + p(HEAD, 'url(#jk25t)', 9, K) + clip('jk25h', HEAD, range(12, r => range(16, i => { const x = 110 + i * 19 + (r % 2) * 9.5, y = 206 + r * 13; return y > 318 ? '' : dot(x + sc() * 3, y + sc() * 3, 4.6, r + i & 1 ? TL : TD); }))
          // the pale jaw and the mouth right round it
          + p('M108,326 C150,350 200,356 250,356 C300,356 350,350 392,326 V420 H108 Z', '#DDEBE6') + p('M108,362 C160,390 210,396 250,396 C290,396 340,390 392,362 V430 H108 Z', '#A7C6C9'))
        // snout, coming at you
        + p('M250,262 C286,262 312,280 318,306 C322,330 304,346 250,348 C196,346 178,330 182,306 C188,280 214,262 250,262 Z', TL, 0, 'none', ' opacity=".7"') + ln('M206,284 C220,272 236,268 252,268', TH, 7)
        + p('M126,322 C160,344 206,350 250,350 C294,350 340,344 374,322 C370,346 356,362 336,370 C310,380 282,382 250,382 C218,382 190,380 164,370 C144,362 130,346 126,322 Z', RD, 7, K)
        + both(range(5, i => { const x = 268 + i * 22, y = [349, 348, 345, 340, 333][i]; return p(`M${x - 9},${y} L${x + 1},${y + 19} L${x + 9},${y - 2} Z`, W, 4, K); }))
        + p('M236,366 C238,392 226,404 214,430 C232,424 242,414 250,398 C258,414 268,424 286,430 C274,404 262,392 264,366 Z', 'url(#jk25y)', 6, K) + ln('M250,370 V394', YD, 4)
        + p(HEAD, 'none', 9, K) + both(side)
        + p(CROWN, 'url(#jk25y)', 9, K) + clip('jk25c', CROWN, ln('M112,226 C164,192 206,186 250,186 C294,186 336,192 388,226', K, 26) + ln('M112,226 C164,192 206,186 250,186 C294,186 336,192 388,226', R, 17) + both(ln('M276,130 C274,146 280,160 292,170 M316,146 C312,156 316,168 326,178 M346,156 C346,168 352,180 362,190', YD, 5)))
        + dot(250, 146, 19, 'url(#jk25r)', 7, K) + dot(244, 140, 5, W) + both(dot(304, 162, 9, T, 5, K) + dot(345, 178, 8, T, 5, K))  + p(CROWN, 'none', 9, K)
        // red tassels at the ears
        + both(p('M378,214 C400,202 420,212 430,186 C442,214 436,250 414,272 C402,286 392,296 390,312 C378,292 372,240 378,214 Z', 'url(#jk25y)', 7, K) + ln('M392,232 C406,228 418,222 426,212 M390,252 C402,250 412,244 420,236', YD, 5) + dot(392, 270, 6, R, 4, K))
        + nm(K, halo(K, 30), 8) + nm(K, halo(K, 24)) + nm(T, halo(T, 9)) + nm('url(#jk25n1)')
        + p(JP, 'url(#jk25t)', 8, K) + onPath('jk25j', 38, W, FN, 'JAKARTA', 158); } };

  // ---------- Prague: the arm in the gate ----------
  out['prague_golems_2025.png'] = { colors: ['#20D0C6', '#0E4F4B'],
    about: "The arms of Prague show a wall with three towers and an open gate, and an armored arm with a sword coming out of it. The arm was granted in 1649 by the emperor Ferdinand III, after the Thirty Years' War. The club has its own idea about who would be standing in the gateway. The golem's fist has three fingers, and on them, from right to left, is the word that brings him to life in the legend: emet, truth (אמת). It is the first time the club has worn the city's arms.",
    svg: () => { const T = '#20D0C6', TL = '#7DEEE6', TH = '#D6FFFB', TM = '#128F88', D = '#0E4F4B', DL = '#1D746D', DD = '#083330', K = '#051F1D', B = '#A5673F', BL = '#D0925F', BH = '#F3C795', BD = '#6B3B21', BX = '#38190C', W = '#FFFFFF', C = '#F2EFE2', FN = 'Franklin Gothic Heavy';
      const merl = (x0, x1, y, n, h) => { const w = (x1 - x0) / (2 * n - 1); return range(n, i => `L${n1(x0 + 2 * i * w)},${y} L${n1(x0 + (2 * i + 1) * w)},${y}` + (i < n - 1 ? ` L${n1(x0 + (2 * i + 1) * w)},${y + h} L${n1(x0 + (2 * i + 2) * w)},${y + h}` : '')); };
      const tower = (x, w, y, b) => `M${x - w},${b} ` + merl(x - w - 12, x + w + 12, y, 4, 17) + ` V${y + 44} L${x + w},${y + 58} V${b} Z M${x - w},${b} V${y + 58} L${x - w - 12},${y + 44} V${y}`;
      const TW = [[62, 50, 116, 300], [438, 50, 116, 300], [250, 62, 60, 300]], tw = f => TW.map(q => f(tower(...q).replace(/ M\S+ V\S+ L\S+ V\S+$/, ''), q)).join('');
      const roof = (x, w, y, h) => `M${x - w},${y} L${x},${y - h} L${x + w},${y} Z`;
      const RF = [[62, 44, 122, 104], [438, 44, 122, 104], [250, 56, 68, 138]];
      const WALL = 'M-6,' + '262 ' + merl(-6, 506, 236, 8, 24) + ' V404 H-6 Z';
      const PL = 'M-22,398 H522 V470 C522,520 400,560 250,600 C100,560 -22,520 -22,470 Z';
      const GATE = 'M88,410 V312 C88,226 160,174 250,174 C340,174 412,226 412,312 V410 Z';
      const blocks = (x0, x1, y0, y1, id) => range(Math.ceil((y1 - y0) / 24), r => ln(`M${x0},${y0 + r * 24} H${x1}`, DD, 3.6) + range(Math.ceil((x1 - x0) / 44) + 1, i => ln(`M${x0 + i * 44 + (r % 2) * 22},${y0 + r * 24} v24`, DD, 3.6) + ((r * 5 + i * 3) % 7 < 2 ? p(`M${x0 + i * 44 + (r % 2) * 22},${y0 + r * 24} h44 v24 h-44 Z`, TM, 0, 'none', ' opacity=".55"') : '')));
      const nm = (f, e = '', dy = 0) => text(250, 498 + dy, 104, f, FN, 'PRAHA', fit(400) + e);
      const all = (c, w) => tw(d => p(d, c, w, c)) + RF.map(q => p(roof(...q), c, w, c)).join('') + p(WALL, c, w, c) + p(PL, c, w, c) + RF.map(([x, , y, h]) => dot(x, y - h - 14, 4, c, w, c)).join('');
      // three fingers, seen knuckles first
      const fin = (x, i, t) => { const F = `M${x - 41},${262} L${x - 30},${250} H${x + 30} L${x + 41},${262} L${x + 43},${344} L${x + 32},${364} H${x - 32} L${x - 43},${344} Z`, TP = `M${x - 41},262 L${x - 30 + (250 - x) * .1},222 L${x + 30 + (250 - x) * .1},222 L${x + 41},262 L${x + 30},272 H${x - 30} Z`;
        return p(F, 'url(#pr25b)', 8, K) + p(TP, 'url(#pr25t)', 7, K) + p(`M${x + 30},272 L${x + 41},262 L${x + 43},344 L${x + 32},364 Z`, BD, 0, 'none', ' opacity=".7"') + ln(`M${x - 33},276 L${x - 35},340`, BH, 5) + p(F, 'none', 8, K)
          + `<text x="${x}" y="329" font-family="Arial" font-weight="700" font-size="70" fill="${BX}" text-anchor="middle"${halo(BX, 15)}>${t}</text><text x="${x}" y="329" font-family="Arial" font-weight="700" font-size="70" fill="${TL}" text-anchor="middle"${halo(TL, 2.5)}>${t}</text>`; };
      return `<defs>${lin('pr25w', [[0, TM], [.5, DL], [1, D]])}${lin('pr25r', [[0, TL], [.5, T], [1, TM]], 'x1="0" x2="1" y1="0" y2="0"')}${lin('pr25b', [[0, BL], [.5, B], [1, '#83492A']])}${lin('pr25t', [[0, BL], [1, BH]])}${lin('pr25n', [[0, W], [.5, TH], [1, TL]])}${lin('pr25p', [[0, D], [1, DD]])}<radialGradient id="pr25g" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${T}"/><stop offset=".6" stop-color="${TM}"/><stop offset="1" stop-color="${DD}"/></radialGradient></defs>` + box(-60, -128, 620, 760) + sil(all, K)
        + RF.map(([x, w, y, h], i) => p(roof(x, w, y, h), 'url(#pr25r)', 8, K) + clip('pr25f' + i, roof(x, w, y, h), p(`M${x + w * .15},${y} L${x},${y - h} L${x + w},${y} Z`, TM) + range(6, k => ln(`M${x - w},${y - 14 - k * 20} H${x + w}`, D, 3.4, ' opacity=".55"'))) + p(roof(x, w, y, h), 'none', 8, K) + ln(`M${x},${y - h} v-10`, K, 7) + dot(x, y - h - 14, 8, '#F2C14A', 5, K)).join('')
        + tw((d, [x, w, y, b]) => p(d, 'url(#pr25w)', 9, K) + clip('pr25o' + x, d, blocks(x - w - 14, x + w + 14, y + 58, b) + p(`M${x + w * .35},${y - 10} H${x + w + 20} V${b} H${x + w * .35} Z`, DD, 0, 'none', ' opacity=".35"') + ln(`M${x - w - 14},${y + 40} H${x + w + 14}`, TL, 6)) + p(d, 'none', 9, K) + (x === 250 ? '' : p(`M${x - 11},${y + 104} V${y + 80} C${x - 11},${y + 66} ${x + 11},${y + 66} ${x + 11},${y + 80} V${y + 104} Z`, '#F2C14A', 6, K)) + (x === 250 ? [-24, 24].map(k => p(`M${x + k - 9},${y + 92} V${y + 74} C${x + k - 9},${y + 60} ${x + k + 9},${y + 60} ${x + k + 9},${y + 74} V${y + 92} Z`, '#F2C14A', 6, K)).join('') : ''))
        + p(WALL, 'url(#pr25w)', 9, K) + clip('pr25l', WALL, blocks(-30, 530, 262, 410) + ln('M-10,268 H510', TL, 0)) + p(WALL, 'none', 9, K)
        + p(GATE, C, 9, K) + p(GATE, 'none', 9, K) + clip('pr25m', GATE, range(13, i => ln(`M250,320 L${P(at(250, 320, 240, -180 + i * 15))}`, K, 5))) + p(GATE, 'none', 9, K) + p('M112,410 V314 C112,242 176,198 250,198 C324,198 388,242 388,314 V410 Z', 'url(#pr25g)', 8, K)
        // the wrist behind, then the fist
        + p(PL, 'url(#pr25p)', 9, K) + p('M-10,410 H510 V468 C506,508 396,546 250,586 C104,546 -6,508 -10,468 Z', 'none', 5, T)
        + g('translate(250 318) scale(1.03) translate(-250 -312)', p('M178,250 L192,206 H308 L322,250 Z', BD, 8, K)
          + fin(164, 0, 'ת') + fin(250, 1, 'מ') + fin(336, 2, 'א')
          + p('M108,334 C94,352 98,384 122,396 C136,406 154,408 172,408 L270,410 C294,408 302,394 300,378 C296,364 284,358 268,358 L196,354 C172,352 154,348 142,338 C132,328 116,324 108,334 Z', 'url(#pr25b)', 8, K) + ln('M116,348 C126,340 136,348 150,356 C166,364 180,365 196,366 L252,369', BH, 6) + p('M256,371 H282 C291,377 291,391 282,397 L256,396 Z', BH, 4.5, K) + ln('M132,372 L148,366 L156,384 M208,398 L216,382', BX, 4.5))
        + nm(K, halo(K, 24), 6) + nm(K, halo(K, 18)) + nm('url(#pr25n)')
        + text(250, 555, 36, T, FN, '1871', fit(86)); } };

  // ---------- Little Rock: the mallard ----------
  out['little_rock_pinnacles_2025.png'] = { colors: ['#14532D', '#A9D6E5'],
    about: "A mallard getting up off the water, with Pinnacle Mountain for a wing. Arkansas is duck country. Year after year hunters there bring home more mallards than in any other state, and Stuttgart, an hour or so southeast of Little Rock, has held a world championship of duck calling since 1936. The drake has a green head and a patch of blue in the wing, so he was wearing the club's colors already. The mountain has been in every main badge since the first one: cut like a diamond, spelled with an A, wound up out of a snake.",
    svg: () => { const G = '#14532D', GL = '#2F8F55', GH = '#8FE0A8', GD = '#0A3219', GX = '#051C0D', K = '#06170D', I = '#A9D6E5', IL = '#D6EEF6', ID = '#6BA7BD', IX = '#36687C', W = '#FFFFFF', B = '#7A4326', BL = '#A8683F', BD = '#47230F', O = '#F0A32E', OL = '#FFD37A', OD = '#B26A10', FN = 'Tw Cen MT Condensed" font-weight="900';
      const BODY = 'M-14,262 C40,240 110,226 190,226 C270,224 330,210 372,176 L424,214 C410,282 350,336 262,346 C170,354 90,330 40,300 L-24,300 L-4,284 L-44,274 Z';
      const HEAD = 'M372,204 C356,176 358,140 384,120 C414,98 456,102 472,132 C484,158 472,184 452,196 C440,206 432,216 428,232 C408,232 386,222 372,204 Z';
      const BILL = 'M468,128 C492,132 520,146 548,152 C560,156 558,170 546,172 C518,176 490,178 466,176 C474,160 474,144 468,128 Z';
      // the near wing is the mountain: summit, shoulders, and flight feathers for its left slope
      const WG = 'M196,-70 L222,-30 L238,-22 L262,38 L284,60 L304,118 L334,150 L346,206 C330,254 270,280 206,274 C160,270 110,254 70,232 L96,214 L52,196 L88,174 L62,150 L102,134 L84,106 L124,88 L112,58 L148,40 L142,6 L172,-10 Z';
      const FW = 'M330,30 L346,56 L356,60 L372,104 L384,112 L394,150 L380,200 H270 L276,120 L300,92 L306,64 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('lr25n', 146, f, FN, 'PINNACLES', 540, e)}</g>`;
      const PLT = 'M96,462 Q250,436 404,462 L392,520 Q250,496 108,520 Z';
      const all = (c, w) => [BODY, HEAD, BILL, WG, FW, PLT].map(d => p(d, c, w, c)).join('') + nm(c, halo(c, w + 14));
      const F = (q, c) => p(poly(q), c, 4.5, K);
      return `<defs>${lin('lr25h', [[0, GH], [.3, GL], [.65, G], [1, GD]], 'x1=".2" y1="0" x2=".7" y2="1"')}${lin('lr25b', [[0, IL], [.55, I], [1, ID]])}${lin('lr25o', [[0, OL], [.5, O], [1, OD]])}${lin('lr25n1', [[0, W], [.5, IL], [1, I]])}${lin('lr25p', [[0, GL], [.4, G], [1, GD]])}<path id="lr25n" d="M-20,440 Q250,390 520,440"/><path id="lr25l" d="M112,510 Q250,486 388,510"/></defs>` + box(-82, -104, 678, 662) + sil(all, K)
        + p(FW, GD, 9, K) + clip('lr25f', FW, F([[330, 30], [300, 92], [320, 120], [310, 210], [250, 210], [280, 80]], G) + F([[330, 30], [320, 120], [352, 150], [350, 210], [400, 210], [400, 120]], GX)) + p(FW, 'none', 9, K)
        // tail and body
        + p(BODY, 'url(#lr25b)', 9, K) + clip('lr25y', BODY, p('M330,150 C318,220 330,290 300,350 H440 V150 Z', B) + p('M330,150 C318,220 330,290 300,350', 'none', 7, K) + p('M300,350 C370,330 410,280 420,214 L440,230 V360 Z', BD) + ln('M352,220 C350,250 348,270 340,296 M376,236 C374,256 368,274 360,288', BL, 8) + p('M-60,230 H70 C50,262 56,300 84,330 H-60 Z', GX) + ln('M70,234 C50,262 56,300 84,330', K, 7) + p('M-60,268 L30,262 L44,290 L-60,320 Z', W, 5, K) + range(4, r => range(9, i => ln(`M${92 + i * 25 + (r % 2) * 12},${274 + r * 16} q12,12 25,0`, IX, 4, ' opacity=".7"')))) + p(BODY, 'none', 9, K)
        // bill, head, ring
        + p(BILL, 'url(#lr25o)', 8, K) + ln('M474,162 C500,164 524,164 548,163', K, 5) + ln('M482,142 C500,146 518,152 534,157', '#FFF0CC', 5) + p('M492,148 l12,3 l-11,3 Z', K, 2, K)
        + p(HEAD, 'url(#lr25h)', 9, K) + clip('lr25d', HEAD, ln('M362,196 C386,226 410,232 440,232', K, 34) + ln('M362,198 C386,228 410,234 440,234', W, 24) + p('M440,196 C470,180 480,150 470,126 L490,120 V210 Z', GD) + ln('M380,176 C372,154 380,134 398,124', GH, 8)) + p(HEAD, 'none', 9, K)
        + dot(442, 138, 10.5, K, 4, GH) + dot(445, 134, 3.8, W) + ln('M422,122 C434,116 448,118 456,126', GX, 7)
        // the mountain
        + p(WG, 'url(#lr25p)', 10, K) + clip('lr25w', WG, [
          F([[196, -70], [170, 0], [186, 60], [160, 130], [186, 200], [120, 260], [20, 240], [90, -20]], IL),
          F([[196, -70], [170, 0], [186, 60], [204, 20]], W), F([[186, 60], [160, 130], [186, 200], [214, 140], [204, 20]], I),
          F([[196, -70], [204, 20], [214, 140], [246, 118], [240, 30], [222, -30]], GL), F([[240, 30], [246, 118], [286, 150], [284, 60], [238, -22]], G),
          F([[214, 140], [246, 118], [286, 150], [262, 206], [186, 200]], GL), F([[286, 150], [284, 60], [310, 110], [350, 160], [350, 210], [262, 206]], GD),
          // flight feathers, cut like ledges
          ...[[88, 174, 1], [102, 134, 0], [124, 88, 1], [148, 40, 0]].map(([x, y]) => ln(`M${x},${y} L${x + 74 - (174 - y) * .28},${y + 26}`, K, 6) + ln(`M${x + 6},${y + 12} L${x + 60 - (174 - y) * .25},${y + 31}`, ID, 5)),
          // the blue in the wing, between white bars
          p('M40,226 C130,262 260,262 360,190 V300 H40 Z', W, 5, K), p('M40,238 C130,274 260,274 360,206 V300 H40 Z', IX, 5, K), ln('M80,254 C160,276 262,270 340,226', I, 6), p('M40,262 C130,296 262,292 360,234 V310 H40 Z', W, 5, K)].join('')) + p(WG, 'none', 10, K) + ln('M196,-70 L170,0 L186,60 L160,130 L186,200', K, 6) + ln('M228,-6 L236,20 M268,64 L276,92', GH, 5)
        + nm(K, halo(K, 34), 8) + nm(K, halo(K, 28)) + nm(G, halo(G, 13)) + nm('url(#lr25n1)', halo(K, 4)) + nm('url(#lr25n1)')
        + p(PLT, 'url(#lr25p)', 9, K) + onPath('lr25l', 46, IL, FN, 'LITTLE ROCK', 232); } };

  return out;
};
