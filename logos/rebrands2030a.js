// 2029 and 2030: new marks for Lima, Milwaukee and Winnipeg, the All-Star Game in Daegu, first marks for Anchorage and Sendai.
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


  // a word on a path: a dark drop, a dark outline, then the letters
  const word = (id, size, fam, t, w, fill, K, h = 20, e = '', dy = 6) => (dy ? g(`translate(0 ${dy})`, onPath(id, size, K, fam, t, w, halo(K, h + 4) + e)) : '') + onPath(id, size, K, fam, t, w, halo(K, h) + e) + onPath(id, size, fill, fam, t, w, e);
  const path = (id, d) => `<path id="${id}" d="${d}"/>`;

  // ---------- Lima: the keeper of the quipu ----------
  out['lima_incas_2029.png'] = { colors: ['#7A1F2B', '#D9A62E'],
    about: "Somebody has to keep score. The Incas had no writing that anyone can read today, but they had the quipu, a cord with other cords hanging from it, and the knots in them recorded numbers. The keeper of the cords was called a khipukamayuq. In 1956 a group of 21 quipus was found at Puruchuco, an Inca palace in what is now greater Lima, and in 2005 two researchers at Harvard, Gary Urton and Carrie Brezine, reported that the sums on some of them were carried over to others, like accounts passed up to a boss. The keeper on the 2029 mark holds one up with the club's name on it. He wears the gold ear spools of an Inca noble and does not make mistakes.",
    svg: () => { const K = '#25070C', M0 = '#7A1F2B', ML = '#A93A45', MD = '#4F0F1A', Y = '#D9A62E', YL = '#F3CC67', YH = '#FFEDB4', YD = '#96691A', C = '#FFF6E0', S = '#B4703F', SL = '#D6945E', SD = '#7F4724', H = '#1E0D10', HL = '#56303A', FN = 'Rockwell" font-weight="800';
      const HAIR = 'M160,88 C160,16 200,-12 250,-12 C300,-12 340,16 340,88 L350,196 C340,212 318,214 304,206 H196 C182,214 160,212 150,196 Z';
      const FACE = 'M182,84 H318 L322,150 C318,186 294,216 268,232 H232 C206,216 182,186 178,150 Z';
      const BODY = 'M206,216 H294 L352,236 C392,250 408,276 408,310 V420 H92 V310 C92,276 108,250 148,236 Z';
      const arm = tube([[366, 270], [418, 296], [470, 286]], [92, 72, 50]), SLV = tube([[352, 268], [392, 284], [424, 294]], [88, 90, 92]);
      const FIST = 'M446,240 C446,226 456,220 470,220 H500 C516,220 524,230 524,246 V296 C524,314 514,324 498,324 H472 C456,324 446,314 446,298 Z';
      const CORD = 'M-10,276 C80,318 170,330 250,330 C330,330 420,318 510,276';
      const cy = x => 330 - 50 * ((x - 250) / 250) ** 2;
      const cols = [Y, C, ML, YL, S, C, Y, ML, YL, C, Y, ML, C];
      const pend = range2(13, i => { const x = 40 + i * 35, l = [150, 196, 176, 226, 208, 246, 222, 250, 204, 230, 172, 200, 146][i], y = cy(x); return { x, y, e: y + l + 28, c: cols[i], t: tube([[x, y], [x + (i % 2 ? 3 : -3), y + l * .5], [x + (x - 250) * .05, y + l + 28]], [23, 24, 21]) }; });
      const ear = dot(352, 146, 34, 'url(#li9y)', 8, K) + dot(352, 146, 19, M0, 5, K) + dot(352, 146, 8, YL);
      const SPOOL = dot(352, 146, 34, '#000');
      const all = (c, w) => p(HAIR, c, w, c) + p(BODY, c, w, c) + both(p(arm.d, c, w, c) + p(SLV.d, c, w, c) + p(FIST, c, w, c) + dot(352, 146, 34, c, w, c)) + ln(CORD, c, w + 22) + pend.map(q => p(q.t.d, c, w + 6, c)).join('') + p('M218,-18 L250,-62 L282,-18 Z', c, w, c) + onPath('li9a', 118, c, FN, 'INCAS', 372, halo(c, w + 16));
      return `<defs>${lin('li9y', [[0, YH], [.35, YL], [.6, Y], [1, YD]])}${lin('li9s', [[0, SL], [.5, S], [1, SD]])}${lin('li9m', [[0, ML], [.45, M0], [1, MD]])}${lin('li9w', [[0, '#FFFFFF'], [.6, C], [1, YL]])}${path('li9a', 'M56,432 Q250,458 444,432')}</defs>` + box(-48, -96, 596, 752) + sil(all, K)
        + p(HAIR, H, 8, K) + ln('M172,190 L176,120 M328,190 L324,120', HL, 6)
        + p(BODY, 'url(#li9m)', 9, K)
        + clip('li9b', BODY, range(5, r => range(12, c => (r + c) % 2 ? '' : `<rect x="${92 + c * 27}" y="${290 + r * 27}" width="27" height="27" fill="${C}"/>`)) + p('M130,200 H370 V262 H343 V289 H316 V316 H289 V343 H211 V316 H184 V289 H157 V262 H130 Z', 'url(#li9m)', 7, YL))
        + p('M212,210 L218,240 C236,258 264,258 282,240 L288,210 Z', SD, 7, K)
        + p(FACE, 'url(#li9s)', 8, K)
        + clip('li9f', FACE, p('M322,80 V240 H262 C292,214 304,186 302,150 Z', SD, 0, 'none', ' opacity=".55"') + p('M178,84 H322 V112 H178 Z', SD, 0, 'none', ' opacity=".6"'))
        // brows, eyes, the hooked nose, the mouth
        + both(p('M262,122 L312,108 L314,120 L266,136 Z', H) + p('M268,136 C282,128 300,128 308,138 C298,148 278,148 268,136 Z', '#FFFFFF', 4, K) + dot(286, 138, 7, H)) + p('M240,122 H260 L264,164 C276,170 276,184 262,184 H238 C224,184 224,170 236,164 Z', S, 0) + p('M242,122 H252 L254,176 H240 Z', SL) + ln('M236,164 C222,172 226,186 240,184 M264,164 C278,172 274,186 260,184', K, 5) + ln('M222,204 Q250,197 278,204', K, 7) + ln('M236,216 H264', SD, 5) + ln('M200,160 L216,186 M300,160 L284,186', SD, 5)
        // headband and its gold plate
        + p('M218,-6 L236,-54 H264 L282,-6 Z', 'url(#li9y)', 7, K) + ln('M243,-46 V-8 M257,-46 V-8', YD, 4)
        + p('M158,58 C196,40 304,40 342,58 L340,102 C300,86 200,86 160,102 Z', 'url(#li9m)', 8, K) + clip('li9h', 'M158,58 C196,40 304,40 342,58 L340,102 C300,86 200,86 160,102 Z', range(9, i => p(`M${158 + i * 22},108 L${169 + i * 22},60 L${180 + i * 22},108 Z`, i % 2 ? YL : Y))) + p('M158,58 C196,40 304,40 342,58 L340,102 C300,86 200,86 160,102 Z', 'none', 8, K) + p('M224,32 H276 V92 H224 Z', 'url(#li9y)', 7, K) + dot(250, 62, 13, M0, 5, K)
        + both(ear)
        + both(p(arm.d, 'url(#li9s)', 8, K) + p(SLV.d, 'url(#li9m)', 8, K) + ln(SLV.side(.0, .96, 1), YL, 0) + ln(SLV.side(-.7, .1, .8), ML, 6))
        // the quipu
        + pend.map((q, i) => p(q.t.d, q.c, 7, K) + range(9, j => { const t = .52 + j * .052; return t > .96 ? '' : ln(q.t.rib(t, -.7, .7, .03), q.c === C ? '#D8C08C' : q.c === ML ? MD : YD, 3); }) + [[.66, .8, .93], [.72, .9], [.6, .76, .94], [.7, .82, .95]][i % 4].map(t => { const [x, y] = q.t.at(t); return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="17" ry="11" fill="${q.c}" stroke="${K}" stroke-width="5.5"/>` + ln(`M${n1(x - 6)},${n1(y + 1)} Q${n1(x)},${n1(y - 5)} ${n1(x + 6)},${n1(y - 1)}`, q.c === C ? '#C9AE72' : q.c === ML ? '#E08B8F' : YH, 3); }).join('')).join('')
        + ln(CORD, K, 36) + ln(CORD, Y, 21) + range(34, i => { const x = -2 + i * 15.3; return ln(`M${n1(x - 4)},${n1(cy(x) - 9)} L${n1(x + 5)},${n1(cy(x) + 9)}`, i % 2 ? YD : M0, 4.5); })
        + both(p(FIST, 'url(#li9s)', 8, K) + range(3, i => ln(`M456,${246 + i * 25} H500`, K, 5)) + ln('M462,232 H498', SL, 6) + p('M494,236 C512,234 520,246 516,262 L502,290 C494,298 482,292 484,280 Z', S, 6, K))
        + word('li9a', 118, FN, 'INCAS', 372, 'url(#li9w)', K, 26); } };

  // ---------- The All-Star Game in Daegu: the medicine pot ----------
  out['allstar_2029.png'] = { colors: ['#5FA58B', '#E8562A', '#7A3B1E', '#FFFFFF'],
    about: "Daegu hosts the All-Star Game for the first time in 2029, and it knows what is good for you. Its herbal medicine market, the Yangnyeongsi, goes back to 1658, in the reign of King Hyojong, and herb shops and clinics still work there. The logo is the pot the medicine is boiled in, with its hollow side handle and a sheet of paper over the top in place of a lid. It is painted in the green of old Korean celadon, though the pots in the shops are plainer. 올스타전 is All-Star Game. The recommended dose is nine innings. The home club, the Thunder, has worn a drum and a storm cloud, and may be served something for the noise.",
    svg: () => { const K = '#13231F', J = '#5FA58B', JL = '#93CDB2', JH = '#D3F0DF', JD = '#2F6E5C', JX = '#1C4A40', W = '#FFFFFF', C = '#FFF8E8', PD = '#D9C49C', PX = '#B39A6C', R = '#D2342A', RL = '#F0705C', O = '#F58A2E', OY = '#FFD257', B = '#4A3A35', BL = '#7D665D', BD = '#281D1B', FN = 'Rockwell" font-weight="800', KR = 'Malgun Gothic';
      const POT = 'M160,166 H340 C346,184 358,192 378,204 C424,232 446,270 444,312 C440,376 388,424 330,434 H170 C112,424 60,376 56,312 C54,270 76,232 122,204 C142,192 154,184 160,166 Z';
      const hd = tube([[408, 262], [456, 226], [508, 178]], [70, 58, 66]);
      const SP = 'M96,236 L34,196 C22,188 12,198 16,210 C24,240 40,262 66,280 Z';
      const LID = 'M136,160 C122,132 158,96 206,86 C236,80 264,80 294,86 C342,96 378,132 364,160 Z';
      const SK = 'M142,150 H358 C366,166 378,176 384,192 L356,186 L338,204 L312,188 L286,208 L250,190 L214,208 L188,188 L162,204 L144,186 L116,192 C122,176 134,166 142,150 Z';
      const BR = 'M96,406 H404 L424,432 L396,538 C394,548 386,554 376,554 H124 C114,554 106,548 104,538 L76,432 Z';
      const st = [tube([[176, 74], [148, 34], [182, -6], [150, -52], [172, -92]], [16, 30, 34, 28, 6]), tube([[250, 66], [282, 18], [240, -30], [276, -84], [250, -132]], [18, 36, 42, 34, 6]), tube([[326, 74], [354, 34], [320, -6], [352, -52], [330, -92]], [16, 30, 34, 28, 6])];
      const all = (c, w) => [POT, hd.d, SP, LID, SK, BR].map(d => p(d, c, w, c)).join('') + st.map(t => p(t.d, c, w, c)).join('') + text(250, 352, 118, c, KR, '올스타전', ` font-weight="700"${fit(396)}${halo(c, w + 14)}`);
      const kr = (f, e = '', dy = 0) => text(250, 352 + dy, 118, f, KR, '올스타전', ` font-weight="700"${fit(396)}${e}`);
      return `<defs>${lin('ds9j', [[0, JH], [.22, JL], [.55, J], [1, JD]])}${lin('ds9p', [[0, W], [.5, C], [1, PD]])}${lin('ds9b', [[0, BL], [.35, B], [1, BD]])}${lin('ds9o', [[0, OY], [.5, O], [1, R]])}${lin('ds9s', [[0, W], [1, '#BFE3E6']])}${lin('ds9k', [[0, W], [.55, C], [1, OY]])}</defs>` + box(-12, -160, 562, 740) + sil(all, K)
        + st.map((t, i) => p(t.d, 'url(#ds9s)', 8, K) + ln(t.side(.45, .15, .85), '#8FC3CB', 5)).join('')
        + p(BR, 'url(#ds9b)', 10, K) + ln('M100,424 H400', BL, 7)
        + p(SP, 'url(#ds9j)', 9, K) + ln('M34,210 L78,240', JH, 7) + p('M22,196 C32,190 40,198 36,206 C32,214 22,214 18,208 Z', JX, 4, K)
        + p(hd.d, 'url(#ds9j)', 9, K) + ln(hd.side(-.5, .15, .9), JH, 8) + (([x, y]) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="21" ry="35" transform="rotate(49 ${n1(x)} ${n1(y)})" fill="${JX}" stroke="${K}" stroke-width="8"/>`)([514, 172])
        + p(POT, 'url(#ds9j)', 10, K)
        + clip('ds9c', POT, p('M444,250 C440,360 380,430 250,436 H460 V250 Z', JD, 0, 'none', ' opacity=".5"')
          // lotus petals round the foot, inlaid flowers and clouds round the shoulder
          + range(9, i => p(`M${20 + i * 52},446 C${20 + i * 52},406 ${32 + i * 52},392 ${46 + i * 52},382 C${60 + i * 52},392 ${72 + i * 52},406 ${72 + i * 52},446 Z`, i % 2 ? JL : JH, 5, JX) + ln(`M${46 + i * 52},402 V440`, JD, 4))
          + ln('M96,246 Q250,212 404,246', JX, 5) + ln('M88,256 Q250,222 412,256', W, 4)
          + [[118, 232], [184, 218], [250, 213], [316, 218], [382, 232]].map(([x, y]) => '').join(''))
        + ln('M84,300 C84,270 98,244 124,226', W, 9, ' opacity=".85"')
        // the paper and its string
        + p(LID, 'url(#ds9p)', 9, K) + clip('ds9l', LID, ln('M250,84 L236,150 M206,88 L184,150 M294,88 L318,150 M172,104 L156,152 M328,104 L346,152', PX, 4.5) + p('M250,84 L236,150 H290 Z M206,88 L184,150 L216,150 Z M172,104 L150,150 H166 Z', PD, 0, 'none', ' opacity=".6"'))
        + p(SK, 'url(#ds9p)', 8, K) + ln('M176,164 L164,192 M212,166 L214,196 M250,166 V184 M288,166 L286,196 M324,164 L336,192', PX, 4.5)
        + ln('M140,152 Q250,166 360,152', K, 22) + ln('M140,152 Q250,166 360,152', R, 12) + ln('M146,150 Q250,163 354,150', RL, 4)
        + [[-1, 0], [1, 0]].map(([s]) => g(`translate(250 159) scale(${s} 1)`, p('M0,0 C16,-34 58,-38 60,-14 C62,8 24,14 0,0 Z', R, 7, K) + ln('M16,-10 C28,-20 44,-22 48,-14', RL, 5) + ln('M4,4 C14,20 20,30 38,42', K, 17) + ln('M4,4 C14,20 20,30 38,42', R, 8))).join('') + p('M236,146 H264 V174 H236 Z', RL, 6, K)
        + kr(K, halo(K, 34), 7) + kr(K, halo(K, 28)) + kr('url(#ds9k)')
        // the stove: fire in the mouth, the place and year above it
        + p('M112,452 H388 C396,452 400,458 398,466 L388,520 C386,530 380,534 372,534 H128 C120,534 114,530 112,520 L102,466 C100,458 104,452 112,452 Z', BD, 7, K)
        + clip('ds9f', 'M112,452 H388 C396,452 400,458 398,466 L388,520 C386,530 380,534 372,534 H128 C120,534 114,530 112,520 L102,466 C100,458 104,452 112,452 Z', range(11, i => p(`M${90 + i * 30},540 C${84 + i * 30},510 ${104 + i * 30},498 ${100 + i * 30},${i % 2 ? 462 : 476} C${122 + i * 30},490 ${130 + i * 30},512 ${122 + i * 30},540 Z`, i % 2 ? O : R)))
        + text(250, 516, 62, K, FN, 'DAEGU 2029', fit(258) + halo(K, 20)) + text(250, 516, 62, 'url(#ds9k)', FN, 'DAEGU 2029', fit(258)); } };

  // ---------- Anchorage: the moose with the midnight sun in its antlers (first mark) ----------
  out['anchorage_midnight_suns.png'] = { colors: ['#24356B', '#FF9E1B'],
    about: "At the end of June the sun is over Anchorage for more than 19 hours a day, and when it does go down it never gets far enough to let the night in. Alaskans play ball in it. Up in Fairbanks they have been starting a game at about ten in the evening on the longest day of the year since 1906, and have never turned on a light. The moose has caught the sun in its antlers and is not giving it back. The city has plenty of them: a count for the state found around 300 living in the Anchorage bowl in winter, among the houses. The Midnight Suns join in 2030, in the Pacific division.",
    svg: () => { const K = '#0B1230', N = '#24356B', NL = '#4A63AE', NH = '#8FA6E6', ND = '#152149', O = '#FF9E1B', OL = '#FFC35C', OH = '#FFE9B0', OD = '#D96C0A', C = '#FFF9EA', FN = 'Rockwell" font-weight="800';
      const ANT = 'M284,190 C304,184 322,172 330,150 C322,130 318,96 330,60 C334,48 346,48 350,60 L358,92 C362,58 372,12 388,-22 C394,-34 406,-32 408,-20 L408,44 C418,14 434,-16 452,-38 C460,-46 472,-40 470,-28 L456,52 C472,30 492,10 512,-2 C522,-8 532,2 526,12 L494,86 C510,76 528,70 544,68 C556,68 560,80 550,88 C520,112 494,134 474,156 C450,184 420,200 386,204 C352,208 316,212 292,216 Z';
      const EAR = 'M300,214 C330,196 372,204 398,228 C376,252 336,256 306,242 Z';
      const HEAD = 'M250,158 C286,158 306,174 312,204 C316,232 308,256 304,280 C302,300 310,314 322,332 C338,356 338,392 314,412 C296,426 272,430 250,430 C228,430 204,426 186,412 C162,392 162,356 178,332 C190,314 198,300 196,280 C192,256 184,232 188,204 C194,174 214,158 250,158 Z';
      const SUN = [250, 74, 92], ray = range(13, i => { const a = -174 + i * 14, R = i % 2 ? 128 : 150; return p(`M${P(at(250, 74, 100, a - 5.4))} L${P(at(250, 74, R, a))} L${P(at(250, 74, 100, a + 5.4))} Z`, i % 2 ? O : OL, 6, K); });
      const L1 = 'M-6,498 Q250,478 506,498', L2 = 'M60,600 Q250,582 440,600', TAB = 'M136,596 H364 L350,652 H150 Z';
      const w1 = (id, s, t, w, f, h) => word(id, s, FN, t, w, f, K, h);
      const all = (c, w) => both(p(ANT, c, w, c) + p(EAR, c, w, c)) + p(HEAD, c, w, c) + dot(...SUN, c, w, c) + range(13, i => { const a = -174 + i * 14, R = i % 2 ? 128 : 150; return p(`M${P(at(250, 74, 100, a - 5.4))} L${P(at(250, 74, R, a))} L${P(at(250, 74, 100, a + 5.4))} Z`, c, w, c); }) + onPath('ak1', 94, c, FN, 'MIDNIGHT', 500, halo(c, w + 14)) + onPath('ak2', 118, c, FN, 'SUNS', 340, halo(c, w + 14)) + p(TAB, c, w, c);
      return `<defs>${lin('aka', [[0, OH], [.35, OL], [.7, O], [1, OD]])}${lin('akh', [[0, NL], [.4, N], [1, ND]])}${lin('aks', [[0, '#FFF6D0'], [.5, OL], [1, O]])}${lin('akw', [[0, '#FFFFFF'], [.55, C], [1, OL]])}${lin('ako', [[0, OH], [.4, OL], [1, O]])}${path('ak1', L1)}${path('ak2', L2)}</defs>` + box(-84, -102, 668, 780) + sil(all, K)
        + ray + dot(...SUN, 'url(#aks)', 9, K) + ln(`M${P(at(250, 74, 74, 190))} A74,74 0 0 1 ${P(at(250, 74, 74, 262))}`, '#FFFFFF', 8)
        + both(p(EAR, N, 9, K) + p('M322,220 C346,212 370,218 384,228 C366,240 340,242 324,236 Z', ND) + p(ANT, 'url(#aka)', 9, K)
          + clip('akc', ANT, p('M284,200 C330,200 440,196 560,70 V230 H284 Z', OD, 0, 'none', ' opacity=".45"') + ln('M340,166 C352,130 344,100 342,66 M362,170 C376,130 380,60 396,-10 M388,174 C410,120 436,40 458,-24 M410,168 C440,120 476,60 514,8 M428,170 C460,136 500,104 540,80', OD, 5.5) + ln('M352,160 C364,126 370,60 392,-14 M400,160 C420,110 446,30 462,-24', OH, 4)))
        + p(HEAD, 'url(#akh)', 10, K)
        + clip('akd', HEAD, both(p('M250,150 H330 V300 C300,300 282,270 278,226 C276,206 268,196 250,192 Z', NL, 0, 'none', ' opacity=".55"') + p('M300,300 C290,330 300,350 330,356 V440 H250 V424 C292,420 308,398 304,372 C300,350 284,330 288,300 Z', ND, 0, 'none', ' opacity=".7"')) + p('M232,196 H268 L276,296 C290,316 296,330 296,344 C270,330 230,330 204,344 C204,330 210,316 224,296 Z', NL) + p('M240,200 H254 L258,300 H238 Z', NH, 0, 'none', ' opacity=".7"')
          + both(ln('M306,186 C314,206 310,240 302,268', OL, 7) + ln('M324,342 C334,362 332,386 318,400', OL, 7)))
        // brow, eye, nostril, mouth, forelock
        + both(p('M262,222 L304,204 L306,226 C296,242 276,242 264,234 Z', OL, 6, K) + dot(287, 224, 7, K) + p('M256,212 L310,190 L312,206 L262,226 Z', ND, 5, K) + p('M272,352 C286,340 306,348 306,366 C304,380 290,382 284,372 C280,364 274,362 272,352 Z', K) + ln('M280,346 C290,338 304,342 310,352', NH, 5))
        + p('M224,160 L236,190 L244,168 L250,200 L256,168 L264,190 L276,160 C262,152 238,152 224,160 Z', ND, 6, K)
        + ln('M196,398 C220,414 280,414 304,398', K, 7) + ln('M250,384 V404', K, 6)
        + p(TAB, ND, 8, K) + text(250, 642, 36, OL, FN, 'ANCHORAGE', fit(176))
        + w1('ak1', 94, 'MIDNIGHT', 500, 'url(#akw)', 26) + w1('ak2', 118, 'SUNS', 340, 'url(#ako)', 26); } };

  // ---------- Sendai: the lord with the crescent (first mark) ----------
  out['sendai_crescents.png'] = { colors: ['#14213F', '#E3B938'],
    about: "Date Masamune founded Sendai. He was a warlord with one good eye, and they called him the One-Eyed Dragon. His armor, in the city's museum, is iron lacquered black, with a great golden crescent on the front of the helmet. It looks like solid metal and is not. It is leather covered in gold leaf, which must have been easier on the neck. The first mark of the club puts the crescent up front and one gold eye below it. The kanji are the city's name, 仙台. The Crescents join in 2030, in the Japan division.",
    svg: () => { const K = '#070D1C', N = '#14213F', NL = '#344B80', NH = '#7F98D0', ND = '#0B142A', Y = '#E3B938', YL = '#F6D873', YH = '#FFF5C8', YD = '#A67C1A', C = '#F4F1E6', S = '#8E9BB8', FN = 'Forte', JP = 'Yu Gothic, Meiryo" font-weight="700';
      const MOON = 'M4,30 C34,164 132,250 256,246 C396,240 500,110 506,-98 C508,-110 520,-108 520,-96 C536,150 420,316 256,318 C104,318 0,200 -10,36 C-10,24 2,20 4,30 Z';
      const BOWL = 'M106,262 C100,130 160,54 250,54 C340,54 400,130 394,262 Z';
      const VIS = 'M92,300 C130,262 180,268 250,280 C320,268 370,262 408,300 L396,330 C350,306 300,312 250,322 C200,312 150,306 104,330 Z';
      const WING = 'M388,268 C410,236 446,232 476,246 C482,276 470,306 440,324 L398,330 Z';
      const NECK = 'M394,316 L470,336 L506,470 L420,500 L250,506 V316 Z';
      const MASK = 'M150,320 C180,306 220,318 250,326 C280,318 320,306 350,320 C360,372 344,430 306,462 C288,476 212,476 194,462 C156,430 140,372 150,320 Z';
      const L1 = 'M-8,556 Q250,518 508,550', PL = 'M176,566 H324 L336,580 V640 L324,654 H176 L164,640 V580 Z';
      const all = (c, w) => p(MOON, c, w, c) + p(BOWL, c, w, c) + p(VIS, c, w, c) + both(p(WING, c, w, c) + p(NECK, c, w, c)) + p(MASK, c, w, c) + p(PL, c, w, c) + dot(250, 46, 16, c, w, c) + onPath('sdp', 138, c, FN, 'Crescents', 500, halo(c, w + 14));
      return `<defs>${lin('sdy', [[0, YH], [.35, YL], [.62, Y], [1, YD]])}${lin('sdn', [[0, NL], [.4, N], [1, ND]])}${lin('sdc', [[0, '#FFFFFF'], [.5, YH], [1, YL]])}${path('sdp', L1)}</defs>` + box(-36, -128, 584, 808) + sil(all, K)
        // neck guard, three rows of laced plates
        + both(p(NECK, 'url(#sdn)', 9, K) + clip('sdk', NECK, range(5, i => ln(`M250,${352 + i * 34} L520,${352 + i * 34 + 4}`, K, 8) + ln(`M250,${344 + i * 34} L520,${347 + i * 34}`, YD, 4) + range(9, j => ln(`M${388 + j * 15},${356 + i * 34} v16`, NH, 5)))))
        + p(BOWL, 'url(#sdn)', 10, K) + clip('sdb', BOWL, range(13, i => { const x = 250 + (i - 6) * 27; return ln(`M250,46 Q${250 + (x - 250) * 1.15},120 ${x},268`, i % 2 ? NL : K, i % 2 ? 4 : 7); }) + p('M110,250 C112,150 150,90 214,64 C160,110 140,170 142,262 Z', NH, 0, 'none', ' opacity=".35"')) + dot(250, 48, 16, 'url(#sdy)', 8, K)
        // the face in the shadow: iron mask, one lit eye
        + p(MASK, 'url(#sdn)', 9, K) + p('M152,318 H348 L346,372 C320,384 290,378 250,372 C210,378 180,384 154,372 Z', K)
        + p('M276,356 L332,334 C338,350 328,366 306,368 C292,368 282,364 276,356 Z', 'url(#sdy)', 0) + dot(306, 351, 8, K) + ln('M172,344 L224,360', NL, 7) + ln('M178,360 L212,368', N, 5)
        + p('M250,356 L272,398 C266,410 234,410 228,398 Z', NL, 7, K) + ln('M246,372 L238,394', NH, 5)
        + both(ln('M312,384 C328,402 330,420 318,440', NH, 5)) + p('M206,424 Q250,410 294,424 L286,446 Q250,436 214,446 Z', C, 6, K) + ln('M228,420 V440 M250,417 V438 M272,420 V440', K, 5) + both(p('M252,412 C274,400 300,404 324,430 C304,420 276,420 252,420 Z', C, 5, K))
        + both(p(WING, 'url(#sdn)', 9, K) + ln('M400,274 C418,250 444,246 464,256 C466,276 456,296 434,310', Y, 6))
        + p(VIS, 'url(#sdn)', 9, K) + ln('M112,300 C146,280 190,284 250,296 C310,284 354,280 388,300', Y, 6)
        + p(MOON, 'url(#sdy)', 11, K) + clip('sdm', MOON, p('M-20,40 C10,214 120,300 256,298 C400,294 506,150 520,-60 L560,-60 V340 H-40 Z', YD, 0, 'none', ' opacity=".75"')) + ln('M16,74 C52,178 142,262 256,260 C388,256 482,150 504,-10', YH, 7)
        + word('sdp', 138, FN, 'Crescents', 500, 'url(#sdc)', K, 28)
        + p(PL, 'url(#sdy)', 9, K) + text(250, 640, 68, N, JP, '仙台', fit(128)); } };

  // ---------- Milwaukee: the copper kettle ----------
  out['milwaukee_brewers_2030.png'] = { colors: ['#0A2351', '#B6922E', '#FFFFFF'],
    about: "The club has worn the hop, the barrel, the stein and the pretzel, and in 2030 it gets to where the beer is made. This is a brew kettle, where the hops go in, with a copper dome and a stack to let out the steam. The one-time brewhouse of Pabst stood empty after the brewery closed in 1996, and in 2013 it opened again as a hotel, with the great copper kettles still in the middle of it. The kettle sits on Cream City brick, the pale yellow brick of local clay that gave Milwaukee its nickname. The hop on the hatch is the one the club has carried since 1871.",
    svg: () => { const K = '#050F28', N = '#0A2351', NL = '#2F55A0', NH = '#8CA9E2', ND = '#06163A', Y = '#B6922E', YL = '#E2C263', YH = '#FFF0B8', YD = '#8A5A1C', YX = '#552F0C', W = '#FFFFFF', C = '#F3E3B4', CD = '#D2B878', G = '#6FAE3E', GL = '#A8D66A', GD = '#3E7222', FN = 'Cooper Black';
      const DOME = 'M30,352 C30,214 118,134 206,112 C214,108 216,96 216,84 H284 C284,96 286,108 294,112 C382,134 470,214 470,352 Z';
      const STACK = 'M220,8 H280 V84 H220 Z', CAP = 'M176,12 C190,-22 224,-40 250,-44 C276,-40 310,-22 324,12 Z', COL = 'M196,78 H304 V106 H196 Z';
      const BAND = 'M20,346 H480 V458 H20 Z', BASE = 'M52,452 H448 L436,548 C434,556 428,560 420,560 H80 C72,560 66,556 64,548 Z';
      const L1 = 'M-10,446 Q250,412 510,446';
      const CL = 'M190,4 C176,22 146,22 134,4 C104,14 78,-12 92,-36 C74,-62 102,-92 130,-80 C140,-110 186,-108 192,-78 C216,-76 226,-48 210,-30 Z', PF = [CL, 'M310,4 C324,22 354,22 366,4 C396,14 422,-12 408,-36 C426,-62 398,-92 370,-80 C360,-110 314,-108 308,-78 C284,-76 274,-48 290,-30 Z'];
      const all = (c, w) => [DOME, STACK, CAP, COL, BAND, BASE, ...PF].map(d => p(d, c, w, c)).join('') + onPath('mk1', 122, c, FN, 'BREWERS', 488, halo(c, w + 14));
      const HOP = 'M250,318';
      const scale = (x, y, s) => p(`M${x - 13 * s},${y - 4} C${x - 14 * s},${y + 14} ${x - 5},${y + 20} ${x},${y + 25} C${x + 5},${y + 20} ${x + 14 * s},${y + 14} ${x + 13 * s},${y - 4} C${x + 6},${y - 10} ${x - 6},${y - 10} ${x - 13 * s},${y - 4} Z`, G, 4.5, K) + ln(`M${x - 6 * s},${y + 1} Q${x - 6},${y + 8} ${x - 2},${y + 14}`, GL, 3.5);
      const hop = [[250, 296, .8], [236, 280, 1], [264, 280, 1], [220, 262, 1], [250, 262, 1.1], [280, 262, 1], [234, 243, 1], [266, 243, 1], [250, 228, 1]].map(q => scale(...q)).join('') + p('M250,224 C240,206 222,202 212,210 C220,224 236,230 250,224 Z M250,224 C260,206 278,202 288,210 C280,224 264,230 250,224 Z', GL, 4.5, K);
      return `<defs>${lin('mky', [[0, YD], [.16, YL], [.3, YH], [.46, YL], [.7, Y], [1, YX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('mkn', [[0, NL], [.35, N], [1, ND]])}${lin('mkw', [[0, W], [.55, '#FFF9E6'], [1, YL]])}${lin('mks', [[0, W], [1, '#C9D6EE']])}${path('mk1', L1)}</defs>` + box(-34, -138, 568, 728) + sil(all, K)
        + PF.map(d => p(d, 'url(#mks)', 9, K)).join('') + both(ln('M108,-34 C98,-56 114,-70 132,-64 M146,-82 C156,-94 172,-90 178,-76 M118,-8 C128,0 140,-4 144,-14', '#8CA9CE', 5.5))
        + p(STACK, 'url(#mky)', 9, K) + p(CAP, 'url(#mky)', 9, K) + ln('M196,2 C208,-14 228,-26 246,-30', YH, 5) + dot(250, -50, 11, YL, 7, K)
        + p(DOME, 'url(#mky)', 10, K)
        + clip('mkd', DOME, [[-1, 150], [1, 150], [-1, 76], [1, 76]].map(([s, w]) => ln(`M${250 + s * 26},108 C${250 + s * w * .7},140 ${250 + s * w},220 ${250 + s * (w + 16)},360`, YX, 5)).join('') + ln('M88,216 Q250,160 412,216', YX, 5) + range(13, i => dot(100 + i * 25, 226 - 27 * (1 - ((i - 6) / 6) ** 2), 4.5, YH, 2.5, YX)) + p('M350,120 C420,176 446,250 440,360 H480 V120 Z', YX, 0, 'none', ' opacity=".4"') + ln('M62,328 C66,240 110,186 168,156', W, 11, ' opacity=".85"'))
        + p(COL, 'url(#mky)', 8, K) + range(5, i => dot(210 + i * 20, 92, 4, YH, 2.5, YX))
        // the hatch and its hop
        + `<ellipse cx="250" cy="268" rx="70" ry="66" fill="url(#mky)" stroke="${K}" stroke-width="8"/><ellipse cx="250" cy="268" rx="54" ry="54" fill="url(#mkn)" stroke="${K}" stroke-width="6"/>` + range(12, i => dot(...at(250, 268, 61, i * 30 + 15), 4, YH, 2.5, YX)) + hop
        // cream brick
        + p(BASE, C, 10, K) + clip('mkb', BASE, range(5, r => ln(`M40,${472 + r * 22} H460`, CD, 5) + range(10, c => ln(`M${44 + c * 46 + (r % 2) * 23},${472 + r * 22} v22`, CD, 5))) + p('M40,452 H460 V476 H40 Z', YD, 0, 'none', ' opacity=".55"'))
        + p(BAND, 'url(#mkn)', 10, K) + ln('M30,358 H470', YL, 5)
        + word('mk1', 122, FN, 'BREWERS', 488, 'url(#mkw)', K, 28)
        + p('M116,488 H384 V542 H116 Z', 'url(#mkn)', 8, K) + text(250, 530, 42, YL, FN, 'MILWAUKEE', fit(236)); } };

  // ---------- Winnipeg: the combine with a crown ----------
  out['winnipeg_grain_kings_2030.png'] = { colors: ['#1B3F8B', '#E0A526', '#FFFFFF', '#B3282D'],
    about: "Here is what a king of grain drives. A combine cuts the wheat, threshes it and carries the grain in a tank on its back, and when the crop is heavy the sides of the tank fold up so it will hold more. On the 2030 mark they fold up into a crown. Winnipeg has built machines like it. Versatile, a company two Toronto brothers-in-law moved to the city, was making combines there by the 1960s, and its factory still turns out big four-wheel-drive tractors. The club's kings used to be made of wheat. This one has come to collect it.",
    svg: () => { const K = '#081634', B = '#1B3F8B', BL = '#4169C2', BH = '#A5BDF0', BD = '#102758', Y = '#E0A526', YL = '#F6CD62', YH = '#FFF0B5', YD = '#9C6A10', R = '#B3282D', RL = '#E0585A', W = '#FFFFFF', C = '#FFF8E4', T = '#2A2F3C', TL = '#5D6578', FN = 'Rockwell" font-weight="800';
      const CROWN = 'M110,96 L84,-52 L158,18 L190,-76 L250,4 L310,-76 L342,18 L416,-52 L390,96 Z', CB = 'M104,86 H396 V122 H104 Z';
      const CAB = 'M120,118 H380 L398,244 H102 Z', BODY = 'M84,236 H416 L432,372 H68 Z';
      const TIRE = 'M-6,250 C-6,234 6,224 22,224 H66 C82,224 94,234 94,250 V430 H-6 Z';
      const HD = 'M-46,352 H546 V446 H-46 Z', SN = 'M502,350 H552 L572,440 L548,500 L508,452 Z';
      const L1 = 'M-32,438 Q250,424 532,438';
      const pile = 'M116,96 C160,74 196,34 224,2 C238,-14 262,-14 276,2 C304,34 340,74 384,96 Z';
      const teeth = range(17, i => p(`M${-20 + i * 32},452 H${8 + i * 32} L${-6 + i * 32},494 Z`, i % 2 ? '#E9EDF5' : '#C3CCDD', 6, K));
      const TAB = 'M150,484 H350 L338,540 H162 Z';
      const all = (c, w) => [CROWN, CB, CAB, BODY, HD, TAB].map(d => p(d, c, w, c)).join('') + both(p(TIRE, c, w, c) + p(SN, c, w, c) + p('M504,262 L540,276 L548,312 L528,342 L492,344 L468,318 L472,280 Z', c, w, c)) + p('M-20,440 H520 V490 H-20 Z', c, w, c) + onPath('wk1', 100, c, FN, 'GRAIN KINGS', 556, halo(c, w + 12));
      return `<defs>${lin('wky', [[0, YH], [.35, YL], [.65, Y], [1, YD]])}${lin('wkb', [[0, BL], [.45, B], [1, BD]])}${lin('wkw', [[0, W], [.55, C], [1, YL]])}${lin('wkg', [[0, '#FFE9A6'], [1, '#C77F0E']])}${path('wk1', L1)}</defs>` + box(-98, -106, 696, 676) + sil(all, K)
        + both(p(TIRE, T, 9, K) + range(8, i => ln(`M4,${246 + i * 24} L44,${258 + i * 24} L84,${246 + i * 24}`, TL, 8)))
        // the tank: grain, and the sides folded up into a crown
        + p(CROWN, 'url(#wky)', 10, K) + ln('M110,8 L122,80 M196,-34 L180,80 M304,-34 L320,80 M390,8 L378,80', YD, 5) + p(pile, 'url(#wkg)', 8, K) + clip('wkp', pile, (() => { const q = rnd(77); return range(420, () => { const x = 120 + q() * 260, y = -10 + q() * 106, c = q(); return ln(`M${n1(x)},${n1(y)} l${n1(4 - q() * 8)},${n1(4 + q() * 3)}`, c < .4 ? YD : c < .75 ? YH : '#FFFFFF', 4.5); }); })())
        + [[84, -52], [190, -76], [310, -76], [416, -52]].map(([x, y]) => dot(x, y, 14, R, 7, K) + dot(x - 4, y - 5, 3.5, W)).join('')
        + p(CAB, 'url(#wkb)', 10, K) + p(CB, 'url(#wky)', 9, K) + [140, 195, 250, 305, 360].map((x, i) => i % 2 ? p(`M${x},92 l12,12 l-12,12 l-12,-12 Z`, R, 5, K) : dot(x, 104, 10, C, 5, K)).join('')
        // the windscreen, which frowns
        + both(p('M260,170 L372,138 L384,226 H260 Z', '#BFE1F5', 8, K) + p('M306,158 L336,150 L318,226 H284 Z', W, 0, 'none', ' opacity=".75"') + p('M260,206 H382 L384,226 H260 Z', '#6FA9CF', 0, 'none', ' opacity=".7"') + p('M254,154 L380,120 L384,140 L260,176 Z', BD, 6, K))
        + p(BODY, 'url(#wkb)', 10, K) + ln('M98,250 H402', BH, 6)
        + both(p('M348,268 H400 L408,304 H352 Z', YH, 7, K) + ln('M360,280 H388', W, 6)) 
        // the reel that sweeps the wheat in
        + both(p('M504,262 L540,276 L548,312 L528,342 L492,344 L468,318 L472,280 Z', 'url(#wky)', 8, K) + ln('M508,304 L506,268 M508,304 L544,300 M508,304 L516,340 M508,304 L474,300', YD, 6) + dot(508, 304, 11, R, 6, K))
        + [[276, YL], [312, RL], [344, YL]].map(([y, c], j) => range(19, i => ln(`M${7 + i * 27},${y + 4} l-5,24`, K, 9) + ln(`M${7 + i * 27},${y + 4} l-5,24`, '#D5DCEB', 3.5)) + ln(`M${j === 1 ? 2 : -4},${y} H${j === 1 ? 498 : 504}`, K, 21) + ln(`M${j === 1 ? 2 : -4},${y} H${j === 1 ? 498 : 504}`, j === 1 ? R : Y, 9) + ln(`M4,${y - 2} H496`, c, 3)).join('')
        // the header, with the name across it
        + teeth + p(HD, 'url(#wkb)', 10, K) + ln('M-30,364 H530', YL, 7) + both(p(SN, 'url(#wky)', 9, K) + ln('M516,364 H542 L556,436', YH, 5))
        + p(TAB, 'url(#wky)', 9, K) + text(250, 526, 40, BD, FN, 'WINNIPEG', fit(154))
        + word('wk1', 100, FN, 'GRAIN KINGS', 556, 'url(#wkw)', K, 24); } };

  return out;
};
