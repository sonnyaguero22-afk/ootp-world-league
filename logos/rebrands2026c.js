// 2026: new marks for San Pedro de Macorís and Kampala. `data-edge` marks what the renderer trims to.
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
  const range2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  const M = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';

  // ---------- San Pedro de Macorís: the great wheel of the mill ----------
  out['san_pedro_de_macoris_estrellas_2026.png'] = { colors: ['#0F6B3F', '#F6C445', '#FFF6E0'],
    about: "The cane built the first star, and now the mill turns it. Steam came to the cane fields of San Pedro de Macorís on January 9, 1879, when the Angelina mill, brought over from Cuba, crushed its first harvest. More mills followed, and the workers and their children played baseball. The mark is one of the great toothed wheels that turn the rollers of a sugar mill, with a star where its spokes should be. Ripe cane stands behind it, waiting its turn. The name is lettered as if with a stencil, the way sugar sacks were marked.",
    svg: () => { const G = '#0F6B3F', GL = '#2E9A5B', GH = '#8FD08A', GD = '#08482A', K = '#04261A', Y = '#F6C445', YL = '#FFE08A', YH = '#FFF6CF', YD = '#D0901C', YX = '#8A5A0C', C = '#FFF6E0', FN = 'Stencil';
      const X = 250, Q = 190, N = 20, R1 = 218, R0 = 190;
      const GEAR = poly(range2(N, i => i * 360 / N - 90).flatMap(a => [[R0, -5.6], [R1, -3.8], [R1, 3.8], [R0, 5.6]].map(([r, d]) => at(X, Q, r, a + d))));
      // cane: a jointed stalk from its foot, straight up, with leaves
      const leaf = (l, w, b, f, f2) => p(`M0,14 C${-w},${-l * .3} ${-w * .7 + b * .4},${-l * .7} ${b},${-l} C${w * .5 + b * .5},${-l * .66} ${w},${-l * .3} 0,14 Z`, f, 8, K) + p(`M0,10 C${w},${-l * .3} ${w * .5 + b * .5},${-l * .66} ${b},${-l} C${b * .55},${-l * .6} ${w * .1},${-l * .3} 0,10 Z`, f2) + ln(`M0,0 C${w * .1},${-l * .3} ${b * .55},${-l * .6} ${b * .9},${-l * .9}`, GH, 3);
      const LV = [[120, 14, -74, -20], [126, 14, 74, 20], [156, 15, -34, -4], [150, 15, 36, 6]];
      const leafD = ([l, w, b]) => `M0,14 C${-w},${-l * .3} ${-w * .7 + b * .4},${-l * .7} ${b},${-l} C${w * .5 + b * .5},${-l * .66} ${w},${-l * .3} 0,14 Z`;
      const CANES = [[56, 396, -9, 236, .84], [132, 396, -8, 380, 1], [444, 396, 9, 236, .84], [368, 396, 8, 380, 1]];
      const cane = ([x, y, r, L, k]) => g(`translate(${x} ${y}) rotate(${r})`, LV.map((v, i) => g(`translate(0 ${-L}) rotate(${v[3]}) scale(${k})`, leaf(v[0], v[1], v[2], i % 2 ? GL : G, i % 2 ? G : GD))).join(''),
        p(`M-21,0 V${-L} H21 V0 Z`, 'url(#sp26c)', 9, K), range(Math.floor((L - 30) / 50), i => { const h = -L + 26 + i * 50; return p(`M-17,${h + 8} H17 V${h + 22} Q0,${h + 12} -17,${h + 22} Z`, GL, 0, 'none', ' opacity=".6"') + ln(`M-20,${h} H20`, K, 9) + ln(`M-20,${h} H20`, YL, 4) + ln(`M-9,${h + 26} V${h + 38}`, YH, 5); }));
      const caneSil = (c, w) => CANES.map(([x, y, r, L, k]) => g(`translate(${x} ${y}) rotate(${r})`, p(`M-21,0 V${-L} H21 V0 Z`, c, w, c), LV.map(v => g(`translate(0 ${-L}) rotate(${v[3]}) scale(${k})`, p(leafD(v), c, w / k, c))).join(''))).join('');
      const word = (f, e = '', dy = 0) => text(250, 436 + dy, 132, f, FN, 'ESTRELLAS', fit(560) + e);
      const PL = 'M58,436 H442 L426,508 H74 Z';
      const all = (c, w) => caneSil(c, w) + p(GEAR, c, w, c) + word(c, halo(c, w + 14)) + p(PL, c, w, c);
      const V = range2(10, i => at(X, Q + 4, i % 2 ? 66 : 160, -90 + i * 36)), O = [X, Q + 4];
      return lin('sp26c', [[0, YD], [.25, YL], [.6, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"') + lin('sp26g', [[0, '#3FB06C'], [.5, G], [1, GD]]) + lin('sp26w', [[0, YH], [.48, YL], [.54, Y], [1, '#E3A228']])
        + box(-106, -150, 712, 688) + sil(all, K, C)
        + CANES.map(cane).join('')
        // the wheel
        + p(GEAR, 'url(#sp26g)', 10, K) + range(N, i => { const a = i * 360 / N - 90; return ln(`M${P(at(X, Q, R1 - 7, a - 2.4))} L${P(at(X, Q, R1 - 7, a + 2.4))}`, GH, 5); })
        + dot(X, Q, 186, 'none', 4, GD) + dot(X, Q, 183, 'none', 3, GL) + dot(X, Q, 152, K) + dot(X, Q, 146, '#063421')
        + range(20, i => p(`M${X},${Q} L${P(at(X, Q, 146, i * 18))} L${P(at(X, Q, 146, i * 18 + 9))} Z`, G, 0, 'none', ' opacity=".5"'))
        + ln(`M${P(at(X, Q, 152, 200))} A152,152 0 0 1 ${P(at(X, Q, 152, 340))}`, GH, 4)
        // the star, cast in one piece with the rim
        + p(poly(V), K, 22, K) + V.map((v, i) => { const n = V[(i + 1) % 10]; return p(`M${P(O)} L${P(v)} L${P(n)} Z`, i % 2 ? [YD, YD, '#E3A62B', '#E3A62B', YD][(i - 1) / 2] : [YL, Y, Y, Y, YL][i / 2], 1, YD); }).join('')
        + range(5, i => ln(`M${P(at(...O, 48, -90 + i * 72))} L${P(at(...O, 140, -90 + i * 72))}`, YH, 4))
        + range(5, i => { const q = at(X, Q, 169, -90 + i * 72); return dot(...q, 12, YL, 6, K) + dot(q[0] - 2, q[1] - 3, 3.4, YH); }) + range(5, i => { const q = at(X, Q, 169, -54 + i * 72); return dot(...q, 7, GD, 4, K) + dot(q[0] - 1, q[1] - 2, 2.6, GH); })
        + dot(...O, 33, K) + dot(...O, 26, G) + dot(...O, 20, GL) + dot(...O, 11, K) + ln(`M${P(at(...O, 23, 200))} A23,23 0 0 1 ${P(at(...O, 23, 290))}`, GH, 4)
        + p(PL, G, 9, K) + ln('M74,464 H426', GL, 4)
        + p('M-22,344 H522 V432 H-22 Z', K, 16, K) + word(K, halo(K, 24), 7) + word(K, halo(K, 20)) + word('url(#sp26w)')
        + text(250, 495, 34, C, 'Rockwell" font-weight="800', 'SAN PEDRO DE MACORÍS', fit(332)); } };

  // ---------- Kampala: the crane dances on the drum ----------
  out['kampala_cranes_2026.png'] = { colors: ['#2B2320', '#F0B41C', '#FFFFFF'],
    about: "Grey crowned cranes dance. They bow, spread their wings and jump, most of all in the breeding season, and the rest of a flock will often join in. The club's first badge showed only the head of the bird, so this one lets it have the whole floor. The floor is a Ugandan drum, a wooden bowl with cowhide stretched over it and pulled tight by laces of twisted hide. The crane and the drum are both on Uganda's coat of arms, the bird beside the shield and the drum at the bottom of it. Here they finally get to work together.",
    svg: () => { const K = '#2B2320', KL = '#5B4B44', KX = '#120C0A', Y = '#F0B41C', YL = '#FFD866', YH = '#FFF0B8', YD = '#B77A08', W = '#FFFFFF', G = '#D9D2CC', GD = '#A79A92', RD = '#C5301F', FN = 'Gill Sans MT" font-weight="900';
      // a feather from its root along +x
      const fe = (l, w) => `M0,${-w * .32} C${l * .4},${-w * .62} ${l * .8},${-w * .6} ${l},0 C${l * .8},${w * .55} ${l * .4},${w * .55} 0,${w * .32} Z`;
      const PR = range2(8, i => [404 + i * 1.5, 128 + i * 4, -84 + i * 15.5, 176 - Math.abs(i - 2.5) * 5, 36]);
      const SE = range2(7, i => [402 - i * 17, 150 + i * 13, 34 + i * 7.5, 138 - i * 7, 36]);
      const CO = range2(7, i => [404 - i * 17, 136 + i * 13, 6 + i * 10, 72 - i * 1.5, 34]);
      const put = ([x, y, a, l, w], f) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, f(l, w));
      const ARM = 'M268,240 C306,204 352,170 388,122 C396,104 416,100 426,116 C436,136 422,160 406,176 C376,208 336,244 286,270 Z';
      const wing = PR.slice().reverse().map((v, i) => put(v, (l, w) => p(fe(l, w), i % 2 ? K : '#3B302B', 7, KX) + ln(`M20,-3 H${n1(l * .8)}`, KL, 5) + ln(`M${n1(l * .62)},-9 L${n1(l * .8)},-7`, GD, 3))).join('')
        + SE.map(v => put(v, (l, w) => p(fe(l, w), 'url(#ka26f)', 7, KX) + ln(`M30,0 H${n1(l * .86)}`, YD, 3.5))).join('')
        + CO.map(v => put(v, (l, w) => p(fe(l, w), W, 6, KX) + ln(`M24,4 H${n1(l * .7)}`, G, 5))).join('')
        + p(ARM, W, 8, KX) + ln('M306,226 C340,200 378,172 402,136', G, 8) + ln('M410,118 C416,122 416,130 412,138', G, 5);
      const wingS = (c, w) => [...PR, ...SE].map(v => put(v, (l, u) => p(fe(l, u), c, w, c))).join('') + p(ARM, c, w, c);
      const BODY = 'M250,196 C292,200 312,236 306,282 C300,324 274,350 250,352 C226,350 200,324 194,282 C188,236 208,200 250,196 Z';
      const NK = tube([[250, 236], [262, 190], [262, 150], [246, 112], [236, 92]], [60, 48, 36, 32, 34]);
      const HEAD = 'M196,84 C194,58 214,40 240,42 C266,44 280,64 276,86 C272,108 250,118 230,116 C210,114 198,102 196,84 Z', CHK = 'M216,84 C224,72 250,70 264,82 C270,92 260,106 244,108 C228,110 216,100 216,84 Z', BILL = 'M202,68 C180,70 160,82 148,98 C164,106 186,107 204,101 Z';
      const F = [254, 58], n = 17, ray = (i, r) => at(F[0], F[1], r, -122 + i * 142 / (n - 1)), FAN = `M${P(F)} ` + range(n, i => `L${P(ray(i - .5, 66))} L${P(ray(i - .2, 98))} Q${P(ray(i, 108))} ${P(ray(i + .2, 98))} L${P(ray(i + .5, 66))} `) + 'Z';
      const TOP = 430, DR = 'M48,430 C50,530 104,600 136,656 H364 C396,600 450,530 452,430 Z';
      const L1 = 'M240,336 L236,384 L240,424', L2 = 'M268,334 L306,364 L282,398';
      const word = (f, e = '', dy = 0) => text(250, 566 + dy, 96, f, FN, 'CRANES', fit(372) + e);
      const all = (c, w) => wingS(c, w) + M(wingS(c, w)) + p(FAN, c, w, c) + p(HEAD, c, w, c) + p(BILL, c, w, c) + p(BODY, c, w, c) + ln(L1, c, 14 + w) + ln(L2, c, 14 + w) + p(DR, c, w, c) + `<ellipse cx="250" cy="${TOP}" rx="206" ry="30" fill="${c}" stroke="${c}" stroke-width="${w}"/>` + p('M126,644 H374 V680 H126 Z', c, w, c);
      const lace = range(12, i => { const a = 58 + i * 32, b = 138 + i * 18.8; return [[a, b + 9.4], [a + 32, b + 9.4]].map(([u, v]) => `M${n1(u)},440 Q${n1(u + (v - u) * .35)},550 ${n1(v)},654`).join(' ') + ' '; });
      const toe = (x, y) => ln(`M${x},${y} l-24,8 M${x},${y} l-4,14 M${x},${y} l22,8`, KX, 13) + ln(`M${x},${y} l-24,8 M${x},${y} l-4,14 M${x},${y} l22,8`, KL, 5);
      return lin('ka26f', [[0, YD], [.35, Y], [1, YL]], 'x1="0" y1="0" x2="1" y2="0"') + lin('ka26d', [[0, '#3E322C'], [.5, K], [1, KX]]) + lin('ka26w', [[0, YH], [.5, YL], [.56, Y], [1, '#DD9C10']]) + lin('ka26b', [[0, W], [.5, G], [1, GD]])
        + box(-92, -78, 684, 786) + sil(all, KX)
        + wing + M(wing)
        // the tail and the body
        + [-34, 34, -12, 12].map(a => g(`translate(250 300) rotate(${90 + a})`, p(fe(88, 34), 'url(#ka26f)', 7, KX))).join('')
        + [L1, L2].map(d => ln(d, KX, 19) + ln(d, KL, 8)).join('')
        + p(BODY, 'url(#ka26b)', 9, KX) + [[222, 250], [276, 252], [248, 268], [218, 288], [280, 290], [250, 304], [232, 324], [268, 324]].map(([x, y]) => ln(`M${x - 11},${y} Q${x},${y + 15} ${x + 11},${y}`, GD, 5)).join('')
        + p(NK.d, G, 8, KX) + [[.2, -.4], [.3, .3], [.42, -.4], [.52, .3], [.64, -.4], [.74, .3]].map(([t, o]) => { const q = NK.at(t, o); return ln(`M${P(q)} l-3,15`, o > 0 ? GD : W, 5); }).join('') + g('translate(250 236)', `<ellipse cx="0" cy="6" rx="41" ry="20" fill="${G}"/>`, ln('M-24,8 L-18,22 M0,14 V32 M24,8 L18,22', GD, 5))
        // crown and head
        + p(FAN, Y, 8, KX) + range(n, i => ln(`M${P(ray(i, 34))} L${P(ray(i, 88))}`, i % 2 ? YD : YL, 4.5) + dot(...ray(i, 97), 3.6, YH))
        + p('M224,106 C214,126 216,146 228,154 C240,146 244,126 240,108 Z', RD, 6, KX) + ln('M226,122 C224,132 226,140 229,144', '#F08070', 4)
        + p(BILL, '#94857A', 8, KX) + ln('M200,88 C184,90 168,93 156,97', KX, 4.5) + ln('M196,77 C184,78 176,81 168,86', GD, 4)
        + p(HEAD, K, 8, KX) + ln('M212,60 C220,52 232,50 244,51', KL, 6) + p(CHK, W, 5, KX) + p('M218,80 C228,64 254,64 268,82 C252,76 232,76 218,80 Z', RD, 3, KX)
        + dot(218, 76, 10, '#BFE3F2', 4.5, KX) + dot(217, 76, 4.6, KX) + dot(215, 73, 2, W)
        // the drum
        + p(DR, 'url(#ka26d)', 10, KX) + clip('ka26c', DR, ln(lace, KX, 11) + ln(lace, Y, 5.5) + p('M340,430 H460 V660 H330 Z', KX, 0, 'none', ' opacity=".3"'))
        + `<ellipse cx="250" cy="${TOP}" rx="206" ry="30" fill="${YD}" stroke="${KX}" stroke-width="10"/><ellipse cx="250" cy="${TOP - 4}" rx="196" ry="23" fill="${YH}"/><ellipse cx="256" cy="${TOP + 1}" rx="70" ry="9" fill="${Y}" opacity=".55"/>` + ln('M72,420 C110,408 160,404 200,403', W, 5)
        + ln('M240,390 V424', KX, 19) + ln('M239,388 L240,422', KL, 8) + toe(240, 424) + toe(282, 396)
        + p('M126,644 H374 V680 H126 Z', Y, 9, KX) + ln('M138,655 H362', YH, 4)
        + word(KX, halo(KX, 26), 5) + word(KX, halo(KX, 24)) + word('url(#ka26w)')
        + text(250, 617, 34, W, FN, 'KAMPALA', fit(176) + halo(KX, 16)); } };

  return out;
};
