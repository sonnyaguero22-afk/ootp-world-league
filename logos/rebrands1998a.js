// 1998: Barranquilla, Kuala Lumpur, Davao and Oslo redrawn (a word that is a caiman, a tiger's face in the floor plan of the
// city's twin towers, a D cut out of a durian, a gold troll rampant with a silver spruce). `data-edge` marks what the renderer
// trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner, extra = '') => `<clipPath id="${id}"><path d="${d}"${extra}/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // Points along a chain of cubic curves [p0, c1, c2, p1, c1, c2, p2 ...], each with its unit normal and how far along it is.
  const walk = (c, n = 24) => { const o = [], m = (c.length - 1) / 3; for (let s = 0; s < m; s++) { const [a, b, d, e] = c.slice(s * 3, s * 3 + 4); for (let i = s ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t, f = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * d[k] + t * t * t * e[k], g = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (d[k] - b[k]) + 3 * t * t * (e[k] - d[k]); let gx = g(0), gy = g(1); const l = Math.hypot(gx, gy) || 1; o.push({ x: f(0), y: f(1), nx: -gy / l, ny: gx / l, t: (s + t) / m }); } } return o; };
  // A limb or tail: a curve given a width at every point.
  const taper = (c, w) => { const q = walk(c), W = t => { const k = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(k)); return (w[i] + (w[i + 1] - w[i]) * (k - i)) / 2; }; return poly([...q.map(a => [a.x + a.nx * W(a.t), a.y + a.ny * W(a.t)]), ...q.reverse().map(a => [a.x - a.nx * W(a.t), a.y - a.ny * W(a.t)])]); };

  // ---------- Barranquilla: the word is the caiman ----------
  out['barranquilla_caimanes_1998.png'] = { colors: ['#008253', '#FFFFFF', '#F2B632'],
    about: 'For 1998 the name does the work. The word Caimanes is the caiman: the letters fill its flank from hip to shoulder, the scutes run along the top of them, the jaws open where the S ends, and the tail swings back underneath to carry the city. The song everyone here knows, Se va el caimán, was written in the 1940s by José María Peñaranda, who was born in Barranquilla, about a man who turned into a caiman on the Magdalena. In the song the caiman is on his way to this city.',
    svg: () => { const G = '#008253', GL = '#2FAE74', GH = '#8FE0B0', GD = '#00573A', K = '#04261A', W = '#FFFFFF', C = '#FFF3D2', Y = '#F2B632', YD = '#C9821A', R = '#C8323A', RD = '#86182A', RL = '#EE7C78';
      const top = x => 190 - 124 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x + 20) / 520))) ** 1.1, bot = x => 308 + 22 * Math.sin(Math.PI * (x - 40) / 420);
      const L = { C: [78, [[16, 0], [62, 0], [78, 16], [78, 38], [51, 38], [51, 25], [27, 25], [27, 75], [51, 75], [51, 62], [78, 62], [78, 84], [62, 100], [16, 100], [0, 84], [0, 16]]], A: [88, [[25, 0], [63, 0], [88, 100], [60, 100], [56, 83], [32, 83], [28, 100], [0, 100]], [[37, 61], [51, 61], [44, 28]]], I: [28, [[0, 0], [28, 0], [28, 100], [0, 100]]],
        M: [108, [[0, 0], [30, 0], [54, 42], [78, 0], [108, 0], [108, 100], [81, 100], [81, 46], [62, 80], [46, 80], [27, 46], [27, 100], [0, 100]]], N: [86, [[0, 0], [28, 0], [59, 52], [59, 0], [86, 0], [86, 100], [58, 100], [27, 48], [27, 100], [0, 100]]], E: [66, [[0, 0], [66, 0], [66, 23], [27, 23], [27, 38], [58, 38], [58, 61], [27, 61], [27, 77], [66, 77], [66, 100], [0, 100]]],
        S: [78, [[16, 0], [62, 0], [78, 16], [78, 34], [51, 34], [51, 23], [27, 23], [27, 38], [63, 38], [78, 52], [78, 84], [62, 100], [16, 100], [0, 84], [0, 66], [27, 66], [27, 77], [51, 77], [51, 61], [15, 61], [0, 47], [0, 16]]] };
      const X0 = 44, SC = 0.612, warp = (x, y) => { const X = X0 + x * SC; return [X, top(X) + (bot(X) - top(X)) * y / 100]; };
      const line = (q, ox) => poly(q.flatMap(([x, y], i) => { const [a, b] = q[(i + 1) % q.length]; return Array.from({ length: 8 }, (_, k) => warp(ox + x + (a - x) * k / 8, y + (b - y) * k / 8)); }));
      let ox = 0, WORD = ''; for (const c of 'CAIMANES') { const [w, ...q] = L[c]; WORD += q.map(o => line(o, ox)).join(' ') + ' '; ox += w + 11; }
      const xs = Array.from({ length: 24 }, (_, i) => 4 + i * 20);
      const BODY = poly([[-14, 262], [-10, 222], ...xs.map(x => [x, top(x) - 20]), ...[...xs].reverse().map(x => [x, bot(x) + 17]), [-10, 300]]);
      const TC = [[62, 256], [-40, 250], [-60, 372], [60, 392], [190, 412], [400, 420], [500, 380], [548, 360], [580, 372], [592, 330]], TAIL = taper(TC, [140, 96, 74, 64, 60, 54, 40, 4]);
      const UP = 'M430,132 C440,112 452,104 462,102 C466,76 492,64 514,74 C530,82 536,96 536,108 C566,106 596,96 622,74 C634,60 654,60 662,76 C670,94 664,112 646,124 C604,152 560,176 508,206 L440,240 Z';
      const LOW = 'M420,216 L508,206 C550,216 592,228 634,232 C650,236 654,254 640,264 C590,290 520,316 440,316 Z';
      const MOUTH = 'M480,190 L640,124 L628,240 L500,250 Z';
      const LEG = (x, y) => `M${x},${y} c-14,22 -20,40 -18,58 c-16,4 -26,16 -26,26 c12,4 18,0 24,-6 c2,10 8,16 16,18 c6,-6 6,-12 6,-18 c8,8 18,10 26,8 c2,-10 -4,-20 -14,-26 c4,-20 18,-36 34,-52 Z`;
      const legs = [LEG(84, 318), LEG(398, 312)];
      const scute = (x, y, a, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">` + p('M-15,6 C-10,-8 -4,-20 6,-28 C8,-16 12,-4 16,6 Z', GL, 7, K) + p('M6,-26 C8,-16 11,-5 14,5 H2 Z', GD) + '</g>';
      const back = range(20, i => { const x = 30 + i * 21, dx = top(x + 5) - top(x - 5); return scute(x, top(x) - 20, Math.atan2(dx, 10) * 180 / Math.PI, .8 + .35 * Math.sin(i / 19 * Math.PI)); });
      const tw = walk(TC, 20), tailSc = range(8, i => { const a = tw[4 + i * 4 ]; const w = [130, 104, 88, 78, 72, 68, 66, 64][i] / 2; return a.x < 40 ? scute(a.x + a.nx * w, a.y + a.ny * w, Math.atan2(a.ny, a.nx) * 180 / Math.PI + 90, .95) : ''; });
      const sil = (c, w) => p(BODY, c, w, c) + p(TAIL, c, w, c) + p(UP, c, w, c) + p(LOW, c, w, c) + legs.map(l => p(l, c, w, c)).join('') + range(20, i => dot(30 + i * 21 + 2, top(32 + i * 21) - 38, 2 + 6 * Math.sin(i / 19 * Math.PI), c, w, c));
      const tooth = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-8,-3 L0,22 L8,-3 Z', W, 4.5, K) + '</g>';
      const GAP = 'M20,320 L470,320 L560,372 L480,400 L60,392 Z';
      return box(-96, -4, 784, 470)
        + sil(K, 36) + sil(W, 24) + sil(K, 10) + p(GAP, K, 6, K)
        // tail
        + tailSc + p(TAIL, G, 8, K) + clip('bqt', TAIL, ln('M62,300 C-20,300 -30,376 66,412 C190,434 400,440 500,400', GD, 22) + ln('M40,214 C-34,232 -40,330 60,364 C190,386 400,390 500,356 C540,344 566,350 580,330', GL, 9)) + p(TAIL, 'none', 7, K)
        // body
        + back + p(BODY, G, 8, K) + p('M-30,232 C-22,226 -10,224 6,224 L30,300 L10,340 L-30,320 Z', G) + clip('bqb', BODY, p(poly([...xs.map(x => [x, top(x) - 24]), ...[...xs].reverse().map(x => [x, top(x) - 10])]), GL) + p(poly([...xs.map(x => [x, bot(x) + 2]), ...[...xs].reverse().map(x => [x, bot(x) + 24])]), GD))
        // the jaws
        + p(MOUTH, RD, 7, K) + clip('bqm', MOUTH, p('M500,232 C540,206 590,206 630,226 L620,262 L500,262 Z', RL) + ln('M520,232 C550,220 580,220 606,228', R, 5))
        + [[548, 220, 184], [576, 226, 186], [604, 231, 188], [630, 236, 190]].map((t, i) => tooth(...t, i === 3 ? 1.25 : .95)).join('')
        + p(LOW, G) + clip('bql', LOW, p('M420,282 C500,290 590,262 650,240 V330 H420 Z', C) + range(5, i => ln(`M${468 + i * 32},${n1(290 - i * 6)} l5,${24 - i * 2}`, Y, 4)) + ln('M516,216 C556,226 600,236 640,240', GL, 8)) + ln('M440,316 C520,316 590,290 640,264 C654,254 650,236 634,232 C592,228 550,216 508,206', K, 8)
        + [[542, 181, -22], [566, 169, -24], [590, 156, -26], [614, 143, -28], [642, 126, -26]].map((t, i) => tooth(...t, i === 4 ? 1.3 : i % 2 ? 1.15 : .9)).join('')
        + p(UP, G) + clip('bqu', UP, p('M440,240 L508,206 C560,176 604,152 646,124 L640,108 C590,140 540,160 480,180 Z', GD) + ln('M470,112 C478,84 500,80 516,88 C528,96 530,108 540,116 C580,112 610,98 634,78', GL, 9) + range(6, i => p(`M${556 + i * 15},${n1(126 - i * 5)} l7,-6 l7,4 l-6,7 Z`, GH)) + range(3, i => p(`M${450 + i * 22},${n1(180 - i * 3)} l11,-10 l11,8 l-11,11 Z`, GL)))
        + ln('M430,132 C440,112 452,104 462,102 C466,76 492,64 514,74 C530,82 536,96 536,108 C566,106 596,96 622,74 C634,60 654,60 662,76 C670,94 664,112 646,124 C604,152 560,176 508,206', K, 8)
        + p('M476,112 C482,92 506,88 522,106 C512,124 488,126 476,112 Z', Y, 6, K) + p('M500,95 C507,102 507,114 499,121 C493,114 493,102 500,95 Z', K) + ln('M468,98 C484,80 510,80 530,100', K, 8) + p('M638,76 c8,-4 14,0 14,8 c-7,3 -13,0 -14,-8 Z', K)
        // legs over the tail
        + legs.map((l, i) => p(l, GL, 8, K) + clip('bqg' + i, l, `<path d="${l}" fill="${G}" transform="translate(9 4)"/>`) + p(l, 'none', 7, K)).join('')
        // the word
        + p(WORD, K, 13, K, ' transform="translate(0 4)"') + p(WORD, C, 0, 'none', ' fill-rule="evenodd"') + clip('bqw', WORD, p(poly([...xs.map(x => [x, (top(x) + bot(x)) / 2 + 26]), [470, 400], [20, 400]]), Y) + p(poly([...xs.map(x => [x, bot(x) - 14]), [470, 400], [20, 400]]), YD) + p(poly([...xs.map(x => [x, top(x) - 6]), ...[...xs].reverse().map(x => [x, top(x) + 9])]), W), ' clip-rule="evenodd"')
        + `<path id="bqp" d="M118,412 C210,424 400,428 498,392" fill="none"/><text font-family="Rockwell Extra Bold, DejaVu Serif, serif" font-weight="bold" font-size="33" fill="${W}" text-anchor="middle"${halo(K, 8)}><textPath href="#bqp" startOffset="50%" textLength="245" lengthAdjust="spacingAndGlyphs">BARRANQUILLA</textPath></text>`; } };

  // ---------- Kuala Lumpur: a tiger in the plan of the towers ----------
  out['kuala_lumpur_harimau_1998.png'] = { colors: ['#F28C1B', '#1A1A1A'],
    about: 'The Petronas Towers, finished in the middle of the 1990s, are counted as the tallest buildings in the world from 1998. Cut through one of them and the floor has this outline: two squares laid across each other to make an eight-pointed star, a figure of Islamic art, with a round bay added in each of the eight corners between the points. The 1998 crest puts the tiger in that plan and finds that he fits. The upper points are his ears, the side ones his ruff and the lowest his chin. It takes over from the paw the club had worn since 1954.',
    svg: () => { const O = '#F28C1B', OL = '#FFB24D', OH = '#FFD89A', OD = '#BD5A0C', K = '#1A1A1A', W = '#FFFFFF', C = '#FFF4DF', CD = '#E6C79A', Y = '#FFD23F', R = '#C8323A', RD = '#7C1420';
      const plan = r => { const q = (a, l) => [250 + l * Math.cos(a), 250 + l * Math.sin(a)], mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; let d = ''; for (let k = 0; k < 8; k++) { const a = (k * 45 - 90) * Math.PI / 180, T = q(a, r), I = q(a + Math.PI / 8, r * .7654), N = q(a + Math.PI / 4, r), A = mix(T, I, .6), B = mix(I, N, .4), rr = r * .158; d += `${k ? 'L' : 'M'}${P(T)} L${P(A)} A${n1(rr)},${n1(rr)} 0 0 1 ${P(B)} `; } return d + 'Z'; };
      const S1 = plan(246), S2 = plan(230), S3 = plan(218);
      const st = d => p(d, K);
      return box(-14, -14, 528, 528)
        + p(S1, K, 34, K) + p(S1, W, 20, W) + p(S1, K, 6, K) + p(S2, O, 5, OH) + p(S3, K)
        + clip('klf', plan(214), p('M0,0 H500 V500 H0 Z', O)
          + p('M250,30 L330,60 L300,190 L250,210 L200,190 L170,60 Z', OL)
          // ruff: light below, dark at the sides
          + both(p('M30,250 L120,262 C130,330 170,390 250,420 V480 H60 Z', C) + p('M30,250 L118,300 C136,350 180,400 250,430 V470 L150,440 Z', CD, 0, 'none', ' opacity=".55"') + p('M40,200 L112,190 L104,262 L36,262 Z', OD, 0, 'none', ' opacity=".5"'))
          // ears in the two upper points
          + both(p('M90,90 L170,96 C196,104 200,116 184,130 C164,146 148,162 134,184 C118,198 104,194 96,170 Z', K) + p('M106,106 L164,112 C176,116 174,122 164,130 C150,142 140,152 130,166 C122,176 114,174 112,164 Z', C) + p('M120,120 L152,123 C142,132 133,140 124,152 Z', OD))
          // stripes, one for every point and bay
          + st('M250,40 L270,96 L258,150 H242 L230,96 Z') + both(st('M206,72 C216,104 226,130 240,152 C214,144 192,116 186,78 Z') + st('M176,150 C200,158 222,170 236,186 C206,190 180,178 164,160 Z')
            + st('M44,250 L112,238 L98,258 Z') + st('M56,196 C84,200 104,206 124,222 C96,222 74,216 54,210 Z') + st('M50,292 C80,284 102,284 124,292 C100,302 78,308 54,306 Z') + st('M84,350 C104,330 122,322 142,322 C134,340 114,358 92,370 Z') + st('M112,404 C126,380 140,366 160,358 C158,380 144,400 126,414 Z') + st('M168,428 C172,408 180,394 194,386 C198,404 192,424 184,436 Z')))
        // brows and eyes
        + both(p('M130,214 C156,196 196,204 226,238 C222,262 212,274 200,276 C172,276 146,254 130,214 Z', K) + p('M148,226 C170,216 196,226 210,246 C200,258 166,256 148,226 Z', Y) + p('M148,226 C170,216 196,226 210,246 C194,236 170,230 152,232 Z', '#E08A00') + dot(188, 240, 9, K) + dot(191, 236, 3, W) + p('M136,196 C166,182 204,190 232,220 C200,206 166,200 136,196 Z', C))
        // muzzle
        + p('M224,206 H276 L286,300 H214 Z', O) + p('M240,196 H260 L266,296 H234 Z', OL) + both(ln('M226,240 C222,262 216,280 206,294', OD, 6))
        + p('M250,318 C216,284 160,296 152,336 C148,366 176,384 204,380 C206,410 226,428 250,428 C274,428 294,410 296,380 C324,384 352,366 348,336 C340,296 284,284 250,318 Z', K, 12, K)
        + p('M196,372 H304 C302,404 278,424 250,424 C222,424 198,404 196,372 Z', RD) + p('M218,410 C226,392 274,392 282,410 C272,422 228,422 218,410 Z', R)
        + p('M208,370 L226,370 L219,404 Z M292,370 L274,370 L281,404 Z', W, 4, K) + range(3, i => p(`M${231 + i * 14},368 h11 l-5.5,14 Z`, W, 3, K)) + p('M226,421 L232,400 L238,424 Z M274,421 L268,400 L262,424 Z', W, 3, K)
        + p('M250,318 C216,284 160,296 152,336 C148,372 214,390 250,350 C286,390 352,372 348,336 C340,296 284,284 250,318 Z', C) + both(p('M152,338 C150,372 214,388 250,350 L250,338 C222,364 178,366 152,338 Z', CD) + [[182, 326], [202, 338], [184, 348], [212, 322]].map(q => dot(...q, 4, K)).join(''))
        + p('M212,290 C224,280 276,280 288,290 C286,310 268,324 250,328 C232,324 214,310 212,290 Z', '#E2656A', 8, K) + p('M222,291 C236,286 264,286 278,291 C268,298 232,298 222,291 Z', '#F9A9A4') + ln('M250,328 V350', K, 7) + both(ln('M232,308 q6,-6 12,2', K, 5)); } };

  // ---------- Davao: a D cut out of a durian ----------
  out['davao_durians_1998.png'] = { colors: ['#4E7D2A', '#E8B70E'],
    about: 'A letter you could not pick up with bare hands. The D of Davao is a durian cut open: thorns all round the husk, a thick white rind, and the yellow pods lying in their chambers where the hole of the letter should be. A single fruit usually has a few of these chambers. The leaves on the stalk are right too, dark and glossy on top and a dull gold underneath. Most of the durian in the Philippines is grown in the Davao region, and the club has worn the fruit since it joined in 1957.',
    svg: () => { const G = '#4E7D2A', GL = '#7FAE45', GH = '#B9D86E', GD = '#2F5418', K = '#16240B', W = '#FFFFFF', C = '#FFF8DE', CD = '#E9DCA6', Y = '#E8B70E', YL = '#FFDB57', YH = '#FFF2B0', YD = '#B07C06', B = '#7A4A20', BL = '#A97038';
      const DC = [[96, 100], [150, 92], [210, 90], [250, 92], [400, 98], [462, 180], [462, 280], [462, 380], [400, 462], [250, 468], [210, 470], [150, 468], [96, 460], [84, 450], [84, 440], [92, 428], [106, 400], [108, 160], [92, 132], [84, 120], [84, 110], [96, 100]];
      const q = walk(DC, 30), OUT = poly(q.map(a => [a.x, a.y]));
      const len = [0]; for (let i = 1; i < q.length; i++) len.push(len[i - 1] + Math.hypot(q[i].x - q[i - 1].x, q[i].y - q[i - 1].y));
      const along = s => { const i = Math.max(1, len.findIndex(l => l >= s)); return q[i]; }, tot = len[len.length - 1];
      const N = 44, thorn = (a, s, f) => { const tx = a.ny, ty = -a.nx, b = [a.x + a.nx * 8, a.y + a.ny * 8], h = 30 * s; return f([b[0] + tx * 17, b[1] + ty * 17], [a.x - a.nx * h, a.y - a.ny * h], [b[0] - tx * 17, b[1] - ty * 17]); };
      const ths = f => range(N, i => thorn(along(tot * (i + .5) / N), i % 2 ? 1 : .8, f));
      const IN = 'M196,176 C214,172 232,171 248,172 C330,176 366,220 366,280 C366,340 330,384 248,388 C232,389 214,388 196,384 C190,350 190,210 196,176 Z';
      const RIND = 'M172,150 C200,146 230,145 250,146 C352,150 394,208 394,280 C394,352 352,410 250,414 C230,415 200,414 172,410 C164,360 164,200 172,150 Z';
      // thorns on the face of the husk, in rows, each a little pyramid pointing outward
      const pyr = (x, y, dx, dy, s) => { const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, T = [x + ux * 15 * s, y + uy * 15 * s], a = [x - uy * 12 * s, y + ux * 12 * s], b = [x + uy * 12 * s, y - ux * 12 * s], c = [x - ux * 11 * s, y - uy * 11 * s]; const lit = a[0] + a[1] < b[0] + b[1] ? [a, b] : [b, a]; return p(poly([lit[0], T, c]), GL, 0) + p(poly([lit[1], T, c]), GD, 0) + ln(`M${P(lit[0])} L${P(T)} L${P(lit[1])}`, K, 3.5); };
      const rows = [[20, 40, .95], [48, 33, .8]].map(([o, n, s], r) => range(n, i => { const a = along(tot * (i + (r ? .5 : 0)) / n); return pyr(a.x + a.nx * o, a.y + a.ny * o, -a.nx, -a.ny, s); })).join('');
      const POD = ['M208,190 C240,176 304,186 324,222 C332,242 314,254 288,252 C258,252 226,250 210,242 C200,226 200,204 208,190 Z', 'M206,262 C240,252 318,254 344,270 C352,282 346,298 330,304 C290,314 236,312 208,304 C200,292 200,274 206,262 Z', 'M210,322 C236,314 292,312 318,324 C330,336 318,356 296,366 C268,378 230,378 210,370 C200,356 202,334 210,322 Z'];
      const STEM = 'M226,96 C228,72 222,52 210,38 L244,26 C258,46 264,70 264,96 Z';
      const LF1 = 'M246,54 C276,14 340,0 402,24 C372,66 304,84 246,54 Z', LF2 = 'M226,60 C196,22 144,14 92,38 C122,76 178,88 226,60 Z';
      const sil = (c, w) => p(OUT, c, w, c) + ths((a, t, b) => p(poly([a, t, b]), c, w, c)) + p(STEM, c, w, c) + p(LF1, c, w, c) + p(LF2, c, w, c);
      return box(38, -18, 474, 540)
        + sil(K, 34) + sil(W, 22) + sil(K, 9)
        + ths((a, t, b) => p(poly([a, t, b]), GL, 7, K) + p(poly([[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], t, (a[0] + a[1] > b[0] + b[1] ? a : b)]), GD))
        + p(OUT, G, 8, K) + clip('dvh', OUT, p('M80,470 V430 C240,450 410,420 440,220 L480,220 V480 Z', GD, 0, 'none', ' opacity=".7"') + p('M80,90 H260 C360,96 420,130 446,200 L420,210 C390,150 330,118 250,114 H80 Z', GL, 0, 'none', ' opacity=".6"') + rows) + p(OUT, 'none', 7, K)
        // the cut: rind, chambers, pods
        + p(RIND, C, 8, K) + clip('dvr', RIND, ln('M172,414 C200,420 230,420 250,418 C352,414 396,352 396,280', CD, 22)) + p(IN, YD, 6, K)
        + clip('dvi', IN, ln('M190,257 C250,250 320,252 372,262 M190,313 C250,318 320,318 372,308', K, 20) + ln('M190,257 C250,250 320,252 372,262 M190,313 C250,318 320,318 372,308', C, 11))
        + POD.map((d, i) => p(d, Y, 6, K) + clip('dvp' + i, d, p(d, YL, 0, 'none', ' transform="translate(-6 -9)"') + ln(['M218,202 C244,190 282,196 302,214', 'M216,274 C246,266 294,268 322,278', 'M220,332 C244,324 280,324 300,332'][i], YH, 9) + ln(['M236,238 C258,226 286,228 306,240', 'M232,300 C262,288 300,288 326,296', 'M230,364 C254,350 278,350 300,358'][i], YD, 5))).join('')
        // stalk and leaves
        + p(LF2, Y, 8, K) + clip('dvl', LF2, p('M92,38 C140,44 190,54 226,60 C180,90 120,80 92,38 Z', YD) + range(4, i => ln(`M${n1(200 - i * 24)},${n1(55 - i * 3)} l-14,-18 M${n1(200 - i * 24)},${n1(55 - i * 3)} l-16,12`, '#8A5E04', 3.5))) + ln('M226,60 C190,52 140,44 104,40', K, 5)
        + p(LF1, G, 8, K) + clip('dvm', LF1, p('M246,54 C300,46 350,36 402,24 C360,0 280,0 246,54 Z', GL) + range(4, i => ln(`M${n1(276 + i * 27)},${n1(49 - i * 5)} l20,-14 M${n1(276 + i * 27)},${n1(49 - i * 5)} l18,8`, GD, 3.5)) + ln('M284,28 C310,14 340,12 362,18', GH, 5)) + ln('M246,54 C300,46 350,36 390,26', K, 5)
        + p(STEM, B, 8, K) + clip('dvs', STEM, p('M208,36 L224,30 C238,50 242,74 242,98 H222 Z', BL)) + p('M210,38 L244,26 C238,18 206,28 210,38 Z', '#D9A968', 5, K); } };

  // ---------- Oslo: a troll rampant ----------
  out['oslo_trolls_1998.png'] = { colors: ['#47525C', '#D9C022', '#FFFFFF'],
    about: 'On the arms of Norway a gold lion stands on its hind legs and holds an axe with a silver blade, the weapon of Saint Olav. It has done so since the late 13th century. The club from the capital took the same pose for its 1998 crest and gave it to a troll. He is gold, on slate, and for an axe he has pulled up a spruce, in silver. Norwegians have known what a troll looks like since the 1880s, when Erik Werenskiold and Theodor Kittelsen drew them for the folk tales of Asbjørnsen and Moe. The first crest had only his face, looking out from a stave church. This is the rest of him.',
    svg: () => { const S0 = '#47525C', SL = '#6C7985', SD = '#2C343C', K = '#12171C', Y = '#D9C022', YL = '#F4E265', YH = '#FFF7BE', YD = '#A38D0E', W = '#FFFFFF', V = '#E3EAEE', VD = '#A3B1BB';
      const SH = 'M250,-4 C310,30 390,42 470,34 C478,200 474,330 420,412 C378,474 312,510 250,540 C188,510 122,474 80,412 C26,330 22,200 30,34 C110,42 190,30 250,-4 Z';
      // several shapes drawn as one: outline first, then the fills, so no line crosses a joint
      const one = (id, ds, inner) => ds.map(d => p(d, K, 17, K)).join('') + ds.map(d => p(d, Y)).join('') + `<clipPath id="${id}">${ds.map(d => `<path d="${d}"/>`).join('')}</clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const low = (d, w = 26, t = '10 10') => `<path d="${d}" fill="none" stroke="${YD}" stroke-width="${w}" transform="translate(${t})"/>`;
      const claw = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-9,4 C-9,-12 -4,-22 2,-30 C7,-18 9,-8 9,4 Z', W, 6, K) + '</g>';
      const TAIL = taper([[322, 372], [404, 410], [446, 356], [408, 312], [380, 278], [398, 246], [424, 240]], [30, 24, 19, 17, 15]);
      const TUFT = 'M408,250 C392,222 400,196 436,170 C434,186 440,190 450,186 C452,196 456,200 466,202 C464,240 444,262 408,250 Z';
      const TREE = 'M0,-136 L22,-96 L12,-98 L36,-58 L22,-61 L50,-18 L32,-22 L60,24 L12,14 V96 L26,142 L10,130 L2,150 L-8,130 L-24,140 L-12,96 V14 L-60,24 L-32,-22 L-50,-18 L-22,-61 L-36,-58 L-12,-98 L-22,-96 Z';
      const tr = q => `<g transform="translate(424 66) rotate(27) scale(1.16)">${q}</g>`;
      const BODY = 'M200,218 C240,168 340,190 360,262 C374,316 356,372 318,396 C278,414 226,404 206,372 C186,336 176,256 200,218 Z';
      const HEAD = 'M166,100 C186,76 244,72 270,100 C296,130 294,186 268,220 C240,254 176,272 132,262 C108,256 100,234 110,214 C96,222 72,220 62,204 C52,184 64,160 86,150 C104,142 118,136 128,126 C136,114 150,106 166,100 Z';
      const HAIR = 'M150,112 C152,74 176,42 216,26 C212,40 214,46 222,50 C246,32 274,30 302,42 C288,52 286,58 288,68 C314,66 336,82 350,108 C334,106 328,112 326,120 C346,136 356,158 356,186 C342,176 332,178 328,186 C340,206 342,228 334,254 C318,236 296,230 272,236 L250,124 C220,98 186,96 150,112 Z';
      const EAR = 'M240,178 C232,156 248,138 274,132 C304,126 330,114 356,94 C356,126 344,156 320,176 C300,194 266,206 240,178 Z';
      const BA = taper([[322, 236], [384, 240], [410, 200], [378, 158]], [70, 54, 46, 42]), BH = 'M352,166 C346,144 356,128 378,126 C400,126 410,142 404,160 C398,178 362,184 352,166 Z';
      const FA = taper([[252, 262], [206, 306], [160, 300], [122, 262]], [70, 54, 46, 38]), FH = 'M142,280 C120,290 98,280 94,260 C92,244 104,232 120,234 C140,236 154,258 142,280 Z';
      const FL = taper([[280, 366], [214, 322], [164, 340], [160, 376], [156, 396], [150, 408], [142, 420]], [92, 84, 66, 46, 40]), F1 = 'M168,410 C172,432 164,446 146,448 H92 C76,446 74,428 90,422 C110,416 120,408 128,394 Z';
      const BL = taper([[300, 366], [352, 400], [336, 434], [312, 466]], [92, 74, 52, 42]), F2 = 'M336,456 C340,480 332,494 312,496 H252 C234,494 234,476 250,470 C272,464 284,454 292,440 Z';
      const fur = (x, y, a, c = YD) => `<g transform="translate(${x} ${y}) rotate(${a})">` + ln('M-14,-3 l6,13 M0,-5 l4,15 M13,-3 l3,12', c, 5) + '</g>';
      const HILL = 'M20,466 C110,424 180,440 250,430 C320,420 400,428 480,466 V560 H20 Z';
      // the city's name in square-cut letters
      const O1 = 'M8,0 H28 L36,8 V32 L28,40 H8 L0,32 V8 Z M12,12 V28 H24 V12 Z', S1 = 'M8,0 H34 V11 H12 V15 H28 L36,23 V32 L28,40 H1 V29 H24 V25 H8 L0,17 V8 Z', L1 = 'M0,0 H12 V28 H30 V40 H0 Z';
      const OSLO = [[O1, 0], [S1, 42], [L1, 84], [O1, 119]].map(([d, x]) => `<path d="${d}" fill="${SD}" fill-rule="evenodd" transform="translate(${x} 0)"/>`).join('');
      return box(4, -98, 512, 662)
        + p(SH, K, 38, K) + tr(p(TREE, K, 34, K)) + p(SH, W, 24, W) + tr(p(TREE, W, 22, W)) + p(SH, K, 8, K) + p(SH, Y) + p('M250,-4 C310,30 390,42 470,34 C478,200 474,330 420,412 C378,474 312,510 250,540 Z', YD, 0, 'none', ' opacity=".45"') + ln('M42,46 C112,52 192,38 250,8 C308,38 388,52 458,46', YL, 5)
        + `<g transform="translate(250 262) scale(.92) translate(-250 -262)">` + p(SH, S0, 9, K) + clip('osf', SH, p('M250,-10 H500 V560 H250 Z', SD, 0, 'none', ' opacity=".6"') + p('M0,0 H250 V560 H0 Z', SL, 0, 'none', ' opacity=".3"')
          + p(HILL, V, 8, K) + p('M250,436 C320,424 400,438 480,478 V560 H250 Z', VD, 0, 'none', ' opacity=".6"')) + p(SH, 'none', 7, K) + '</g>'
        + `<g transform="translate(184 448) scale(.85)">${OSLO}</g>`
        + tr(p(TREE, V, 9, K) + p('M0,-136 L22,-96 L12,-98 L36,-58 L22,-61 L50,-18 L32,-22 L60,24 L0,12 Z', VD) + range(3, i => ln(`M0,${-96 + i * 38} l${-10 - i * 5},${17 + i * 3} M0,${-96 + i * 38} l${10 + i * 5},${17 + i * 3}`, S0, 5.5)) + ln('M0,-118 V14', S0, 4) + ln('M4,24 V120', S0, 6) + ln('M-12,96 V14 L-60,24 M60,24 L12,14 V96', K, 8))
        + '<g transform="translate(44 26) scale(.83)">'
        + one('ost', [TAIL, TUFT], low(TAIL, 9, '5 6') + ln('M420,240 C424,216 434,204 446,196 M412,232 C414,214 422,200 430,190', YD, 5))
        + one('osx', [BL, F2], p('M372,366 C390,410 366,444 346,510 H240 V486 H296 C322,484 326,462 336,440 C346,420 350,400 340,374 Z', YD)) + [[250, 492, -78], [262, 476, -70]].map(q => claw(...q, .8)).join('')
        + one('osy', [BA, BH], p('M330,292 C396,294 440,240 436,180 L412,176 C414,214 392,250 336,252 Z', YD)) + ln('M356,146 l26,4 M354,162 l26,3', K, 6)
        + one('osb', [BODY, FL, F1], p('M328,196 C352,250 344,322 304,352 C286,366 262,368 246,366 C226,362 206,366 194,378 C182,392 188,410 176,426 C166,436 130,438 80,436 V460 H200 L380,430 L400,240 Z', YD) + p('M206,250 C230,232 262,250 268,296 C268,320 240,330 214,330 C194,300 190,274 206,250 Z', YL) + ln('M218,282 q18,10 36,0 M220,306 q14,8 30,0', YD, 5) + ln('M186,330 C200,322 224,322 244,332', YL, 10) + fur(290, 300, -10) + fur(300, 334, -14)) + ln('M206,334 C236,322 276,336 300,366', K, 7) + [[90, 446, -80], [96, 428, -72]].map(q => claw(...q, .85)).join('') + ln('M108,428 l-4,14', K, 5)
        + '<g transform="translate(-14 26)">' + one('osz', ['M252,226 C276,222 292,242 288,264 C284,288 262,300 240,292 C224,270 230,236 252,226 Z', FA, FH], p('M110,284 C160,326 214,318 244,296 C262,282 270,262 268,236 L310,240 L290,330 L150,340 Z', YD) + ln('M150,282 C180,300 210,296 236,274', YL, 9)) + [[98, 268, -98], [94, 252, -68], [106, 238, -36], [126, 236, -4]].map(q => claw(...q, .9)).join('') + '</g>'
        // head
        + '<g transform="translate(0 -10)">'
        + p(HAIR, YD, 17, K) + p(HAIR, '#B49C10') + ['M172,86 C182,64 194,52 208,44', 'M214,86 C228,68 246,58 268,54', 'M250,98 C274,84 300,84 322,92', 'M330,140 C338,148 342,156 344,166', 'M318,196 C326,210 328,222 326,236', 'M296,206 C300,214 302,220 302,226'].map(d => ln(d, YL, 7)).join('')
        + one('osh', [HEAD], p('M108,216 C140,206 180,214 232,200 C262,190 280,160 284,130 L310,150 L280,260 L130,290 L90,250 Z', YD) + p('M60,190 C70,212 96,214 124,194 L130,226 H60 Z', YD) + ln('M80,166 C98,158 118,152 134,138', YL, 10) + ln('M184,92 C210,86 236,90 252,104', YL, 8)) + dot(104, 176, 7, YL, 5, K)
        + ln('M112,212 C128,204 138,192 140,176', K, 7) + ln('M112,214 C140,226 182,226 226,206 M218,198 C226,200 230,206 230,214', K, 8)
        + p('M122,222 L126,190 L142,226 Z M166,226 L176,196 L186,222 Z', W, 5.5, K) + ln('M130,246 C142,250 154,250 164,248', K, 5)
        + p('M156,144 C172,132 198,134 210,148 C198,164 170,164 156,144 Z', W, 6, K) + dot(176, 149, 7.5, K) + p('M134,128 C156,106 200,108 226,140 C200,130 174,132 146,146 C138,142 134,136 134,128 Z', K)
        + p(EAR, Y, 8, K) + p('M250,170 C250,152 266,146 282,144 C304,140 322,130 338,116 C334,138 320,156 302,166 C286,178 264,186 250,170 Z', YD) + ln('M262,170 C276,160 292,158 306,148', K, 5) + ln('M248,150 C260,140 284,138 304,130', YL, 6)
        + '</g></g>'; } };
  return out;
};
