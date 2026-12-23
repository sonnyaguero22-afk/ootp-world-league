// The World Baseball Classic of 2000 in Brisbane, and three crests due for it (CLASSIC.md, data/classic-crests.json): Japan under
// the flag law of 1999, and Mexico and Portugal redrawn under the same flags. `data-edge` marks what the renderer trims to.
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
  const at = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const circle = (cx, cy, r) => `M${n1(cx - r)},${n1(cy)} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  const rnd = seed => { let q = seed; return () => (q = (q * 48271) % 2147483647) / 2147483647; };

  // ---------- the 2000 Classic, Brisbane: a jacaranda in bloom ----------
  out['classic_2000.png'] = { colors: ['#7A4FB5', '#B79AE6', '#2F7D4A', '#6B4630'],
    about: "Brisbane held the Classic in March 2000, on the vote of 1994. The crest is its jacaranda, with a baseball's stitches run round the crown. The tree comes from South America. Walter Hill, who ran the city's Botanic Gardens, planted Brisbane's first in 1864, and many of those now flowering in its suburbs descend from that one. Godfrey Rivers painted the old tree in full bloom, and the Queensland Art Gallery bought the picture, Under the Jacaranda, in 1903. A storm brought the tree down around 1980. Jacarandas drop their bells while they still have their color, so the name of the city lies on a purple carpet. They flower from late September to November, so the teams that came in March had to take the crest's word for it.",
    svg: () => { const K = '#24123F', W = '#FFFFFF', V = '#7A4FB5', VL = '#A583DC', VH = '#D3BFF3', VD = '#573391', VX = '#3D2170', B = '#6B4630', BL = '#9A6D4C', BD = '#43291B', G = '#2F7D4A', GL = '#63B26B', Y = '#FFD25A', FN = 'Berlin Sans FB, Arial Black, sans-serif';
      const r = rnd(29), cx = 250, cy = 196;
      // the crown's edge is a row of flower heads
      const RIM = Array.from({ length: 19 }, (_, i) => { const a = i / 19 * 360 - 90, k = i % 2 ? 1 : 1.035; const u = Math.sin(rad(a)); return [cx + 246 * k * Math.cos(rad(a)), cy + (u > 0 ? 134 : 186) * k * u, 44 + (i * 7 % 4) * 3]; });
      const CROWN = `M4,196 A246,186 0 0 1 496,196 A246,134 0 0 1 4,196 Z`;
      const crown = (c, w) => p(CROWN, c, w, c) + RIM.map(([x, y, z]) => dot(x, y, z, c, w, c)).join('');
      // one bell: a tube with a flared, lobed mouth
      const bell = (x, y, s, a, m, l, d) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n1(s * 100) / 100})`, p('M-5,-17 C-12,-8 -13,2 -19,9 C-25,17 -14,22 -9,18 C-6,26 6,26 9,18 C14,22 25,17 19,9 C13,2 12,-8 5,-17 C2,-20 -2,-20 -5,-17 Z', m, 3, d), p('M-12,12 C-6,5 6,5 12,12 C6,18 -6,18 -12,12 Z', d), ln('M-4,-13 C-8,-5 -9,1 -12,6', l, 4));
      const spots = []; for (let i = 0; i < 2600 && spots.length < 132; i++) { const a = r() * 360, q = Math.sqrt(r()), x = cx + 278 * q * Math.cos(rad(a)), y = cy + (a < 180 ? 164 : 216) * q * Math.sin(rad(a)); if (spots.every(([u, v]) => Math.hypot(u - x, v - y) > 33)) spots.push([x, y]); }
      const tone = (x, y) => { const t = (y - cy) / 210 + (x - cx) / 520; return t < -.35 ? [VH, W, V] : t < .12 ? [VL, VH, VD] : t < .55 ? [V, VL, VX] : [VD, V, VX]; };
      const TRUNK = 'M200,500 C222,474 230,452 224,430 C210,394 160,372 96,356 L104,330 C160,340 214,356 238,386 C240,360 234,338 224,310 H268 C264,338 264,358 268,384 C292,352 346,336 398,324 L406,350 C346,366 294,392 280,430 C276,456 284,478 302,500 Z';
      const LAWN = 'M250,470 C360,470 470,476 500,494 C532,512 520,556 482,572 C430,590 340,596 250,596 C160,596 70,590 18,572 C-20,556 -32,512 0,494 C30,476 140,470 250,470 Z';
      const all = (c, w) => crown(c, w) + p(LAWN, c, w, c) + p(TRUNK, c, w, c);
      // stitches up each side of the crown
      const S = [[34, 84], [70, 140], [64, 244], [24, 312]], bz = t => { const u = 1 - t, f = i => u * u * u * S[0][i] + 3 * u * u * t * S[1][i] + 3 * u * t * t * S[2][i] + t * t * t * S[3][i], d = i => 3 * u * u * (S[1][i] - S[0][i]) + 6 * u * t * (S[2][i] - S[1][i]) + 3 * t * t * (S[3][i] - S[2][i]), l = Math.hypot(d(0), d(1)); return [f(0), f(1), d(0) / l, d(1) / l]; };
      const st = range(9, i => { const [x, y, a, b] = bz(.05 + i * .112), q = (u, v) => `${n1(x + a * u - b * v)},${n1(y + b * u + a * v)}`; return `M${q(-9, -13)} L${q(5, 0)} L${q(-9, 13)} `; }), sl = `M${S.map(q => q.join(',')).join(' ').replace(' ', ' C')}`;
      const w1 = (y, z, w, t, f, e = '') => text(250, y, z, f, FN, t, ' font-weight="700"' + fit(w) + e);
      const words = (f, e = '', d = 0) => w1(128 + d, 84, 216, 'WORLD', f, e) + w1(212 + d, 92, 326, 'BASEBALL', f, e) + w1(292 + d, 84, 262, 'CLASSIC', f, e);
      return `<defs>${lin('bjw', [[0, W], [.6, W], [1, '#E6D8FA']])}${lin('bjt', [[0, BD], [.35, B], [1, B]])}</defs>` + box(-68, -74, 636, 708) + all(K, 48) + all(W, 32) + all(K, 13)
        + p(LAWN, VX, 9, K) + clip('bjl', LAWN, p('M-30,460 H530 V548 Q250,588 -30,548 Z', V) + range(74, i => { const x = r() * 540 - 20, y = 472 + r() * 120; return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(7 + r() * 7)}" ry="${n1(4 + r() * 3)}" fill="${[VL, VH, VD][i % 3]}"/>`; }))
        + p(TRUNK, 'url(#bjt)', 9, K) + clip('bjk', TRUNK, ln('M226,498 C240,470 242,446 238,424 C224,390 170,362 104,346', BL, 9) + ln('M284,498 C266,470 264,446 268,424 C288,384 344,356 400,342 M253,320 V400', BD, 8))
        + crown(K, 9) + crown(VD, 0) + range(6, i => { const a = [152, 128, 172, 28, 52, 8][i], [x, y] = [cx + 236 * Math.cos(rad(a)), cy + 140 * Math.sin(rad(a))]; return g(`translate(${n1(x)} ${n1(y)}) rotate(${a})`, ln('M-20,0 H46', G, 5) + range(6, j => ln(`M${-8 + j * 9},0 l8,-15 M${-8 + j * 9},0 l8,15`, j % 2 ? GL : G, 7))); })
        + spots.sort((a, b) => a[1] - b[1]).map(([x, y]) => bell(x, y, 1.12, (x - cx) / 9 + (r() - .5) * 50, ...tone(x, y))).join('')
        + mir(ln(sl, VX, 7) + ln(st, K, 15) + ln(st, W, 7))
        + words(K, halo(K, 26), 5) + words(K, halo(K, 22)) + words('url(#bjw)')
        + w1(560, 66, 420, 'BRISBANE 2000', K, halo(K, 18)) + w1(556, 66, 420, 'BRISBANE 2000', Y); } };

  // ---------- Japan: the dragonfly over the sun ----------
  out['wbc_jpn_1999.png'] = { colors: ['#BC002D', '#FFFFFF', '#1A1420', '#D9A860'],
    about: "The red sun had flown for Japan since long before any law said so. On August 13, 1999 a law at last made the Hinomaru the national flag. It put the disc in the exact center, where the rule of 1870 had it a hundredth of the way toward the pole, and made the flag two by three instead of seven by ten. It gives no exact shade, only the word 紅色, a deep red. Across the sun flies a dragonfly. Akitsushima, the dragonfly islands, is an old name for Japan, explained in the chronicle Nihon Shoki of 720. Warriors called the insect kachimushi, the bug that wins, and wore it on their helmets and sword guards. This one has a bat for a tail. The kanji are 日本, Japan.",
    svg: () => { const K = '#1A1420', W = '#FFFFFF', R = '#BC002D', RL = '#E2304F', RD = '#8C0022', RX = '#5E0018', S = '#F3DDE0', SD = '#DDB4BC', T = '#D9A860', TL = '#F6D79B', TD = '#A06E30', C = '#3B3148', CL = '#7A6C8E', FN = 'Rockwell, Arial Black, serif', JP = 'Yu Gothic, MS Gothic, sans-serif';
      const cy = 262, SUN = circle(250, cy, 196);
      // a wing lies along x from its root at 0,0
      const FW = 'M0,-9 C60,-26 170,-44 250,-36 C284,-32 296,-10 282,10 C262,36 170,40 100,28 C56,22 20,16 0,10 Z';
      const HW = 'M0,-10 C60,-30 150,-42 218,-30 C254,-22 264,6 246,28 C214,64 130,72 74,54 C32,40 6,24 0,12 Z';
      const veins = (id, d, L, h) => clip(id, d, p(`M0,8 C80,16 170,${h * .35} ${L},4 L${L},90 H0 Z`, S) + ln(`M0,-2 C70,-14 170,-26 ${L},-16 M0,2 C70,2 170,-4 ${L},4 M0,6 C60,18 140,${h * .5} ${L - 40},${h * .55}`, R, 5) + range(11, i => ln(`M${36 + i * 22},-50 l${-7 + i},${40} l8,30 l-6,60`, i % 2 ? RL : R, 3)) + ln(`M0,-9 C60,-26 170,-44 ${L - 30},-34`, W, 8)) ;
      const wing = (id, t, d, L, h, st) => g(t, p(d, W, 9, K), veins(id, d, L, h), p(st, R, 4, K), p(d, 'none', 9, K));
      const TF = 'translate(232 132) rotate(-164) scale(1 -1)', TH = 'translate(232 164) rotate(-190) scale(1 -1)';
      const wings = f => mir(f(TH, HW) + f(TF, FW));
      const BAT = 'M237,176 C236,230 232,262 228,300 C225,326 226,346 236,354 Q250,362 264,354 C274,346 275,326 272,300 C268,262 264,230 263,176 Z';
      const THX = 'M250,84 C282,84 292,110 288,140 C285,166 270,186 250,190 C230,186 215,166 212,140 C208,110 218,84 250,84 Z';
      const EYE = 'M246,34 C222,16 190,30 190,58 C190,84 222,96 246,82 Z';
      const all = (c, w) => p(SUN, c, w, c) + wings((t, d) => g(t, p(d, c, w, c))) + mir(p(EYE, c, w, c)) + p(THX, c, w, c);
      const ARC = 'M76,262 A174,174 0 0 0 424,262';
      const nm = (f, e = '') => onPath('jpa', 72, f, FN, 'JAPAN', 352, ' font-weight="800"' + e).replace('spacingAndGlyphs', 'spacing');
      return `<defs>${lin('jps', [[0, RL], [.4, R], [1, RD]])}${lin('jpb', [[0, TD], [.35, TL], [.6, T], [1, TD]], 'x1="0" y1="0" x2="1" y2="0"')}<path id="jpa" d="${ARC}"/></defs>` + box(-72, -14, 644, 500) + all(K, 48) + all(W, 32) + all(K, 13)
        + p(SUN, 'url(#jps)', 9, K) + clip('jpc', SUN, dot(250, cy, 186, 'none', 9, RL, ' opacity=".75"') + p(`M54,300 A196,196 0 0 0 446,300 A230,230 0 0 1 54,300 Z`, RX, 0, 'none', ' opacity=".35"')) + p(SUN, 'none', 9, K)
        + mir(wing('jph', TH, HW, 246, 56, 'M180,-37 L214,-32 L210,-18 L178,-23 Z') + wing('jpf', TF, FW, 280, 36, 'M206,-42 L246,-38 L242,-22 L204,-27 Z'))
        // the bat, ringed like the insect's tail
        + p(BAT, 'url(#jpb)', 9, K) + clip('jpt', BAT, range(5, i => ln(`M220,${204 + i * 25} Q250,${213 + i * 25} 280,${204 + i * 25}`, i < 2 ? K : TD, i < 2 ? 7 : 4)) + ln('M243,240 C240,280 236,310 238,340', TL, 6)) + p(BAT, 'none', 9, K)
        + p(THX, C, 9, K) + clip('jpx', THX, mir(ln('M240,92 C226,116 226,146 238,176', T, 9) + ln('M222,104 C214,124 216,146 224,164', CL, 6)) + ln('M250,90 V184', K, 6))
        + mir(p(EYE, R, 9, K) + clip('jpe', EYE, p('M186,62 C200,92 226,96 250,84 V100 H180 Z', RX) + ln('M204,54 C206,42 216,36 226,36', '#FF9AA8', 9)) + ln('M214,96 l-14,14 M222,24 l-10,-16', K, 6)) + p('M236,72 Q250,66 264,72 L260,92 Q250,98 240,92 Z', T, 7, K)
        + [[158, '日'], [342, '本']].map(([x, t]) => text(x, 306, 62, W, JP, t, ' font-weight="700"' + halo(W, 1.5))).join('')
        + nm(K, halo(K, 20)) + nm(W); } };

  // ---------- Mexico: the rattlesnake is the ring, and the eagle has it by the neck ----------
  out['wbc_mex_2000.png'] = { colors: ['#006847', '#CE1126', '#FFFFFF', '#8A5527'],
    about: "The flag is still the one with the eagle of September 1968, but the crest looks closer. The law on the arms says which way the eagle faces, its left side to the front, and that it is devouring a snake. The snake is a rattlesnake, so it has been given room: its body is the whole frame of the crest, from the rattle round to the neck, which is in the eagle's beak. The diamonds on its back are the infield, and the stitches of a baseball hold its belly on. In the story the Mexica built Tenochtitlan, now Mexico City, where they found the eagle on its cactus. The Codex Mendoza, from the 1540s, shows the bird with no snake at all.",
    svg: () => { const K = '#10160F', W = '#FFFFFF', C = '#FFF4DC', G = '#006847', GL = '#1F9A6B', GH = '#6CCB9B', GD = '#00432E', R = '#CE1126', RL = '#EE4A50', RD = '#8F0A1A', B = '#8A5527', BL = '#C48540', BH = '#F0BE70', BD = '#55300F', Y = '#F7B52B', YL = '#FFE08A', YD = '#C47A0E', S = '#D9E6DC', FN = 'Rockwell, Arial Black, serif';
      const cx = 250, cy = 250, A0 = -66, A1 = 186;
      // the snake: angle t from the rattle clockwise to the neck, then up to the head
      const N = 150, mid = [], wid = [];
      for (let i = 0; i <= N; i++) { const a = A0 + (A1 - A0) * i / N, rr = 194; mid.push(at(cx, cy, rr, a)); const u = i / N; wid.push(u < .55 ? 38 + 60 * Math.pow(u / .55, .75) : u < .74 ? 98 : 98 - 40 * (u - .74) / .26); }
      const NK = [[52, 214], [44, 186], [42, 160], [50, 134], [66, 112]]; NK.forEach((q, i) => { mid.push(q); wid.push(56 - i * 2); });
      const M = mid.length - 1, nor = i => { const a = mid[Math.max(0, i - 1)], b = mid[Math.min(M, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }; // points outward
      const q = (i, o) => { const n = nor(i), h = wid[i] / 2 * o; return [mid[i][0] + n[0] * h, mid[i][1] + n[1] * h]; };
      const run = (o, a = 0, b = M) => { const o1 = []; for (let i = a; i <= b; i++) o1.push(P(q(i, o))); return o1; };
      const band = (o1, o2, a = 0, b = M) => 'M' + run(o1, a, b).join(' L') + ' L' + run(o2, a, b).reverse().join(' L') + ' Z';
      const BODY = band(1, -1);
      const HEADS = 'M44,132 C20,112 -4,108 -22,84 C-34,66 -26,52 -8,50 C14,48 24,38 46,36 C78,34 104,56 104,84 C104,112 92,132 78,142 Z', JAW = 'M54,128 C30,132 2,142 -20,132 C-32,126 -28,114 -14,112 C6,108 20,96 44,98 Z';
      const RAT = Array.from({ length: 6 }, (_, i) => { const a = A0 - 2 - i * 4.6, [x, y] = at(cx, cy, 196 + i * 4, a); return [x, y, 27 - i * 2.8, a - 4 * i]; });
      const rat = (c, w) => RAT.slice().reverse().map(([x, y, z, a]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, `<rect x="${n1(-z)}" y="-12" width="${n1(2 * z)}" height="24" rx="7" fill="${c || '#D9A24A'}" stroke="${w ? c : K}" stroke-width="${w || 7}"/>` + (w ? '' : ln(`M${n1(-z * .5)},-5 H${n1(z * .5)}`, '#F7DA9A', 4)))).join('');
      const UP = 'M150,132 C108,128 62,146 34,180 C10,210 0,252 12,296 C16,308 28,308 32,296 C40,268 58,250 88,244 C116,240 136,242 158,236 Z', LOW = 'M156,232 C126,240 104,246 84,256 C70,264 76,280 90,284 C120,292 150,288 182,272 Z';
      const FACE = 'M130,136 C146,104 184,88 232,86 L286,72 L272,98 L330,96 L300,122 L352,136 L310,150 L350,184 L304,184 L330,226 L286,214 L300,262 L262,244 L264,294 L232,270 L218,316 C202,304 184,292 164,284 C150,272 146,254 156,238 C164,206 140,180 130,136 Z';
      const all = (c, w) => p(circle(cx, cy, 200), c, w, c) + p(BODY, c, w, c) + p(HEADS, c, w, c) + p(JAW, c, w, c) + p(UP, c, w, c) + rat(c, w + 7);
      const fe = (a, r0, r1, h, m, l, d) => { const [x, y] = at(216, 200, r0, a), L = r1 - r0; return g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(`M0,${-h * .7} C${L * .4},${-h * 1.15} ${L * .75},${-h * .7} ${L},0 C${L * .75},${h * .7} ${L * .4},${h * 1.15} 0,${h * .7} Z`, m, 7, K), p(`M4,${h * .1} C${L * .4},${h * .9} ${L * .7},${h * .6} ${L - 10},2 L4,0 Z`, d), ln(`M${L * .2},${-h * .45} C${L * .45},${-h * .55} ${L * .6},${-h * .4} ${L * .78},${-h * .1}`, l, 5)); };
      const row = (n, a, b, ...o) => range(n, i => fe(a + (b - a) * i / (n - 1), ...o));
      const dia = i => { const [a, b, c, d] = [q(i - 6, .18), q(i, .82), q(i + 6, .18), q(i, -.4)]; return 'M' + [a, b, c, d].map(P).join(' L') + ' Z'; };
      const D = [18, 32, 46, 60, 74].concat([122, 136]).filter(i => i > 20);
      const st = range(24, k => { const i = Math.round(14 + k * 5.5); if (i > 146) return ''; return `M${P(q(i - 1, -.86))} L${P(q(i + 1, -.66))} L${P(q(i - 1, -.48))} `; });
      const nm = (f, e = '') => onPath('mxa', 74, f, FN, 'MÉXICO', 384, ' font-weight="800"' + e).replace('spacingAndGlyphs', 'spacing');
      return `<defs>${lin('mxb', [[0, YL], [.45, Y], [1, YD]])}${lin('mxf', [[0, BH], [.5, BL], [1, B]])}${lin('mxw', [[0, W], [.55, W], [1, S]])}<path id="mxa" d="M24,250 A226,226 0 0 0 476,250"/></defs>` + box(-56, -8, 564, 534) + all(K, 48) + all(W, 32) + all(K, 13)
        + p(circle(cx, cy, 196), R, 6, K) + clip('mxr', circle(cx, cy, 190), range(14, i => { const a = i * 360 / 14; return `<polygon points="236,212 ${P(at(236, 212, 420, a))} ${P(at(236, 212, 420, a + 12.8))}" fill="${RL}" opacity=".55"/>`; }))
        // the hackles, three rows
        + clip('mxk', circle(cx, cy, 196), row(11, -58, 112, 80, 236, 27, BD, B, '#38200A') + row(10, -52, 104, 70, 192, 25, B, BL, BD) + row(9, -48, 98, 60, 150, 22, BL, BH, B))
        + p(LOW, YD, 9, K) + ln('M98,268 C124,264 144,262 166,254', YL, 6)
        // the snake
        + rat() + p(BODY, G, 9, K) + clip('mxs', BODY, p(band(1, .55), GL) + p(band(-.42, -1), C) + ln('M' + run(.72).join(' L'), GH, 5) + ln('M' + run(-.42).join(' L'), GD, 5) + D.map(i => p(dia(i), C, 6, GD) + p((() => { const [a, b, c, d] = [q(i - 2.5 | 0, .2), q(i, .48), q(i + 3, .2), q(i, -.06)]; return 'M' + [a, b, c, d].map(P).join(' L') + ' Z'; })(), R)).join('') + ln(st, R, 5.5)) + p(BODY, 'none', 9, K)
        + p(JAW, C, 8, K) + p('M50,118 C30,116 10,118 -4,114 L-14,96 C4,92 20,86 44,96 Z', RD) + ln('M20,104 C-10,104 -30,106 -44,96 M-44,96 l-12,-10 M-44,96 l-14,6', R, 6) + p('M-10,86 L-4,108 L6,84 Z M18,84 L24,100 L32,82 Z', W, 4, K)
        + p(HEADS, G, 9, K) + clip('mxh', HEADS, p('M-30,40 H110 V66 C70,50 20,60 -30,76 Z', GL) + ln('M96,130 C88,104 60,92 34,96', C, 9)) + p('M26,66 C38,54 58,56 66,70 C54,80 36,80 26,66 Z', YL, 6, K) + ln('M46,60 V76', K, 6) + ln('M20,58 C38,44 62,46 76,64', K, 8) + dot(-8, 68, 4, K)
        // the face and the beak
        + p(FACE, 'url(#mxf)', 9, K) + clip('mxg', FACE, p('M250,70 H370 V330 H200 C226,300 226,262 236,232 C262,190 280,130 250,70 Z', BL, 0, 'none', ' opacity=".8"') + ln('M160,122 C184,104 214,100 248,102', YL, 8) + ln('M262,106 l26,-6 M276,138 l28,0 M270,172 l28,8 M252,204 l24,16 M232,234 l14,22 M206,254 l4,24', BD, 6) + p('M150,238 C160,262 180,276 214,280 V330 H130 Z', C) + ln('M168,262 l6,14 M188,272 l4,16', BH, 5))
        + p(UP, 'url(#mxb)', 9, K) + clip('mxu', UP, ln('M118,144 C84,148 56,170 40,198 C28,220 22,244 22,264', '#FFF6D2', 9) + p('M14,312 C28,262 54,236 90,228 C124,226 140,228 164,220 V260 H60 Z', YD, 0, 'none', ' opacity=".75"')) + p('M150,128 C132,124 120,128 112,134 C124,166 124,210 116,246 L160,240 C152,206 164,172 150,128 Z', YL, 7, K) + p('M84,176 C94,168 106,170 108,180 C100,188 90,188 84,176 Z', K)
        + p('M160,178 C170,158 204,154 222,174 C210,196 178,200 160,178 Z', YL, 7, K) + dot(189, 175, 11, K) + dot(185, 171, 4, W) + p('M136,146 C164,142 212,146 248,176 L238,186 C208,162 176,158 146,168 Z', BD, 6, K)
        + nm(K, halo(K, 24)) + nm('url(#mxw)'); } };

  // ---------- Portugal: the castle with the quina ----------
  out['wbc_por_2000.png'] = { colors: ['#DA291C', '#046A38', '#003DA5', '#FFC72C'],
    about: "Portugal's flag has not changed since 1911, and the shield at its heart is far older. The crest takes that shield apart and builds a badge from two of its pieces. One is a quina, a blue shield with five white dots. There are five quinas on the flag, and by tradition they are the five Moorish kings that Afonso Henriques, the first king of Portugal, beat at Ourique in 1139. Here the dots are baseballs. The other is a gold castle, one of the seven on the shield's red border, which was added under Afonso III in the middle of the 13th century, just after the last Moorish towns of the Algarve were taken. The foot of the crest is round, as on old Portuguese shields.",
    svg: () => { const K = '#0D1A2E', W = '#FFFFFF', R = '#DA291C', RL = '#F2604E', RD = '#9A1512', G = '#046A38', GL = '#24955A', GD = '#02401F', B = '#003DA5', BL = '#2F6FDB', BH = '#7FB0F7', BD = '#002A75', Y = '#FFC72C', YL = '#FFE693', YD = '#D8900F', YX = '#9A5E08', S = '#D3DDEA', F2 = 'Copperplate Gothic, Rockwell, serif';
      const tower = (x, y, w, h, n) => { const m = w / (2 * n - 1); let d = `M${x},${y + h} V${y + 34} L${x - 12},${y + 24} V${y}`; const W2 = w + 24, k = W2 / (2 * n - 1); for (let i = 0; i < n; i++) { const a = x - 12 + i * 2 * k; d += ` H${n1(a + k)}` + (i < n - 1 ? ` V${y + 15} H${n1(a + 2 * k)} V${y}` : ''); } return d + ` V${y + 24} L${x + w},${y + 34} V${y + h} Z`; };
      const T0 = tower(182, -54, 136, 200, 4), T1 = tower(58, 2, 88, 150, 3), T2 = tower(354, 2, 88, 150, 3);
      const WALL = 'M20,90 H480 V214 H20 Z';
      const BODY = 'M20,196 H480 V330 C480,462 380,548 250,548 C120,548 20,462 20,330 Z';
      const RED = 'M42,206 H458 V330 C458,448 368,526 250,526 C132,526 42,448 42,330 Z';
      const Q = 'M92,222 H408 V352 C408,448 342,504 250,504 C158,504 92,448 92,352 Z', QI = 'M110,236 H390 V352 C390,436 332,486 250,486 C168,486 110,436 110,352 Z';
      const all = (c, w) => [T0, T1, T2, WALL, BODY].map(d => p(d, c, w, c)).join('');
      const bricks = (x0, x1, y0, y1, c, w = 4) => range(Math.ceil((y1 - y0) / 22), j => { const y = y0 + j * 22; return ln(`M${x0},${y} H${x1}` + range(Math.ceil((x1 - x0) / 38) + 1, i => ` M${x0 + i * 38 + (j % 2 ? 19 : 0)},${y} V${y + 22}`), c, w); });
      const stone = (id, d, x0, x1, y0, y1) => p(d, 'url(#ptg)', 9, K) + clip(id, d, bricks(x0, x1, y0, y1, YD) + p(`M${x1 - 26},${y0 - 40} H${x1 + 14} V${y1 + 30} H${x1 - 26} Z`, YX, 0, 'none', ' opacity=".4"') + ln(`M${x0 + 8},${y0} V${y1 + 30}`, YL, 9)) + p(d, 'none', 9, K);
      const slit = (x, y, w, h) => p(`M${x - w / 2},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y + w / 2} V${y + h} Z`, G, 7, K) + ln(`M${x - w / 2 + 8},${y + h - 4} V${y + w / 2}`, GL, 5);
      const ball = (x, y, z, a) => g(`translate(${x} ${y}) rotate(${a})`, dot(0, 0, z, W, 8, K), clip('ptb' + x + y, circle(0, 0, z - 3), p(`M${-z},${z * .3} C${-z * .4},${z * .8} ${z * .5},${z * .7} ${z},${-z * .2} V${z} H${-z} Z`, S)), [-1, 1].map(s => ln(`M${s * z * .62},${-z * .72} C${s * z * .22},${-z * .3} ${s * z * .22},${z * .3} ${s * z * .62},${z * .72}`, R, 3.5) + range(5, i => { const t = -0.62 + i * .31, X = s * z * (.33 + .5 * t * t); return ln(`M${n1(X - s * 6)},${n1(z * t - 3)} L${n1(X + s * 5)},${n1(z * t + 2)}`, R, 3.2); })).join(''));
      const nm = (y, f, e = '') => text(250, y, 74, f, F2, 'PORTUGAL', ' font-weight="700"' + fit(420) + e);
      return `<defs>${lin('ptg', [[0, YL], [.35, Y], [1, YD]])}${lin('ptr', [[0, RL], [.3, R], [1, RD]])}${lin('ptq', [[0, BL], [.45, B], [1, BD]])}${lin('ptw', [[0, W], [.6, W], [1, YL]])}</defs>` + box(-8, -82, 516, 658) + all(K, 48) + all(W, 32) + all(K, 13)
        + stone('pt1', T1, 50, 154, 26, 150) + stone('pt2', T2, 346, 450, 26, 150) + stone('pt0', T0, 174, 326, -30, 120)
        + slit(250, 0, 40, 72) + slit(102, 42, 22, 40) + slit(398, 42, 22, 40)
        + p(BODY, G, 9, K) + clip('ptc', BODY, ln('M31,200 V330 C31,455 126,537 250,537', GL, 7) + ln('M469,200 V330 C469,455 374,537 250,537', GD, 9))
        + p(RED, 'url(#ptr)', 7, K) + clip('pte', RED, ln('M54,206 V330 C54,440 140,512 250,514', RL, 7))
        + p(Q, Y, 8, K) + ln('M101,232 V352 C101,442 164,495 250,495', YL, 5) + p(QI, 'url(#ptq)', 7, K) + clip('ptd', QI, ln('M124,236 V352 C124,428 178,472 250,474', BH, 6) + p('M110,236 H390 V258 H110 Z', BD, 0, 'none', ' opacity=".6"'))
        + ball(174, 298, 38, -18) + ball(326, 298, 38, 18) + ball(250, 358, 38, 0) + ball(182, 418, 38, 18) + ball(318, 418, 38, -18)
        + p('M8,112 H492 V212 H8 Z', 'url(#ptg)', 9, K) + clip('ptz', 'M8,112 H492 V212 H8 Z', bricks(0, 500, 124, 220, YD) + ln('M10,120 H490', YL, 8) + ln('M10,206 H490', YX, 8)) + p('M8,112 H492 V212 H8 Z', 'none', 9, K)
        + nm(193, K, halo(K, 20)) + nm(188, K, halo(K, 20)) + nm(188, 'url(#ptw)'); } };

  return out;
};
