// 1980: the two clubs that join, Salt Lake City and Suva, the All-Star Game in Port of Spain and the World Baseball
// Classic in Nairobi. Each has an outline of its own; `data-edge` marks what the renderer trims to.
module.exports = ({ SERIF, SANS }) => {
  const W = '#fff', out = {};
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const f1 = n => n.toFixed(1);
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const p = (d, fill, w, s) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const fl = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const circ = (x, y, r, c, s, w) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"${s ? ` stroke="${s}" stroke-width="${w}"` : ''}/>`;
  const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map(f1).join(',');
  const arcText = (id, d, s, size, fill, len, font) => `<defs><path id="${id}" d="${d}"/></defs><text ${font} font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${s}</textPath></text>`;
  // A smooth curve through points (Catmull-Rom), sampled n times per span: [x, y, nx, ny].
  const spline = (P, n) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n + (i === P.length - 2 ? 1 : 0); k++) { const u = k / n, f = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u); o.push([f(0), f(1)]); } }
    return o.map((q, i) => { const a = o[Math.max(0, i - 1)], b = o[Math.min(o.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [q[0], q[1], dy / l, -dx / l]; }); };
  const poly = a => 'M' + a.map(q => f1(q[0]) + ',' + f1(q[1])).join(' L') + ' Z';
  const loz = (x, y, a, b, c) => fl(`M${x - a},${y} L${x},${y - b} L${x + a},${y} L${x},${y + b} Z`, c);

  // ---------- Salt Lake City: the first man on the lake, painted on a hooped pelt ----------
  out['salt_lake_city_trappers.png'] = { colors: ['#6A3B1F', '#8CC4E0', '#FFFFFF'],
    about: 'Beaver brought the mountain men to the Wasatch in the 1820s, twenty years and more before there was a city. Late in 1824, the story goes, the trappers wintering in Cache Valley could not agree where the Bear River went, and young Jim Bridger was sent down it in a bull boat, a buffalo hide stretched over a frame of willow, to settle the bet. He came out on a wide water, tasted it, found it salt, and is said to have thought he had reached an arm of the Pacific. It was the Great Salt Lake. The frame is how a trapper dried his catch: a beaver pelt laced inside a hoop of bent willow, so that it came out round. The peaks behind him have the pink of a Wasatch evening. The club joined in 1980.',
    svg: () => { const B = '#6A3B1F', BL = '#9A6236', BD = '#472411', K = '#24110A', S = '#8CC4E0', SD = '#3F86AE', N = '#1F5273', T = '#D9A766', TL = '#F0CF98', TD = '#B9803F', PK = '#F2A48E', PD = '#C96F68', V = '#7B5B80', I = '#FFF9EC', SK = '#E8B48A';
      const cx = 250, cy = 250, ring = 'fill="none"';
      // the pelt: pulled out to a point at every lace
      const n = 28, pelt = 'M' + Array.from({ length: n }, (_, i) => { const a = i * 360 / n; return (i ? '' : pt(cx, cy, 206, a)) + ' Q' + pt(cx, cy, 189, a + 180 / n) + ' ' + pt(cx, cy, 206, a + 360 / n); }).join(' ') + ' Z';
      const lace = (c, w) => line(range(n, i => { const a = i * 360 / n; return 'M' + pt(cx, cy, 200, a) + ' L' + pt(cx, cy, 236, a + 4.4) + ' M' + pt(cx, cy, 200, a) + ' L' + pt(cx, cy, 236, a - 4.4) + ' '; }), c, w);
      const fur = line(range(76, i => { const a = i * 360 / 76, r = 170 + (i * 7 % 4) * 6; return 'M' + pt(cx, cy, r, a) + ' L' + pt(cx, cy, r + 11, a + 2.4) + ' '; }), BL, 3.5);
      // letters cut to the bowl of the hoop: level on top, round underneath
      const L = { T: [[[0, 0], [1, 0], [1, .27], [.68, .27], [.68, 1], [.32, 1], [.32, .27], [0, .27]]],
        R: [[[0, 0], [.76, 0], [1, .14], [1, .46], [.84, .58], [1, 1], [.62, 1], [.5, .64], [.36, .64], [.36, 1], [0, 1]], [[.36, .23], [.36, .42], [.64, .42], [.64, .23]]],
        A: [[[.3, 0], [.7, 0], [1, 1], [.65, 1], [.61, .82], [.39, .82], [.35, 1], [0, 1]], [[.5, .3], [.43, .6], [.57, .6]]],
        P: [[[0, 0], [.76, 0], [1, .14], [1, .54], [.76, .68], [.36, .68], [.36, 1], [0, 1]], [[.36, .24], [.36, .44], [.64, .44], [.64, .24]]],
        E: [[[0, 0], [1, 0], [1, .24], [.36, .24], [.36, .38], [.84, .38], [.84, .61], [.36, .61], [.36, .76], [1, .76], [1, 1], [0, 1]]],
        S: [[[.18, 0], [1, 0], [1, .24], [.36, .24], [.36, .38], [.82, .38], [1, .5], [1, .87], [.82, 1], [0, 1], [0, .76], [.64, .76], [.64, .61], [.18, .61], [0, .49], [0, .13]]] };
      const x0 = 92, wT = 316, gap = 7, lw = (wT - gap * 7) / 8, top = x => 330 - 7 * Math.cos((x - 250) / 162 * 1.57), bot = x => cy + Math.sqrt(Math.max(0, 187 * 187 - (x - 250) ** 2)) - 6;
      const word = [...'TRAPPERS'].map((c, i) => L[c].map(q => 'M' + q.flatMap((a, j) => { const b = q[(j + 1) % q.length]; return Array.from({ length: 6 }, (_, k) => { const u = a[0] + (b[0] - a[0]) * k / 6, v = a[1] + (b[1] - a[1]) * k / 6, x = x0 + i * (lw + gap) + u * lw; return f1(x) + ',' + f1(top(x) + v * (bot(x) - top(x))); }); }).join(' L') + ' Z').join(' ')).join(' ');
      return edge(8, 8, 484, 484) + circ(cx, cy, 236, K, K, 12)
        + `<circle cx="${cx}" cy="${cy}" r="225" ${ring} stroke="${T}" stroke-width="19"/><circle cx="${cx}" cy="${cy}" r="229" ${ring} stroke="${TL}" stroke-width="5"/>`
        + p(pelt, B, 5, K) + fur + lace(K, 9) + lace(I, 4)
        + '<defs><clipPath id="slc"><circle cx="250" cy="250" r="162"/></clipPath></defs>' + circ(cx, cy, 166, K)
        + '<g clip-path="url(#slc)">' + fl('M80,80 H420 V420 H80 Z', S) + fl('M80,150 H420 V250 H80 Z', '#B9DDEE') + fl('M80,182 H420 V250 H80 Z', '#FBD9BF')
        // the Wasatch, lit from the west
        + p('M70,262 L104,196 L124,214 L158,150 L178,176 L200,142 L224,190 L250,160 L276,190 L304,136 L326,172 L346,150 L378,206 L396,190 L430,262 Z', PK, 7, K)
        + fl('M158,150 L178,176 L200,142 L224,190 L212,214 L196,186 L184,210 L170,186 L160,236 L146,206 L128,250 L120,222 L124,214 Z M304,136 L326,172 L346,150 L378,206 L366,232 L350,190 L338,214 L322,184 L316,236 L302,190 L288,222 L276,190 Z', V)
        + fl('M158,150 L178,176 L168,184 L158,172 L146,184 Z M200,142 L215,172 L204,168 L196,180 L188,164 Z M304,136 L324,170 L312,166 L302,182 L290,168 Z M346,150 L362,178 L350,174 L340,182 L334,166 Z M104,196 L116,206 L108,216 L96,214 Z', I)
        + p('M70,270 V240 C110,226 150,250 190,244 C230,238 270,250 310,244 C350,238 390,232 430,244 V270 Z', PD, 5, K)
        // the lake
        + fl('M70,262 H430 V430 H70 Z', SD) + line('M70,262 H430', K, 6) + line('M96,276 H150 M350,276 H404 M88,296 H140 M364,298 H410 M96,316 H128', S, 5) + fl('M70,324 Q250,306 430,324 V430 H70 Z', N) + '</g>'
        // the bull boat and its man
        + line('M150,196 L346,300', K, 17) + line('M150,196 L346,300', T, 8)
        + p('M150,196 C132,176 112,168 100,172 C98,186 110,204 136,210 Z', T, 7, K)
        + p('M196,290 C194,240 210,218 250,216 C290,218 306,240 304,290 Z', T, 8, K) + fl('M258,218 C290,222 300,244 299,288 H276 C280,258 274,234 258,218 Z', TD)
        + p('M214,226 C216,256 234,266 250,280 C266,266 284,256 286,226 C270,240 230,240 214,226 Z', TD, 5, K) + line('M222,250 L218,262 M232,260 L230,272 M243,268 V280 M257,268 V280 M268,260 L270,272 M278,250 L282,262', TL, 4)
        + p('M200,240 C178,238 166,222 172,206 L190,212 C192,224 206,226 214,234 Z', T, 7, K) + p('M300,240 C318,250 322,268 314,284 L296,278 C300,268 294,258 286,252 Z', T, 7, K)
        + circ(178, 211, 11, SK, K, 6) + circ(304, 279, 11, SK, K, 6)
        // the beaver hat, flat tail down behind
        + p('M276,150 C304,156 314,186 308,216 C294,220 282,206 278,186 Z', B, 6, K) + line('M286,164 L306,178 M286,180 L308,196 M302,166 L286,190 M308,184 L292,206', BD, 3)
        + p('M218,170 C218,150 282,150 282,170 C284,206 274,240 250,250 C226,240 216,206 218,170 Z', BD, 7, K)
        + p('M226,168 H274 V188 C274,204 262,210 250,210 C238,210 226,204 226,188 Z', SK, 4, K) + fl('M224,194 C236,192 243,198 250,196 C257,198 264,192 276,194 C274,212 262,226 250,232 C238,226 226,212 224,194 Z', BD) + line('M239,206 C245,210 255,210 261,206', TL, 4) + line('M240,218 L244,232 M260,218 L256,232', BL, 3.5)
        + circ(239, 181, 3.6, K) + circ(261, 181, 3.6, K) + line('M250,182 L246,193 H253', K, 3.5) + line('M231,173 L244,172 M269,173 L256,172', K, 4.5)
        + p('M212,168 C204,130 222,114 250,114 C278,114 296,130 288,168 C270,156 230,156 212,168 Z', B, 8, K) + line('M224,140 L220,152 M236,128 L232,144 M250,124 V140 M264,128 L268,144 M276,140 L280,152', BL, 5)
        + p('M170,278 C200,290 300,290 330,278 C332,312 306,330 250,330 C194,330 168,312 170,278 Z', BD, 9, K) + line('M178,288 C206,298 294,298 322,288', TL, 6) + line('M200,300 L208,318 M228,304 L231,324 M272,304 L269,324 M300,300 L292,318', BL, 5)
        // the word
        + `<path d="${word}" fill="${K}" stroke="${K}" stroke-width="15" stroke-linejoin="round" fill-rule="evenodd"/><path d="${word}" fill="${I}" fill-rule="evenodd"/>`
        + arcText('slct', 'M' + pt(cx, cy, 175, 190) + ' A175,175 0 0 1 ' + pt(cx, cy, 175, 350), 'SALT LAKE CITY', 27, I, 330, SERIF + ` stroke="${BD}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"`); } };

  // ---------- Suva: the crested iguana round a hibiscus leaf of masi ----------
  out['suva_iguanas.png'] = { colors: ['#2E9E44', '#68BFE5', '#FFFFFF'],
    about: 'When the club took its name in 1980 science had not yet given this iguana one. The lizard is bright green, with narrow white bands and a crest of spines from its neck to the base of its tail. John Gibbons, who taught at the University of the South Pacific in Suva, came upon it in 1979 and described it in 1981 as Brachylophus vitiensis, the Fiji crested iguana, apart from the banded iguana already known. The film The Blue Lagoon, shot in Fiji, had one on screen in 1980. Frightened, it turns from green to black. It is fond of the flowers of the vau, the beach hibiscus, so it lies here round a heart-shaped vau leaf. The leaf is printed like masi, the cloth Fijian women beat from the bark of the paper mulberry and pattern through stencils that were once cut from leaves. The club joined in 1980.',
    svg: () => { const G = '#2E9E44', GL = '#7FD069', GD = '#176B30', K = '#12211A', M = '#F4E6C8', R = '#8E3F20', BK = '#2A1A14', I = '#FFFDF4', O = '#F2A32C', S = '#68BFE5', ST = 'font-family="Stencil, DejaVu Serif, serif" font-weight="bold"';
      const leaf = 'M262,92 C300,34 420,34 450,130 C476,226 400,356 262,484 C124,356 40,232 70,136 C96,44 224,34 262,92 Z';
      const P = [[338, 132], [292, 96], [226, 74], [150, 84], [88, 138], [62, 220], [84, 306], [150, 372], [240, 402], [326, 384], [394, 326], [428, 262], [440, 206], [428, 174]];
      const Q = spline(P, 14), m = Q.length - 1, all = Array.from({ length: m + 1 }, (_, i) => i);
      const wd = i => { const u = i / m; return u > .97 ? 10 - (u - .97) * 200 : u < .06 ? 27 + u * 150 : u < .3 ? 36 + 6 * Math.sin((u - .06) / .24 * 3.14) : 32 * Math.pow((1 - u) / .7, .8) + 4; };
      const off = (i, k) => { const q = Q[Math.max(0, Math.min(m, i))], w = wd(i); return [q[0] + q[2] * w * k, q[1] + q[3] * w * k]; };
      const body = poly([...all.map(i => off(i, -1)), ...all.slice().reverse().map(i => off(i, 1))]);
      // the back is on the outside of the curve, which bends round the middle of the leaf
      const side = Math.hypot(off(30, 1)[0] - 250, off(30, 1)[1] - 250) > Math.hypot(off(30, -1)[0] - 250, off(30, -1)[1] - 250) ? 1 : -1;
      const strip = (a, b, k1, k2) => { const r = all.slice(a, b); return poly([...r.map(i => off(i, k1)), ...r.reverse().map(i => off(i, k2))]); };
      const crest = range(22, j => { const i = 6 + j * 4, h = j < 17 ? 24 - Math.abs(j - 7) * .8 : 15 - (j - 17) * 2, q = Q[i], w = wd(i), a = off(i - 2, .86 * side), b = off(i + 3, .86 * side), dx = Q[i + 1][0] - q[0], dy = Q[i + 1][1] - q[1]; return p('M' + f1(a[0]) + ',' + f1(a[1]) + ' L' + f1(q[0] + q[2] * side * (w + h) + dx * 2) + ',' + f1(q[1] + q[3] * side * (w + h) + dy * 2) + ' L' + f1(b[0]) + ',' + f1(b[1]) + ' Z', GL, 7, K); });
      const band = (i, h) => { const c = [0, 2, 3, 2, 0], d = 'M' + [-1, -.5, 0, .5, 1].map((k, j) => off(i + c[j], k).map(f1).join(',')).join(' L'); return line(d, K, h + 9) + line(d, I, h); };
      const scales = range(58, j => { const i = 14 + j * 2, q = off(i, (((j * 5) % 7) / 7 * 1.1 - .3) * side); return circ(q[0], q[1], j < 36 ? 3.6 : 2.4, GD); });
      const toes = (x, y, r, c) => { const d = range(4, i => `M0,0 L${pt(0, 0, i % 3 ? 42 : 34, [-52, -20, 12, 44][i])} `); return `<g transform="translate(${x} ${y}) rotate(${r})">${line(d, K, 17)}${line(d, c, 8)}${circ(0, 0, 11, c)}</g>`; };
      const leg = (d, x, y, r, c = G) => line(d, K, 37) + toes(x, y, r, c) + line(d, c, 24);
      // masi: triangles and stencilled lozenges in rows across the leaf
      const field = range(12, r => range(14, c => { const x = 40 + c * 36, y = 40 + r * 38; return (r + c) % 2 ? loz(x, y, 15, 15, r % 2 ? R : BK) + loz(x, y, 7, 7, M) : fl(`M${x - 15},${y + 13} L${x},${y - 12} L${x + 15},${y + 13} Z`, r % 2 ? BK : R); }));
      return edge(8, 8, 484, 484) + '<defs><clipPath id="suv"><path d="' + leaf + '"/></clipPath><clipPath id="suvb"><path d="' + body + '"/></clipPath></defs>'
        + p(leaf, M, 32, K) + p(leaf, M, 18, S) + '<g clip-path="url(#suv)">' + fl('M0,0 H500 V500 H0 Z', M) + field + '</g>' + line(leaf, K, 5)
        // the plain cloth where the name is printed
        + p('M132,208 C190,180 340,178 400,208 C408,250 392,300 356,330 C326,344 238,350 206,334 C152,306 122,256 132,208 Z', M, 7, BK)
        + p(body, K, 14, K) + crest + p(body, G, 5, K) + '<g clip-path="url(#suvb)">' + fl(strip(4, m, -.38 * side, -1.1 * side), GL) + scales + [33, 47, 61].map(i => band(i, 8)).join('') + [82, 98, 114, 130, 146, 161, 174].map((i, j) => band(i, 7 - j * .5)).join('') + '</g>'
        // legs on the near side
        + leg('M232,100 C226,124 228,138 242,152', 246, 158, 34) + leg('M92,290 C112,278 134,286 142,304', 146, 312, 58)
        // the head
        + range(3, i => p('M' + (306 + i * 22) + ',' + (80 - i * 10) + ' L' + (300 + i * 22) + ',' + (46 - i * 6) + ' L' + (330 + i * 20) + ',' + (68 - i * 6) + ' Z', GL, 6, K))
        + p('M322,160 C322,190 338,206 358,208 C368,192 366,176 362,160 Z', GL, 7, K)
        + p('M300,86 C322,54 366,46 402,64 C434,76 462,100 470,122 C474,136 462,146 446,146 C418,150 392,156 366,164 C346,186 314,180 304,156 C296,136 290,104 300,86 Z', G, 9, K)
        + fl('M306,142 C334,150 376,148 412,138 C436,132 456,132 466,130 C464,138 456,141 446,141 C416,145 390,151 363,159 C344,178 318,174 309,154 Z', GL)
        + line('M466,128 C440,128 410,136 372,140', K, 5)
        + circ(388, 94, 17, GD, K, 5) + circ(388, 94, 12, O) + circ(391, 94, 5.5, K) + circ(394, 90, 2.6, W) + line('M366,76 C382,66 400,70 412,82', K, 6) + fl('M446,108 l9,-2 l0,7 Z', K) + circ(340, 122, 10, GD, K, 4)
        + t('SUVA', 268, 278, 82, R, 212, { font: ST }) + t('IGUANAS', 284, 319, 38, BK, 146, { font: ST }); } };

  // ---------- Port of Spain: the Midnight Robber ----------
  out['allstar_1980.png'] = { colors: ['#C8102E', '#151014', '#F2B632'],
    about: 'Port of Spain hosts the 1980 All-Star Game, and the Midnight Robber has come to announce it. He is one of the old characters of the Trinidad Carnival, seen since the early 1900s. He dresses like an outlaw of the Wild West, with a cape covered in signs of death and a hat with a fringe round the brim and, for a crown, a coffin or a tombstone. He blows a whistle, stops you in the street and tells you who he is: robber talk, a long, grand and terrible boast that borrows from the Bible and Shakespeare. The tombstone on this hat has the year, and the crossed bones under it are bats. The rest of the boast is written on the cape.',
    svg: () => { const R = '#C8102E', RD = '#86091D', K = '#151014', G = '#F2B632', GL = '#FFE08A', V = '#5B2A86', VD = '#43206A', VL = '#8E5BC0', ST = '#D8D3C8', SD = '#A29B8E', I = '#FFFAEC', SK = '#9A5B34', SKD = '#6E3C20';
      const cx = 250, by = 172, rx = 222, ry = 42;
      const pom = (x, y, r, c) => circ(x, y, r, c, K, 6) + circ(x - r * .28, y - r * .3, r * .28, I);
      const rim = i => { const a = Math.PI - i * Math.PI / 22; return [cx + rx * Math.cos(a), by + ry * Math.sin(a)]; };
      const fr = range(23, i => { const [x, y] = rim(i); return line(`M${f1(x)},${f1(y)} V${f1(y + 14)}`, K, 10) + line(`M${f1(x)},${f1(y)} V${f1(y + 12)}`, G, 4); }) + range(23, i => { const [x, y] = rim(i); return pom(x, y + 19, 8.5, [R, I, G, VL][i % 4]); });
      const cape = 'M178,268 C128,276 86,306 62,356 C44,396 34,430 28,468 L58,456 L80,482 L112,460 L144,486 L178,462 L214,488 L250,464 L286,488 L322,462 L356,486 L388,460 L420,482 L442,456 L472,468 C466,430 456,396 438,356 C414,306 372,276 322,268 Z';
      const FONT = 'font-family="Rockwell Extra Bold, Rockwell, DejaVu Serif, serif" font-weight="bold"';
      const bat = a => `<g transform="translate(250 126) rotate(${a})">` + p('M-52,-4 C-30,-4 -16,-9 14,-10 C38,-11 50,-8 50,0 C50,8 38,11 14,10 C-16,9 -30,4 -52,4 Z', G, 5, K) + circ(-54, 0, 6, G, K, 4) + '</g>';
      return edge(14, 6, 472, 488)
        + p(cape, K, 16, K) + fl(cape, V)
        + '<defs><clipPath id="posc"><path d="' + cape + '"/></clipPath></defs><g clip-path="url(#posc)">' + fl('M250,250 L206,500 H294 Z M20,250 H110 C80,320 66,400 62,500 H20 Z M480,250 H390 C420,320 434,400 438,500 H480 Z', VD) + '</g>' + line(cape, G, 5)
        // the collar and the man
        + '<g transform="translate(0 20)">'
        + p('M250,300 L176,284 C150,250 146,214 156,184 H344 C354,214 350,250 324,284 Z', R, 9, K) + fl('M170,270 C158,244 156,216 162,194 L190,200 C186,226 192,254 206,282 Z M330,270 C342,244 344,216 338,194 L310,200 C314,226 308,254 294,282 Z', RD)
        + p('M196,176 C190,226 206,276 230,296 C242,304 258,304 270,296 C294,276 310,226 304,176 Z', SK, 8, K) + fl('M196,176 H304 L305,214 C284,204 216,204 195,214 Z', SKD)
        + fl('M212,234 C222,224 236,226 242,235 C234,242 220,243 212,234 Z M288,234 C278,224 264,226 258,235 C266,242 280,243 288,234 Z', I) + circ(228, 234, 5.5, K) + circ(272, 234, 5.5, K) + line('M208,227 C220,219 236,222 244,230 M292,227 C280,219 264,222 256,230', K, 6)
        + line('M246,236 C244,246 236,250 240,255 C246,259 254,259 260,255 C264,250 256,246 254,236', SKD, 5) + p('M250,262 C238,254 222,258 212,270 C228,272 242,272 250,268 C258,272 272,272 288,270 C278,258 262,254 250,262 Z', K, 3, K)
        + p('M236,274 H264 V284 H280 C292,284 292,304 280,304 H252 C242,304 236,294 236,284 Z', G, 6, K) + fl('M264,279 h10 v5 h-10 Z', K) + line('M242,279 H257', GL, 4) + line('M288,298 C304,302 310,292 306,280', K, 9) + line('M288,298 C304,302 310,292 306,280', I, 3.5) + '</g>'
        // the hat
        + `<ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${K}" stroke="${K}" stroke-width="14"/>` + fr + `<ellipse cx="${cx}" cy="${by - 8}" rx="${rx}" ry="${ry - 2}" fill="${K}" stroke="${K}" stroke-width="10"/><ellipse cx="${cx}" cy="${by - 8}" rx="${rx - 3}" ry="${ry - 5}" fill="${RD}" stroke="${G}" stroke-width="4"/><ellipse cx="${cx}" cy="${by - 12}" rx="${rx - 26}" ry="${ry - 16}" fill="${R}"/>`
        + p('M160,176 V88 C160,34 200,14 250,14 C300,14 340,34 340,88 V176 C310,186 190,186 160,176 Z', ST, 11, K) + fl('M322,46 C330,58 334,72 334,88 V172 C326,175 316,177 306,178 V88 C306,64 300,46 288,30 C304,34 315,38 322,46 Z', SD) + line('M178,164 V90 C178,50 208,32 250,32 C292,32 322,50 322,90 V164', '#6F685C', 4)
        + t('1980', 250, 92, 52, K, 122, { font: FONT }) + bat(16) + bat(164)
        + p('M158,154 C190,166 310,166 342,154 V178 C310,190 190,190 158,178 Z', V, 7, K) + range(7, i => loz(178 + i * 24, 170 + [0, 1.5, 3, 3, 3, 1.5, 0][i], 8, 7, G))
        // the boast
        + t('ALL-STAR', 250, 384, 60, GL, 318, { font: FONT, line: K, w: 11 }) + t('GAME', 250, 420, 36, I, 126, { font: FONT, line: K, w: 11 }) + t('PORT OF SPAIN', 250, 451, 28, GL, 300, { font: FONT, line: K, w: 9 })
        + line('M96,408 H172 M328,408 H404', R, 7); } };

  // ---------- Nairobi: the rhinoceros at the edge of town ----------
  out['classic_1980.png'] = { colors: ['#B5121B', '#0B6B3A', '#F39A1E'],
    about: 'Nairobi held the Classic in March 1980, the first in Africa since Cape Town in 1928. Few capitals have neighbors like these: Nairobi National Park, the first in Kenya, opened in 1946 about seven kilometers from the city center, and black rhinoceroses live in sight of the towers. The round tower is the Kenyatta International Conference Centre, by Karl Henrik Nøstvik and David Mutiso, where the World Bank and the International Monetary Fund met in September 1973. The rhino has caught a baseball in the crook between its two horns. The horns were also killing it: Kenya had close to 20,000 black rhinos around 1970, and poachers had left some 1,500 by 1980. The sun is in flat bands of color, as on the tournament posters of its day, and the red, green and black are the flag\'s.',
    svg: () => { const R = '#B5121B', G = '#0B6B3A', GL = '#3DA35D', O = '#F39A1E', Y = '#FFD25A', C = '#E4572E', K = '#17120F', D = '#5A5652', DL = '#8A837C', DD = '#393532', I = '#FFF9EA', T = '#E9D9BC', TD = '#B08B5E';
      const cx = 262, cy = 204;
      const smooth = P => poly(spline([P[P.length - 1], ...P, P[0], P[1]], 6).slice(6, -6));
      const body = smooth([[58, 330], [54, 310], [64, 290], [92, 276], [128, 262], [160, 246], [190, 230], [226, 206], [262, 192], [300, 202], [340, 206], [384, 192], [424, 202], [446, 240], [448, 290], [440, 330], [442, 372], [444, 398], [394, 398], [392, 366], [378, 338], [340, 340], [300, 346], [276, 344], [274, 372], [276, 398], [226, 398], [226, 366], [214, 338], [184, 334], [150, 346], [112, 350], [86, 344], [74, 350], [62, 346]]);
      const FONT = 'font-family="DejaVu Sans, sans-serif" font-weight="bold"';
      const seam = line('M-13,-23 Q-3,0 -13,23 M13,-23 Q3,0 13,23', R, 3.4) + line(range(4, i => { const y = [-15, -5, 5, 15][i]; return `M-13,${y - 2} L-5,${y} M13,${y - 2} L5,${y} `; }), R, 2.6);
      return edge(8, 6, 484, 488)
        // the sun in bands
        + '<g transform="translate(18 0) scale(.92)">' + circ(cx, cy, 197, K) + circ(cx, cy, 185, R) + circ(cx, cy, 162, C) + circ(cx, cy, 137, O) + circ(cx, cy, 110, Y)
        // the conference centre and the blocks round it
        + p('M256,240 V158 H306 V240 Z', C, 7, K) + line(range(4, i => `M268,${174 + i * 15} H294 `), Y, 6) + p('M412,240 V150 L444,162 V240 Z', C, 7, K) + line(range(4, i => `M424,${176 + i * 14} H434 `), Y, 6)
        + p('M314,240 V108 H404 V240 Z', T, 8, K) + fl(range(9, i => `M${f1(321 + i * 8.8)},112 h4 V230 h-4 Z `), TD) + p('M306,112 L296,92 H422 L412,112 Z', T, 7, K) + p('M330,92 V76 H388 V92 Z', T, 7, K) + p('M318,76 V68 H400 V76 Z', T, 6, K)
        + '</g>'
        // the plain, edged with a basket weaver's row of diamonds
        + p('M14,362 C110,334 390,334 486,362 V470 C486,484 478,490 466,490 H34 C22,490 14,484 14,470 Z', G, 12, K) + range(23, i => { const x = 30 + i * 20, y = 372 - 21 * (1 - ((x - 250) / 236) ** 2); return loz(x, y, 9, 7, [I, R, Y][i % 3]); })
        + '<g transform="translate(18 0) scale(.92)">'
        // the rhino: far legs, tail, ear, horns, body
        + p('M292,330 H336 L330,392 H290 Z', DD, 9, K) + p('M352,320 H394 L380,390 H344 Z', DD, 9, K)
        + line('M444,232 C464,248 466,280 460,304', K, 16) + line('M444,232 C464,248 466,280 460,302', D, 6)
        + p('M196,232 C184,206 188,180 204,166 C222,180 226,204 220,224 Z', D, 9, K) + fl('M202,216 C196,200 198,188 204,182 C212,192 214,204 210,216 Z', '#C2A797')
        + p('M122,264 C122,238 126,212 140,188 C146,214 154,232 164,246 Z', I, 9, K) + p('M66,292 C52,252 40,206 34,150 C58,196 84,238 110,268 Z', I, 9, K) + fl('M66,288 C56,262 48,232 42,196 C56,232 70,262 88,280 Z M126,262 C126,244 130,224 138,208 C138,228 140,244 144,254 Z', TD)
        + p(body, D, 11, K)
        + '<defs><clipPath id="rhc"><path d="' + body + '"/></clipPath></defs><g clip-path="url(#rhc)">' + line('M170,240 C226,200 256,194 300,210 C340,220 384,194 424,210', DL, 16) + fl('M282,352 C290,326 296,322 300,318 C330,326 356,322 374,316 C376,330 380,340 384,352 Z M120,356 C140,338 164,330 190,322 C200,330 206,338 212,352 Z', DD) + '</g>'
        + line('M214,338 C206,304 212,270 228,248 M378,338 C372,300 380,268 398,248 M276,344 C290,326 296,300 290,276', K, 6) + line('M238,388 V396 M252,388 V396 M264,388 V396 M406,388 V396 M420,388 V396 M432,388 V396', I, 5)
        // face
        + line('M60,332 C76,322 92,322 108,328', K, 6) + fl('M70,302 C76,296 84,298 84,306 C80,312 72,310 70,302 Z', K) + circ(146, 278, 8, I, K, 5) + circ(144, 279, 4, K) + line('M130,268 C140,262 152,262 160,270 M132,292 C142,296 154,294 160,288', K, 5) + line('M172,264 C180,284 180,304 172,322', K, 5)
        + `<g transform="translate(100 226) rotate(24)">` + circ(0, 0, 31, I, K, 8) + seam + '</g>'
        // an oxpecker on the back
        + p('M334,192 C330,172 344,158 360,160 C362,150 376,148 382,156 L394,160 L382,166 C384,180 372,192 356,194 L322,204 Z', TD, 6, K) + fl('M381,157 L394,160 L382,166 Z', R) + circ(373, 159, 3, K) + '</g>'
        + t('NAIROBI', 176, 440, 58, I, 270, { font: FONT, line: K, w: 11 }) + t('1980', 398, 440, 58, Y, 138, { font: FONT, line: K, w: 11 }) + t('WORLD BASEBALL CLASSIC', 250, 474, 27, I, 432, { font: FONT, line: K, w: 7 }); } };
  return out;
};
