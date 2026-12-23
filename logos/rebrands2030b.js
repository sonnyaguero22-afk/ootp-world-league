// 2030: the last scheduled marks of Barcelona, Hagåtña, Toledo, Budapest and Albuquerque, and the All-Star Game in
// Birmingham. `data-edge` marks what the renderer trims to.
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

  // ---------- Barcelona: the stripes grow into towers ----------
  out['barcelona_blaugrana_2030.png'] = { colors: ['#F37A03', '#171775'],
    about: "The stripes have been growing. Barcelona's first crest had blue and garnet stripes, and the one of 1956 had four spires of the Sagrada Família, at a time when the church had little more than those to show. In the 2030 crest they are the same thing: each stripe runs up the shield and ends as a tower. The tall one in the middle is the Tower of Jesus Christ, whose cross was finished on February 20, 2026, at 172.5 meters, a hundred years after Antoni Gaudí died. The four red bars of the Senyera are at the foot, all four of them, and the club means to keep it that way.",
    svg: () => { const K = '#0D0D3A', B = '#1F3A93', BL = '#4A6BD0', BD = '#15266B', R = '#A3174A', RL = '#D8487A', RD = '#6A0C2F', G = '#F6B40E', GL = '#FFE08A', GD = '#C97A08', O = '#F37A03', S = '#C8102E', W = '#FFFFFF', C = '#FFF9EC', FN = 'Britannic" font-weight="700';
      const T = [[54, 150, 49], [152, 60, 49], [250, -40, 49], [348, 60, 49], [446, 150, 49]];
      const tower = ([x, y, w]) => `M${x - w},360 V${y + 190} C${x - w},${y + 100} ${x - 15},${y + 36} ${x - 9},${y} H${x + 9} C${x + 15},${y + 36} ${x + w},${y + 100} ${x + w},${y + 190} V360 Z`;
      const LOW = 'M5,400 H495 V440 C495,540 372,598 250,640 C128,598 5,540 5,440 Z';
      const BAND = 'M-24,352 H524 V462 H-24 Z';
      const CX = 'M234,-150 H266 L262,-116 L296,-120 V-88 L262,-92 L264,-34 H236 L238,-92 L204,-88 V-120 L238,-116 Z';
      const cross = (c, w) => p(CX, c, w, w ? K : 'none');
      const crossS = (c, w) => p(CX, c, w, c);
      const fin = T.filter((_, i) => i !== 2);
      const all = (c, w) => T.map(t => p(tower(t), c, w, c)).join('') + p(LOW, c, w, c) + p(BAND, c, w, c) + crossS(c, w) + fin.map(([x, y]) => dot(x, y - 14, 20, c, w, c)).join('');
      const body = (t, i) => { const [x, y, w] = t, blue = i % 2, L = blue ? BL : RL, D = blue ? BD : RD, id = 'bc30t' + i;
        return p(tower(t), `url(#bc30${blue ? 'b' : 'r'})`, 0) + clip(id, tower(t),
          p(`M${x + w * .45},${y - 10} H${x + w + 4} V640 H${x + w * .45} C${x + w * .5},${y + 130} ${x + 6},${y + 60} ${x + 4},${y - 10} Z`, D, 0, 'none', ' opacity=".55"')
          + ln(`M${x - w + 9},370 V${y + 194} C${x - w + 10},${y + 120} ${x - 14},${y + 66} ${x - 7},${y + 26}`, L, 5)
          + range(Math.floor((330 - y - 60) / 25), j => { const yy = y + 62 + j * 25, h = Math.min(w - 12, 6 + j * 6); return [-1, 0, 1].filter(u => u === 0 ? h < 20 : h >= 20).map(u => ln(`M${n1(x + u * h * .42 - Math.min(7, h * .3))},${yy + 6} L${n1(x + u * h * .42 + Math.min(7, h * .3))},${yy}`, GL, 6.5)).join(''); }))
          + p(tower(t), 'none', 9, K); };
      const word = (f, e = '', dy = 0) => text(250, 437 + dy, 92, f, FN, 'BARCELONA', fit(500) + e);
      return `<defs>${lin('bc30b', [[0, BL], [.35, B], [1, BD]])}${lin('bc30r', [[0, RL], [.35, R], [1, RD]])}${lin('bc30g', [[0, GL], [.5, G], [1, GD]])}${lin('bc30n', [[0, '#2E2E9A'], [.5, '#171775'], [1, K]])}</defs>` + sil(all, K)
        + [0, 4, 1, 3, 2].map(i => body(T[i], i)).join('')
        + fin.map(([x, y]) => dot(x, y - 14, 20, 'url(#bc30g)', 7, K) + range(6, j => { const [a, b] = at(x, y - 14, 11, j * 60 + 30); return dot(a, b, 3.6, j % 2 ? O : W); }) + dot(x, y - 14, 4, O)).join('')
        + cross('url(#bc30g)', 8) + ln('M245,-140 V-108 M212,-105 H240', W, 4)
        + p(LOW, 'url(#bc30g)', 9, K) + clip('bc30l', LOW, range(4, i => p(`M${59.5 + i * 109},440 h54 v210 h-54 Z`, S) + p(`M${59.5 + i * 109 + 38},440 h16 v210 h-16 Z`, '#8E0A20', 0, 'none', ' opacity=".6"')) + ln('M18,440 C20,528 138,582 250,622 C362,582 480,528 482,440', GL, 6)) + p(LOW, 'none', 9, K)
        + p(BAND, 'url(#bc30n)', 9, K) + ln('M-12,363 H512 M-12,452 H512', G, 4)
        + word(K, halo(K, 12), 4) + word(C)
        + box(-46, -176, 592, 842); } };

  // ---------- Hagåtña: the claw sail ----------
  out['hagatna_coconut_crabs_2030.png'] = { colors: ['#E8622A', '#34307E', '#FFFFFF'],
    about: "The sail is called a crab claw, so the club took it at its word. The sakman was the outrigger canoe of the CHamoru people, and foreigners named it the flying proa for its speed: Magellan's crew wrote in 1521 of small sails that came on so fast they seemed to fly. Its three-cornered sail was woven of pandanus leaf, and sailors know the type as the crab claw sail. This one is a real claw, off the coconut crab, with a rope and a mast to hold it. A canoe like this, with a plainer sail, is on the flag of Guam.",
    svg: () => { const K = '#121036', N = '#34307E', NL = '#5A55B5', NH = '#8F8BDD', ND = '#221F57', O = '#E8622A', OL = '#F78A4E', OH = '#FFC39A', OD = '#B53F12', OX = '#7A2708', C = '#FBE3C8', W = '#FFFFFF', A = '#BFE0EE', FN = 'Rockwell" font-weight="900';
      // the claw, tack at the bottom left, two fingers opening up and to the right
      const F1 = 'M96,322 C40,250 6,130 34,4 C48,-64 92,-124 158,-150 C168,-154 176,-144 170,-134 C132,-78 128,-24 150,36 C164,76 186,110 214,142 L176,270 Z';
      const F2 = 'M96,322 C150,318 250,312 326,262 C396,214 428,120 408,18 C406,6 394,4 388,14 C370,70 330,110 280,128 C252,138 230,142 214,142 C180,176 130,230 96,322 Z';
      const HULL = 'M-60,300 C-52,340 -22,372 26,380 H410 C466,372 504,338 520,286 C526,272 512,264 502,274 C470,306 430,316 380,318 H84 C34,318 0,306 -30,284 C-44,276 -62,284 -60,300 Z';
      const HB = 'M-6,372 C40,470 100,494 160,494 H292 C360,494 420,464 448,372 Z';
      const WV = 'M-86,484 C-56,454 -26,440 4,464 C34,488 64,488 94,464 C124,440 154,440 184,464 C214,488 244,488 274,464 C304,440 334,440 364,464 C394,488 424,488 454,464 C484,440 514,440 544,470 L520,560 C480,590 -20,590 -62,560 Z';
      const FL = 'M52,452 C66,430 88,424 112,424 H388 C416,424 436,432 446,452 C430,470 412,474 388,474 H112 C86,474 66,470 52,452 Z';
      const all = (c, w) => [F1, F2, HULL, HB, WV].map(d => p(d, c, w, c)).join('') + ln('M250,330 L306,60', c, w + 8);
      const word = (f, e = '', dy = 0) => text(228, 462 + dy, 100, f, FN, 'HAGÅTÑA', fit(420) + e);
      const tooth = (x, y, a, s) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-13,2 C-9,-20 9,-20 13,2 Z', C, 6, K));
      const spots = q => q.map(([x, y, r]) => dot(x, y, r, OH) + dot(x + 1, y + 1.5, r * .55, OL)).join('');
      return `<defs>${lin('hg30o', [[0, OH], [.3, OL], [.6, O], [1, OD]], 'x1="0" y1="0" x2="1" y2=".6"')}${lin('hg30p', [[0, OL], [.45, O], [1, OD]])}${lin('hg30n', [[0, NL], [.5, N], [1, ND]])}${lin('hg30w', [[0, W], [.35, A], [1, '#5FA9C9']])}</defs>` + sil(all, K)
        + ln('M250,330 L306,60', K, 22) + ln('M250,330 L306,60', '#C98B4A', 9)
        + ln('M-34,296 L60,20 M504,280 L396,150', K, 9) + ln('M-34,296 L60,20 M504,280 L396,150', C, 3.5)
        + tooth(140, -8, 78, 1.5) + tooth(156, 46, 68, 1.7) + tooth(184, 98, 54, 1.8) + tooth(242, 134, -10, 1.8) + tooth(294, 119, -24, 1.7) + tooth(340, 88, -40, 1.5)
        + p(F2, 'url(#hg30p)', 11, K) + clip('hg30b', F2, p('M96,322 C190,300 300,276 356,214 C394,170 412,110 408,18 L450,60 L420,330 Z', OX, 0, 'none', ' opacity=".5"') + p('M340,-10 H430 V104 C404,86 380,90 352,96 Z', 'url(#hg30n)', 7, K) + ln('M396,40 C398,60 396,74 392,84', NH, 6) + ln('M176,238 C210,186 260,168 310,148', OH, 8) + spots([[200, 262, 8], [246, 236, 9], [296, 218, 8], [340, 178, 9], [272, 272, 7], [158, 292, 6]]))
        + p(F1, 'url(#hg30o)', 11, K) + clip('hg30a', F1, p('M96,322 L214,142 C160,90 130,20 140,-60 L190,-40 L260,180 L150,330 Z', OX, 0, 'none', ' opacity=".35"') + p('M190,-170 L80,-170 L64,-60 C92,-74 116,-66 146,-50 Z', 'url(#hg30n)', 7, K) + ln('M92,-90 C106,-112 124,-126 142,-134', NH, 7) + ln('M46,60 C40,130 58,214 92,276', OH, 9) + spots([[86, 20, 9], [100, 74, 8], [78, 122, 10], [122, 130, 8], [104, 184, 9], [148, 176, 8], [118, 240, 7]]))
        + p(F1, 'none', 11, K)
        + range(5, i => { const y = 250 - i * 46, x = [58, 36, 24, 20, 24][i]; return ln(`M${x - 12},${y + 8} L${x + 20},${y - 6}`, K, 15) + ln(`M${x - 12},${y + 8} L${x + 20},${y - 6}`, C, 6); })
        + p(HB, ND, 10, K) + p(HULL, 'url(#hg30n)', 11, K) + ln('M-42,304 C-24,330 10,340 40,340 H410 C450,338 482,320 500,296', NH, 6) + range(15, i => p(`M${46 + i * 25},370 l12.5,-18 l12.5,18 Z`, C, 0))
        + p(WV, 'url(#hg30w)', 10, K) + ln('M-66,494 C-40,470 -20,472 8,492 C40,514 66,512 96,492 M364,494 C396,516 424,514 456,492 C486,472 506,472 528,488', W, 7)
        + word(K, halo(K, 34), 4) + word(K, halo(K, 28)) + word(OL, halo(O, 14)) + word(W)
        + text(228, 556, 50, K, 'Rockwell" font-weight="900', 'COCONUT CRABS', fit(420) + halo(W, 9))
        + box(-104, -172, 668, 772); } };

  // ---------- Toledo: feet first ----------
  out['toledo_mud_hens_2030.png'] = { colors: ['#31424F', '#7FD1C4', '#FFFFFF'],
    about: "Get between a mud hen and its patch of marsh and this is the last thing you see. Coots fight feet first: they rear up, lean back on the water and claw at each other, and the feet are worth looking at, with long toes edged in broad lobes of skin where a duck has webs. Toledo showed the bird's head in 1982 and let it run in 2007. In 2030 it has stopped running and turned around. The name is cut in the same pale glass as before, for the Glass City, and the white bill and the red eyes are the bird's own.",
    svg: () => { const K = '#10191F', N = '#31424F', NL = '#40566A', NH = '#6F8CA0', ND = '#1B262F', T = '#7FD1C4', TL = '#C9F2EB', TD = '#3F9E95', TX = '#25736C', W = '#FFFFFF', S = '#C6D3D9', R = '#D6323A', RD = '#8E1B26', FN = 'Rockwell" font-weight="900';
      const WING = range2(8, i => [324 + i * 4, 176 - i * 6, 262 - Math.abs(i - 3) * 10, 62, 16 + i * 9.5]);
      const COV = range2(7, i => [318 + i * 3, 176 + i * 3, 152 - Math.abs(i - 3) * 6, 52, 18 + i * 11]);
      const BODY = 'M250,96 C360,96 408,200 398,300 C390,388 330,430 250,430 C170,430 110,388 102,300 C92,200 140,96 250,96 Z';
      const HEAD = 'M250,-40 C324,-40 364,14 360,82 C356,150 316,190 250,190 C184,190 144,150 140,82 C136,14 176,-40 250,-40 Z';
      const BILL = 'M250,-26 C276,-26 284,0 280,28 C278,48 290,62 296,86 C302,118 274,168 250,190 C226,168 198,118 204,86 C210,62 222,48 220,28 C216,0 224,-26 250,-26 Z';
      // a lobed foot, sole to the viewer, middle toe pointing up
      const toe = (L, a, c, w, st) => g(`rotate(${a})`, p(`M-20,4 C-44,${-L * .12} -42,${-L * .34} -29,${-L * .4} C-42,${-L * .46} -38,${-L * .68} -24,${-L * .72} C-30,${-L * .8} -20,${-L * .98} -12,${-L} L0,${-L * 1.38} L12,${-L} C20,${-L * .98} 30,${-L * .8} 24,${-L * .72} C38,${-L * .68} 42,${-L * .46} 29,${-L * .4} C42,${-L * .34} 44,${-L * .12} 20,4 Z`, c, w, st));
      const toeIn = (L, a) => g(`rotate(${a})`, ln(`M0,0 V${-L * .9}`, TD, 11) + [.24, .56].map(k => ln(`M-9,${-L * k - 10} H9`, TX, 5) + ln(`M${-29 + k * 6},${-L * k + 6} Q${-32 + k * 6},${-L * k - 6} ${-25 + k * 6},${-L * k - 15}`, W, 5)).join('') + p(`M-13,${-L * .94} Q-8,${-L * 1.2} 0,${-L * 1.38} Q8,${-L * 1.2} 13,${-L * .94} Q0,${-L * .86} -13,${-L * .94} Z`, W, 5, K));
      const TOES = [[128, -50], [148, -2], [128, 46]], BACK = [58, 178];
      const foot = (c, w, st) => TOES.map(t => toe(t[0], t[1], c, w, st)).join('') + toe(...BACK, c, w, st) + p('M-26,-18 C-14,-34 14,-34 26,-18 C32,4 20,28 0,30 C-20,28 -32,4 -26,-18 Z', c, w, st);
      const FT = 'translate(462 330) rotate(22) scale(1.42)';
      const LEG = tube([[320, 372], [390, 392], [462, 344]], [92, 70, 52]);
      const TAB = 'M126,548 H374 L356,606 H144 Z';
      const word = (f, e = '', dy = 0) => text(250, 536 + dy, 150, f, FN, 'MUD HENS', fit(680) + e);
      const all = (c, w) => both(WING.map(q => quillAt(q, c, w, c)).join('') + p(LEG.d, c, w, c) + g(FT, foot(c, w, c))) + p(BODY, c, w, c) + p(HEAD, c, w, c) + p(TAB, c, w, c) + word(c, halo(c, w + 26));
      const wing = WING.slice().reverse().map((q, i) => quillAt(q, 'url(#to30f)', 7, K, ln(`M0,-60 V${-q[2] + 26}`, NH, 5) + p(`M0,${-q[2]} C-20,${-q[2] * .86} -17,${-q[2] * .8} 0,${-q[2] * .76} C17,${-q[2] * .8} 20,${-q[2] * .86} 0,${-q[2]} Z`, W, 5, K))).join('') + COV.slice().reverse().map(q => quillAt(q, 'url(#to30t)', 6, K, ln(`M0,-60 V${-q[2] + 20}`, TL, 5))).join('');
      const scale = (x, y, c) => p(`M${n1(x - 17)},${y} C${n1(x - 17)},${y + 26} ${n1(x - 5)},${y + 32} ${n1(x)},${y + 38} C${n1(x + 5)},${y + 32} ${n1(x + 17)},${y + 26} ${n1(x + 17)},${y} Z`, c, 5, ND);
      return `<defs>${lin('to30f', [[0, NH], [.4, NL], [1, ND]])}${lin('to30t', [[0, TL], [.45, T], [1, TX]])}${lin('to30b', [[0, NL], [.6, N], [1, ND]])}${lin('to30w', [[0, W], [.55, W], [1, S]])}${lin('to30g', [[0, W], [.28, TL], [.56, T], [.57, TD], [1, TX]])}<linearGradient id="to30s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TL}"/><stop offset=".5" stop-color="${T}"/><stop offset="1" stop-color="${TD}"/></linearGradient></defs>` + sil(all, K)
        + both(wing)
        + p(BODY, 'url(#to30b)', 10, K) + clip('to30c', BODY, range(8, r => range(10, i => scale(88 + i * 36 + (r % 2) * 18, 150 + r * 28, (i * 3 + r * 5) % 7 === 0 ? TD : (i + r) % 2 ? NL : N)))) + p(BODY, 'none', 10, K)
        + both(p(LEG.d, 'url(#to30t)', 9, K) + g(FT, foot('url(#to30s)', 9, K), TOES.map(t => toeIn(...t)).join(''), toeIn(...BACK), p('M-24,-18 C-14,-32 14,-32 24,-18 C28,4 18,25 0,26 C-18,25 -28,4 -24,-18 Z', T), ln('M-15,-6 Q0,6 15,-6 M-12,8 Q0,18 12,8', TX, 5)))
        + p(HEAD, 'url(#to30b)', 10, K) + clip('to30h', HEAD, both(range(4, r => range(4, i => ln(`M${318 + i * 15 - r * 4},${-10 + r * 44 + i * 9} l8,17`, r % 2 ? NH : TD, 6))))) + ln('M160,50 C166,10 190,-14 214,-22', NH, 6)
        + both(p('M292,66 C306,34 342,36 350,60 C348,92 312,104 292,66 Z', K, 0) + dot(322, 66, 20, R) + dot(322, 66, 9, K) + dot(328, 58, 5, W) + p('M284,56 L356,22 L360,44 L322,48 L292,68 Z', ND, 6, K))
        + p(BILL, 'url(#to30w)', 9, K) + p('M250,-22 C268,-20 270,0 264,14 C258,24 242,24 236,14 C230,0 232,-20 250,-22 Z', RD, 0) + p('M250,-22 C262,-18 262,-6 258,2 C252,6 244,4 240,-2 C238,-12 242,-20 250,-22 Z', R, 0)
        + p('M284,84 C292,116 270,156 250,176 L250,100 Z', S, 0) + ln('M208,106 C226,92 274,92 292,106', NH, 6) + ln('M232,68 v10 M268,68 v10', K, 8) + p('M224,150 C240,140 260,140 276,150 L268,166 C256,158 244,158 232,166 Z', '#7A4A40', 0)
        + p(TAB, 'url(#to30b)', 9, K) + text(250, 594, 44, W, FN, 'TOLEDO', fit(178))
        + word(K, halo(K, 28), 5) + word(K, halo(K, 24)) + word('url(#to30g)') + `<clipPath id="to30x">${word(W)}</clipPath><g clip-path="url(#to30x)">${range(17, i => p(`M${-90 + i * 45},486 l20,-22 l20,22 l-20,14 Z`, i % 2 ? TL : W, 0, 'none', ' opacity=".55"'))}</g>`
        + box(-226, -128, 952, 760); } };

  // ---------- Budapest: the braided jacket ----------
  out['budapest_hussars_2030.png'] = { colors: ['#2C6E49', '#E3B23C', '#FFFFFF'],
    about: "Other football-style crests have stripes. Budapest's are sewn on. The shield is a hussar's jacket, green and laced across with gold cord, each row ending in a looped knot, the vitézkötés. The cords and loops began as a way to close a coat, and in the hands of Hungarian hussars they multiplied until they were mostly there to be admired, and half the cavalry of Europe copied them. White fur runs around the edge, as on the pelisse the hussars wore slung from one shoulder. The club's first mark was the hat, so by 2030 Budapest has most of the uniform. HUSZÁROK means Hussars.",
    svg: () => { const K = '#0B2015', V = '#2C6E49', VL = '#4A9468', VH = '#7DBB93', VD = '#184730', G = '#E3B23C', GL = '#FFDC82', GH = '#FFF3C9', GD = '#A87716', W = '#FFFFFF', S = '#DCE6E0', SD = '#A9BDB2', FN = 'Rockwell" font-weight="900';
      const SH = 'M176,30 C150,52 90,66 34,62 C24,150 40,220 62,300 C84,400 140,520 250,600 C360,520 416,400 438,300 C460,220 476,150 466,62 C410,66 350,52 324,30 Z';
      const COL = 'M166,38 L176,-34 C220,-14 280,-14 324,-34 L334,38 C290,66 210,66 166,38 Z';
      const RIB = 'M0,396 Q250,350 500,396 L490,490 Q250,444 10,490 Z', TAILS = 'M4,424 L-44,410 L-20,462 L-50,516 L46,500 L46,430 Z';
      // fur: a string of tufts down the shield's edge
      const EDGE = curve([[34, 62], [32, 140], [46, 230], [66, 310], [100, 408], [160, 510], [250, 596]], 12);
      const tuft = (c, w, st) => EDGE.filter((_, i) => i % 3 === 0).map(([x, y], i) => dot(x + (i % 2 ? 3 : -3), y, 25, c, w, st)).join('');
      const SAB = tube([[70, 560], [260, 380], [430, 180], [512, -70]], [34, 36, 36, 5]);
      const HILT = 'M84,528 L110,554 L56,614 C44,634 22,642 8,628 C-4,614 6,594 26,582 Z';
      const all = (c, w) => both(p(HILT, c, w, c) + ln('M96,536 C132,560 126,618 70,640', c, w + 14) + p(SAB.d, c, w, c) + tuft(c, w, c) + p(TAILS, c, w, c)) + [SH, COL, RIB].map(d => p(d, c, w, c)).join('');
      const rows = [[92, 168], [152, 172], [212, 166], [272, 152], [332, 134], [510, 58]];
      const braid = ([y, w]) => { const x = 250 + w - 26, d = `M250,${y - 9} H${x - 14} M250,${y + 9} H${x - 14} M${x - 18},${y - 9} C${x - 4},${y - 34} ${x + 22},${y - 26} ${x + 4},${y - 4} C${x + 36},${y - 22} ${x + 36},${y + 22} ${x + 4},${y + 4} C${x + 22},${y + 26} ${x - 4},${y + 34} ${x - 18},${y + 9}`;
        return ln(d, K, 17) + ln(d, G, 10) + ln(d, GL, 4, ' stroke-dasharray="6 7"'); };
      const button = (x, y, r = 17) => dot(x, y, r, 'url(#bu30b)', 6, K) + dot(x - r * .3, y - r * .35, r * .28, W);
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('bu30p', 80, f, FN, 'HUSZÁROK', 424, e));
      return `<defs>${lin('bu30v', [[0, VL], [.4, V], [1, VD]])}${lin('bu30g', [[0, GH], [.35, GL], [.65, G], [1, GD]])}${lin('bu30s', [[0, W], [.5, S], [1, SD]], 'x1="0" y1="0" x2="1" y2="0"')}<radialGradient id="bu30b" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${GH}"/><stop offset=".45" stop-color="${G}"/><stop offset="1" stop-color="${GD}"/></radialGradient><path id="bu30p" d="M12,470 Q250,424 488,470"/></defs>` + sil(all, K)
        + both(p(HILT, 'url(#bu30g)', 9, K) + ln('M44,592 L20,618', GH, 5) + ln('M96,536 C132,560 126,618 70,640', K, 24) + ln('M96,536 C132,560 126,618 70,640', G, 10)) + both(p(SAB.d, 'url(#bu30s)', 9, K) + ln(SAB.side(.1, .1, .92), SD, 5) + ln(SAB.side(-.55, .1, .95), W, 5))
        + p(SH, 'url(#bu30v)', 9, K) + clip('bu30c', SH, p('M250,20 H480 V620 H250 Z', VD, 0, 'none', ' opacity=".35"'))
        + ln('M250,40 V590', K, 12) + both(rows.map(braid).join('')) + rows.map(([y]) => button(250, y)).join('') + both(rows.slice(0, 5).map(([y, w]) => button(250 + w * .5, y, 13)).join(''))
        + both(tuft(W, 18, K)) + both(tuft(W, 0, 'none') + EDGE.filter((_, i) => i % 3 === 0).map(([x, y], i) => ln(`M${n1(x - 12)},${n1(y - 2)} q5,16 20,12`, SD, 6)).join(''))
        + p(COL, 'url(#bu30v)', 9, K) + ln('M184,-14 C224,4 276,4 316,-14 M178,30 C220,50 280,50 322,30', G, 7) + both(ln('M262,20 C274,-2 296,-6 304,8 C308,24 290,30 280,18', GL, 6)) + button(250, 16, 12)
        + both(p(TAILS, 'url(#bu30g)', 8, K) + p('M8,496 L46,500 L46,476 Z', K, 0)) + p(RIB, 'url(#bu30g)', 10, K) + ln('M14,408 Q250,363 486,408 M22,478 Q250,433 478,478', VD, 4)
        + word(GH, halo(GH, 12)) + word(VD)
        + box(-66, -86, 632, 742); } };

  // ---------- Albuquerque: the balloon ----------
  out['albuquerque_roadrunners_2030.png'] = { colors: ['#0F8C8C', '#C4341D', '#F4E3C3'],
    about: "A roadrunner can fly, but only just, and prefers not to. Albuquerque has solved this with propane. On April 8, 1972, thirteen hot-air balloons went up from the parking lot of the Coronado Center shopping mall, and by 1978 the city's Balloon Fiesta was the largest ballooning event in the world. Many of the balloons that come now are made in the shapes of animals and other things. This one is the state bird from the front, with its shaggy crest up and the blue and red skin behind its eyes. The basket says ABQ, which is what the city calls itself when it is in a hurry.",
    svg: () => { const K = '#062A2C', T = '#0F8C8C', TL = '#35B5B0', TH = '#9BE0D8', TD = '#0A6263', R = '#C4341D', RL = '#E8613F', RH = '#FFB08F', RD = '#8A1F10', C = '#F4E3C3', CL = '#FFF7E6', CD = '#CDAE7E', B = '#2F6FC4', Y = '#F6B73C', W = '#FFFFFF', FN = 'Showcard Gothic';
      const EN = 'M250,-50 C390,-50 490,50 490,184 C490,320 392,400 316,506 H184 C108,400 10,320 10,184 C10,50 110,-50 250,-50 Z';
      const CR = range2(9, i => [250 + (i - 4) * 24, 6 + Math.abs(i - 4) * 5, 176 - Math.abs(i - 4) * 13, 58, (i - 4) * 14]);
      const SK = 'M186,506 H314 L300,546 H200 Z', BK = 'M180,590 H320 L308,682 H192 Z';
      const RIB = 'M-34,318 Q250,420 534,318 L516,428 Q250,530 -16,428 Z';
      const all = (c, w) => CR.map(q => quillAt(q, c, w, c)).join('') + [EN, SK, BK, RIB].map(d => p(d, c, w, c)).join('') + p('M196,546 H304 V600 H196 Z', c, w, c);
      const gore = k => `M250,-50 C${250 + k * 1.05},-50 ${250 + k * 1.85},70 ${250 + k * 1.85},184 C${250 + k * 1.85},320 ${250 + k},400 ${250 + k * .52},506`;
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('ab30p', 74, f, FN, 'ROADRUNNERS', 478, e));
      const BILL = 'M250,128 C284,128 300,156 298,192 C296,250 280,310 262,356 Q250,372 238,356 C220,310 204,250 202,192 C200,156 216,128 250,128 Z';
      const eye = p('M296,142 C330,96 402,92 474,150 C444,210 344,226 300,184 Z', K, 0) + p('M400,112 C436,122 462,140 470,152 C456,176 432,190 404,196 Z', RL, 0) + p('M384,108 L420,118 C430,140 428,170 412,194 L384,198 Z', B, 0) + p('M396,112 L412,116 C418,140 416,168 402,194', 'none', 5, W) + dot(348, 156, 42, Y, 7, K) + dot(344, 158, 21, K) + dot(354, 146, 8, W) + ln('M286,136 C316,84 384,76 440,104', K, 17) + ln('M290,128 C320,84 378,76 424,94', TH, 6);
      return `<defs>${lin('ab30t', [[0, TL], [.45, T], [1, TD]])}${lin('ab30f', [[0, TH], [.35, TL], [1, TD]])}${lin('ab30r', [[0, RL], [.5, R], [1, RD]])}${lin('ab30c', [[0, W], [.5, CL], [1, CD]])}${lin('ab30b', [[0, CL], [.5, C], [1, CD]], 'x1="0" y1="0" x2="1" y2="0"')}<path id="ab30p" d="M-20,392 Q250,494 520,392"/></defs>` + sil(all, K)
        + [0, 8, 1, 7, 2, 6, 3, 5, 4].map(i => quillAt(CR[i], 'url(#ab30f)', 7, K, ln(`M0,-60 V${-CR[i][2] + 20}`, CL, 5) + range(3, j => ln(`M-12,${-70 - j * 24} l12,-12 l12,12`, K, 4)))).join('')
        + p(EN, 'url(#ab30t)', 10, K) + clip('ab30e', EN,
          p('M0,216 C120,260 180,244 250,232 C320,244 380,260 500,216 V520 H0 Z', 'url(#ab30c)', 7, K)
          + range(4, r => range(14, i => p(`M${14 + i * 36 + (r % 2) * 18},${254 + r * 26} q8,18 0,26 q-9,-8 0,-26 Z`, TD)))
          + p('M330,-50 C470,20 470,240 330,506 H520 V-50 Z', K, 0, 'none', ' opacity=".2"')
          + [-132, -70, 70, 132].map(k => ln(gore(k), K, 4, ' opacity=".6"')).join('')
          + range(9, i => ln(`M${130 + i * 30},${16 + Math.abs(i - 4) * 9} l0,20`, CL, 7)) + range(8, i => ln(`M${145 + i * 30},${50 + Math.abs(i - 3.5) * 8} l0,16`, TH, 6))
          + ln('M30,190 C30,110 70,40 130,4', TH, 10))
        + p(EN, 'none', 10, K) + both(eye)
        + p(BILL, 'url(#ab30b)', 9, K) + clip('ab30k', BILL, p('M262,120 H310 V380 H250 Z', CD, 0, 'none', ' opacity=".7"')) + ln('M228,160 C222,200 230,260 242,306', W, 8) + ln('M232,176 v16 M268,176 v16', K, 8) + p(BILL, 'none', 9, K)
        + ln('M200,546 L196,596 M300,546 L304,596 M232,546 V596 M268,546 V596', K, 7) + p('M250,540 C272,560 268,582 250,590 C232,582 228,560 250,540 Z', Y, 6, K) + p('M250,558 C260,568 258,580 250,584 C242,580 240,568 250,558 Z', W, 0)
        + p(SK, 'url(#ab30r)', 9, K) + range(5, i => ln(`M${206 + i * 22},510 L${212 + i * 19},542`, RH, 5))
        + p(BK, 'url(#ab30b)', 9, K) + clip('ab30w', BK, range(8, r => range(12, i => ln(`M${176 + i * 14 + (r % 2) * 7},${600 + r * 12} h7`, '#A98350', 4)))) + p('M172,582 H328 V604 H172 Z', 'url(#ab30r)', 8, K)
        + text(250, 664, 54, K, FN, 'ABQ', fit(104) + halo(CL, 14))
        + p(RIB, 'url(#ab30r)', 10, K) + ln('M-20,334 Q250,434 520,334 M-4,414 Q250,514 504,414', RH, 5)
        + word(K, halo(K, 14), 4) + word(CL)
        + box(-58, -192, 616, 900); } };

  // ---------- Birmingham: Vulcan ----------
  out['allstar_2030.png'] = { colors: ['#3A3A3C', '#C75B12', '#F6A623'],
    about: "The invitation to the 2030 All-Star Game was made to measure. Birmingham sent Vulcan, the Roman god of the forge, to the St. Louis World's Fair of 1904 to show off its iron. The sculptor Giuseppe Moretti made him 56 feet tall, and he now looks over the city from Red Mountain. He holds up a spear point, to see if it came out straight. Here he has made a star. Birmingham, Alabama hosted the game for the first time. The home club's own marks are a blast furnace and a heap of coal, so he has everything he needs at the ballpark.",
    svg: () => { const K = '#141416', I = '#5B5D66', IL = '#8D909C', IH = '#C9CCD6', ID = '#33343A', O = '#C75B12', OL = '#F0862E', OD = '#7E3408', Y = '#F6A623', YL = '#FFE08A', W = '#FFFFFF', C = '#FFF6E2', FN = 'Rockwell" font-weight="900', FN2 = 'Bernard MT Condensed';
      const UP = tube([[150, 372], [58, 330], [40, 236], [70, 142]], [128, 112, 90, 66]);
      const DN = tube([[352, 372], [440, 372], [470, 316]], [128, 112, 88]);
      const CH = 'M112,330 C160,296 206,290 250,290 C294,290 340,296 390,330 L400,470 H100 Z', NK = 'M204,220 H296 L312,320 Q250,350 188,320 Z';
      const FACE = 'M176,120 C176,40 324,40 324,120 L318,206 C312,262 288,284 250,290 C212,284 188,262 182,206 Z';
      const HAIR = [[176, 128, 24], [164, 96, 27], [176, 58, 29], [206, 30, 30], [250, 18, 32], [294, 30, 30], [324, 58, 29], [336, 96, 27], [324, 128, 24]];
      const BD = [[180, 176, 24], [178, 212, 27], [192, 250, 29], [218, 282, 29], [250, 300, 32], [282, 282, 29], [308, 250, 29], [322, 212, 27], [320, 176, 24], [222, 244, 25], [278, 244, 25], [250, 264, 27]];
      const FIST = 'M36,132 C22,104 30,70 58,62 L104,56 C130,54 140,78 134,104 C130,132 112,148 86,150 C62,152 46,148 36,132 Z';
      const star = star5(92, -30, 118, .47, 8), BAN = 'M-44,404 Q250,356 544,404 L530,510 Q250,462 -30,510 Z', TAB = 'M84,484 H416 L396,552 H104 Z';
      const HAM = 'M392,196 H548 C558,196 562,204 562,212 V276 C562,286 556,292 548,292 H392 L374,274 V214 Z', FIST2 = 'M430,330 C424,304 440,290 464,290 H500 C522,292 530,312 524,332 C518,356 500,366 474,364 C450,362 436,352 430,330 Z';
      const all = (c, w) => [UP.d, DN.d, CH, NK, FACE, FIST, star, BAN, TAB, HAM].map(d => p(d, c, w, c)).join('') + [...HAIR, ...BD].map(q => dot(...q, c, w, c)).join('') + p('M456,280 H492 V380 H456 Z', c, w, c);
      const curl = ([x, y, r], i) => dot(x, y, r, 'url(#bh30h)', 7, K) + ln(`M${n1(x - r * .5)},${n1(y + r * .2)} a${n1(r * .52)},${n1(r * .52)} 0 1 1 ${n1(r * .7)},${n1(r * .25)}`, i % 2 ? IL : IH, 5);
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('bh30p', 72, f, FN, 'ALL-STAR GAME', 508, e));
      const facet = range(5, i => { const [a, b] = at(92, -30, 112, -82 + i * 72), [c, d] = at(92, -30, 52, -46 + i * 72); return p(`M92,-30 L${n1(a)},${n1(b)} L${n1(c)},${n1(d)} Z`, OL, 0, 'none', ' opacity=".6"'); });
      return `<defs>${lin('bh30i', [[0, IL], [.45, I], [1, ID]])}${lin('bh30h', [[0, I], [.5, '#44464E'], [1, ID]])}${lin('bh30f', [[0, IH], [.4, IL], [1, I]])}${lin('bh30o', [[0, OL], [.5, O], [1, OD]])}<radialGradient id="bh30s" gradientUnits="userSpaceOnUse" cx="92" cy="-30" r="112"><stop offset="0" stop-color="${W}"/><stop offset=".35" stop-color="${YL}"/><stop offset=".75" stop-color="${Y}"/><stop offset="1" stop-color="${OL}"/></radialGradient><path id="bh30p" d="M-20,478 Q250,430 520,478"/></defs>` + sil(all, K)
        + p(CH, 'url(#bh30i)', 9, K) + ln('M250,340 V420 M150,400 Q204,420 244,392 M350,400 Q296,420 256,392', K, 7)
        + p(NK, 'url(#bh30i)', 9, K)
        + p(DN.d, 'url(#bh30i)', 9, K) + ln(DN.side(.55, .1, .8), IH, 7)
        + p(UP.d, 'url(#bh30i)', 9, K) + ln(UP.side(.6, .3, .92), OL, 9) + ln(UP.side(-.55, .35, .9), K, 5) + ln('M74,300 Q100,280 104,244', K, 6)
        + p(star, 'url(#bh30s)', 10, K) + facet + p(star, 'none', 10, K)
        + p(FIST, 'url(#bh30f)', 9, K) + range(3, i => ln(`M${56 + i * 24},${66 - i * 3} C${50 + i * 24},${84} ${54 + i * 24},${98} ${60 + i * 24},108`, K, 6)) + ln('M40,112 C70,122 100,120 126,106', K, 6) + ln('M48,78 q10,-8 18,-7 M76,69 q10,-5 16,-4', YL, 6)
        + p('M458,280 H490 V392 H458 Z', '#8A5426', 8, K) + p(HAM, 'url(#bh30f)', 10, K) + ln('M406,212 H546', W, 7) + p('M520,200 H556 V288 H520 Z', ID, 0, 'none', ' opacity=".4"') + ln('M516,200 V288 M396,204 V284', K, 6)
        + p(FIST2, 'url(#bh30f)', 9, K) + range(3, i => ln(`M436,${308 + i * 17} H${476 + (i === 1 ? 6 : 0)}`, K, 6))
        + HAIR.map(curl).join('') + p(FACE, 'url(#bh30f)', 8, K)
        + p('M176,120 C178,70 214,58 234,62 C202,84 196,130 200,190 L184,200 Z', OL, 0, 'none', ' opacity=".55"')
        + p('M270,60 C320,66 326,100 322,150 L316,204 L296,204 C306,160 304,100 270,60 Z', ID, 0, 'none', ' opacity=".35"')
        + both(p('M264,134 C278,120 300,120 312,134 C300,148 278,148 264,134 Z', W, 6, K) + dot(286, 133, 9, K) + p('M256,124 C274,98 304,96 322,116 L318,126 C300,114 280,116 262,132 Z', K, 0))
        + p('M238,128 C240,160 226,178 224,188 C230,202 270,202 276,188 C274,178 260,160 262,128 Z', 'url(#bh30f)', 0) + ln('M238,132 C240,160 226,176 224,188 C232,200 268,200 276,188', K, 6) + ln('M247,130 V176', W, 6) + ln('M212,86 Q250,74 288,86', I, 5)
        + BD.map(curl).join('')
        + p('M250,206 C234,196 204,200 186,226 C208,234 236,232 250,222 C264,232 292,234 314,226 C296,200 266,196 250,206 Z', 'url(#bh30h)', 7, K) + ln('M200,220 C216,212 232,210 244,214 M300,220 C284,212 268,210 256,214', IH, 4)
        + p(TAB, 'url(#bh30i)', 9, K) + text(250, 540, 46, C, FN2, 'BIRMINGHAM 2030', fit(270))
        + p(BAN, 'url(#bh30o)', 10, K) + ln('M-28,417 Q250,371 528,417 M-16,496 Q250,449 516,496', YL, 4) + word(K, halo(K, 14), 4) + word(K, halo(K, 10)) + word(C)
        + box(-66, -176, 654, 750); } };

  return out;
};
