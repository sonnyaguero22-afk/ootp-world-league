// 2028 and 2029: the All-Star Game in Portland and new marks for San Diego, Charlotte, Monterrey, Berlin and Tel Aviv.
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

  // one feather pointing up from its root, turned to an angle (0 is straight up, 90 to the right)
  const quill = (L, w) => `M0,0 C${n1(w * .62)},${n1(-L * .22)} ${n1(w * .62)},${n1(-L * .8)} 0,${-L} C${n1(-w * .62)},${n1(-L * .8)} ${n1(-w * .62)},${n1(-L * .22)} 0,0 Z`;
  const quillAt = ([x, y, L, w, a], fill, sw, st, more = '') => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(quill(L, w), fill, sw, st), more);

  // ---------- Portland: the Benson Bubbler ----------
  out['allstar_2028.png'] = { colors: ['#8A5426', '#1F4D3A', '#5CC3EA'],
    about: "Nobody goes thirsty in Portland. In 1912 the lumberman Simon Benson gave the city $10,000 for twenty bronze drinking fountains, and the architect A. E. Doyle designed them with four bowls each. They are called Benson Bubblers. Three of the four show here, and the last is round the back. The water bureau looks after 52 of the real ones, and is firm that the single-bowl kind, of which there are 74, does not count. Portland, Oregon hosted the All-Star Game for the first time in 2028 and put the invitation on one. The home club, the Beavers, has worn its beaver and the city's roses, and has never had to share a drink.",
    svg: () => { const K = '#1E0F05', B = '#A8672E', BL = '#DB9A52', BH = '#FFDDA6', BD = '#6A3A15', BX = '#40200A', V = '#1F4D3A', VL = '#3C8064', VD = '#0F2B20', C = '#FFF6DF', A = '#5CC3EA', AL = '#C4ECFA', AD = '#2283B6', W = '#FFFFFF', FN = 'Rockwell" font-weight="900', FN2 = 'Bernard MT Condensed';
      const bowl = (x, y, w, h) => `M${x - w},${y} H${x + w} C${x + w - 4},${y + h * .55} ${x + w * .5},${y + h} ${x + 20},${y + h} H${x - 20} C${x - w * .5},${y + h} ${x - w + 4},${y + h * .55} ${x - w},${y} Z`;
      const lip = (x, y, w) => `M${x - w - 10},${y - 12} H${x + w + 10} C${x + w + 18},${y - 12} ${x + w + 18},${y + 14} ${x + w + 10},${y + 14} H${x - w - 10} C${x - w - 18},${y + 14} ${x - w - 18},${y - 12} ${x - w - 10},${y - 12} Z`;
      const jet = (x, y, w, h) => { const q = (u, v) => n1(x + u * w) + ',' + n1(y - v * h); const R0 = [[.16, 0], [.16, .5], [.3, .66, .62, .62, .72, .3], [.76, .16, .78, .06, .8, -.1], [1.0, -.16, 1.12, -.06, 1.16, -.1], [1.26, .5, 1.0, .96, .5, .98], [.36, 1.0, .2, .94, .12, .86], [.12, 1.02, .06, 1.12, 0, 1.18]];
        const seg = (a, m) => (a.length === 2 ? 'L' + q(a[0] * m, a[1]) : 'C' + [0, 2, 4].map(i => q(a[i] * m, a[i + 1])).join(' '));
        const pts = R0.map(a => a.slice(-2)), back = []; for (let i = R0.length - 1; i > 0; i--) { const a = R0[i], t = pts[i - 1]; back.push(a.length === 2 ? t : [a[2], a[3], a[0], a[1], ...t]); }
        return 'M' + q(...R0[0]) + R0.slice(1).map(a => seg(a, 1)).join(' ') + ' ' + back.map(a => seg(a, -1)).join(' ') + ' Z'; };
      const POST = 'M206,150 H294 L306,470 H194 Z', ARM = 'M250,268 C330,268 350,262 366,214 H420 C414,300 350,330 250,330 Z', BASE = 'M170,446 H330 L346,484 H400 V590 H100 V484 H154 Z', NECK = 'M214,96 H286 L300,160 H200 Z';
      const BAN = 'M-22,316 Q250,268 522,316 L510,424 Q250,376 -10,424 Z';
      const bowls = [[84, 172, 92, 62], [416, 172, 92, 62], [250, 66, 104, 66]], jets = [[84, 164, 60, 86], [416, 164, 60, 86], [250, 58, 72, 112]];
      const all = (c, w) => both(p(ARM, c, w, c)) + [POST, BASE, NECK, BAN, ...bowls.map(b => bowl(...b)), ...bowls.map(b => lip(...b)), ...jets.map(j => jet(...j))].map(d => p(d, c, w, c)).join('');
      const vessel = (b, i) => p(bowl(...b), 'url(#pd28b)', 9, K) + clip('pd28v' + i, bowl(...b), ln(`M${b[0] - b[2] + 20},${b[1] + 22} Q${b[0] - 44},${b[1] + b[3] - 12} ${b[0]},${b[1] + b[3] - 12}`, BH, 6) + p(`M${b[0] + b[2]},${b[1]} V${b[1] + 80} H${b[0]} Q${b[0] + b[2] - 34},${b[1] + 40} ${b[0] + b[2] - 26},${b[1]} Z`, BX, 0, 'none', ' opacity=".45"')) + p(bowl(...b), 'none', 9, K);
      const water = ([x, y, w, h]) => p(jet(x, y, w, h), 'url(#pd28w)', 8, K) + both1(x, u => ln(`M${n1(x + u * w * .98)},${n1(y - h * .1)} C${n1(x + u * w * 1.04)},${n1(y - h * .5)} ${n1(x + u * w * .84)},${n1(y - h * .8)} ${n1(x + u * w * .5)},${n1(y - h * .82)}`, u < 0 ? W : AD, 6)) + ln(`M${x},${n1(y - 12)} V${n1(y - h * .96)}`, W, 7);
      const both1 = (x, f) => f(-1) + f(1);
      const rim = b => p(lip(b[0], b[1], b[2]), 'url(#pd28l)', 8, K) + ln(`M${b[0] - b[2] - 4},${b[1] - 4} H${b[0] + b[2] * .4}`, W, 5, ' opacity=".8"');
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('pd28n', 78, f, FN, 'ALL-STAR GAME', 474, e));
      return `<defs>${lin('pd28b', [[0, BD], [.25, BL], [.5, B], [1, BX]], 'x1="0" y1="0" x2="1" y2=".25"')}${lin('pd28l', [[0, BH], [.5, BL], [1, BD]])}${lin('pd28w', [[0, W], [.35, AL], [1, A]])}${lin('pd28v', [[0, VL], [.5, V], [1, VD]])}<path id="pd28n" d="M0,392 Q250,344 500,392"/></defs>` + sil(all, K)
        + both(p(ARM, 'url(#pd28b)', 9, K) + ln('M300,284 C350,280 380,262 390,226', BH, 6))
        + p(POST, 'url(#pd28b)', 9, K) + range(4, i => ln(`M${222 + i * 18},176 L${216 + i * 22},460`, i ? BX : BH, 5, ' opacity=".75"')) + p(NECK, 'url(#pd28b)', 9, K) + ln('M208,146 H292', BH, 6)
        + [2, 1, 0].map(i => vessel(bowls[i], i) + rim(bowls[i]) + water(jets[i])).join('')
        + p(BASE, 'url(#pd28b)', 9, K) + ln('M112,498 H388', BH, 5) + p('M118,512 H382 V576 H118 Z', 'url(#pd28v)', 7, K) + text(250, 565, 60, C, FN2, 'PORTLAND 2028', fit(240))
        + p(BAN, 'url(#pd28v)', 10, K) + ln('M-6,329 Q250,284 506,329 M4,408 Q250,362 496,408', BL, 5) + word(VD, halo(VD, 14), 4) + word(C, halo(VD, 9))
        + box(-40, -90, 580, 690); } };

  // ---------- San Diego: the barn owl ----------
  out['san_diego_padres_2029.png'] = { colors: ['#2F241D', '#FFC425'],
    about: "Somebody has to look after the missions at night. The barn owl nests in old buildings, which is how it got the name, and when birders counted the nests of San Diego County they found one at Mission San Luis Rey. It wears brown and gold, as this club has from the start, and the pale ruff around its face sits like a hood. In 2029 it takes over from the friar of 1985. He left it his rope belt, with the three knots for poverty, chastity and obedience, and it is likely to be bad at the first one, since a family of owls goes through a great many mice. The beam is the kind the mission bells hang from.",
    svg: () => { const K = '#170F0A', N = '#2F241D', NL = '#5E4532', NH = '#94704E', G = '#FFC425', GL = '#FFE28A', GD = '#CE8A12', GX = '#8C5510', C = '#FFF7E2', CD = '#E6CFA0', W = '#FFFFFF', FN = 'Rockwell" font-weight="900';
      const PRI = range2(7, i => [404 + i * 5, 66 + i * 13, 250 - i * 9, 62, 20 + i * 14]);
      const SEC = range2(6, i => [402 - i * 20, 116 + i * 20, 208 - i * 14, 60, 112 + i * 9]);
      const COV = range2(6, i => [392 + i * 5, 74 + i * 10, 142 - i * 4, 50, 22 + i * 16]).concat(range2(6, i => [396 - i * 19, 112 + i * 19, 118 - i * 5, 50, 112 + i * 10]));
      const COV2 = range2(6, i => [384 + i * 4, 84 + i * 8, 78, 42, 20 + i * 18]).concat(range2(5, i => [386 - i * 20, 112 + i * 20, 66, 42, 116 + i * 10]));
      const ARM = tube([[286, 236], [338, 150], [396, 84]], [70, 56, 44]);
      const BODY = 'M160,190 H340 C356,270 336,362 296,424 H204 C164,362 144,270 160,190 Z';
      const HEAD = 'M250,-8 C318,-14 372,30 372,102 C372,176 318,232 250,240 C182,232 128,176 128,102 C128,30 182,-14 250,-8 Z';
      const FACE = 'M250,52 C268,12 346,16 350,90 C352,152 300,204 250,222 C200,204 148,152 150,90 C154,16 232,12 250,52 Z';
      const BEAM = 'M-46,410 H546 L560,428 L548,450 L560,494 L546,540 H-46 L-60,510 L-48,470 L-60,438 Z';
      const TAIL = 'M206,500 H294 L312,566 L282,560 L250,582 L218,560 L188,566 Z';
      const word = (f, e = '', dy = 0) => text(250, 526 + dy, 106, f, FN, 'PADRES', fit(500) + e);
      const PLATE = 'M112,540 H388 L372,596 H128 Z';
      const all = (c, w) => both([...PRI, ...SEC].map(q => quillAt(q, c, w, c)).join('') + p(ARM.d, c, w, c)) + p(BODY, c, w, c) + p(HEAD, c, w, c) + p(BEAM, c, w, c) + p(PLATE, c, w, c);
      const bar = L => range(3, i => ln(`M-24,${n1(-L * (.5 + i * .15))} Q0,${n1(-L * (.56 + i * .15))} 24,${n1(-L * (.5 + i * .15))}`, GX, 7, ` clip-path="url(#sd29q${L})"`));
      const Ls = [...new Set([...PRI, ...SEC].map(q => q[2]))], wOf = L => [...PRI, ...SEC].find(q => q[2] === L)[3];
      const long = q => quillAt(q, 'url(#sd29f)', 7, K, bar(q[2]) + ln(`M0,-14 V${-q[2] + 22}`, NL, 4));
      const wing = SEC.slice().reverse().map(long).join('') + PRI.slice().reverse().map(long).join('') + COV.map(q => quillAt(q, 'url(#sd29g)', 6, K, ln(`M0,-60 V${-q[2] + 18}`, GX, 4))).join('') + COV2.map(q => quillAt(q, 'url(#sd29n)', 6, K, dot(0, -q[2] + 17, 5, GL))).join('') + p(ARM.d, 'url(#sd29n)', 8, K) + ln(ARM.side(-.45, .3, .95), NH, 6);
      const foot = x => range(3, i => p(`M${x - 34 + i * 25},404 C${x - 38 + i * 25},386 ${x - 12 + i * 25},386 ${x - 14 + i * 25},404 L${x - 17 + i * 25},428 Q${x - 23 + i * 25},446 ${x - 29 + i * 25},428 Z`, i < 3 ? 'url(#sd29g)' : K, 6, K));
      const eye = p('M292,74 C318,72 334,92 328,116 C320,134 292,136 282,118 C274,100 278,80 292,74 Z', K, 0) + dot(304, 104, 23, '#3A2413') + dot(304, 104, 15, K) + dot(312, 94, 8, W) + ln('M270,92 C286,66 312,60 336,72', NL, 9);
      const cord = d => ln(d, K, 20) + ln(d, G, 11) + ln(d, GX, 11, ' stroke-dasharray="3 9"').replace('stroke-linecap="round"', '');
      return `<defs>${Ls.map(L => `<clipPath id="sd29q${L}"><path d="${quill(L, wOf(L))}"/></clipPath>`).join('')}${lin('sd29f', [[0, W], [.4, C], [1, GD]])}${lin('sd29g', [[0, GL], [.5, G], [1, GD]])}${lin('sd29n', [[0, NH], [.4, NL], [1, N]])}${lin('sd29c', [[0, W], [.6, C], [1, CD]])}${lin('sd29t', [[0, GL], [.45, G], [.46, '#F7B211'], [1, GD]])}</defs>` + sil(all, K)
        + both(wing)
        + p(BODY, 'url(#sd29c)', 9, K) + range(5, r => range(6 - (r % 2), i => p(`M${168 + i * 33 + (r % 2) * 16},${246 + r * 34} q7,14 0,20 q-9,-6 0,-20 Z`, GX)))
        + cord('M158,316 Q250,352 342,316', 1) + cord('M282,334 C296,352 284,372 292,404', 1) + [350, 374, 398].map(y => `<ellipse cx="${290 - (y === 374 ? 2 : 0)}" cy="${y}" rx="14" ry="9" fill="url(#sd29g)" stroke="${K}" stroke-width="5"/>`).join('') + p('M274,322 C288,314 302,324 298,340 C290,350 274,346 272,336 Z', 'url(#sd29g)', 5, K)
        + p(HEAD, 'url(#sd29g)', 9, K) + clip('sd29h', HEAD, range(9, i => ln(`M${170 + i * 20},${22 - (4 - Math.abs(i - 4)) * 6} l0,12`, GX, 6)) + both(range(6, i => ln(`M${356 - i * 14},${120 + i * 20} l9,8`, GX, 6))))
        + p(FACE, 'url(#sd29c)', 8, K) + ln('M250,64 C266,30 332,30 338,92 C340,144 294,190 250,208 C206,190 160,144 162,92 C168,30 234,30 250,64', CD, 7)
        + both(p('M258,70 C290,60 340,70 336,108 C330,140 280,150 262,140 Z', CD, 0, 'none', ' opacity=".9"') + eye)
        + p('M250,96 C268,112 274,144 266,160 C262,174 254,184 250,190 C246,184 238,174 234,160 C226,144 232,112 250,96 Z', 'url(#sd29g)', 7, K) + ln('M246,114 C240,128 240,142 242,152', W, 5)
        + p(BEAM, 'url(#sd29n)', 10, K) + ln('M-36,424 H536', NH, 5) + ln('M-30,440 C40,434 60,446 120,440 M390,528 C450,522 480,534 536,526 M-34,528 C0,522 30,530 60,526', K, 4, ' opacity=".7"')
        + p(PLATE, 'url(#sd29g)', 8, K) + text(250, 585, 44, N, FN, 'SAN DIEGO', fit(212))
        + word(K, halo(K, 22), 5) + word(K, halo(K, 16)) + word('url(#sd29t)')
        + foot(210) + foot(294)
        + box(-186, -186, 872, 806); } };

  // ---------- Charlotte: the box turtle in armor ----------
  out['charlotte_knights_2029.png'] = { colors: ['#00AFDB', '#C4CDE4'],
    about: "North Carolina had a knight all along. In 1979 the legislature made the eastern box turtle the state reptile, and it is the only animal in the woods here that comes with its own armor and shuts the door behind it: the lower shell has a hinge, so the turtle can close up completely. The 2029 mark sends one to the armorer anyway, for a few steel plates and a helmet with the visor up. The red eye is real, and usually means a male. After a horse, a hornets' nest, a flower and a sword, this is the slowest thing the Knights have ever worn, and nobody expects it to steal second.",
    svg: () => { const K = '#0A1226', N = '#14213D', NL = '#33497A', B = '#00AFDB', BL = '#66D8F2', BD = '#04759B', BX = '#064A68', S = '#C4CDE4', SL = '#EDF1FA', SD = '#8390B5', SX = '#56638C', W = '#FFFFFF', R = '#D7263D', FN = 'Rockwell" font-weight="900';
      const SH = 'M4,330 C0,160 112,40 264,40 C404,40 480,140 490,310 Z', RIM = 'M-22,322 C-24,300 -8,292 10,294 C160,310 340,304 474,276 C498,272 512,284 508,304 C504,336 486,352 456,356 C320,374 150,376 26,362 C-4,358 -20,344 -22,322 Z';
      const NECK = tube([[430, 330], [506, 286], [548, 210]], [120, 100, 92]);
      const HEAD = 'M498,150 C496,84 548,46 612,52 C668,58 706,92 708,134 C709,152 704,168 696,180 L676,166 C672,190 640,212 590,216 C536,220 502,196 498,150 Z';
      const HELM = 'M462,196 C470,170 472,150 476,126 C486,52 548,8 616,14 C664,20 696,50 704,88 L604,98 C584,102 576,114 576,134 L570,184 C540,204 496,210 462,196 Z';
      const VIS = 'M566,96 C552,34 606,-20 684,-26 C712,-6 730,26 730,62 L734,84 C690,76 640,84 604,104 C588,112 572,110 566,96 Z';
      const L1 = tube([[404, 340], [462, 398], [470, 470]], [104, 92, 84]), L2 = tube([[96, 340], [48, 398], [40, 470]], [110, 94, 86]);
      const PL = 'M-54,452 H560 L584,484 L560,598 H-54 L-78,566 Z', TAIL = 'M10,330 L-54,372 L20,360 Z', CT = 'M112,590 H394 L376,642 H130 Z';
      const word = (f, e = '', dy = 0) => text(253, 574 + dy, 126, f, FN, 'KNIGHTS', fit(560) + e);
      const all = (c, w) => [SH, RIM, NECK.d, HEAD, HELM, VIS, L1.d, L2.d, PL, TAIL, CT].map(d => p(d, c, w, c)).join('');
      const scutes = ['M178,56 L330,54 L352,150 L254,184 L156,152 Z', 'M156,152 L254,184 L246,314 L104,314 L82,214 Z', 'M352,150 L254,184 L246,314 L396,302 L422,206 Z', 'M178,56 L156,152 L82,214 L0,220 V40 Z', 'M330,54 L352,150 L422,206 L500,200 V40 Z', 'M82,214 L104,314 L-10,320 V214 Z', 'M422,206 L396,302 L500,290 V200 Z'];
      const mid = [[254, 116], [170, 246], [334, 240], [92, 150], [416, 142], [44, 270], [456, 256]];
      const rivet = (x, y, r = 7) => dot(x, y, r, SL, 4, K) ;
      const flame = ([x, y], i) => range(5, j => { const a = -90 + (j - 2) * 38 + (i % 2) * 8, [u, v] = at(x, y + 14, 15, a), [s, t] = at(x, y + 14, i > 4 ? 30 : 44, a); return ln(`M${n1(u)},${n1(v)} L${n1(s)},${n1(t)}`, BL, 10); });
      const leg = (L, id) => p(L.d, 'url(#ch29k)', 9, K) + clip(id, L.d, range(3, i => ln(L.rib(.3 + i * .17, -1.2, 1.2, .1), K, 6)) + ln(L.side(.5, .1, .9), SL, 7));
      return `<defs>${lin('ch29b', [[0, BL], [.4, B], [1, BD]])}${lin('ch29s', [[0, W], [.35, SL], [.7, S], [1, SD]])}${lin('ch29k', [[0, SL], [.5, S], [1, SX]])}${lin('ch29n', [[0, NL], [1, N]])}${lin('ch29t', [[0, W], [.45, W], [.46, SL], [1, S]])}${lin('ch29h', [[0, '#A9E9F7'], [.5, BL], [1, B]])}</defs>` + sil(all, K)
        + p(TAIL, 'url(#ch29h)', 8, K) + p(NECK.d, 'url(#ch29h)', 9, K) + clip('ch29nk', NECK.d, range(4, i => ln(NECK.rib(.3 + i * .16, -1, 1, .06), BD, 7)))
        + leg(L2, 'ch29l2') + leg(L1, 'ch29l1')
        + p(SH, 'url(#ch29b)', 10, K) + clip('ch29sh', SH, scutes.map((d, i) => p(d, i % 2 ? 'url(#ch29b)' : B, 0) + flame(mid[i], i)).join('') + p('M300,30 C420,60 460,200 440,330 H510 V30 Z', BX, 0, 'none', ' opacity=".32"') + scutes.map(d => ln(d, K, 24)).join('') + scutes.map(d => ln(d, S, 13)).join('') + scutes.map(d => g('translate(-2 -2)', ln(d, W, 3))).join(''))
        + [[156, 152], [254, 184], [352, 150], [246, 292], [82, 214], [422, 206]].map(([x, y]) => rivet(x, y, 9)).join('')
        + p(SH, 'none', 10, K) + ln('M50,190 C76,112 140,72 200,60', W, 7, ' opacity=".85"')
        + p(RIM, 'url(#ch29s)', 9, K) + range(9, i => { const x = 34 + i * 52, y = 330 + Math.sin(i / 8 * 3.1) * 8 - i * 2.6; return ln(`M${x + 24},${n1(y - 22)} L${x + 28},${n1(y + 26)}`, SX, 5) + rivet(x, y, 6); })
        + p(HEAD, 'url(#ch29h)', 9, K) + p('M498,150 L600,170 C640,176 668,170 690,156 L696,180 L676,166 C672,190 640,212 590,216 C536,220 502,196 498,150 Z', W, 0, 'none', ' opacity=".55"') + ln('M606,182 C634,188 660,182 680,166', K, 8) + ln('M690,128 l3,6', K, 7)
        + p('M612,112 L680,102 C684,130 668,144 644,144 C624,142 612,130 612,112 Z', W, 7, K) + dot(654, 122, 14, R, 0) + dot(656, 122, 7, K) + dot(650, 116, 4, W) + ln('M602,108 L690,96', K, 12) 
        + p(HELM, 'url(#ch29s)', 9, K) + ln('M498,140 C500,92 520,56 556,38', W, 9) + ln('M480,180 C510,190 540,186 564,172', SX, 6) + range(3, i => rivet(500 + i * 27, 166 - i * 3, 6))
        + p(VIS, 'url(#ch29s)', 9, K) + ln('M634,22 C658,12 680,8 702,8', K, 10) + range(4, i => dot(640 + i * 21, 58 - i * 4, 5, K)) + ln('M584,44 C598,14 634,-8 676,-10', W, 6) + dot(588, 84, 14, 'url(#ch29b)', 6, K)
        + p(CT, 'url(#ch29b)', 9, K) + p(PL, 'url(#ch29n)', 10, K) + ln('M-44,466 H550', NL, 5)
        + text(253, 632, 38, W, 'Rockwell" font-weight="900', 'CHARLOTTE', fit(212)).replace('<text', '<text')
        + word(K, halo(K, 22), 5) + word(B, halo(B, 13)) + word('url(#ch29t)')
        + box(-92, -40, 840, 694); } };

  // ---------- Monterrey: the parrot on the crescent ----------
  out['monterrey_sultanes_2029.png'] = { colors: ['#155918', '#FFC001'],
    about: "The maroon-fronted parrot, cotorra serrana oriental, lives in the mountains behind Monterrey and in the rest of the northern Sierra Madre Oriental, and nowhere else. It nests in holes in tall limestone cliffs, and the biggest colony, at El Taray, has about a hundred pairs, near a quarter of all that breed. There are not many of them and the pine forests they feed in burn. It is green to begin with, which settled the matter with the club. A sultan ought to keep a parrot, so this one has the run of the crescent the Sultanes first wore in 1890, and seems to think it was put there as a swing.",
    svg: () => { const K = '#08200A', V = '#1F7A25', VL = '#55B03E', VH = '#B5E36A', VD = '#155918', VX = '#0B3A0F', Y = '#FFC001', YL = '#FFE375', YH = '#FFF6CF', YD = '#CB8500', M1 = '#8C1D2F', ML = '#C73A4C', B = '#22262B', BL = '#6B747E', W = '#FFFFFF', FN = 'Cooper Black';
      const MO = 'M486,82 A290,290 0 1 1 14,82 C24,210 116,352 250,352 C384,352 476,210 486,82 Z', BIRD = 'translate(46 34) scale(.9)';
      const TAILF = [[372, 330, 250, 58, 128], [366, 326, 262, 56, 119], [380, 322, 226, 54, 110]];
      const PRI = range2(7, i => [318 + i * 5, 118 + i * 13, 268 - i * 14, 62, 6 + i * 13]);
      const COV = range2(7, i => [312 + i * 5, 122 + i * 14, 158 - i * 5, 54, 4 + i * 14]), COV2 = range2(6, i => [306 + i * 5, 128 + i * 15, 88, 46, 4 + i * 17]);
      const BODY = 'M150,96 C150,170 158,232 190,286 C214,328 262,364 318,370 C368,374 400,350 398,306 C394,230 356,130 290,84 Z';
      const HEAD = 'M96,92 C84,10 140,-56 220,-54 C300,-50 340,16 326,92 C314,150 262,182 206,174 C150,168 104,142 96,92 Z';
      const BK = 'M146,4 C84,-6 26,34 16,92 C12,124 20,150 34,166 C44,140 62,124 92,118 L154,112 C170,80 168,30 146,4 Z', LB = 'M66,128 C70,160 96,176 130,168 C146,156 152,136 150,112 Z';
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('mt29n', 112, f, FN, 'SULTANES', 530, e));
      const RIB = 'M112,556 H388 L404,584 L388,612 H112 L96,584 Z';
      const all = (c, w) => p(MO, c, w, c) + g(BIRD, [...TAILF, ...PRI].map(q => quillAt(q, c, w, c)).join('') + [BODY, HEAD, BK, LB].map(d => p(d, c, w, c)).join('')) + p(RIB, c, w, c) + word(c, halo(c, w + 12));
      const quills = (qs, f, c, k = 4) => qs.slice().reverse().map(q => quillAt(q, f, 6, K, ln(`M0,${-q[2] * .4} V${-q[2] + 20}`, c, k))).join('');
      const plume = (x, y, a, c = VL, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-15,0 Q0,30 15,0', 'none', 6, c));
      const toe = x => p(`M${x},332 C${x + 22},326 ${x + 32},344 ${x + 26},362 L${x + 16},382 Q${x + 4},384 ${x + 4},366 Z`, 'url(#mt29b)', 6, K);
      return `<defs>${lin('mt29m', [[0, YH], [.35, YL], [.65, Y], [1, YD]])}${lin('mt29f', [[0, VX], [.6, V], [1, VL]], 'x1="0" y1="1" x2="0" y2="0"')}${lin('mt29g', [[0, VD], [.5, VL], [1, VH]], 'x1="0" y1="1" x2="0" y2="0"')}${lin('mt29h', [[0, VL], [.5, V], [1, VD]])}${lin('mt29b', [[0, BL], [.4, B], [1, '#0C0E11']])}${lin('mt29r', [[0, ML], [1, M1]])}<path id="mt29n" d="M-16,282 C36,456 150,506 250,506 C350,506 464,456 516,282"/></defs>` + sil(all, K)
        + g(BIRD, quills(TAILF, 'url(#mt29f)', VX), quills(PRI, 'url(#mt29f)', VX, 5))
        + p(MO, 'url(#mt29m)', 10, K) + ln('M2,150 C-24,230 -14,310 24,374', YH, 9) + ln('M502,150 C520,220 514,290 490,344', YD, 7)
        + `<g transform="${BIRD}">` + quills(COV, 'url(#mt29g)', VD) + quills(COV2, 'url(#mt29r)', M1)
        + p(BODY, 'url(#mt29h)', 9, K) + clip('mt29c', BODY, range(5, r => range(7, i => plume(150 + i * 36 + (r % 2) * 18 + r * 14, 176 + r * 40, -14, r < 2 ? VH : VL))))
        + p(HEAD, 'url(#mt29h)', 9, K) + clip('mt29e', HEAD, range(3, r => range(4, i => plume(226 + i * 30 - (r % 2) * 14, 24 + r * 44, -20, VH, .9))) + p('M90,40 C110,-30 160,-70 230,-60 C222,-28 206,-4 176,22 L150,40 Z', 'url(#mt29r)', 7, K)) + p(HEAD, 'none', 9, K)
        + p(LB, 'url(#mt29b)', 8, K) + p(BK, 'url(#mt29b)', 9, K) + ln('M34,104 C38,64 72,30 118,24', '#B9C2CB', 8) + dot(134, 30, 6, BL)
        + dot(196, 52, 31, YL, 7, K) + dot(194, 53, 20, '#C2571A', 5, K) + dot(192, 53, 11, K) + dot(187, 46, 5, W) + ln('M160,24 C182,6 214,8 236,30', K, 10)
        + toe(238) + toe(268) + toe(298) + '</g>'
        + word(K, halo(K, 24), 5) + word(K, halo(K, 20)) + word(W)
        + p(RIB, 'url(#mt29h)', 9, K) + text(250, 602, 46, YH, 'Rockwell" font-weight="900', 'MONTERREY', fit(236))
        + box(-50, -140, 640, 770); } };

  // ---------- Berlin: the bear in two halves ----------
  out['berlin_bears_2029.png'] = { colors: ['#7DC3D9', '#091F40'],
    about: "One bear, two halves. While Berlin was divided both sides of it kept the bear: West Berlin adopted the present arms in 1954, East Berlin went on using the design of 1935, and the whole city has had one bear since 1990. The Wall was opened on November 9, 1989, forty years ago this autumn. The 2029 crest is parted down the middle, and each half takes the other's color, which heralds call counterchanged. It is an old way of showing two houses that have become one. The red tongue is the one on the city's arms, and it does not seem to mind which side it is on.",
    svg: () => { const K = '#040E20', W = '#FFFFFF', R = '#D8232F', RD = '#8E1119', FN = 'Franklin Gothic Heavy';
      const DK = { f: ['#A9DCEA', '#7DC3D9'], b: '#143260', l: '#3A67A6', d: '#091F40', m: '#24497F', mh: '#5D8AC6', e: W, n: K }, LT = { f: ['#16345F', '#091F40'], b: '#7DC3D9', l: '#D3EFF6', d: '#4C9AB5', m: '#D9F1F7', mh: W, e: W, n: '#091F40' };
      const SHD = 'M250,46 C340,46 430,34 506,10 C520,60 526,130 526,210 C526,420 420,590 250,676 C80,590 -26,420 -26,210 C-26,130 -20,60 -6,10 C70,34 160,46 250,46 Z';
      const HF = 'M250,62 C296,58 328,66 352,82 C364,40 404,18 442,36 C482,58 480,116 440,146 C458,182 468,214 468,250 L494,286 L462,286 L478,324 L442,320 L450,356 L412,348 L410,382 L374,372 C350,412 306,436 250,442 Z';
      const EAR = 'M372,90 C380,62 408,50 430,62 C454,78 450,110 424,126 C412,110 396,98 372,90 Z';
      const MZ = 'M250,226 C286,226 312,246 326,282 C346,300 352,336 336,362 C318,396 288,414 250,416 Z', NO = 'M250,232 C290,228 312,240 308,260 C302,284 276,296 250,298 Z', MO = 'M250,330 C282,328 304,318 318,304 C330,350 300,394 250,398 Z';
      const BAND = 'M-52,424 Q250,520 552,424 L538,520 Q250,616 -38,520 Z';
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('be29n', 74, f, FN, 'BERLINER BÄREN', 500, e));
      const all = (c, w) => p(SHD, c, w, c) + both(p(HF, c, w, c)) + p(BAND, c, w, c);
      const half = (c, id) => p(HF, c.b, 0) + clip(id, HF, p('M352,82 C372,130 420,170 440,146 L520,140 V460 H330 C410,400 440,300 400,220 C384,180 352,150 330,140 Z', c.d) + [[300, 100, 316, 134], [330, 112, 350, 146], [420, 210, 440, 250], [404, 262, 428, 300], [376, 316, 400, 350], [270, 86, 276, 122]].map(([a, b, u, v]) => p(`M${a},${b} L${u},${v} L${a + 24},${b + 6} Z`, c.l)).join('')) + p(HF, 'none', 10, K)
        + p(EAR, c.d, 7, K) + p(MZ, c.m, 7, K) + ln('M262,240', c.mh, 0) + ln('M330,318 C334,340 326,358 316,370', c.mh, 7) + p(MO, '#3B0A10', 7, K) + clip(id + 'm', MO, p('M250,360 C280,346 300,362 296,404 H250 Z', R) + ln('M262,372 C274,366 284,370 286,380', '#F47A80', 5)) + p('M276,328 L302,317 L296,356 Z', W, 5, K) + p('M262,398 L270,374 L284,392 Z', W, 5, K) + p(NO, c === DK ? K : '#091F40', 7, K) + ln('M264,246 C278,242 290,244 296,250', c === DK ? '#5D8AC6' : '#7DC3D9', 6)
        + p('M286,204 L374,160 C378,192 352,218 306,216 Z', K, 6, K) + p('M304,204 L364,176 C362,196 342,208 312,208 Z', c.e) + dot(336, 194, 9, K) + ln('M274,190 L378,138', c.d, 15) + ln('M280,182 L372,136', c.l, 6);
      return `<defs>${lin('be29a', DK.f.map((c, i) => [i, c]))}${lin('be29b', LT.f.map((c, i) => [i, c]))}${lin('be29w', [[0, W], [1, '#DDEFF5']])}<path id="be29n" d="M-24,498 Q250,586 524,498"/></defs>` + sil(all, K)
        + clip('be29s', SHD, p('M-60,0 H250 V660 H-60 Z', 'url(#be29a)') + p('M250,0 H560 V660 H250 Z', 'url(#be29b)')) + clip('be29t', SHD, ln(SHD, K, 44) + ln(SHD, W, 32) + ln(SHD, K, 12)) + p(SHD, 'none', 10, K)
        + M(half(DK, 'be29l')) + half(LT, 'be29r') + ln('M250,62 V232', K, 5)
        + p(BAND, 'url(#be29w)', 10, K) + ln('M-34,444 Q250,536 534,444 M-24,506 Q250,598 524,506', '#7DC3D9', 6) + word('#091F40')
        + text(250, 622, 44, W, FN, '1871', fit(84) + halo(K, 12))
        + box(-66, -4, 632, 694); } };

  // ---------- Tel Aviv: the sabra on a stick ----------
  out['tel_aviv_sabras_2029.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF', '#FFEA01'],
    about: "Thorny outside, sweet inside, and now frozen. The 2029 mark is a pad of the prickly pear as an ice pop, with somebody's bite out of it already and the orange fruit showing. Two rival firms, Artik and Kartiv, gave Hebrew its words for these. Kartiv started in 1953, the same year as this club, and they merged a year later. \"Artik! Kartiv!\" became the cry of the men who sold them on the country's beaches, and artik is still what people call almost anything frozen on a stick. The name across it is צברים, Sabras, read from right to left. In a Tel Aviv August you should read quickly.",
    svg: () => { const K = '#071B38', B = '#1F5FA8', BL = '#5C9FE2', BH = '#BFE0FF', BD = '#123E78', O = '#E8743B', OL = '#FFA66B', OH = '#FFD9B0', OD = '#A8420F', Y = '#FFEA01', W = '#FFFFFF', T = '#EBC488', TL = '#FBE6BF', TD = '#B27F41', FN = 'Franklin Gothic Heavy';
      const PAD = 'M250,-30 C300,-32 326,-22 346,-6 C334,14 338,36 356,44 C350,66 362,88 384,90 C384,112 402,130 428,124 C446,162 452,206 444,250 C432,330 398,392 366,436 C358,452 362,474 350,484 C338,490 332,476 330,460 C326,450 312,450 326,460 H176 C168,452 160,456 158,470 C156,500 156,520 142,524 C126,524 126,500 126,480 C124,456 116,440 106,424 C76,376 52,314 50,240 C48,80 130,-26 250,-30 Z';
      const BITE = 'M250,-30 C300,-32 326,-22 346,-6 C334,14 338,36 356,44 C350,66 362,88 384,90 C384,112 402,130 428,124 L432,176 C384,186 338,166 326,132 C296,122 280,94 286,64 C264,50 256,26 262,6 C250,-2 238,-6 222,-8 L230,-29 Z';
      const STICK = 'M182,440 H318 V636 C318,672 290,692 250,692 C210,692 182,672 182,636 Z';
      const fruit = [[76, 78, -52], [132, 6, -32], [204, -34, -10]];
      const FR = 'M-34,6 C-46,-40 -36,-86 -20,-98 L20,-98 C36,-86 46,-40 34,6 Z';
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, text(248, 304, 176, f, 'Arial" font-weight="700', 'צברים', ' direction="rtl"' + fit(348) + e));
      const G = 'rotate(9 250 320)';
      const all = (c, w) => g(G, fruit.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p(FR, c, w, c))).join('') + p(PAD, c, w, c) + p(STICK, c, w, c) + word(c, halo(c, w + 12)));
      const sp = (x, y) => ln(`M${x},${y} l-10,-14 M${x},${y} l0,-18 M${x},${y} l10,-14`, Y, 5) + dot(x, y, 4, Y);
      return `<defs>${lin('ta29b', [[0, BL], [.4, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('ta29o', [[0, OH], [.4, OL], [1, O]])}${lin('ta29f', [[0, OL], [.5, O], [1, OD]])}${lin('ta29t', [[0, TD], [.25, T], [1, TL]])}</defs>` + sil(all, K)
        + g(G, p(STICK, 'url(#ta29t)', 10, K) + ln('M196,520 V620 M304,500 V600', TD, 4)
          + fruit.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p(FR, 'url(#ta29f)', 9, K) + p('M-20,-98 C-12,-88 12,-88 20,-98 C12,-108 -12,-108 -20,-98 Z', OD, 6, K) + ln('M-22,-30 C-26,-50 -22,-70 -16,-78', OH, 6) + dot(4, -62, 4, Y) + dot(16, -38, 4, Y) + dot(-2, -26, 4, Y))).join('')
          + p(PAD, 'url(#ta29b)', 10, K) + ln('M78,250 C76,170 104,84 164,34', BH, 12) + dot(184, 20, 7, BH) + ln('M420,210 C424,290 392,360 356,410', BD, 12)
          + p(BITE, 'url(#ta29o)', 8, K) + [[300, 36, 20], [324, 92, -30], [366, 136, 20], [288, 4, 60], [400, 152, -40], [330, 52, -10]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="7.5" fill="${K}" transform="rotate(${a} ${x} ${y})"/>`).join('')
          + [[150, 118], [216, 52], [232, 128], [160, 370], [238, 410], [322, 372], [400, 320]].map(q => sp(...q)).join('')
          + word(K, halo(K, 30), 6) + word(K, halo(K, 24)) + word(O, halo(O, 9)).replace('fill="' + O, 'fill="' + W)
          + text(250, 560, 50, K, FN, 'TEL AVIV', fit(104)).replace('font-size="50.0"', 'font-size="50"') + text(250, 606, 44, K, FN, '1953', fit(78)))
        + box(-46, -150, 592, 860); } };

  return out;
};
